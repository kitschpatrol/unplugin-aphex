import { createRsbuild } from '@rsbuild/core'
import { build as esbuildBuild } from 'esbuild'
import fs from 'node:fs'
import path from 'node:path'
import { promisify } from 'node:util'
import { runInNewContext } from 'node:vm'
import { rollup } from 'rollup'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { webpack } from 'webpack'
import type { AphexImageResultMetadata, Options } from '../src/api.ts'
import esbuildPlugin from '../src/esbuild.ts'
import rollupPlugin from '../src/rollup.ts'
import rsbuildPlugin from '../src/rsbuild.ts'
import webpackPlugin from '../src/webpack.ts'

const PNG_REGEX = /\.png$/v

// Seeding the cache avoids Photos.app, because 'aggressive' mode never re-validates a hit.
const testDirectory = path.resolve('node_modules/.cache/aphex-test-bundlers')
const cacheDirectory = path.join(testDirectory, 'cache')
const entryPath = path.join(testDirectory, 'entry.js')
const outputDirectory = path.join(testDirectory, 'dist')
const imagePath = path.join(cacheDirectory, 'tiny.png')
const identifier = '~aphex/Tiny/tiny'
const imageBase64 =
	'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=='
const metadata: AphexImageResultMetadata = { format: 'png', height: 1, src: 'tiny.png', width: 1 }

/** Bundles the entry as a script, with images loaded as Base64. */
type Bundle = (options: Options) => Promise<string | undefined>

const bundlers: Record<string, Bundle> = {
	async esbuild(options) {
		const { outputFiles } = await esbuildBuild({
			bundle: true,
			entryPoints: [entryPath],
			format: 'iife',
			loader: { '.png': 'base64' },
			logLevel: 'silent',
			plugins: [esbuildPlugin(options)],
			write: false,
		})
		return outputFiles[0]?.text
	},
	async rollup(options) {
		const bundle = await rollup({
			input: entryPath,
			plugins: [
				rollupPlugin(options),
				{
					load: (id) =>
						id.endsWith('.png') ? `export default '${fs.readFileSync(id, 'base64')}'` : undefined,
					name: 'base64',
				},
			],
		})
		const { output } = await bundle.generate({ format: 'iife' })
		await bundle.close()
		return output[0].code
	},
	async rsbuild(options) {
		const rsbuild = await createRsbuild({
			config: {
				logLevel: 'silent',
				output: {
					dataUriLimit: Number.MAX_SAFE_INTEGER,
					distPath: { js: '', root: outputDirectory },
					filenameHash: false,
				},
				plugins: [rsbuildPlugin(options)],
				source: { entry: { index: entryPath } },
			},
			cwd: testDirectory,
		})
		const { close } = await rsbuild.build()
		await close()
		return fs.readFileSync(path.join(outputDirectory, 'index.js'), 'utf8')
	},
	async webpack(options) {
		const compiler = webpack({
			entry: entryPath,
			mode: 'none',
			module: { rules: [{ test: PNG_REGEX, type: 'asset/inline' }] },
			output: { filename: 'index.js', path: outputDirectory },
			plugins: [webpackPlugin(options)],
		})
		const stats = await promisify(compiler.run.bind(compiler))()
		await promisify(compiler.close.bind(compiler))()
		if (stats?.hasErrors()) {
			throw new Error(stats.toString('errors-only'))
		}

		return fs.readFileSync(path.join(outputDirectory, 'index.js'), 'utf8')
	},
}

/** Runs a bundle and returns the photo that its entry assigns to a global. */
function evaluate(code = ''): unknown {
	const context: { photo?: unknown } = {}
	runInNewContext(code, context)
	return context.photo
}

function seedCache(result: AphexImageResultMetadata | string) {
	// Load the tested photo last, because webpack resolves imports while the cache loads
	const otherPhotos = Array.from({ length: 200 }, (_, index) => [
		`~aphex/Other/${index}`,
		{ result: 'tiny.png' },
	])
	fs.writeFileSync(
		path.join(cacheDirectory, '.aphex-plugin-cache.json'),
		JSON.stringify({ ...Object.fromEntries(otherPhotos), [identifier]: { result } }),
	)
}

beforeEach(() => {
	fs.mkdirSync(cacheDirectory, { recursive: true })
	fs.writeFileSync(entryPath, `import photo from '${identifier}'\nglobalThis.photo = photo\n`)
	fs.writeFileSync(imagePath, Buffer.from(imageBase64, 'base64'))
})

afterEach(() => {
	fs.rmSync(testDirectory, { force: true, recursive: true })
})

describe.each(Object.entries(bundlers))('%s', (_, bundle) => {
	it('imports the exported image as a file', async () => {
		seedCache('tiny.png')
		const photo = evaluate(await bundle({ cacheDirectory, cacheMode: 'aggressive' }))
		// Rsbuild and webpack embed images as data URLs
		expect(String(photo).replace('data:image/png;base64,', '')).toBe(imageBase64)
	})

	it('imports a metadata object when returnMetadata is true', async () => {
		seedCache(metadata)
		const photo = evaluate(
			await bundle({ cacheDirectory, cacheMode: 'aggressive', returnMetadata: true }),
		)
		expect(photo).toEqual(metadata)
	})
})

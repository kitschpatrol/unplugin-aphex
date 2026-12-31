import { build as esbuildBuild } from 'esbuild'
import fs from 'node:fs'
import path from 'node:path'
import { rollup } from 'rollup'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import type { AphexImageResultMetadata, Options } from '../src/api'
import esbuildPlugin from '../src/esbuild'
import rollupPlugin from '../src/rollup'

// Seeding the cache avoids Photos.app, because 'aggressive' mode never re-validates a hit.
const testDirectory = path.resolve('node_modules/.cache/aphex-test-bundlers')
const cacheDirectory = path.join(testDirectory, 'cache')
const entryPath = path.join(testDirectory, 'entry.js')
const imagePath = path.join(cacheDirectory, 'tiny.png')
const identifier = '~aphex/Tiny/tiny'
const imageBase64 =
	'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=='
const metadata: AphexImageResultMetadata = { format: 'png', height: 1, src: 'tiny.png', width: 1 }

/**
 * Bundles the entry and returns its default export, with images loaded as
 * Base64.
 */
type Bundle = (options: Options) => Promise<unknown>

const bundlers: Record<string, Bundle> = {
	async esbuild(options) {
		const { outputFiles } = await esbuildBuild({
			bundle: true,
			entryPoints: [entryPath],
			format: 'esm',
			loader: { '.png': 'base64' },
			logLevel: 'silent',
			plugins: [esbuildPlugin(options)],
			write: false,
		})
		return evaluate(outputFiles[0]?.text)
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
		const { output } = await bundle.generate({ format: 'es' })
		await bundle.close()
		return evaluate(output[0].code)
	},
}

async function evaluate(code = ''): Promise<unknown> {
	const bundle = (await import(
		/* @vite-ignore */ `data:text/javascript,${encodeURIComponent(code)}`
	)) as { default: unknown }
	return bundle.default
}

function seedCache(result: AphexImageResultMetadata | string) {
	fs.writeFileSync(
		path.join(cacheDirectory, '.aphex-plugin-cache.json'),
		JSON.stringify({ [identifier]: { result } }),
	)
}

beforeEach(() => {
	fs.mkdirSync(cacheDirectory, { recursive: true })
	fs.writeFileSync(entryPath, `export { default } from '${identifier}'\n`)
	fs.writeFileSync(imagePath, Buffer.from(imageBase64, 'base64'))
})

afterEach(() => {
	fs.rmSync(testDirectory, { force: true, recursive: true })
})

describe.each(Object.entries(bundlers))('%s', (_, bundle) => {
	it('imports the exported image as a file', async () => {
		seedCache('tiny.png')
		expect(await bundle({ cacheDirectory, cacheMode: 'aggressive' })).toBe(imageBase64)
	})

	it('imports a metadata object when returnMetadata is true', async () => {
		seedCache(metadata)
		expect(await bundle({ cacheDirectory, cacheMode: 'aggressive', returnMetadata: true })).toEqual(
			metadata,
		)
	})
})

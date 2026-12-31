import { build } from 'esbuild'
import fs from 'node:fs'
import path from 'node:path'
import { afterEach, beforeEach, expect, it } from 'vitest'
import type { AphexImageResultMetadata } from '../src/api'
import aphexPlugin from '../src/esbuild'

// Seeding the cache avoids Photos.app, because 'aggressive' mode never re-validates a hit.
const cacheDirectory = './node_modules/.cache/aphex-test-esbuild'
const identifier = '~aphex/Tiny/tiny'
const imageContents = 'image bytes'
const metadata: AphexImageResultMetadata = {
	format: 'png',
	height: 1080,
	src: 'tiny.png',
	width: 1620,
}

function seedCache(result: AphexImageResultMetadata | string) {
	fs.writeFileSync(
		path.join(cacheDirectory, '.aphex-plugin-cache.json'),
		JSON.stringify({ [identifier]: { result } }),
	)
}

async function bundlePhotoImport(returnMetadata: boolean) {
	const { metafile, outputFiles } = await build({
		bundle: true,
		format: 'esm',
		loader: { '.png': 'base64' },
		logLevel: 'silent',
		metafile: true,
		plugins: [aphexPlugin({ cacheDirectory, cacheMode: 'aggressive', returnMetadata })],
		stdin: { contents: `export { default } from '${identifier}'`, resolveDir: import.meta.dirname },
		write: false,
	})
	const code = outputFiles[0]?.text ?? ''
	const bundle = (await import(
		/* @vite-ignore */ `data:text/javascript,${encodeURIComponent(code)}`
	)) as { default: unknown }

	return { inputs: Object.keys(metafile.inputs), photo: bundle.default }
}

beforeEach(() => {
	fs.mkdirSync(cacheDirectory, { recursive: true })
	fs.writeFileSync(path.join(cacheDirectory, 'tiny.png'), imageContents)
})

afterEach(() => {
	fs.rmSync(cacheDirectory, { force: true, recursive: true })
})

it('loads the exported image from disk with the configured esbuild loader', async () => {
	seedCache('tiny.png')
	const { inputs, photo } = await bundlePhotoImport(false)
	expect(photo).toBe(Buffer.from(imageContents).toString('base64'))
	expect(inputs).toContain('node_modules/.cache/aphex-test-esbuild/tiny.png')
})

it('bundles a metadata object when returnMetadata is true', async () => {
	seedCache(metadata)
	const { photo } = await bundlePhotoImport(true)
	expect(photo).toEqual(metadata)
})

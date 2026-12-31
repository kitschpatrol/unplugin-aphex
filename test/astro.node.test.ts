import { build } from 'astro'
import fs from 'node:fs/promises'
import path from 'node:path'
import { afterEach, beforeEach, expect, it } from 'vitest'
import aphexIntegration from '../src/astro.ts'

const imageBase64 =
	'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=='

// Astro's image modules import from 'astro', so the site must be inside this project.
const siteDirectory = path.resolve('node_modules/.cache/aphex-test-astro')
const cacheDirectory = path.join(siteDirectory, 'node_modules/.cache/aphex')

beforeEach(async () => {
	await fs.mkdir(cacheDirectory, { recursive: true })
	await fs.writeFile(path.join(cacheDirectory, 'tiny.png'), Buffer.from(imageBase64, 'base64'))
	// Seeding the cache avoids Photos.app, because 'aggressive' mode never re-validates a hit.
	await fs.writeFile(
		path.join(cacheDirectory, '.aphex-plugin-cache.json'),
		JSON.stringify({ '~aphex/Tiny/tiny': { result: 'tiny.png' } }),
	)

	await fs.mkdir(path.join(siteDirectory, 'src/pages'), { recursive: true })
	await fs.writeFile(
		path.join(siteDirectory, 'src/pages/photo.json.js'),
		`import photo from '~aphex/Tiny/tiny'\nexport const GET = () => Response.json(photo)\n`,
	)
})

afterEach(async () => {
	await fs.rm(siteDirectory, { force: true, recursive: true })
})

it('imports photos as Astro image metadata', { timeout: 60_000 }, async () => {
	await build({
		configFile: false,
		integrations: [aphexIntegration({ cacheDirectory, cacheMode: 'aggressive' })],
		logLevel: 'silent',
		root: siteDirectory,
	})

	const outputDirectory = path.join(siteDirectory, 'dist')
	const photo = JSON.parse(await fs.readFile(path.join(outputDirectory, 'photo.json'), 'utf8')) as {
		src: string
	}
	expect(photo).toMatchObject({ format: 'png', height: 1, width: 1 })
	expect(await fs.readFile(path.join(outputDirectory, photo.src), 'base64')).toBe(imageBase64)
})

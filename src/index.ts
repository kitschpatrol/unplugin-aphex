import type { UnpluginFactory } from 'unplugin'
import { createUnplugin } from 'unplugin'
import type { Options } from './core/options.ts'
import { AphexExport } from './core/aphex.ts'

const PLUGIN_NAME = 'unplugin-aphex'
const VIRTUAL_PREFIX = '\0aphex:'

export const unpluginFactory: UnpluginFactory<Options | undefined> = (options, meta) => {
	const aphexExport = new AphexExport(options)

	async function resolvePhoto(id: string): Promise<string> {
		const result = await aphexExport.exportPhoto(id)
		return typeof result === 'string'
			? aphexExport.resolveFromCache(result)
			: `${VIRTUAL_PREFIX}${id}`
	}

	return {
		async buildEnd() {
			// Save cache after each build (works in both dev and prod)
			await aphexExport.savePersistentCache()
		},
		async buildStart() {
			await aphexExport.initialize()
		},
		async closeBundle() {
			await aphexExport.close()
		},
		enforce: 'pre',
		esbuild: {
			// Unplugin's esbuild adapter puts every resolved path in the plugin's own
			// namespace, where esbuild can't read images from disk. Resolve here
			// instead, so that only metadata modules use that namespace.
			setup(build) {
				// eslint-disable-next-line require-unicode-regexp -- esbuild compiles filters in Go, which rejects the `v` flag
				const filter = new RegExp(aphexExport.identifierPattern.source)
				build.onResolve({ filter }, async ({ path: id }) => {
					if (build.initialOptions.external?.includes(id)) {
						return
					}

					const resolved = await resolvePhoto(id)
					return resolved.startsWith(VIRTUAL_PREFIX)
						? { namespace: PLUGIN_NAME, path: resolved }
						: { path: resolved }
				})
			},
		},
		load: {
			// Rollup 5 never matches filters against virtual modules, so the handler
			// checks the ID itself. Elsewhere, the filter keeps images away from the hook.
			filter: meta.framework === 'rollup' ? {} : { id: new RegExp(`^${VIRTUAL_PREFIX}`, 'v') },
			handler(id) {
				if (!id.startsWith(VIRTUAL_PREFIX)) {
					return
				}

				const identifier = id.slice(VIRTUAL_PREFIX.length)
				const result = aphexExport.getCachedResult(identifier)
				if (result === undefined || typeof result === 'string') {
					throw new Error(
						`unplugin-aphex: missing metadata for "${identifier}". This indicates the plugin's resolveId/load state was lost between hooks.`,
					)
				}

				return `export default ${JSON.stringify(result)}`
			},
		},
		name: PLUGIN_NAME,
		resolveId:
			meta.framework === 'esbuild'
				? undefined
				: {
						filter: {
							id: aphexExport.identifierPattern,
						},
						handler: resolvePhoto,
					},
		// Production-only: dev's `pathsSeen` is incomplete (depends on which
		// routes the user actually visits), so pruning there would delete
		// cache entries for unvisited pages.
		async writeBundle() {
			await aphexExport.pruneCache()
		},
	}
}

export const unplugin = /* #__PURE__ */ createUnplugin(unpluginFactory)

// Ugly but adheres to: https://unplugin.unjs.io/guide/plugin-conventions.html
/** @alias unplugin */
export default unplugin

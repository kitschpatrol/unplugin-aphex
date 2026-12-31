/**
 * This entry file is for Astro integration.
 *
 * Astro is not an official unplugin target, but it builds with Vite, so this
 * integration registers the Vite plugin.
 *
 * @module
 */

import type { AstroIntegration } from 'astro'
import type { Options } from './core/options.ts'
import vite from './vite.ts'

/**
 * Astro integration
 *
 * @example
 * 	// astro.config.ts
 * 	import aphex from '@kitschpatrol/unplugin-aphex/astro'
 *
 * 	export default defineConfig({
 * 		integrations: [aphex()],
 * 	})
 */
export default function aphex(options?: Options): AstroIntegration {
	return {
		hooks: {
			'astro:config:setup'({ updateConfig }) {
				updateConfig({ vite: { plugins: [vite(options)] } })
			},
		},
		name: '@kitschpatrol/unplugin-aphex',
	}
}

export { aphex as 'module.exports' }

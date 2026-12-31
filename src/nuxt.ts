/**
 * This entry file is for Nuxt module.
 *
 * @module
 */

import { addVitePlugin, addWebpackPlugin, defineNuxtModule } from '@nuxt/kit'
import type { Options } from './core/options.ts'
import vite from './vite.ts'
import webpack from './webpack.ts'

/**
 * Nuxt module
 *
 * @example
 * 	// nuxt.config.ts
 * 	export default defineNuxtConfig({
 * 		modules: ['@kitschpatrol/unplugin-aphex/nuxt'],
 * 	})
 */
const nuxtModule = /* #__PURE__ */ defineNuxtModule<Options>({
	meta: {
		configKey: 'aphex',
		name: '@kitschpatrol/unplugin-aphex',
	},
	setup(options) {
		addVitePlugin(() => vite(options))
		addWebpackPlugin(() => webpack(options))
	},
})

export default nuxtModule

/**
 * This entry file is for webpack plugin.
 *
 * @module
 */

import { createWebpackPlugin } from 'unplugin'
import { unpluginFactory } from './index.ts'

// @case-police-ignore webpack

/**
 * Webpack plugin
 *
 * @example
 * 	// webpack.config.js
 * 	import Plugin from '@kitschpatrol/unplugin-aphex/webpack'
 *
 * 	export default {
 * 		plugins: [Plugin()],
 * 	}
 */
const plugin = /* #__PURE__ */ createWebpackPlugin(unpluginFactory)

export default plugin
export { plugin as 'module.exports' }

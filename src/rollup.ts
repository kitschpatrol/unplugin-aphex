/**
 * This entry file is for Rollup plugin.
 *
 * @module
 */

import { createRollupPlugin } from 'unplugin'
import { unpluginFactory } from './index.ts'

/**
 * Rollup plugin
 *
 * @example
 * 	// rollup.config.js
 * 	import Plugin from '@kitschpatrol/unplugin-aphex/rollup'
 *
 * 	export default {
 * 		plugins: [Plugin()],
 * 	}
 */
const plugin = /* #__PURE__ */ createRollupPlugin(unpluginFactory)

export default plugin
export { plugin as 'module.exports' }

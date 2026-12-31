/**
 * This entry file is for Rspack plugin.
 *
 * @module
 */

import { createRspackPlugin } from 'unplugin'
import { unpluginFactory } from './index.ts'

/**
 * Rspack plugin
 *
 * @example
 * 	// rspack.config.js
 * 	import Plugin from '@kitschpatrol/unplugin-aphex/rspack'
 *
 * 	export default {
 * 		plugins: [Plugin()],
 * 	}
 */
const plugin = /* #__PURE__ */ createRspackPlugin(unpluginFactory)

export default plugin
export { plugin as 'module.exports' }

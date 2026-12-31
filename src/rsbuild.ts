/**
 * This entry file is for Rsbuild plugin.
 *
 * @module
 */

import { createRsbuildPlugin } from 'unplugin'
import { unpluginFactory } from './index.ts'

/**
 * Rsbuild plugin
 *
 * @example
 * 	// rsbuild.config.ts
 * 	import Plugin from '@kitschpatrol/unplugin-aphex/rsbuild'
 *
 * 	export default defineConfig({
 * 		plugins: [Plugin()],
 * 	})
 */
const plugin = /* #__PURE__ */ createRsbuildPlugin(unpluginFactory)

export default plugin
export { plugin as 'module.exports' }

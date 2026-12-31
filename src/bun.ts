/**
 * This entry file is for Bun plugin.
 *
 * @module
 */

import type { UnpluginInstance } from 'unplugin'
import { createBunPlugin } from 'unplugin'
import type { Options } from './core/options.ts'
import { unpluginFactory } from './index.ts'

/**
 * Bun plugin
 *
 * @example
 * 	import Plugin from '@kitschpatrol/unplugin-aphex/bun'
 *
 * 	await Bun.build({ plugins: [Plugin()] })
 */
// The inferred type names Bun types that aren't importable from the declaration file
const plugin: UnpluginInstance<Options | undefined>['bun'] =
	/* #__PURE__ */ createBunPlugin(unpluginFactory)

export default plugin
export { plugin as 'module.exports' }

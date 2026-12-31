import { defineConfig } from 'vite'
import Inspect from 'vite-plugin-inspect'
import Mkcert from 'vite-plugin-mkcert'
import Aphex from '../src/vite.ts'

export default defineConfig({
	plugins: [
		Mkcert(),
		Inspect(),
		Aphex({
			cacheMode: 'aggressive',
			interactiveSession: false,
			pruneCacheOnBuild: true,
			verbose: true,
		}),
	],
	server: {
		open: true,
		ws: {
			host: 'localhost',
			protocol: 'wss',
		},
	},
})

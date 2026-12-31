import { eslintConfig } from '@kitschpatrol/eslint-config'

export default eslintConfig(
	{
		html: {
			overrides: {
				'html/no-inline-styles': 'off',
			},
		},
		ts: {
			overrides: {
				// Vite's native config loader and Node.js can't load extensionless imports
				'import/extensions': [
					'error',
					'ignorePackages',
					{
						checkTypeImports: true,
						fix: true,
						pathGroupOverrides: [{ action: 'ignore', pattern: '~aphex/**' }],
					},
				],
				'new-cap': 'off',
			},
		},
		type: 'lib',
	},
	{
		files: ['playground/package.json'],
		rules: {
			'json-package/require-author': 'off',
		},
	},
	{
		files: ['readme.md/*.{js,ts}'],
		rules: {
			'capitalized-comments': 'off',
			'new-cap': 'off',
			'ts/triple-slash-reference': 'off',
		},
	},
)

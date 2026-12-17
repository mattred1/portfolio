import js from '@eslint/js'
import nextPlugin from '@next/eslint-plugin-next'
import react from 'eslint-plugin-react'
import reactHooks from 'eslint-plugin-react-hooks'
import jsxA11y from 'eslint-plugin-jsx-a11y'
import prettier from 'eslint-config-prettier'
import tseslint from 'typescript-eslint'

// eslint-config-next@15 only ships legacy (eslintrc) configs, so this mirrors
// it as a native flat config built from the underlying plugins.
const SOURCE_FILES = ['**/*.{js,jsx,mjs,ts,tsx,mts,cts}']

const eslintConfig = tseslint.config(
  {
    ignores: ['.next/', 'out/', 'node_modules/', 'next-env.d.ts'],
  },
  js.configs.recommended,
  tseslint.configs.recommended,
  {
    files: SOURCE_FILES,
    ...react.configs.flat.recommended,
    settings: { react: { version: 'detect' } },
  },
  { files: SOURCE_FILES, ...react.configs.flat['jsx-runtime'] },
  {
    files: SOURCE_FILES,
    plugins: { 'jsx-a11y': jsxA11y, 'react-hooks': reactHooks },
    rules: {
      ...reactHooks.configs.recommended.rules,
      'react/prop-types': 'off',
      'jsx-a11y/alt-text': 'warn',
      'jsx-a11y/aria-props': 'warn',
      'jsx-a11y/aria-proptypes': 'warn',
      'jsx-a11y/aria-unsupported-elements': 'warn',
      'jsx-a11y/role-has-required-aria-props': 'warn',
      'jsx-a11y/role-supports-aria-props': 'warn',
    },
  },
  nextPlugin.configs['core-web-vitals'],
  prettier,
)

export default eslintConfig

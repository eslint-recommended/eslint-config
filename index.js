// @ts-check

import comments from '@eslint-community/eslint-plugin-eslint-comments/configs'
import js from '@eslint/js'
import { defineConfig } from 'eslint/config'
import jsdoc from 'eslint-plugin-jsdoc'

/**
 * @param {import('./index.d.ts').Options} [options] - Options for file matching.
 * @returns {import('eslint').Linter.Config[]} A flat config array.
 */
export function recommended ({ filesJs = [] } = {}) {
  const jsFiles = ['**/*.{js,mjs,cjs}', '**/*.jsx', ...filesJs]

  return defineConfig([
    {
      name: '@eslint-recommended/eslint-config/base',
      files: jsFiles,
      extends: [
        js.configs.recommended,
        comments.recommended
      ]
    },
    {
      name: '@eslint-recommended/eslint-config/jsdoc',
      files: jsFiles,
      extends: [jsdoc.configs['flat/recommended']]
    },
    {
      name: '@eslint-recommended/eslint-config/jsx',
      files: ['**/*.jsx'],
      languageOptions: { parserOptions: { ecmaFeatures: { jsx: true } } }
    }
  ])
}

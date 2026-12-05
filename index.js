// @ts-check

import comments from '@eslint-community/eslint-plugin-eslint-comments/configs'
import js from '@eslint/js'
import { defineConfig } from 'eslint/config'
import jsdoc from 'eslint-plugin-jsdoc'
import sonarjs from 'eslint-plugin-sonarjs'
import globals from 'globals'

/**
 * @param {object} [options] - Options for file matching and JSX support.
 * @param {string[]} [options.filesJs] - Additional JavaScript file patterns.
 * @param {boolean} [options.jsx] - Whether to include JSX files.
 * @returns {import('eslint').Linter.Config[]} A flat config array.
 */
export function recommended ({ filesJs = [], jsx = true } = {}) {
  const jsFiles = ['**/*.{js,mjs,cjs}', ...(jsx ? ['**/*.jsx'] : []), ...filesJs]

  return defineConfig([
    {
      name: '@eslint-recommended/eslint-config/base',
      files: jsFiles,
      extends: [
        js.configs.recommended,
        comments.recommended,
        sonarjs.configs.recommended
      ],
      languageOptions: {
        ecmaVersion: 'latest',
        globals: { ...globals.node, document: 'readonly', navigator: 'readonly', window: 'readonly' }
      }
    },
    {
      name: '@eslint-recommended/eslint-config/jsdoc',
      files: jsFiles,
      extends: [jsdoc.configs['flat/recommended']]
    },
    ...(jsx ? [{
      name: '@eslint-recommended/eslint-config/jsx',
      files: ['**/*.jsx'],
      languageOptions: { parserOptions: { ecmaFeatures: { jsx: true } } }
    }] : []),
    {
      name: '@eslint-recommended/eslint-config/commonjs',
      files: ['**/*.cjs'],
      languageOptions: { sourceType: 'commonjs' }
    }
  ])
}

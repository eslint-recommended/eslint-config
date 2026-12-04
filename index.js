// @ts-check

import comments from '@eslint-community/eslint-plugin-eslint-comments/configs'
import { defineConfig } from 'eslint/config'
import jsdoc from 'eslint-plugin-jsdoc'
import regexp from 'eslint-plugin-regexp'
import sonarjs from 'eslint-plugin-sonarjs'
import unicorn from 'eslint-plugin-unicorn'
import { neostandard } from 'neostandard'

const jsFiles = ['**/*.{js,mjs,cjs,jsx}']

export const recommended = defineConfig([
  {
    name: '@eslint-recommended/eslint-config/base',
    files: jsFiles,
    extends: [
      ...neostandard(),
      comments.recommended,
      sonarjs.configs.recommended,
      unicorn.configs.recommended,
      regexp.configs['flat/recommended']
    ],
    // Override neostandard's ES2022 setting to allow the latest syntax ESLint supports.
    languageOptions: { ecmaVersion: 'latest' },
    rules: { 'unicorn/no-asterisk-prefix-in-documentation-comments': 'off' }
  },
  {
    name: '@eslint-recommended/eslint-config/jsdoc',
    files: jsFiles,
    extends: [jsdoc.configs['flat/recommended']]
  },
  {
    name: '@eslint-recommended/eslint-config/commonjs',
    files: ['**/*.cjs'],
    languageOptions: { sourceType: 'commonjs' },
    rules: { 'unicorn/prefer-module': 'off' }
  }
])

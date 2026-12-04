// @ts-check

import comments from '@eslint-community/eslint-plugin-eslint-comments/configs'
import { defineConfig } from 'eslint/config'
import jsdoc from 'eslint-plugin-jsdoc'
import regexp from 'eslint-plugin-regexp'
import sonarjs from 'eslint-plugin-sonarjs'
import unicorn from 'eslint-plugin-unicorn'
import { neostandard } from 'neostandard'

export const recommended = defineConfig([
  ...neostandard(),
  comments.recommended,
  unicorn.configs.recommended,
  sonarjs.configs.recommended,
  jsdoc.configs['flat/recommended'],
  regexp.configs['flat/recommended'],
  {
    files: ['**/*.cjs'],
    languageOptions: { sourceType: 'commonjs' },
    rules: { 'unicorn/prefer-module': 'off' }
  },
  {
    languageOptions: { ecmaVersion: 'latest' },
    rules: { 'unicorn/no-asterisk-prefix-in-documentation-comments': 'off' }
  }
])

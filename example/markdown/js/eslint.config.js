import markdown from '@eslint/markdown'
import { recommended } from '../../../index.js'
import { defineConfig } from 'eslint/config'
import globals from 'globals'

export default defineConfig([
  ...recommended(),
  markdown.configs.processor,
  {
    files: ['**/*.md/*.js'],
    languageOptions: { globals: globals.node }
  }
])

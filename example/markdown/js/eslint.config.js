import markdown from '@eslint/markdown'
import { recommended } from '../../../index.js'
import { defineConfig } from 'eslint/config'

export default defineConfig([
  ...recommended(),
  markdown.configs.processor
])

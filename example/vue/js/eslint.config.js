import { recommended } from '../../../index.js'
import { defineConfig } from 'eslint/config'
import vue from 'eslint-plugin-vue'

const vueFiles = ['**/*.vue']

export default defineConfig([
  ...recommended({ filesJs: vueFiles }),
  {
    files: vueFiles,
    extends: [vue.configs['flat/recommended']]
  }
])

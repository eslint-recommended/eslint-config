import { recommended } from '../../index.js'
import html from 'eslint-plugin-html'
import globals from 'globals'

const htmlFiles = ['**/*.html']

export default [
  ...recommended({ filesJs: htmlFiles }),
  {
    files: htmlFiles,
    plugins: { html },
    languageOptions: { globals: globals.browser }
  }
]

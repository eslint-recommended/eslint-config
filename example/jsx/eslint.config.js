import globals from 'globals'
import { recommended } from '../../index.js'

export default [
  ...recommended({ jsx: true }),
  { files: ['**/*.jsx'], languageOptions: { globals: globals.browser } }
]

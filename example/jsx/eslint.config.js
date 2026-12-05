import globals from 'globals'
import { recommended } from '../../index.js'

export default [
  ...recommended(),
  { files: ['**/*.jsx'], languageOptions: { globals: globals.browser } }
]

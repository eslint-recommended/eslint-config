import globals from 'globals'
import { recommended } from '../../index.js'

export default [
  ...recommended(),
  { languageOptions: { globals: globals.node } }
]

import { neostandard } from 'neostandard'
import { recommended } from '../../index.js'

export default [
  ...recommended(),
  ...neostandard(),
  {
    files: ['**/*.{js,mjs,cjs,jsx}'],
    languageOptions: { ecmaVersion: 'latest' }
  },
  {
    files: ['**/*.cjs'],
    languageOptions: { sourceType: 'commonjs' }
  }
]

import { recommended } from '../../index.js'
import html from 'eslint-plugin-html'

const htmlFiles = ['**/*.html']

export default [
  ...recommended({ filesJs: htmlFiles }),
  {
    files: htmlFiles,
    plugins: { html }
  }
]

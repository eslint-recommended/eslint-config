import { neostandard } from 'neostandard'
import { recommended } from '../../index.js'

export default [
  ...recommended(),
  ...neostandard()
]

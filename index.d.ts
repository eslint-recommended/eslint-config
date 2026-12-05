import type { Linter } from 'eslint'

export interface Options {
  /** Additional JavaScript file patterns. */
  filesJs?: string[]
}

export function recommended(options?: Options): Linter.Config[]

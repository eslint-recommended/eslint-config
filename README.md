**English** | [日本語](README.ja.md)

[![npm version](https://img.shields.io/npm/v/@eslint-recommended/eslint-config)](https://www.npmjs.com/package/@eslint-recommended/eslint-config)
[![lint](https://github.com/eslint-recommended/eslint-config/actions/workflows/lint.yml/badge.svg)](https://github.com/eslint-recommended/eslint-config/actions/workflows/lint.yml)
[![ESLint Recommended](https://img.shields.io/badge/eslint-recommended-%234B32C3)](https://github.com/eslint-recommended)

# @eslint-recommended/eslint-config

Recommended ESLint Flat Config for JavaScript

## ✨ Concept

- Uses ESLint's [recommended rules](https://eslint.org/docs/latest/use/configure/configuration-files#use-predefined-configurations) to catch common JavaScript errors.
- Supports the latest JavaScript syntax available in ESLint.
- Includes only general-purpose plugins in the shared preset.
- Applies each plugin's recommended settings for code quality and documentation comments.

## ✅ Requirements

- [Node.js](https://nodejs.org/en) `^22.22.2 || >=24.15.0`
- [ESLint](https://eslint.org/) `^10.4.0`

## ⬇️ Installation

**[npm](https://docs.npmjs.com/)**

```sh
npm i -D eslint@^10.4.0 @eslint-recommended/eslint-config
```

**[Yarn](https://yarnpkg.com/)**

```sh
yarn add -D eslint@^10.4.0 @eslint-recommended/eslint-config
```

**[pnpm](https://pnpm.io/)**

```sh
pnpm add -D eslint@^10.4.0 @eslint-recommended/eslint-config
```

## ⚙️ Configuration files

Choose the format of your ESLint configuration file. See the [ESLint configuration file guide](https://eslint.org/docs/latest/use/configure/configuration-files) for the available formats.

### JavaScript configuration

#### ES modules

Use `eslint.config.mjs` or `eslint.config.js` in a package with `"type": "module"`.

```javascript
import { recommended } from '@eslint-recommended/eslint-config'

export default recommended()
```

#### CommonJS

Use `eslint.config.cjs` or `eslint.config.js` in a package that uses CommonJS.

```javascript
const { recommended } = require('@eslint-recommended/eslint-config')

module.exports = recommended()
```

## 📖 Usage

Run ESLint from your project root.

```sh
npx eslint .
```

With Yarn Plug'n'Play, run `yarn eslint . --ignore-pattern '.pnp.*'` to skip Yarn's generated loader files.

By default, the preset lints `.js`, `.mjs`, `.cjs`, and `.jsx` files.

Set ESLint's [`languageOptions.globals`](https://eslint.org/docs/latest/use/configure/language-options#predefined-global-variables) if your code uses runtime globals such as `console` or `process`.

To run ESLint as an npm script, add a `lint` entry to `scripts` in `package.json`.

```json
{
  "scripts": {
    "lint": "eslint ."
  }
}
```

Run the script from your project root.

```sh
npm run lint
```

## ⚙️ Options and customization

By default, `recommended()` lints `.js`, `.mjs`, `.cjs`, and `.jsx` files. Use the options below to add file patterns.

### `filesJs`

Adds glob patterns for files that should receive JavaScript and JSDoc rules.

| Type | Default |
| --- | --- |
| `string[]` | `[]` |

See the configuration examples for [HTML](example/html/eslint.config.js) and [Vue with JavaScript](example/vue/js/eslint.config.js).

### Override rules and ignore files

Add a config entry after `recommended()` to enable additional rules, disable existing rules, or change their severity or options. Use `globalIgnores()` for generated directories.

```javascript
import { globalIgnores } from 'eslint/config'
import { recommended } from '@eslint-recommended/eslint-config'

export default [
  globalIgnores(['dist/']),
  ...recommended(),
  {
    rules: {
      'no-console': 'warn',
      'no-empty': ['error', { allowEmptyCatch: true }]
    }
  }
]
```

### Apply the config to specific files

Use `files` with `extends` to restrict the preset to files that match your glob patterns. The example below applies it under `src/`. See the [ESLint guide to combining config arrays](https://eslint.org/docs/latest/use/configure/combine-configs#apply-a-config-array) for details.

```javascript
import { defineConfig } from 'eslint/config'
import { recommended } from '@eslint-recommended/eslint-config'

export default defineConfig([
  {
    files: ['src/**'],
    extends: recommended()
  }
])
```

### Combine with other configs

Add other shared configs to the same Flat Config array as `recommended()`. Later entries take precedence when settings conflict.

#### neostandard

To use [neostandard](https://github.com/neostandard/neostandard), run `npm i -D neostandard` and apply it after `recommended()`.

```javascript
import { recommended } from '@eslint-recommended/eslint-config'
import { neostandard } from 'neostandard'

export default [
  ...recommended(),
  ...neostandard()
]
```

Append these settings as needed.

- For syntax newer than ES2022, set `languageOptions.ecmaVersion` to `'latest'` for the relevant files.
- For CommonJS, set `languageOptions.sourceType` to `'commonjs'` for `.cjs` files.

## 📂 Examples

- [JavaScript](example/js/)
- [JSX](example/jsx/)
- [JavaScript in HTML](example/html/)
- [JavaScript code blocks in Markdown](example/markdown/js/)
- [Vue with JavaScript](example/vue/js/)
- [neostandard](example/neostandard/)

Install the repository's development dependencies and run an example from the repository root.

```sh
npm ci
npx eslint example/js
npx eslint example/jsx
npx eslint example/html
npx eslint example/markdown/js
npx eslint example/vue/js
npx eslint example/neostandard
```

## 🧩 Included configs and plugins

- [@eslint/js](https://github.com/eslint/eslint/tree/main/packages/js) — ESLint's recommended rules for JavaScript.
- [@eslint-community/eslint-plugin-eslint-comments](https://github.com/eslint-community/eslint-plugin-eslint-comments) — ESLint directive comment checks.
- [eslint-plugin-jsdoc](https://github.com/gajus/eslint-plugin-jsdoc) — JSDoc checks for JavaScript.

## 🧑‍💻 Development

See the [Contributing Guide](CONTRIBUTING.md) for environment setup, checks, and documentation updates.

## 🏷️ Badge

Use this badge to show that your project uses ESLint Recommended.

[![ESLint Recommended](https://img.shields.io/badge/eslint-recommended-%234B32C3)](https://github.com/eslint-recommended)

Markdown:

```md
[![ESLint Recommended](https://img.shields.io/badge/eslint-recommended-%234B32C3)](https://github.com/eslint-recommended)
```

HTML:

```html
<a href="https://github.com/eslint-recommended"><img src="https://img.shields.io/badge/eslint-recommended-%234B32C3" alt="ESLint Recommended"></a>
```

## 🔗 Related packages

- [@eslint-recommended/eslint-config-typescript](https://www.npmjs.com/package/@eslint-recommended/eslint-config-typescript)

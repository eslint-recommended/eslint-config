**English** | [日本語](README.ja.md)

[![npm version](https://img.shields.io/npm/v/@eslint-recommended/eslint-config)](https://www.npmjs.com/package/@eslint-recommended/eslint-config)
[![lint](https://github.com/eslint-recommended/eslint-config/actions/workflows/lint.yml/badge.svg)](https://github.com/eslint-recommended/eslint-config/actions/workflows/lint.yml)
[![ESLint Recommended](https://img.shields.io/badge/eslint-recommended-%234B32C3)](https://github.com/eslint-recommended)

# @eslint-recommended/eslint-config

Recommended ESLint Flat Config for JavaScript

## ✨ Concept

- Uses ESLint's [recommended rules](https://eslint.org/docs/latest/use/configure/configuration-files#use-predefined-configurations) to catch common JavaScript errors.
- Leaves formatting choices such as semicolons and quotes to each project.
- Applies each plugin's recommended settings for code quality and documentation comments.
- Includes only general-purpose plugins in the shared preset.
- Supports the latest JavaScript syntax available in ESLint.

## ✅ Requirements

- Node.js `^22.22.2 || >=24.15.0`
- ESLint `^10.4.0`

## ⬇️ Installation

**npm**

```sh
npm i -D @eslint-recommended/eslint-config
```

**Yarn**

```sh
yarn add -D @eslint-recommended/eslint-config
```

**pnpm**

```sh
pnpm add -D @eslint-recommended/eslint-config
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

By default, the preset lints `.js`, `.mjs`, `.cjs`, and `.jsx` files.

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

Pass options to `recommended()` to configure which files and syntax to lint.

### `jsx`

Enables linting for `.jsx` files.

| Type | Default |
| --- | --- |
| `boolean` | `true` |

See the [JSX configuration example](example/jsx/eslint.config.js).

### `filesJs`

Adds glob patterns for files that should receive JavaScript and JSDoc rules.

| Type | Default |
| --- | --- |
| `string[]` | `[]` |

See the [HTML configuration example](example/html/eslint.config.js) for how to lint JavaScript inside `.html` files.

### Override rules and ignore files

Append your own flat config entries to adjust rule severities. Use `globalIgnores()` for generated directories.

```javascript
import { globalIgnores } from 'eslint/config'
import { recommended } from '@eslint-recommended/eslint-config'

export default [
  globalIgnores(['dist/']),
  ...recommended(),
  { rules: { 'no-console': 'warn' } }
]
```

### Apply the config to specific files

Use `files` and `extends` to apply the preset to files under `src/`. See the [ESLint guide to combining config arrays](https://eslint.org/docs/latest/use/configure/combine-configs#apply-a-config-array) for details.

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

#### neostandard

Run `npm i -D neostandard` to add Standard-style rules, then apply neostandard before this preset. This order preserves the preset's JavaScript syntax version and CommonJS settings.

```javascript
import { recommended } from '@eslint-recommended/eslint-config'
import { neostandard } from 'neostandard'

export default [
  ...neostandard(),
  ...recommended()
]
```

#### Unicorn

Run `npm i -D eslint-plugin-unicorn` and apply its recommended config to the files you want to lint. Disable the asterisk-prefix rule to avoid conflicting with JSDoc formatting.

```javascript
import { recommended } from '@eslint-recommended/eslint-config'
import { defineConfig } from 'eslint/config'
import unicorn from 'eslint-plugin-unicorn'

export default defineConfig([
  ...recommended(),
  {
    files: ['**/*.{js,mjs,cjs,jsx}'],
    extends: [unicorn.configs.recommended],
    rules: {
      'unicorn/no-asterisk-prefix-in-documentation-comments': 'off'
    }
  }
])
```

#### SonarJS

Run `npm i -D eslint-plugin-sonarjs` and apply its recommended config to files where you want additional checks for potential bugs and code complexity.

```javascript
import { recommended } from '@eslint-recommended/eslint-config'
import { defineConfig } from 'eslint/config'
import sonarjs from 'eslint-plugin-sonarjs'

export default defineConfig([
  ...recommended(),
  {
    files: ['**/*.{js,mjs,cjs,jsx}'],
    extends: [sonarjs.configs.recommended]
  }
])
```

## 📂 Examples

- [JavaScript](example/js/)
- [JSX](example/jsx/)
- [JavaScript in HTML](example/html/)
- [JavaScript code blocks in Markdown](example/markdown/js/)
- [Vue with JavaScript](example/vue/js/)

Install the repository's development dependencies and run an example from the repository root.

```sh
npm ci
npx eslint example/js
npx eslint example/jsx
npx eslint example/html
npx eslint example/markdown/js
npx eslint example/vue/js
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

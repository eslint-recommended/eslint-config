[![npm version](https://badge.fury.io/js/%40eslint-recommended%2Feslint-config.svg)](https://badge.fury.io/js/%40eslint-recommended%2Feslint-config)
[![lint](https://github.com/eslint-recommended/eslint-config/actions/workflows/lint.yml/badge.svg)](https://github.com/eslint-recommended/eslint-config/actions/workflows/lint.yml)
[![ESLint Recommended](https://img.shields.io/badge/eslint-recommended-%234B32C3)](https://github.com/eslint-recommended)

# @eslint-recommended/eslint-config

Recommended ESLint Flat Config for JavaScript

Use this preset for JavaScript-only projects. For TypeScript or mixed JavaScript/TypeScript projects, use [`@eslint-recommended/eslint-config-typescript`](https://www.npmjs.com/package/@eslint-recommended/eslint-config-typescript).

## ✨ Concept

- Uses [neostandard](https://github.com/neostandard/neostandard) for consistent JavaScript style.
- Adds recommended plugin rules for code quality and documentation comments.
- Uses the latest JavaScript syntax supported by ESLint.

## ✅ Requirements

- Node.js `^22.22.2 || >=24.15.0`
- ESLint `^10.4.0`

TypeScript is installed transitively by npm for lint plugins such as SonarJS. Your project only needs to declare ESLint and this preset.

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

Choose a format for your [ESLint Flat Config](https://eslint.org/docs/latest/use/configure/configuration-files).

### ES modules

Use `eslint.config.mjs` or `eslint.config.js` in a package with `"type": "module"`.

```js
import { recommended } from '@eslint-recommended/eslint-config'

export default recommended()
```

### CommonJS

Use `eslint.config.cjs`.

```js
const { recommended } = require('@eslint-recommended/eslint-config')

module.exports = recommended()
```

## 📖 Usage

The preset covers `.js`, `.mjs`, `.cjs`, and `.jsx` files.

Run ESLint from your project root.

```sh
npx eslint .
```

## ⚙️ Customization

Spread the array returned by `recommended()` into your config and append project-specific rules. Use `globalIgnores()` for generated directories.

```js
import { recommended } from '@eslint-recommended/eslint-config'
import { globalIgnores } from 'eslint/config'

export default [
  globalIgnores(['dist/']),
  ...recommended(),
  { rules: { 'no-console': 'warn' } }
]
```

### Options

- `filesJs` (`string[]`, default `[]`). Additional paths for JavaScript and JSDoc rules.
- `jsx` (`boolean`, default `true`). Include `.jsx` files.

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

- [neostandard](https://github.com/neostandard/neostandard) — Base rules and code style.
- [@eslint-community/eslint-plugin-eslint-comments](https://github.com/eslint-community/eslint-plugin-eslint-comments) — ESLint directive comment checks.
- [eslint-plugin-jsdoc](https://github.com/gajus/eslint-plugin-jsdoc) — JSDoc checks for JavaScript.
- [eslint-plugin-sonarjs](https://github.com/SonarSource/SonarJS) — Checks for potential bugs and code complexity.
- [eslint-plugin-unicorn](https://github.com/sindresorhus/eslint-plugin-unicorn) — Additional best-practice rules.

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

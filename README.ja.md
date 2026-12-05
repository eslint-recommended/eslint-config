[English](README.md) | **日本語**

[![npm version](https://img.shields.io/npm/v/@eslint-recommended/eslint-config)](https://www.npmjs.com/package/@eslint-recommended/eslint-config)
[![lint](https://github.com/eslint-recommended/eslint-config/actions/workflows/lint.yml/badge.svg)](https://github.com/eslint-recommended/eslint-config/actions/workflows/lint.yml)
[![ESLint Recommended](https://img.shields.io/badge/eslint-recommended-%234B32C3)](https://github.com/eslint-recommended)

# @eslint-recommended/eslint-config

JavaScript向けの推奨 ESLint Flat Config

## ✨ コンセプト

- ESLint公式の[推奨ルール](https://eslint.org/docs/latest/use/configure/configuration-files#use-predefined-configurations)でJavaScriptのよくあるミスを検出します。
- ESLintが対応する最新のJavaScript構文を使えます。
- 共有プリセットには、ライブラリやフレームワークを問わず使える汎用プラグインだけを含めます。
- 各プラグインの推奨設定を使って、コード品質とドキュメントコメントを検査します。

## ✅ 動作要件

- [Node.js](https://nodejs.org/en) `^22.22.2 || >=24.15.0`
- [ESLint](https://eslint.org/) `^10.4.0`

## ⬇️ インストール

**[npm](https://docs.npmjs.com/)**

```sh
npm i -D @eslint-recommended/eslint-config
```

**[Yarn](https://yarnpkg.com/)**

```sh
yarn add -D @eslint-recommended/eslint-config
```

**[pnpm](https://pnpm.io/)**

```sh
pnpm add -D @eslint-recommended/eslint-config
```

## ⚙️ 設定ファイル

プロジェクトに合ったESLint設定ファイルの形式を選びます。対応する形式は[ESLintの設定ファイルガイド](https://eslint.org/docs/latest/use/configure/configuration-files)を参照してください。

### JavaScript形式の設定ファイル

#### ES modules

`eslint.config.mjs` を使用します。`package.json` に `"type": "module"` がある場合は、`eslint.config.js` も使えます。

```javascript
import { recommended } from '@eslint-recommended/eslint-config'

export default recommended()
```

#### CommonJS

`eslint.config.cjs` を使用します。CommonJSを使うパッケージでは、`eslint.config.js` も使えます。

```javascript
const { recommended } = require('@eslint-recommended/eslint-config')

module.exports = recommended()
```

## 📖 使い方

プロジェクトのルートでESLintを実行します。

```sh
npx eslint .
```

既定で `.js`、`.mjs`、`.cjs`、`.jsx` がlintの対象になります。

npmスクリプトとしてESLintを実行する場合は、`package.json` の `scripts` に `lint` を追加します。

```json
{
  "scripts": {
    "lint": "eslint ."
  }
}
```

プロジェクトのルートでスクリプトを実行します。

```sh
npm run lint
```

## ⚙️ オプションとカスタマイズ

`recommended()` は既定で `.js`・`.mjs`・`.cjs`・`.jsx` をlintの対象にします。以下のオプションで対象ファイルのパターンを追加できます。

### `filesJs`

JavaScriptとJSDocのルールを適用するファイルのグロブパターンを追加します。

| 型 | 既定値 |
| --- | --- |
| `string[]` | `[]` |

設定例は、[HTML](example/html/eslint.config.js)と[Vue（JavaScript）](example/vue/js/eslint.config.js)を参照してください。

### ルールの上書きとファイルの除外

ルールの追加や、既存ルールの有効・無効、重大度、オプションの変更は、`recommended()` の後に設定を追加して行います。生成先のディレクトリは `globalIgnores()` で除外できます。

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

### 設定を特定のファイルに適用する

`files` と `extends` を使うと、プリセットの適用範囲をグロブパターンで絞れます。以下の例では、`src/` 配下の対象ファイルに適用します。詳しくは[ESLintの設定配列を組み合わせるガイド](https://eslint.org/docs/latest/use/configure/combine-configs#apply-a-config-array)を参照してください。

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

### 実行環境のグローバル変数を設定する

`process` や `window` など実行環境固有のグローバル変数を使う場合は、対象ファイルに `languageOptions.globals` を設定します。[ESLintの定義済みグローバル変数のガイド](https://eslint.org/docs/latest/use/configure/language-options#predefined-global-variables)を参照してください。

### 他の設定と併用する

他の共有設定は、`recommended()` が返す設定と同じ Flat Config の配列に追加できます。設定が競合する場合は、後に置いた方が優先されます。

#### neostandard

[neostandard](https://github.com/neostandard/neostandard)を使うには、`npm i -D neostandard` でインストールし、`recommended()` の後に適用します。

```javascript
import { recommended } from '@eslint-recommended/eslint-config'
import { neostandard } from 'neostandard'

export default [
  ...recommended(),
  ...neostandard()
]
```

##### 新しい構文を使う

neostandard 0.14.1は構文バージョンをES2022に設定します。より新しい構文を使う場合は、次の設定を配列の末尾に追加します。

```javascript
{
  files: ['**/*.{js,mjs,cjs,jsx}'],
  languageOptions: { ecmaVersion: 'latest' }
}
```

##### CommonJSファイルを扱う

neostandardは対象ファイルをESモジュールとして扱います。`.cjs` をCommonJSとして解析するには、次の設定を配列の末尾に追加します。

```javascript
{
  files: ['**/*.cjs'],
  languageOptions: { sourceType: 'commonjs' }
}
```

## 📂 サンプル

- [JavaScript](example/js/)
- [JSX](example/jsx/)
- [HTML内のJavaScript](example/html/)
- [Markdown内のJavaScriptコードブロック](example/markdown/js/)
- [Vue（JavaScript）](example/vue/js/)
- [neostandard](example/neostandard/)

開発依存をインストールし、リポジトリのルートでサンプルを実行します。

```sh
npm ci
npx eslint example/js
npx eslint example/jsx
npx eslint example/html
npx eslint example/markdown/js
npx eslint example/vue/js
npx eslint example/neostandard
```

## 🧩 使用している設定とプラグイン

- [@eslint/js](https://github.com/eslint/eslint/tree/main/packages/js) — ESLint公式のJavaScript向け推奨ルール
- [@eslint-community/eslint-plugin-eslint-comments](https://github.com/eslint-community/eslint-plugin-eslint-comments) — ESLintの設定ディレクティブを含むコメントの検査
- [eslint-plugin-jsdoc](https://github.com/gajus/eslint-plugin-jsdoc) — JavaScriptのJSDoc検査

## 🧑‍💻 開発

開発環境のセットアップ、検証、ドキュメントの更新方法は、[コントリビューションガイド](CONTRIBUTING.ja.md)を参照してください。

## 🏷️ バッジ

このバッジで、プロジェクトがESLint Recommendedを使っていることを示せます。

[![ESLint Recommended](https://img.shields.io/badge/eslint-recommended-%234B32C3)](https://github.com/eslint-recommended)

**Markdown形式**

```md
[![ESLint Recommended](https://img.shields.io/badge/eslint-recommended-%234B32C3)](https://github.com/eslint-recommended)
```

**HTML形式**

```html
<a href="https://github.com/eslint-recommended"><img src="https://img.shields.io/badge/eslint-recommended-%234B32C3" alt="ESLint Recommended"></a>
```

## 🔗 関連パッケージ

- [@eslint-recommended/eslint-config-typescript](https://www.npmjs.com/package/@eslint-recommended/eslint-config-typescript)

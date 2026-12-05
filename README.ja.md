[English](README.md) | **日本語**

[![npm version](https://img.shields.io/npm/v/@eslint-recommended/eslint-config)](https://www.npmjs.com/package/@eslint-recommended/eslint-config)
[![lint](https://github.com/eslint-recommended/eslint-config/actions/workflows/lint.yml/badge.svg)](https://github.com/eslint-recommended/eslint-config/actions/workflows/lint.yml)
[![ESLint Recommended](https://img.shields.io/badge/eslint-recommended-%234B32C3)](https://github.com/eslint-recommended)

# @eslint-recommended/eslint-config

JavaScript向けの推奨 ESLint Flat Config

## ✨ コンセプト

- ESLint公式の[推奨ルール](https://eslint.org/docs/latest/use/configure/configuration-files#use-predefined-configurations)でJavaScriptのよくあるミスを検出します。
- セミコロンやクォートなどの書式は、プロジェクトの設定に委ねます。
- 各プラグインの推奨設定を使って、コード品質とドキュメントコメントを検査します。
- 共有プリセットには、ライブラリやフレームワークを問わず使える汎用プラグインだけを含めます。
- ESLintが対応する最新のJavaScript構文を使えます。

## ✅ 動作要件

- Node.js `^22.22.2 || >=24.15.0`
- ESLint `^10.4.0`

## ⬇️ インストール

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

`recommended()` のオプションで、lintの対象となるファイルと構文を指定できます。

### `jsx`

`.jsx` ファイルをlintの対象にします。

| 型 | 既定値 |
| --- | --- |
| `boolean` | `true` |

[JSXの設定例](example/jsx/eslint.config.js)を参照してください。

### `filesJs`

JavaScriptとJSDocのルールを適用するファイルのグロブパターンを追加します。

| 型 | 既定値 |
| --- | --- |
| `string[]` | `[]` |

`.html` ファイル内のJavaScriptをlintする方法は、[HTMLの設定例](example/html/eslint.config.js)を参照してください。

### ルールの上書きとファイルの除外

ルールの重大度を変更するには、Flat Configの配列に独自の設定を追加します。生成先のディレクトリは `globalIgnores()` で除外できます。

```javascript
import { globalIgnores } from 'eslint/config'
import { recommended } from '@eslint-recommended/eslint-config'

export default [
  globalIgnores(['dist/']),
  ...recommended(),
  { rules: { 'no-console': 'warn' } }
]
```

### 設定を特定のファイルに適用する

`files` と `extends` を使うと、プリセットを `src/` 配下のファイルに適用できます。詳しくは[ESLintの設定配列を組み合わせるガイド](https://eslint.org/docs/latest/use/configure/combine-configs#apply-a-config-array)を参照してください。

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

### 他の設定と併用する

#### neostandard

Standard系の書式とルールを使うには、`npm i -D neostandard` でインストールし、この共有設定より先に適用します。この順序で、共有設定のJavaScript構文バージョンとCommonJSの設定を維持できます。

```javascript
import { recommended } from '@eslint-recommended/eslint-config'
import { neostandard } from 'neostandard'

export default [
  ...neostandard(),
  ...recommended()
]
```

#### Unicorn

`npm i -D eslint-plugin-unicorn` でインストールし、対象ファイルに推奨設定を追加します。JSDocの整形と競合するアスタリスクのルールを無効にします。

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

`npm i -D eslint-plugin-sonarjs` でインストールし、バグの可能性やコードの複雑さを検査したいファイルにSonarJSの推奨設定を追加します。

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

## 📂 サンプル

- [JavaScript](example/js/)
- [JSX](example/jsx/)
- [HTML内のJavaScript](example/html/)
- [Markdown内のJavaScriptコードブロック](example/markdown/js/)
- [Vue（JavaScript）](example/vue/js/)

開発依存をインストールし、リポジトリのルートでサンプルを実行します。

```sh
npm ci
npx eslint example/js
npx eslint example/jsx
npx eslint example/html
npx eslint example/markdown/js
npx eslint example/vue/js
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

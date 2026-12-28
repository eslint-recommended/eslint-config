[English](CONTRIBUTING.md) | **日本語**

# コントリビューションガイド

## 🧑‍💻 開発環境

`.nvmrc` に記載されたNode.jsのバージョンを使用します。[nvm](https://github.com/nvm-sh/nvm)を使う場合は、リポジトリのルートで以下のコマンドを実行します。

```sh
nvm install
nvm use
npm install --global corepack@0.37.0 --ignore-scripts
corepack enable npm
corepack install
npm ci
```

ローカルではCorepackを使い、`package.json` の `packageManager` に固定したバージョンのnpmを実行します。CIでは[setup-npm](https://github.com/munierujp/setup-npm)で同じバージョンをインストールします。

依存パッケージのインストールスクリプトは承認制です。`npm install-scripts ls` で未審査のスクリプトを確認します。公開後の待機期間は1日で、依存バージョンは完全一致で保存します。

## ✅ 検証

リポジトリのルートでlintを実行します。

```sh
npm run lint
```

ESLintで設定の実装と `example/` 配下のファイルを検査します。プルリクエストごとに、[lintワークフロー](.github/workflows/lint.yml)がNode.js 22・24・26で `npm ci` と `npm run lint` を実行します。

個別のサンプルを検査するには、そのディレクトリをESLintに渡します。他の設定例は[READMEのサンプル一覧](README.ja.md#-サンプル)を参照してください。

```sh
npm exec -- eslint example/js
```

### 配布パッケージの内容

公開する設定やパッケージのメタデータを変更した場合は、npmの配布物に含まれるファイルを確認します。

```sh
npm pack --dry-run
```

## 📝 ドキュメントとコントリビューション

インストール手順、使い方、オプションを変更した場合は[README](README.ja.md)を更新してください。動作を示すのに役立つ場合は、実行可能なサンプルを追加または更新します。プルリクエストには、変更内容と実行した検証を記載してください。

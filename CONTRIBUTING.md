**English** | [日本語](CONTRIBUTING.ja.md)

# Contributing Guide

## 🧑‍💻 Development environment

Use the Node.js version in `.nvmrc`. With [nvm](https://github.com/nvm-sh/nvm), run these commands from the repository root.

```sh
nvm install
nvm use
npm install --global corepack@0.37.0 --ignore-scripts
corepack enable npm
corepack install
npm ci
```

Use Corepack locally to run the npm version pinned in the `packageManager` field of `package.json`. CI installs the same version with [setup-npm](https://github.com/munierujp/setup-npm).

The project requires an explicit decision for dependency install scripts. Review pending scripts with `npm install-scripts ls`. The minimum release age is one day, and npm saves exact versions.

## ✅ Checks

Run lint from the repository root.

```sh
npm run lint
```

ESLint checks the configuration implementation and the files under `example/`. The [lint workflow](.github/workflows/lint.yml) runs `npm ci` and `npm run lint` on Node.js 22, 24, and 26 for each pull request.

To check one example in isolation, pass its directory to ESLint. See the [README examples](README.md#-examples) for the other configurations.

```sh
npm exec -- eslint example/js
```

### Package contents

For changes to the published configuration or package metadata, inspect the files that npm would include.

```sh
npm pack --dry-run
```

## 📝 Documentation and contributions

Update the [README](README.md) when installation, usage, or an option changes. Add or update a runnable example when it helps demonstrate the behavior. In your pull request, describe the change and list the checks you ran.

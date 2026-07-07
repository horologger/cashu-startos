# Contributing to cashu-startos

This repository packages [cdk-mintd](https://github.com/cashubtc/cdk) (the Cashu
Development Kit mint daemon) as a StartOS `.s9pk`.

## Prerequisites

- [Node.js](https://nodejs.org/) and npm
- The StartOS SDK (`start-cli`) — see
  <https://docs.start9.com/latest/developer-guide/sdk/installing-the-sdk>

## Build

```bash
npm install        # install dependencies
npm run check      # type-check (tsc --noEmit)
make               # pack both architectures (x86_64 + aarch64)
make x86_64        # pack a single architecture
```

The `.s9pk` files are written to the repository root. A dirty working tree adds a
`-modified` suffix to the version hash; this is informational only.

## Layout

- `startos/manifest/` — package manifest and its i18n strings
- `startos/main.ts` — daemon definition and env-var projection
- `startos/dependencies.ts` — dynamic LND/CLN dependency
- `startos/actions/` — user-facing actions (backend, mnemonic, metadata, URL)
- `startos/init/` — install tasks and reactive watchers
- `startos/fileModels/store.json.ts` — persistent package state

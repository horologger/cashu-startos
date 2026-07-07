<p align="center">
  <img src="icon.png" alt="Cashu Mint Logo" width="21%">
</p>

# Cashu Mint on StartOS

> **Upstream repo:** <https://github.com/cashubtc/cdk>
> **Upstream docs:** <https://docs.cashu.space>
>
> Everything not listed in this document should behave the same as upstream
> cdk-mintd. If a feature, setting, or behavior is not mentioned here, the
> upstream documentation is accurate and fully applicable.

Cashu Mint packages [cdk-mintd](https://github.com/cashubtc/cdk/tree/main/crates/cdk-mintd),
the mint daemon from the Cashu Development Kit. A Cashu mint is a Chaumian ecash
issuer: it takes Lightning deposits and issues blinded, bearer ecash tokens that
are redeemable 1:1 for sats. It speaks the Cashu NUT protocol over a single REST
API that wallet apps connect to directly by URL — there is no browser UI beyond
an optional info page.

---

## Table of Contents

- [Image and Container Runtime](#image-and-container-runtime)
- [Volume and Data Layout](#volume-and-data-layout)
- [Installation and First-Run Flow](#installation-and-first-run-flow)
- [Configuration Management](#configuration-management)
- [Network Access and Interfaces](#network-access-and-interfaces)
- [Actions](#actions)
- [Backups and Restore](#backups-and-restore)
- [Health Checks](#health-checks)
- [Limitations and Differences](#limitations-and-differences)
- [What Is Unchanged from Upstream](#what-is-unchanged-from-upstream)
- [Contributing](#contributing)
- [Quick Reference for AI Consumers](#quick-reference-for-ai-consumers)

---

## Image and Container Runtime

- **Image source:** upstream `docker.io/cashubtc/mintd:latest`, unmodified.
- **Architectures:** `x86_64`, `aarch64`.
- **Entrypoint:** `cdk-mintd --work-dir /data`. The binary runs as root (the
  upstream `debian:trixie-slim` image sets no non-root user), so no ownership
  fix-up is needed for the data volume.
- **Database engine:** SQLite (the upstream default). No Postgres sidecar.

## Volume and Data Layout

| Volume | Mount     | Contents                                                        |
| ------ | --------- | -------------------------------------------------------------- |
| `main` | `/data`   | SQLite database, keyset state, and `store.json` (package state) |

`store.json` persists the package's own state: the selected Lightning backend,
the BIP39 mnemonic, the advertised mint URL, and the public mint metadata.

When a Lightning backend is selected, that backend's `main` volume is mounted
**read-only** into the mint container so it can read the credentials it needs:

- **LND** → `/mnt/lnd` (TLS cert + admin macaroon)
- **Core Lightning** → `/mnt/cln` (RPC socket)

## Installation and First-Run Flow

Two **critical** setup tasks are created on install. The mint will not start
until both are completed:

1. **Lightning Backend** — choose LND or Core Lightning.
2. **Set Mnemonic** — generate a new BIP39 mnemonic or import an existing one.

cdk-mintd does not auto-generate a mnemonic and hard-fails to start without one,
because the mnemonic is the mint's signing key. This package therefore requires
you to supply or generate one before first start.

## Configuration Management

| StartOS-Managed (via actions / env vars)                                  | Upstream-Managed                          |
| ------------------------------------------------------------------------- | ----------------------------------------- |
| Listen host/port, Lightning backend + connection paths, mnemonic, mint URL, mint metadata | Fee/limit tuning, keyset rotation, NUT feature behavior |

All configuration this package exposes is projected into cdk-mintd as
`CDK_MINTD_*` environment variables — there is no config file to edit.

## Network Access and Interfaces

| Interface  | Port | Protocol | Purpose                                          |
| ---------- | ---- | -------- | ------------------------------------------------ |
| `Mint API` | 8085 | HTTP     | The Cashu NUT REST API wallets connect to        |

The interface is presented as a copyable, masked connection URL rather than a
clickable browser link. Paste it into a Cashu wallet app (eNuts, Minibits,
Cashu.me, …) to connect. The optional info page is reachable at the same URL.

## Actions

| Action              | Purpose                                                              | Visibility | Availability | Input                                        | Output                    |
| ------------------- | ------------------------------------------------------------------- | ---------- | ------------ | -------------------------------------------- | ------------------------- |
| `Lightning Backend` | Select the Lightning node (LND or CLN) that backs the mint          | Visible    | Any status   | Backend choice                               | —                         |
| `Set Mnemonic`      | Generate or import the BIP39 mnemonic that signs the mint's ecash   | Visible    | Any status   | Generate (no input) or import a 12/24-word phrase | Masked, copyable mnemonic |
| `Mint Metadata`     | Configure the public identity wallets display                       | Visible    | Any status   | Name, description, icon, contacts, ToS URL   | —                         |
| `Set Mint URL`      | Choose which address is advertised to wallets in `/v1/info`         | Visible    | Any status   | URL from the mint's available addresses      | —                         |

The **Lightning Backend** and **Set Mnemonic** actions double as the critical
install tasks. Both can be re-run later, but changing the backend or mnemonic
after the mint has issued ecash can make that ecash unredeemable — the actions
warn about this.

## Backups and Restore

The `main` volume is included in backups (`sdk.Backups.ofVolumes('main')`). This
is **required, not optional**: the volume holds the mint's database and its
mnemonic. Restoring from backup brings back the full mint, including its signing
key, so previously issued ecash remains redeemable. Log output goes to stdout
(not files) to keep backups small.

## Health Checks

- **Method:** TCP port-listening check on port 8085.
- **Grace period:** 30 seconds.
- **Messages:** "The mint is ready" / "The mint is not ready".

## Limitations and Differences

1. **LND and Core Lightning are the only supported backends.** LNbits,
   fakewallet, LDK-node, and on-chain (BDK) backends are not exposed.
2. **You must supply the mnemonic.** There is no fallback; the mint will not
   start without one.
3. **SQLite only.** No Postgres option.
4. **Fee and mint/melt limits are left at cdk-mintd defaults** and are not yet
   configurable through the StartOS UI. This may be added as a future action.
5. **No remote signatory.** Signing is always local, from the configured
   mnemonic.
6. **The mint URL uses non-local addresses.** If none are available yet (e.g. no
   Tor or clearnet gateway configured), the mint runs without an advertised URL
   until you set one.

## What Is Unchanged from Upstream

- The Cashu NUT protocol and all wallet-facing REST behavior.
- Keyset derivation and ecash signing from the mnemonic.
- The optional info page.
- Everything not explicitly listed under Limitations above.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

---

## Quick Reference for AI Consumers

```yaml
package_id: cashu
upstream_version: cdk-mintd (docker.io/cashubtc/mintd:latest)
image: docker.io/cashubtc/mintd:latest
architectures: [x86_64, aarch64]
volumes:
  main: /data
ports:
  mint: 8085
dependencies:
  - one of: lnd | c-lightning (user-selected, required)
startos_managed_env_vars:
  - CDK_MINTD_LISTEN_HOST
  - CDK_MINTD_LISTEN_PORT
  - CDK_MINTD_MNEMONIC
  - CDK_MINTD_URL
  - CDK_MINTD_LN_BACKEND
  - CDK_MINTD_LND_ADDRESS
  - CDK_MINTD_LND_CERT_FILE
  - CDK_MINTD_LND_MACAROON_FILE
  - CDK_MINTD_CLN_RPC_PATH
  - CDK_MINTD_CLN_BOLT12
  - CDK_MINTD_MINT_NAME
  - CDK_MINTD_MINT_DESCRIPTION
  - CDK_MINTD_MINT_DESCRIPTION_LONG
  - CDK_MINTD_MINT_ICON_URL
  - CDK_MINTD_MINT_MOTD
  - CDK_MINTD_MINT_CONTACT_NOSTR
  - CDK_MINTD_MINT_CONTACT_EMAIL
  - CDK_MINTD_MINT_TOS_URL
  - CDK_MINTD_LOGGING_OUTPUT
actions:
  - set-lightning-backend
  - set-mnemonic
  - set-mint-metadata
  - set-mint-url
```

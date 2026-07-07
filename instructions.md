# Cashu Mint

You've installed Cashu Mint — a self-hosted [Cashu](https://cashu.space) ecash
mint running [cdk-mintd](https://github.com/cashubtc/cdk). A Cashu mint is a
Chaumian ecash issuer: it takes Lightning deposits and hands back private, bearer
ecash tokens that wallet apps can redeem 1:1 for sats.

Before the mint will start you must complete **two one-time setup steps**, both
surfaced as tasks right after install.

## Getting set up

1. **Choose a Lightning backend.** Run the **Lightning Backend** action and pick
   **LND** or **Core Lightning**. That node must already be installed and
   running on your server; the mint connects to it to send and receive
   Lightning payments. The mint will not start until a backend is chosen.

2. **Supply or generate a mnemonic.** Run the **Set Mnemonic** action. Either
   generate a fresh BIP39 mnemonic or import your own.

   > ⚠️ **This mnemonic is your mint's signing key — not just a password.**
   > It is what lets the mint redeem the ecash it issues. If you lose it, or
   > change it after the mint has issued ecash, that ecash becomes permanently
   > unredeemable. When you generate one, **write it down and store it offline.**

Once both tasks are done, the mint starts automatically.

## Using the mint

- Open the **Mint API** interface on the service's dashboard and copy the mint
  URL.
- Paste that URL into any Cashu wallet app — [eNuts](https://enuts.cash),
  [Minibits](https://www.minibits.cash), [Cashu.me](https://cashu.me), and
  others — to connect to your mint.

## Optional configuration

- **Set Mint URL** — choose which of your mint's addresses (Tor, LAN, clearnet)
  is advertised to wallets in the mint's `/v1/info` response.
- **Mint Metadata** — set the public name, description, icon, contact info, and
  terms-of-service URL that wallets display.

## Backups

Keep StartOS backups enabled. The mint's data volume holds its database **and**
your mnemonic — it is bearer-instrument data. Losing it means losing the ability
to redeem ecash this mint has issued.

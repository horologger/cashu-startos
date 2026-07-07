export const short = {
  en_US: 'Your own Cashu ecash mint',
}

export const long = {
  en_US:
    'Cashu Mint runs cdk-mintd, a Chaumian ecash mint backed by your own LND or Core Lightning node. It issues bearer ecash tokens redeemable 1:1 for sats and exposes the Cashu NUT protocol over a single REST API. Point any Cashu wallet app (eNuts, Minibits, Cashu.me) at your mint URL for private, instant payments.',
}

export const alertInstall = {
  en_US:
    'Before this mint will start you must (1) choose LND or Core Lightning as its Lightning backend and (2) supply or generate a BIP39 mnemonic. That mnemonic is the mint\'s signing key: if you lose it or the data volume, you permanently lose the ability to redeem any ecash this mint has issued. Record the mnemonic and keep backups enabled.',
}

export const lndDescription = {
  en_US: 'Backs the mint with your LND node over gRPC.',
}

export const clnDescription = {
  en_US: 'Backs the mint with your Core Lightning node over its RPC socket.',
}

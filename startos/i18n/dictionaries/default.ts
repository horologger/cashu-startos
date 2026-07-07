export const DEFAULT_LANG = 'en_US'

const dict = {
  // main.ts
  'Starting Cashu Mint!': 0,
  'Mint API': 1,
  'The mint is ready': 2,
  'The mint is not ready': 3,

  // interfaces.ts
  'The Cashu mint API that wallet apps connect to by pasting the mint URL': 4,

  // actions/lightningBackend.ts
  'Lightning Backend': 5,
  'The Lightning node that backs this mint — LND or Core Lightning (CLN)': 6,
  LND: 7,
  'Core Lightning': 8,
  'Select the Lightning node that backs this Cashu mint': 9,
  'Changing the Lightning backend after the mint has issued ecash can make outstanding tokens unredeemable. Only change this before the mint is in real use.': 10,

  // actions/setMnemonic.ts
  'Mnemonic Source': 11,
  'Generate a fresh BIP39 mnemonic or import an existing one. This mnemonic is the mint\'s signing key.': 12,
  'Generate a new mnemonic': 13,
  'Import an existing mnemonic': 14,
  'Mnemonic Phrase': 15,
  'A 12- or 24-word BIP39 mnemonic, words separated by single spaces': 16,
  'Set Mnemonic': 17,
  'Supply or generate the BIP39 mnemonic that signs this mint\'s ecash': 18,
  'The mnemonic IS your mint\'s signing key. If you lose it, or change it after the mint has issued ecash, that ecash can never be redeemed. Record it somewhere safe and offline.': 19,
  'Mnemonic Saved': 20,
  'Record this mnemonic somewhere safe and offline. It is the signing key for your mint. If you lose it, ecash issued by this mint can never be redeemed.': 21,
  Mnemonic: 22,

  // actions/mintMetadata.ts
  'Mint Name': 23,
  'The public name wallets display for this mint': 24,
  'Short Description': 25,
  'A one-line description shown to wallets': 26,
  'Long Description': 27,
  'A longer description shown to wallets': 28,
  'Icon URL': 29,
  'A URL to an icon wallets display for this mint': 30,
  'Message of the Day': 31,
  'A short notice wallets may show to users': 32,
  'Nostr Contact': 33,
  'A Nostr public key (npub) users can contact you at': 34,
  'Email Contact': 35,
  'An email address users can contact you at': 36,
  'Terms of Service URL': 37,
  'A URL to your mint\'s terms of service': 38,
  'Mint Metadata': 39,
  'Configure the public identity wallets see for this mint': 40,

  // actions/setMintUrl.ts
  'Mint URL': 41,
  'Set Mint URL': 42,
  'Choose which of this mint\'s addresses wallets are told to connect to. This is embedded in the mint\'s /v1/info response.': 43,

  // init tasks
  'Cashu Mint requires a Lightning backend — choose LND or Core Lightning.': 44,
  'Cashu Mint requires a BIP39 mnemonic — generate a new one or import your own.': 45,
  'The selected mint URL is no longer available. Choose a new one.': 46,
} as const

/**
 * Plumbing. DO NOT EDIT.
 */
export type I18nKey = keyof typeof dict
export type LangDict = Record<(typeof dict)[I18nKey], string>
export default dict

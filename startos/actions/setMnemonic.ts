import { T } from '@start9labs/start-sdk'
import {
  InputSpec,
  Value,
  Variants,
} from '@start9labs/start-sdk/base/lib/actions/input/builder'
import { generateMnemonic, validateMnemonic } from '@scure/bip39'
import { wordlist } from '@scure/bip39/wordlists/english'
import { storeJson } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'

const inputSpec = InputSpec.of({
  method: Value.union({
    name: i18n('Mnemonic Source'),
    description: i18n(
      'Generate a fresh BIP39 mnemonic or import an existing one. This mnemonic is the mint\'s signing key.',
    ),
    default: 'generate',
    variants: Variants.of({
      generate: {
        name: i18n('Generate a new mnemonic'),
        spec: InputSpec.of({}),
      },
      import: {
        name: i18n('Import an existing mnemonic'),
        spec: InputSpec.of({
          phrase: Value.text({
            name: i18n('Mnemonic Phrase'),
            description: i18n(
              'A 12- or 24-word BIP39 mnemonic, words separated by single spaces',
            ),
            default: null,
            required: true,
            masked: true,
            patterns: [
              {
                regex: '^([a-z]+ ){11}[a-z]+$|^([a-z]+ ){23}[a-z]+$',
                description:
                  'Must be 12 or 24 lowercase words separated by single spaces',
              },
            ],
          }),
        }),
      },
    }),
  }),
})

export const setMnemonic = sdk.Action.withInput(
  // id
  'set-mnemonic',

  // metadata
  {
    name: i18n('Set Mnemonic'),
    description: i18n(
      'Supply or generate the BIP39 mnemonic that signs this mint\'s ecash',
    ),
    warning: i18n(
      'The mnemonic IS your mint\'s signing key. If you lose it, or change it after the mint has issued ecash, that ecash can never be redeemed. Record it somewhere safe and offline.',
    ),
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  },

  // form input specification
  inputSpec,

  // optionally pre-fill the input form
  async ({ effects }) => ({}),

  // the execution function
  async ({ effects, input }): Promise<T.ActionResult & { version: '1' }> => {
    let mnemonic: string
    if (input.method.selection === 'generate') {
      mnemonic = generateMnemonic(wordlist, 128)
    } else {
      mnemonic = input.method.value.phrase.trim().replace(/\s+/g, ' ')
      if (!validateMnemonic(mnemonic, wordlist)) {
        throw new Error(
          'Invalid BIP39 mnemonic — check for typos, wrong word count, or a bad checksum.',
        )
      }
    }

    await storeJson.merge(effects, { mnemonic })

    return {
      version: '1',
      title: i18n('Mnemonic Saved'),
      message: i18n(
        'Record this mnemonic somewhere safe and offline. It is the signing key for your mint. If you lose it, ecash issued by this mint can never be redeemed.',
      ),
      result: {
        type: 'single',
        value: mnemonic,
        masked: true,
        copyable: true,
        qr: false,
      },
    }
  },
)

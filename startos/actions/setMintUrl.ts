import { storeJson } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'
import { getMintUrls } from '../utils'

const { InputSpec, Value } = sdk

const inputSpec = InputSpec.of({
  url: Value.dynamicSelect(async ({ effects }) => {
    const urls = await getMintUrls(effects)

    return {
      name: i18n('Mint URL'),
      values: urls.reduce(
        (obj, url) => ({ ...obj, [url]: url }),
        {} as Record<string, string>,
      ),
      default: '',
    }
  }),
})

export const setMintUrl = sdk.Action.withInput(
  // id
  'set-mint-url',

  // metadata
  async ({ effects }) => ({
    name: i18n('Set Mint URL'),
    description: i18n(
      'Choose which of this mint\'s addresses wallets are told to connect to. This is embedded in the mint\'s /v1/info response.',
    ),
    warning: null,
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  }),

  // form input specification
  inputSpec,

  // optionally pre-fill the input form
  async ({ effects }) => ({
    url: (await storeJson.read((s) => s.url).const(effects)) || undefined,
  }),

  // the execution function
  async ({ effects, input }) => {
    await storeJson.merge(effects, { url: input.url })
  },
)

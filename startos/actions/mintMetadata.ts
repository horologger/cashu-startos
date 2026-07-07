import {
  defaultMintDescription,
  defaultMintName,
  storeJson,
} from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'

const { InputSpec, Value } = sdk

const inputSpec = InputSpec.of({
  mintName: Value.text({
    name: i18n('Mint Name'),
    description: i18n('The public name wallets display for this mint'),
    default: defaultMintName,
    required: true,
  }),
  mintDescription: Value.text({
    name: i18n('Short Description'),
    description: i18n('A one-line description shown to wallets'),
    default: defaultMintDescription,
    required: true,
  }),
  mintDescriptionLong: Value.textarea({
    name: i18n('Long Description'),
    description: i18n('A longer description shown to wallets'),
    default: null,
    required: false,
  }),
  mintIconUrl: Value.text({
    name: i18n('Icon URL'),
    description: i18n('A URL to an icon wallets display for this mint'),
    default: null,
    required: false,
  }),
  mintMotd: Value.text({
    name: i18n('Message of the Day'),
    description: i18n('A short notice wallets may show to users'),
    default: null,
    required: false,
  }),
  contactNostr: Value.text({
    name: i18n('Nostr Contact'),
    description: i18n('A Nostr public key (npub) users can contact you at'),
    default: null,
    required: false,
  }),
  contactEmail: Value.text({
    name: i18n('Email Contact'),
    description: i18n('An email address users can contact you at'),
    default: null,
    required: false,
  }),
  tosUrl: Value.text({
    name: i18n('Terms of Service URL'),
    description: i18n('A URL to your mint\'s terms of service'),
    default: null,
    required: false,
  }),
})

export const setMintMetadata = sdk.Action.withInput(
  // id
  'set-mint-metadata',

  // metadata
  {
    name: i18n('Mint Metadata'),
    description: i18n('Configure the public identity wallets see for this mint'),
    warning: null,
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  },

  // form input specification
  inputSpec,

  // optionally pre-fill the input form
  async ({ effects }) => {
    const store = await storeJson.read().const(effects)
    return {
      mintName: store?.mintName ?? defaultMintName,
      mintDescription: store?.mintDescription ?? defaultMintDescription,
      mintDescriptionLong: store?.mintDescriptionLong ?? null,
      mintIconUrl: store?.mintIconUrl ?? null,
      mintMotd: store?.mintMotd ?? null,
      contactNostr: store?.contactNostr ?? null,
      contactEmail: store?.contactEmail ?? null,
      tosUrl: store?.tosUrl ?? null,
    }
  },

  // the execution function
  async ({ effects, input }) => {
    await storeJson.merge(effects, {
      mintName: input.mintName,
      mintDescription: input.mintDescription,
      mintDescriptionLong: input.mintDescriptionLong ?? undefined,
      mintIconUrl: input.mintIconUrl ?? undefined,
      mintMotd: input.mintMotd ?? undefined,
      contactNostr: input.contactNostr ?? undefined,
      contactEmail: input.contactEmail ?? undefined,
      tosUrl: input.tosUrl ?? undefined,
    })
  },
)

import { storeJson } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'

const { InputSpec, Value } = sdk

const inputSpec = InputSpec.of({
  backend: Value.select({
    name: i18n('Lightning Backend'),
    description: i18n(
      'The Lightning node that backs this mint — LND or Core Lightning (CLN)',
    ),
    values: {
      lnd: i18n('LND'),
      cln: i18n('Core Lightning'),
    },
    default: undefined as any,
  }),
})

export const setLnBackend = sdk.Action.withInput(
  // id
  'set-lightning-backend',

  // metadata
  {
    name: i18n('Lightning Backend'),
    description: i18n('Select the Lightning node that backs this Cashu mint'),
    warning: i18n(
      'Changing the Lightning backend after the mint has issued ecash can make outstanding tokens unredeemable. Only change this before the mint is in real use.',
    ),
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  },

  // form input specification
  inputSpec,

  // optionally pre-fill the input form
  async ({ effects }) => {
    const backend = await storeJson.read((s) => s.lnBackend).const(effects)
    if (!backend) return
    return { backend }
  },

  // the execution function
  async ({ effects, input }) => {
    await storeJson.merge(effects, { lnBackend: input.backend })
  },
)

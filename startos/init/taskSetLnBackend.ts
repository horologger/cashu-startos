import { setLnBackend } from '../actions/lightningBackend'
import { i18n } from '../i18n'
import { sdk } from '../sdk'

export const taskSetLnBackend = sdk.setupOnInit(async (effects, kind) => {
  if (kind === 'install') {
    await sdk.action.createOwnTask(effects, setLnBackend, 'critical', {
      reason: i18n(
        'Cashu Mint requires a Lightning backend — choose LND or Core Lightning.',
      ),
    })
  }
})

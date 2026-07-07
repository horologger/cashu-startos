import { setMnemonic } from '../actions/setMnemonic'
import { i18n } from '../i18n'
import { sdk } from '../sdk'

export const taskSetMnemonic = sdk.setupOnInit(async (effects, kind) => {
  if (kind === 'install') {
    await sdk.action.createOwnTask(effects, setMnemonic, 'critical', {
      reason: i18n(
        'Cashu Mint requires a BIP39 mnemonic — generate a new one or import your own.',
      ),
    })
  }
})

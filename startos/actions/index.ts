import { sdk } from '../sdk'
import { setLnBackend } from './lightningBackend'
import { setMintMetadata } from './mintMetadata'
import { setMintUrl } from './setMintUrl'
import { setMnemonic } from './setMnemonic'

export const actions = sdk.Actions.of()
  .addAction(setLnBackend)
  .addAction(setMnemonic)
  .addAction(setMintMetadata)
  .addAction(setMintUrl)

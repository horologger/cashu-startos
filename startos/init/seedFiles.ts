import { storeJson } from '../fileModels/store.json'
import { sdk } from '../sdk'

// Seed store.json on install so its metadata defaults (mint name/description)
// exist from day one. lnBackend and mnemonic remain undefined until the user
// completes the critical setup tasks.
export const seedFiles = sdk.setupOnInit(async (effects, kind) => {
  if (kind !== 'install') return
  await storeJson.merge(effects, {})
})

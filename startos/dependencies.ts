import { storeJson } from './fileModels/store.json'
import { sdk } from './sdk'

export const setDependencies = sdk.setupDependencies(async ({ effects }) => {
  const backend = await storeJson.read((s) => s.lnBackend).const(effects)

  if (backend === 'lnd') {
    return {
      lnd: {
        kind: 'running',
        versionRange: '>=0.20.1-beta:2',
        healthChecks: ['lnd'],
      },
    }
  } else if (backend === 'cln') {
    return {
      'c-lightning': {
        kind: 'running',
        versionRange: '>=25.12.1:8',
        healthChecks: ['lightningd'],
      },
    }
  }

  return {}
})

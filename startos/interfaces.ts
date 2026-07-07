import { i18n } from './i18n'
import { sdk } from './sdk'
import { mintPort } from './utils'

export const setInterfaces = sdk.setupInterfaces(async ({ effects }) => {
  const mintMulti = sdk.MultiHost.of(effects, 'mint')
  const mintOrigin = await mintMulti.bindPort(mintPort, { protocol: 'http' })
  const mint = sdk.createInterface(effects, {
    name: i18n('Mint API'),
    id: 'mint',
    description: i18n(
      'The Cashu mint API that wallet apps connect to by pasting the mint URL',
    ),
    type: 'api',
    masked: true,
    schemeOverride: null,
    username: null,
    path: '',
    query: {},
  })

  const receipt = await mintOrigin.export([mint])

  return [receipt]
})

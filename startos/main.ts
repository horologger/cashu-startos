import { manifest as clnManifest } from 'cln-startos/startos/manifest'
import { manifest as lndManifest } from 'lnd-startos/startos/manifest'
import { storeJson } from './fileModels/store.json'
import { i18n } from './i18n'
import { sdk } from './sdk'
import {
  clnMountpoint,
  lndMountpoint,
  mainMounts,
  mintPort,
  workDir,
} from './utils'

export const main = sdk.setupMain(async ({ effects }) => {
  /**
   * ======================== Setup ========================
   */
  console.info(i18n('Starting Cashu Mint!'))

  const store = await storeJson.read().const(effects)
  if (!store) throw new Error('Store not initialized')

  // Both of these are gated by critical install tasks, so the service should
  // not reach here without them — but guard defensively.
  const { lnBackend, mnemonic } = store
  if (!lnBackend) {
    throw new Error('No Lightning backend selected. Complete setup first.')
  }
  if (!mnemonic) {
    throw new Error('No mnemonic set. Complete setup first.')
  }

  // ========================
  // Environment
  // ========================
  const env: Record<string, string> = {
    // Listen on all interfaces so StartOS can expose the mint (defaults to
    // 127.0.0.1:8091 upstream).
    CDK_MINTD_LISTEN_HOST: '0.0.0.0',
    CDK_MINTD_LISTEN_PORT: String(mintPort),
    // The mint's BIP39 signing key.
    CDK_MINTD_MNEMONIC: mnemonic,
    // Public mint identity.
    CDK_MINTD_MINT_NAME: store.mintName,
    CDK_MINTD_MINT_DESCRIPTION: store.mintDescription,
    // Log to stdout only; StartOS captures it. Keeps rotating log files out of
    // the backed-up `main` volume.
    CDK_MINTD_LOGGING_OUTPUT: 'stdout',
  }

  if (store.url) env.CDK_MINTD_URL = store.url
  if (store.mintDescriptionLong)
    env.CDK_MINTD_MINT_DESCRIPTION_LONG = store.mintDescriptionLong
  if (store.mintIconUrl) env.CDK_MINTD_MINT_ICON_URL = store.mintIconUrl
  if (store.mintMotd) env.CDK_MINTD_MINT_MOTD = store.mintMotd
  if (store.contactNostr) env.CDK_MINTD_MINT_CONTACT_NOSTR = store.contactNostr
  if (store.contactEmail) env.CDK_MINTD_MINT_CONTACT_EMAIL = store.contactEmail
  if (store.tosUrl) env.CDK_MINTD_MINT_TOS_URL = store.tosUrl

  // ========================
  // Lightning backend: mount its volume read-only and point cdk-mintd at it.
  // ========================
  const mounts =
    lnBackend === 'lnd'
      ? mainMounts.mountDependency<typeof lndManifest>({
          dependencyId: 'lnd',
          mountpoint: lndMountpoint,
          readonly: true,
          subpath: null,
          volumeId: 'main',
        })
      : mainMounts.mountDependency<typeof clnManifest>({
          dependencyId: 'c-lightning',
          mountpoint: clnMountpoint,
          readonly: true,
          subpath: null,
          volumeId: 'main',
        })

  if (lnBackend === 'lnd') {
    env.CDK_MINTD_LN_BACKEND = 'lnd'
    // gRPC endpoint, NOT the REST port.
    env.CDK_MINTD_LND_ADDRESS = 'https://lnd.startos:10009'
    env.CDK_MINTD_LND_CERT_FILE = `${lndMountpoint}/tls.cert`
    env.CDK_MINTD_LND_MACAROON_FILE = `${lndMountpoint}/data/chain/bitcoin/mainnet/admin.macaroon`
  } else {
    env.CDK_MINTD_LN_BACKEND = 'cln'
    env.CDK_MINTD_CLN_RPC_PATH = `${clnMountpoint}/bitcoin/lightning-rpc`
    env.CDK_MINTD_CLN_BOLT12 = 'true'
  }

  const mintSub = await sdk.SubContainer.of(
    effects,
    { imageId: 'cdk-mintd' },
    mounts,
    'cashu-sub',
  )

  /**
   * ======================== Daemons ========================
   */
  return sdk.Daemons.of(effects).addDaemon('primary', {
    subcontainer: mintSub,
    exec: { command: ['cdk-mintd', '--work-dir', workDir], env },
    ready: {
      display: i18n('Mint API'),
      gracePeriod: 30_000,
      fn: () =>
        sdk.healthCheck.checkPortListening(effects, mintPort, {
          successMessage: i18n('The mint is ready'),
          errorMessage: i18n('The mint is not ready'),
        }),
    },
    requires: [],
  })
})

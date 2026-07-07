import { T } from '@start9labs/start-sdk'
import { sdk } from './sdk'

// The mint's REST (NUT protocol) API listens here. cdk-mintd defaults to
// 127.0.0.1:8091; we override both host and port via env vars (see main.ts).
export const mintPort = 8085

// cdk-mintd stores its SQLite DB and keyset state under --work-dir.
export const workDir = '/data'

// Read-only mountpoints for the selected Lightning backend's `main` volume.
export const lndMountpoint = '/mnt/lnd'
export const clnMountpoint = '/mnt/cln'

// Mounts the persistent `main` volume as the mint's work directory.
export const mainMounts = sdk.Mounts.of().mountVolume({
  volumeId: 'main',
  mountpoint: workDir,
  readonly: false,
  subpath: null,
  type: 'directory',
})

// All hostnames at which this mint's own interface is reachable, used to
// populate the "Set Mint URL" action and to detect when a chosen URL is gone.
export async function getMintUrls(effects: T.Effects) {
  return sdk.serviceInterface
    .getOwn(effects, 'mint', (i) => i?.addressInfo?.nonLocal.format() || [])
    .const()
}

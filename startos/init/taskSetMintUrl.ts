import { setMintUrl } from '../actions/setMintUrl'
import { storeJson } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'
import { getMintUrls } from '../utils'

// Reactive watcher: default the mint URL to the first available address, and if
// a previously chosen URL disappears, prompt the user (critically) to pick a
// new one. This is not part of the install setup gate — the mint runs with a
// sensible default (or none) and the URL can be changed at any time.
export const taskSetMintUrl = sdk.setupOnInit(async (effects) => {
  const availableUrls = await getMintUrls(effects)
  const url = await storeJson.read((s) => s.url).const(effects)

  if (!url) {
    if (availableUrls.length) {
      await storeJson.merge(
        effects,
        { url: availableUrls[0] },
        { allowWriteAfterConst: true },
      )
    }
  } else if (!availableUrls.includes(url)) {
    await sdk.action.createOwnTask(effects, setMintUrl, 'critical', {
      reason: i18n('The selected mint URL is no longer available. Choose a new one.'),
    })
  }
})

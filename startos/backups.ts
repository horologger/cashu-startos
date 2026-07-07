import { sdk } from './sdk'

// The `main` volume holds the mint's SQLite database, derived keyset state, and
// the store.json that persists the mint's BIP39 mnemonic. This is bearer-
// instrument data: losing it means ecash this mint issued can never be
// redeemed. It MUST be backed up.
export const { createBackup, restoreInit } = sdk.setupBackups(
  async ({ effects }) => sdk.Backups.ofVolumes('main'),
)

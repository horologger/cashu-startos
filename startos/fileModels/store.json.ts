import { FileHelper, z } from '@start9labs/start-sdk'
import { sdk } from '../sdk'

// Defaults are exported so actions can reuse them as input placeholders.
export const defaultMintName = 'My Cashu Mint'
export const defaultMintDescription = 'A Cashu ecash mint'

const shape = z.object({
  // Selected Lightning backend. Undefined until the user completes setup;
  // gated by a critical task on install (see init/taskSetLnBackend.ts).
  lnBackend: z.enum(['lnd', 'cln']).optional().catch(undefined),
  // The mint's BIP39 signing seed. Undefined until the user completes setup;
  // gated by a critical task on install (see init/taskSetMnemonic.ts).
  mnemonic: z.string().optional().catch(undefined),
  // The URL wallets are told to reach this mint at (NUT-06 /v1/info).
  url: z.string().catch(''),
  // Public mint metadata (all safe defaults; configurable, not gated).
  mintName: z.string().catch(defaultMintName),
  mintDescription: z.string().catch(defaultMintDescription),
  mintDescriptionLong: z.string().optional().catch(undefined),
  mintIconUrl: z.string().optional().catch(undefined),
  mintMotd: z.string().optional().catch(undefined),
  contactNostr: z.string().optional().catch(undefined),
  contactEmail: z.string().optional().catch(undefined),
  tosUrl: z.string().optional().catch(undefined),
})

export const storeJson = FileHelper.json(
  { base: sdk.volumes.main, subpath: './store.json' },
  shape,
)

export type Store = z.infer<typeof shape>

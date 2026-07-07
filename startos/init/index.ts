import { actions } from '../actions'
import { restoreInit } from '../backups'
import { setDependencies } from '../dependencies'
import { setInterfaces } from '../interfaces'
import { sdk } from '../sdk'
import { versionGraph } from '../versions'
import { seedFiles } from './seedFiles'
import { taskSetLnBackend } from './taskSetLnBackend'
import { taskSetMintUrl } from './taskSetMintUrl'
import { taskSetMnemonic } from './taskSetMnemonic'

export const init = sdk.setupInit(
  restoreInit,
  versionGraph,
  setInterfaces,
  setDependencies,
  actions,
  seedFiles,
  taskSetLnBackend,
  taskSetMnemonic,
  taskSetMintUrl,
)

export const uninit = sdk.setupUninit(versionGraph)

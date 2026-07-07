import { setupManifest } from '@start9labs/start-sdk'
import {
  alertInstall,
  clnDescription,
  lndDescription,
  long,
  short,
} from './i18n'

export const manifest = setupManifest({
  id: 'cashu',
  title: 'Cashu Mint',
  license: 'mit',
  packageRepo: 'https://github.com/horologger/cashu-startos',
  upstreamRepo: 'https://github.com/cashubtc/cdk',
  marketingUrl: 'https://cashu.space',
  donationUrl: null,
  docsUrls: [
    'https://docs.cashu.space',
    'https://github.com/cashubtc/cdk/tree/main/crates/cdk-mintd',
  ],
  description: { short, long },
  volumes: ['main'],
  images: {
    'cdk-mintd': {
      source: { dockerTag: 'docker.io/cashubtc/mintd:latest' },
      arch: ['x86_64', 'aarch64'],
    },
  },
  alerts: {
    install: alertInstall,
    update: null,
    uninstall: null,
    restore: null,
    start: null,
    stop: null,
  },
  dependencies: {
    lnd: {
      description: lndDescription,
      optional: true,
      metadata: {
        title: 'LND',
        icon: 'https://raw.githubusercontent.com/Start9Labs/lnd-startos/refs/heads/next/icon.svg',
      },
    },
    'c-lightning': {
      description: clnDescription,
      optional: true,
      metadata: {
        title: 'Core Lightning',
        icon: 'https://raw.githubusercontent.com/Start9Labs/cln-startos/refs/heads/next/icon.svg',
      },
    },
  },
})

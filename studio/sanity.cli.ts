// /studio/sanity.cli.ts
import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    // use env if present, otherwise fall back to your known IDs
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'zr03einv',
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  },
  // optional: claim a custom host for managed deploys
  // studioHost: 'everythingwillbedestroyed',
})

export const dynamic = 'force-static'

import { MetadataRoute } from 'next'

// Static export has no build-time notion of "when did the content last
// change" — bump this by hand when you make a meaningful content update.
const LAST_MODIFIED = '2026-12-26'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://hideakiito77.github.io/my-site/',
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 1,
    },
  ]
}
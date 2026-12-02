import type { MetadataRoute } from 'next'
import { locales } from '../lib/i18n'
import { apps } from '../lib/links'

// Written once at build time; the site is a static export.
export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()
  return [
    {
      url: 'https://hale.ngo/',
      lastModified,
      changeFrequency: 'weekly',
      priority: 1
    },
    {
      url: 'https://hale.ngo/en/mission/',
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.8
    },
    ...locales.flatMap((locale) =>
      ['', ...apps.map((app) => `${app}/`), 'donate/', 'privacy/'].map((path) => ({
        url: `https://hale.ngo/${locale}/${path}`,
        lastModified,
        changeFrequency: 'weekly' as const,
        priority: path === '' ? 1 : 0.8
      }))
    )
  ]
}

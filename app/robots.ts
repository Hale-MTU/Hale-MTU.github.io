import type { MetadataRoute } from 'next'

// Written once at build time; the site is a static export.
export const dynamic = 'force-static'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/'
    },
    // One robots.txt for the whole domain: the docs and the blog are served under
    // it and write their own sitemaps.
    sitemap: [
      'https://hale.ngo/sitemap.xml',
      'https://hale.ngo/docs/sitemap.xml',
      'https://hale.ngo/blog/sitemap.xml'
    ]
  }
}

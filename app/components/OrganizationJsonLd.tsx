import { siteUrl } from '@/lib/links'

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${siteUrl}/#org`,
  name: 'Hale NGO',
  alternateName: ['Hale MTU', 'Hale MTÜ', 'Hale health apps'],
  legalName: 'Hale MTÜ',
  url: siteUrl,
  logo: {
    '@type': 'ImageObject',
    url: `${siteUrl}/images/hale-mark.png`,
    width: 1024,
    height: 1024
  },
  description:
    'Hale MTÜ is a non-profit association that develops health apps: OpenVitals, OpenWatch and OpenBridge.',
  foundingDate: '2026-09-04',
  founder: {
    '@type': 'Person',
    name: 'Manuel Marcatili',
    jobTitle: 'Founder',
    email: 'manuel@mmarca.tech',
    sameAs: ['https://www.linkedin.com/in/manuel-marcatili/']
  },
  member: {
    '@type': 'Person',
    name: 'Alesia Ivankova',
    jobTitle: 'Founding Marketer',
    sameAs: ['https://www.linkedin.com/in/alesia-ivankova/']
  },
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Vibu tn 5-55',
    addressLocality: 'Tallinn',
    addressRegion: 'Harju maakond',
    postalCode: '10415',
    addressCountry: 'EST'
  },
  email: 'hello@hale.ngo',
  sameAs: [
    'https://www.linkedin.com/company/hale-mtu/',
    'https://github.com/Hale-MTU/',
    'https://x.com/hale_health'
  ]
}

export function OrganizationJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(organizationSchema).replace(/</g, '\\u003c')
      }}
    />
  )
}

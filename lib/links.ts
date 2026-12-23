import { localeTags, type Locale } from './i18n'

export const siteUrl = 'https://hale.ngo'
export const orgUrl = 'https://github.com/Hale-MTU'

// The docs, the blog and the F-Droid repository are sections of this site: GitHub
// Pages serves their repositories under hale.ngo, at /docs, /blog and /fdroid.
export const docsUrl = `${siteUrl}/docs/`
export const blogUrl = `${siteUrl}/blog/`
/** Hale's own F-Droid repository, with all three apps, served from the `fdroid` repository. */
export const haleFdroidUrl = `${siteUrl}/fdroid/`
/** The OpenVitals section of the docs; the docs give each app its own. */
export const openVitalsDocsUrl = `${docsUrl}openvitals/`
export const installUrl = `${openVitalsDocsUrl}app/install/`
export const privacyUrl = `${openVitalsDocsUrl}app/privacy/`
export const supportUrl = `${openVitalsDocsUrl}support/`
export const healthConnectDocsUrl = `${openVitalsDocsUrl}app/health-connect/`

export const translateUrl = 'https://translate.codeberg.org/projects/openvitals/mobile-app/'
export const liberapayUrl = 'https://liberapay.com/hale.mtu/donate'
/** The association's public accounts. */
export const financesUrl = `${orgUrl}/finances`

export const openVitalsCodeUrl = `${orgUrl}/OpenVitals`
export const openVitalsReleasesUrl = `${openVitalsCodeUrl}/releases`
export const openVitalsFdroidUrl = 'https://f-droid.org/en/packages/tech.mmarca.openvitals/'
export const openWatchCodeUrl = `${orgUrl}/OpenWatch`
export const openWatchReleasesUrl = `${openWatchCodeUrl}/releases`
export const openWatchFdroidUrl = 'https://f-droid.org/en/packages/tech.mmarca.openwatch/'
export const openBridgeCodeUrl = `${orgUrl}/OpenBridge`
export const openBridgeReleasesUrl = `${openBridgeCodeUrl}/releases`
export const openBridgeMapsUrl = `${docsUrl}openbridge/maps/`
export const openBridgeSatellitesUrl = `${docsUrl}openbridge/satellites/`

/** A Play listing in the page's language; each app language has one. */
export function playStoreHref(packageName: string, locale: Locale) {
  return `https://play.google.com/store/apps/details?id=${packageName}&hl=${localeTags[locale].replace('-', '_')}`
}

export const openVitalsPackage = 'tech.mmarca.openvitals'
export const openWatchPackage = 'tech.mmarca.openwatch'

/** The three apps, in the order the site lists them. */
export const apps = ['openvitals', 'openwatch', 'openbridge'] as const
export type App = (typeof apps)[number]

export const appNames: Record<App, string> = {
  openvitals: 'OpenVitals',
  openwatch: 'OpenWatch',
  openbridge: 'OpenBridge'
}

/** Each app's mark, drawn on the same square canvas so they line up side by side. */
export const appMarks: Record<App, string> = {
  openvitals: '/images/openvitals-mark.png',
  openwatch: '/images/openwatch-mark.png',
  openbridge: '/images/openbridge-mark.png'
}

export function appPath(locale: Locale, app: App, hash = '') {
  return `/${locale}/${app}/${hash}`
}

/** Each app's own privacy policy; the website's is at /<locale>/privacy/. */
export const appPrivacyUrls: Record<App, string> = {
  openvitals: privacyUrl,
  openwatch: `${docsUrl}openwatch/privacy/`,
  openbridge: `${docsUrl}openbridge/privacy/`
}

/** Update with the website privacy text in `lib/locales/`. */
export const websitePrivacyUpdated = '2026-11-29'

export const websitePrivacyLinks = {
  plausible: 'https://plausible.io/data-policy',
  github:
    'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement',
  authority: 'https://www.aki.ee/en'
} as const

/**
 * Carries the page a visitor came from across the site's own redirects. The
 * browser reports the redirecting page as the referrer, which would hide the
 * real one from Plausible. PlausibleAnalytics takes it out of the address.
 */
export const referrerParam = 'landing_referrer'

declare global {
  interface Window {
    /** The referrer a redirect carried here, set by PlausibleAnalytics. */
    landingReferrer?: string | null
  }
}

/** The current query string, plus the outside page the visit came from, if any. */
export function redirectSearch(): string {
  const { search, host } = window.location
  const referrer = window.landingReferrer || document.referrer
  if (!referrer) return search

  // Android apps report android-app://, whose `origin` is "null", so use the host.
  const from = new URL(referrer)
  if (from.host === host) return search

  // Without the referrer's own query string, which can hold search terms.
  const carried = encodeURIComponent(`${from.protocol}//${from.host}${from.pathname}`)
  return `${search}${search ? '&' : '?'}${referrerParam}=${carried}`
}

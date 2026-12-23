import Image from 'next/image'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ArrowIcon, CheckIcon, ExternalIcon } from '@/app/components/Icons'
import { SiteFooter } from '@/app/components/SiteFooter'
import { SiteHeader } from '@/app/components/SiteHeader'
import { isLocale, type Locale } from '@/lib/i18n'
import {
  appMarks,
  appPath,
  appPrivacyUrls,
  haleFdroidUrl,
  openBridgeCodeUrl,
  openBridgeMapsUrl,
  openBridgeReleasesUrl,
  openBridgeSatellitesUrl
} from '@/lib/links'
import { getMessages } from '@/lib/messages'
import { pageMetadata } from '@/lib/seo'

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const copy = getMessages(locale)
  return pageMetadata({
    locale,
    path: 'openbridge/',
    title: copy.openbridge.metaTitle,
    description: copy.openbridge.metaDescription,
    image: { url: '/images/social-openbridge.png', width: 1280, height: 640, alt: 'OpenBridge' }
  })
}

export default async function OpenBridgePage({
  params
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale: rawLocale } = await params
  if (!isLocale(rawLocale)) notFound()
  const locale: Locale = rawLocale
  const copy = getMessages(locale)
  const page = copy.openbridge
  const downloads = [
    { id: 'maps', href: openBridgeMapsUrl, ...page.maps },
    { id: 'satellites', href: openBridgeSatellitesUrl, ...page.satellites }
  ]
  const releasesBadge = copy.install.cards.find((card) => card.hrefKey === 'releases')

  return (
    <main>
      <SiteHeader locale={locale} copy={copy} current="openbridge" />

      <section className="product-hero" id="top">
        <div>
          <p className="eyebrow">{page.eyebrow}</p>
          <h1>OpenBridge</h1>
          <p className="product-lede">{page.lede}</p>
          <div className="product-actions">
            {releasesBadge && (
              <a className="badge-link" href={openBridgeReleasesUrl}>
                <img src={releasesBadge.badge} alt={releasesBadge.alt} height="56" />
              </a>
            )}
            <a className="button button-primary" href={haleFdroidUrl}>
              {copy.install.haleFdroid}
              <ArrowIcon />
            </a>
            <a className="button button-secondary" href={openBridgeCodeUrl}>
              {copy.footer.source}
              <ExternalIcon />
            </a>
            <a className="button button-secondary" href={appPath(locale, 'openvitals')}>
              {copy.hale.apps.openvitals.link}
              <ArrowIcon />
            </a>
          </div>
        </div>
        <Image
          className="product-mark"
          src={appMarks.openbridge}
          alt=""
          width={320}
          height={320}
          priority
        />
      </section>

      {downloads.map((download) => (
        <section
          className="product-section"
          id={download.id}
          aria-labelledby={`${download.id}-heading`}
          key={download.id}
        >
          <h2 id={`${download.id}-heading`}>{download.title}</h2>
          <p className="product-intro">{download.text}</p>
          <div className="product-grid">
            {download.cards.map((card) => (
              <article className="product-card" key={card.title}>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </article>
            ))}
          </div>
          <a className="text-link" href={download.href}>
            {copy.hero.docs}
            <ArrowIcon />
          </a>
        </section>
      ))}

      <section className="product-section" aria-labelledby="steps-heading">
        <h2 id="steps-heading">{page.stepsTitle}</h2>
        <ol className="steps">
          {page.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>

      <section className="product-section" aria-labelledby="privacy-heading">
        <h2 id="privacy-heading">{page.privacyTitle}</h2>
        <div className="principles-grid principles-grid-3">
          {page.privacy.map((point) => (
            <div key={point.title}>
              <CheckIcon />
              <strong>{point.title}</strong>
              <span>{point.text}</span>
            </div>
          ))}
        </div>
        <a className="text-link" href={appPrivacyUrls.openbridge}>
          {copy.privacy.link}
          <ArrowIcon />
        </a>
      </section>

      <section className="product-pair product-status" aria-labelledby="status-heading">
        <div>
          <h2 id="status-heading">{page.statusTitle}</h2>
          <p>{page.statusText}</p>
        </div>
        <a className="text-link" href={openBridgeCodeUrl}>
          {copy.footer.source}
          <ExternalIcon />
        </a>
      </section>

      <SiteFooter locale={locale} copy={copy} />
    </main>
  )
}

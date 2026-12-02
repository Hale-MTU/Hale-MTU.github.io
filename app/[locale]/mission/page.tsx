import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ExternalIcon } from '@/app/components/Icons'
import { SiteFooter } from '@/app/components/SiteFooter'
import { SiteHeader } from '@/app/components/SiteHeader'
import { isLocale, type Locale } from '@/lib/i18n'
import { liberapayUrl } from '@/lib/links'
import { getMessages } from '@/lib/messages'
import { pageMetadata } from '@/lib/seo'

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale) || locale !== 'en') return {}
  const page = getMessages(locale).missionPage
  if (!page) return {}
  return pageMetadata({
    locale,
    path: 'mission/',
    title: page.title,
    description: page.metaDescription,
    image: { url: '/images/social-hale.png', width: 1280, height: 640, alt: 'Hale' },
    alternateLanguages: false
  })
}

export default async function MissionPage({
  params
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale: rawLocale } = await params
  if (!isLocale(rawLocale) || rawLocale !== 'en') notFound()
  const locale: Locale = rawLocale
  const copy = getMessages(locale)
  const page = copy.missionPage
  if (!page) notFound()

  return (
    <main>
      <SiteHeader locale={locale} copy={copy} current="mission" />

      <article className="legal-page mission-page" id="top">
        <h1>{page.title}</h1>
        <p className="mission-lede">
          <strong>{page.lead}</strong> {page.leadContinuation}
        </p>

        {page.introduction.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}

        <section aria-labelledby="why-it-matters">
          <h2 id="why-it-matters">{page.whyTitle}</h2>
          {page.why.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>

        <section aria-labelledby="time-to-act">
          <h2 id="time-to-act">{page.timeTitle}</h2>
          {page.time.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>

        <a className="button button-primary" href={liberapayUrl}>
          {page.donateButton}
          <ExternalIcon />
        </a>
      </article>

      <SiteFooter locale={locale} copy={copy} />
    </main>
  )
}

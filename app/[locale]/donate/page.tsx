import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ExternalIcon } from '@/app/components/Icons'
import { SiteFooter } from '@/app/components/SiteFooter'
import { SiteHeader } from '@/app/components/SiteHeader'
import { isLocale, type Locale } from '@/lib/i18n'
import { financesUrl, liberapayUrl } from '@/lib/links'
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
    path: 'donate/',
    title: copy.donate.title,
    description: copy.donate.metaDescription,
    image: { url: '/images/social-hale.png', width: 1280, height: 640, alt: 'Hale' }
  })
}

/** Why Hale asks for donations, and what they would support. */
export default async function DonatePage({
  params
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale: rawLocale } = await params
  if (!isLocale(rawLocale)) notFound()
  const locale: Locale = rawLocale
  const copy = getMessages(locale)
  const page = copy.donate

  return (
    <main>
      <SiteHeader locale={locale} copy={copy} current="donate" />

      <article className="legal-page donate-page" id="top">
        <h1>{page.title}</h1>
        {page.why.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <a className="button button-primary" href={liberapayUrl}>
          {page.button}
          <ExternalIcon />
        </a>

        <section aria-labelledby="support-heading">
          <h2 id="support-heading">{page.supportTitle}</h2>
          <p>{page.supportText}</p>
          <p>{page.plansIntro}</p>
          <ul>
            {page.plans.map((plan) => (
              <li key={plan}>{plan}</li>
            ))}
          </ul>
          <p>{page.accountsText}</p>
          {page.mission && (
            <>
              <hr className="donate-separator" />
              <p>
                <strong>{page.mission.emphasis}</strong> {page.mission.text}
              </p>
              <p>{page.mission.encouragement}</p>
            </>
          )}
          <a className="text-link" href={financesUrl}>
            {page.reports}
            <ExternalIcon />
          </a>
        </section>
      </article>

      <SiteFooter locale={locale} copy={copy} />
    </main>
  )
}

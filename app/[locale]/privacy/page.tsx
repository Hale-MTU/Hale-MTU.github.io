import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ExternalIcon } from '@/app/components/Icons'
import { SiteFooter } from '@/app/components/SiteFooter'
import { SiteHeader } from '@/app/components/SiteHeader'
import { isLocale, localeTags, type Locale } from '@/lib/i18n'
import {
  appNames,
  appPrivacyUrls,
  apps,
  websitePrivacyLinks,
  websitePrivacyUpdated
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
    path: 'privacy/',
    title: copy.websitePrivacy.title,
    description: copy.websitePrivacy.metaDescription,
    image: { url: '/images/social-hale.png', width: 1280, height: 640, alt: 'Hale' }
  })
}

/** What the website itself collects; each app's own policy is in the docs. */
export default async function WebsitePrivacyPage({
  params
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale: rawLocale } = await params
  if (!isLocale(rawLocale)) notFound()
  const locale: Locale = rawLocale
  const copy = getMessages(locale)
  const page = copy.websitePrivacy
  const updated = new Intl.DateTimeFormat(localeTags[locale], {
    dateStyle: 'long',
    timeZone: 'UTC'
  }).format(new Date(websitePrivacyUpdated))

  return (
    <main>
      <SiteHeader locale={locale} copy={copy} />

      <article className="legal-page" id="top">
        <h1>{page.title}</h1>
        <p>{page.intro}</p>
        <p>{page.appsIntro}</p>
        <ul>
          {apps.map((app) => (
            <li key={app}>
              <a href={appPrivacyUrls[app]}>{appNames[app]}</a>
            </li>
          ))}
        </ul>

        {page.sections.map((section) => (
          <section key={section.title}>
            <h2>{section.title}</h2>
            {section.text.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {section.link && (
              <a className="text-link" href={websitePrivacyLinks[section.link.hrefKey]}>
                {section.link.label}
                <ExternalIcon />
              </a>
            )}
          </section>
        ))}

        <p>
          {page.updated} <time dateTime={websitePrivacyUpdated}>{updated}</time>
        </p>
      </article>

      <SiteFooter locale={locale} copy={copy} />
    </main>
  )
}

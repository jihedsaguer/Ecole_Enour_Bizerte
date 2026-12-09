import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useNavigate } from 'react-router'
import { PageMeta } from '@/components/shared/page-meta.tsx'
import { Button } from '@/components/ui/button.tsx'
import { i18nByLocale } from '@/i18n/index.ts'
import { defaultLocale, locales, localizedPath } from '@/site.ts'
import type { Locale } from '@/site.ts'

/** First supported language in the browser's ordered preferences, else the default. */
function preferredLocale(): Locale {
  for (const preference of navigator.languages) {
    const primary = preference.toLowerCase().split('-')[0]
    const match = locales.find((locale) => locale === primary)
    if (match) return match
  }
  return defaultLocale
}

/**
 * `/`: a minimal bilingual page, prerendered with crawlable links to both
 * languages. Once hydrated it replaces itself with the preferred language's home
 * page. Nothing is remembered between visits.
 */
export default function RootRedirectPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const redirected = useRef(false)

  useEffect(() => {
    // navigator is read only here, after hydration, never during rendering.
    if (redirected.current) return
    redirected.current = true
    navigate(localizedPath(preferredLocale(), ''), { replace: true })
  }, [navigate])

  return (
    <main className="mx-auto flex min-h-dvh max-w-xl flex-col items-center justify-center gap-6 px-4 py-12 text-center">
      <PageMeta
        title={t('root.title')}
        description={t('root.description')}
        page={{ locale: null, segment: '' }}
      />
      <h1 className="text-2xl leading-snug font-bold sm:text-3xl">
        {locales.map((locale) => (
          <span
            key={locale}
            lang={locale}
            dir={i18nByLocale[locale].dir()}
            className="block"
          >
            {i18nByLocale[locale].t('brand.name')}
          </span>
        ))}
      </h1>
      <p className="text-muted-foreground">
        {locales.map((locale) => (
          <span
            key={locale}
            lang={locale}
            dir={i18nByLocale[locale].dir()}
            className="block"
          >
            {i18nByLocale[locale].t('root.line')}
          </span>
        ))}
      </p>
      <ul className="flex flex-wrap justify-center gap-4">
        {locales.map((locale) => (
          <li key={locale}>
            {/* Default Button height is below the 44 px target; solid navy focus outline. */}
            <Button
              asChild
              className="min-h-11 min-w-32 px-6 text-base font-semibold focus-visible:border-transparent focus-visible:ring-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid outline-ring"
            >
              <Link
                to={localizedPath(locale, '')}
                hrefLang={locale}
                lang={locale}
                dir={i18nByLocale[locale].dir()}
              >
                {i18nByLocale[locale].t('languageName')}
              </Link>
            </Button>
          </li>
        ))}
      </ul>
      {/* No <noscript> refresh: React emits it in <body>, where it is invalid, and
          it would send every visitor without JavaScript to French. The links above
          are the fallback. */}
    </main>
  )
}

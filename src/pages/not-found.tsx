import { useTranslation } from 'react-i18next'
import { Link, useLocation } from 'react-router'
import { PageMeta } from '../components/shared/page-meta.tsx'
import { i18nByLocale } from '../i18n/index.ts'
import { localeFromPath, locales, localizedPath } from '../site.ts'
import type { Locale } from '../site.ts'

function NotFoundMessage({ locale }: { locale: Locale }) {
  const i18n = i18nByLocale[locale]
  const { t } = useTranslation(undefined, { i18n })

  return (
    <section lang={locale} dir={i18n.dir()}>
      <h1>{t('notFound.heading')}</h1>
      <p>{t('notFound.description')}</p>
      <Link to={localizedPath(locale, '')}>{t('notFound.back')}</Link>
    </section>
  )
}

export default function NotFoundPage() {
  const { t } = useTranslation()
  const locale = localeFromPath(useLocation().pathname)

  return (
    <>
      <PageMeta
        title={t('notFound.title')}
        description={t('notFound.description')}
      />
      {locale ? (
        <NotFoundMessage locale={locale} />
      ) : (
        // No language in the URL: offer every language.
        <main>
          {locales.map((each) => (
            <NotFoundMessage key={each} locale={each} />
          ))}
        </main>
      )}
    </>
  )
}

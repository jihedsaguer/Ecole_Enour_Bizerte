import { useTranslation } from 'react-i18next'
import { Link, useLocation } from 'react-router'
import { i18nByLocale } from '@/i18n/index.ts'
import { equivalentPath, locales } from '@/site.ts'

export function LanguageSwitcher() {
  const { t, i18n } = useTranslation()
  const { pathname } = useLocation()

  return (
    <nav aria-label={t('languageSwitcher.label')}>
      <ul className="flex flex-wrap items-center">
        {locales.map((locale) => (
          <li key={locale}>
            <Link
              to={equivalentPath(pathname, locale)}
              lang={locale}
              hrefLang={locale}
              aria-current={locale === i18n.language ? 'true' : undefined}
              // Sits on the dark header strip. The current language gets a bar and
              // a heavier weight, not only a colour.
              className="inline-flex min-h-11 min-w-11 items-center justify-center border-y-2 border-transparent px-2 text-[0.9375rem] font-medium text-secondary-foreground underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary-foreground aria-current:border-b-current aria-current:font-bold"
            >
              {i18nByLocale[locale].t('languageName')}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

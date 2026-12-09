import { useTranslation } from 'react-i18next'
import { useLocation } from 'react-router'
import { PageMeta } from '../components/shared/page-meta.tsx'
import { defaultLocale, localeFromPath } from '../site.ts'

export default function ContactPage() {
  const { t } = useTranslation()
  const locale = localeFromPath(useLocation().pathname) ?? defaultLocale

  return (
    <>
      <PageMeta
        title={t('contact.title')}
        description={t('contact.description')}
        page={{ locale, segment: 'contact' }}
      />
      <h1>{t('contact.heading')}</h1>
      <p>{t('contact.body')}</p>
    </>
  )
}

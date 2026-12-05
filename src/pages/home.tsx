import { useTranslation } from 'react-i18next'
import { useLocation } from 'react-router'
import { PageMeta } from '@/components/shared/page-meta.tsx'
import { HomeContactCta } from '@/sections/home-contact-cta.tsx'
import { HomeEnrolment } from '@/sections/home-enrolment.tsx'
import { HomeHero } from '@/sections/home-hero.tsx'
import { HomeHighlights } from '@/sections/home-highlights.tsx'
import { HomeOverview } from '@/sections/home-overview.tsx'
import { HomeQuickLinks } from '@/sections/home-quick-links.tsx'
import { defaultLocale, localeFromPath } from '@/site.ts'

export default function HomePage() {
  const { t } = useTranslation()
  const locale = localeFromPath(useLocation().pathname) ?? defaultLocale

  return (
    <>
      <PageMeta
        title={t('home.title')}
        description={t('home.description')}
        page={{ locale, segment: '' }}
      />
      <HomeHero />
      <HomeQuickLinks />
      <HomeOverview />
      <HomeHighlights />
      <HomeEnrolment />
      <HomeContactCta />
    </>
  )
}

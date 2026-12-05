import { ArrowRightIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link, useLocation } from 'react-router'
import { PageMeta } from '@/components/shared/page-meta.tsx'
import { PendingNotice } from '@/components/shared/pending-notice.tsx'
import { ProvisionalPhoto } from '@/components/shared/provisional-photo.tsx'
import { SectionHeading } from '@/components/shared/section-heading.tsx'
import { footballBandPhotos } from '@/data/mock/sport-photos.ts'
import { FootballHero } from '@/sections/football-hero.tsx'
import { PageLinks } from '@/sections/page-links.tsx'
import { defaultLocale, localeFromPath, localizedPath } from '@/site.ts'

// Text and photo bands in display order. Each sentence is one confirmed fact
// (`footballAcademy.items.<id>.text`); the photo side alternates from md.
const bands = [
  { id: 'training', headingKey: 'footballAcademy.bands.training', items: ['coaches', 'training'] },
  { id: 'equipment', headingKey: 'footballAcademy.items.equipment.heading', items: ['equipment'] },
  {
    id: 'competitions',
    headingKey: 'footballAcademy.items.competitions.heading',
    items: ['competitions'],
  },
] as const

// Red text only on white or the light grey surface.
const textLinkClass =
  'inline-flex min-h-11 items-center gap-2 font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring'

export default function FootballAcademyPage() {
  const { t } = useTranslation()
  const locale = localeFromPath(useLocation().pathname) ?? defaultLocale

  return (
    <>
      <PageMeta
        title={t('footballAcademy.title')}
        description={t('footballAcademy.description')}
        page={{ locale, segment: 'football-academy' }}
      />
      <FootballHero />
      <div className="mx-auto flex max-w-6xl flex-col gap-16 px-4 py-12">
        {bands.map((band, index) => {
          const headingId = `football-academy-${band.id}-heading`
          const photo = footballBandPhotos[band.id]

          return (
            <section key={band.id} aria-labelledby={headingId}>
              {/* grid-cols-1 (minmax(0, 1fr)) keeps the column within the page with enlarged text.
                  Order is logical, so the photo side follows the reading direction. */}
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:items-center md:gap-12">
                <div className={index % 2 === 1 ? 'md:order-last' : undefined}>
                  <SectionHeading id={headingId}>{t(band.headingKey)}</SectionHeading>
                  {band.items.map((item) => (
                    <p key={item} className="mt-4 max-w-prose text-lg leading-relaxed text-foreground">
                      {t(`footballAcademy.items.${item}.text`)}
                    </p>
                  ))}
                </div>
                <ProvisionalPhoto
                  photo={photo}
                  alt={t(`mock.sportPhotos.${photo.altKey}`)}
                  sizes="(min-width: 1152px) 552px, (min-width: 768px) 50vw, 100vw"
                />
              </div>
            </section>
          )
        })}
        <div>
          <PendingNotice text={t('footballAcademy.pending')} />
          <p className="mt-6">
            <Link to={`${localizedPath(locale, 'school-life')}#sports`} className={textLinkClass}>
              {t('footballAcademy.schoolLifeLink')}
              <ArrowRightIcon aria-hidden="true" className="size-4 shrink-0 rtl:-scale-x-100" />
            </Link>
          </p>
          <PageLinks />
        </div>
      </div>
    </>
  )
}

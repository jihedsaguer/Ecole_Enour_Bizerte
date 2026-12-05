import { ArrowRightIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link, useLocation } from 'react-router'
import { PageHeader } from '@/components/shared/page-header.tsx'
import { PageMeta } from '@/components/shared/page-meta.tsx'
import { PendingNotice } from '@/components/shared/pending-notice.tsx'
import { ProvisionalPhoto } from '@/components/shared/provisional-photo.tsx'
import { SectionHeading } from '@/components/shared/section-heading.tsx'
import { individualSportsPhoto } from '@/data/mock/sport-photos.ts'
import { PageLinks } from '@/sections/page-links.tsx'
import { defaultLocale, localeFromPath, localizedPath } from '@/site.ts'

// Red text only on white or the light grey surface.
const textLinkClass =
  'mt-2 inline-flex min-h-11 items-center gap-2 font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring'

const subheadingClass = 'mt-8 text-lg leading-snug font-bold wrap-break-word text-foreground'

export default function SchoolLifePage() {
  const { t } = useTranslation()
  const locale = localeFromPath(useLocation().pathname) ?? defaultLocale

  return (
    <>
      <PageMeta
        title={t('schoolLife.title')}
        description={t('schoolLife.description')}
        page={{ locale, segment: 'school-life' }}
      />
      <div className="mx-auto max-w-6xl px-4 py-12">
        <PageHeader heading={t('schoolLife.heading')} intro={t('schoolLife.intro')} />
        <div className="mt-10 flex max-w-3xl flex-col gap-12">
          {/* Target of links from the football academy page. */}
          <section id="sports" aria-labelledby="school-life-sports-heading" className="scroll-mt-4">
            <SectionHeading id="school-life-sports-heading">
              {t('schoolLife.sports.heading')}
            </SectionHeading>
            <p className="mt-4 max-w-prose leading-relaxed text-foreground">
              {t('schoolLife.sports.text')}
            </p>
            <h3 className={subheadingClass}>{t('schoolLife.sports.team.heading')}</h3>
            <p className="mt-2 max-w-prose leading-relaxed text-foreground">
              {t('schoolLife.sports.football')}
            </p>
            <Link to={localizedPath(locale, 'football-academy')} className={textLinkClass}>
              {t('schoolLife.sports.footballLink')}
              <ArrowRightIcon aria-hidden="true" className="size-4 shrink-0 rtl:-scale-x-100" />
            </Link>
            <h3 id="individual-sports" className={`${subheadingClass} scroll-mt-4`}>
              {t('schoolLife.sports.individual.heading')}
            </h3>
            <p className="mt-2 max-w-prose leading-relaxed text-foreground">
              {t('schoolLife.sports.individual.text')}
            </p>
            <ProvisionalPhoto
              photo={individualSportsPhoto}
              alt={t(`mock.sportPhotos.${individualSportsPhoto.altKey}`)}
              sizes="(min-width: 640px) 576px, 100vw"
              className="mt-6 max-w-xl"
            />
            <PendingNotice text={t('schoolLife.sports.individual.pending')} />
          </section>
          <section aria-labelledby="school-life-events-heading">
            <SectionHeading id="school-life-events-heading">
              {t('schoolLife.events.heading')}
            </SectionHeading>
            <p className="mt-4 max-w-prose leading-relaxed text-foreground">
              {t('schoolLife.events.text')}
            </p>
            <PendingNotice text={t('schoolLife.events.pending')} />
          </section>
        </div>
        <PageLinks />
      </div>
    </>
  )
}

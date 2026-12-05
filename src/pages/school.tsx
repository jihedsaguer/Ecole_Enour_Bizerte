import { ArrowRightIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link, useLocation } from 'react-router'
import { PageHeader } from '@/components/shared/page-header.tsx'
import { PageMeta } from '@/components/shared/page-meta.tsx'
import { PendingNotice } from '@/components/shared/pending-notice.tsx'
import { ProvisionalPhoto } from '@/components/shared/provisional-photo.tsx'
import { SectionHeading } from '@/components/shared/section-heading.tsx'
import { homeSlides } from '@/data/mock/home-slides.ts'
import { PageLinks } from '@/sections/page-links.tsx'
import { defaultLocale, localeFromPath, localizedPath } from '@/site.ts'

// Reuses a slider photo (files and licence record) instead of duplicating it.
const photo = homeSlides.find((slide) => slide.id === '8926541')

// Red text only on white or the light grey surface.
const textLinkClass =
  'inline-flex min-h-11 items-center gap-2 font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring'

const paragraphClass = 'mt-4 max-w-prose leading-relaxed text-foreground'

export default function SchoolPage() {
  const { t } = useTranslation()
  const locale = localeFromPath(useLocation().pathname) ?? defaultLocale

  return (
    <>
      <PageMeta
        title={t('school.title')}
        description={t('school.description')}
        page={{ locale, segment: 'school' }}
      />
      <div className="mx-auto max-w-6xl px-4 py-12">
        <PageHeader heading={t('school.heading')} intro={t('school.intro')} />
        {/* grid-cols-1 (minmax(0, 1fr)) keeps the column within the page with enlarged text. */}
        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <div className="flex flex-col gap-12">
            <section aria-labelledby="school-teaching-heading">
              <SectionHeading id="school-teaching-heading">
                {t('school.teaching.heading')}
              </SectionHeading>
              <p className={paragraphClass}>{t('school.teaching.text')}</p>
            </section>
            <section aria-labelledby="school-daily-heading">
              <SectionHeading id="school-daily-heading">{t('school.daily.heading')}</SectionHeading>
              <p className={paragraphClass}>{t('school.daily.sports')}</p>
              <p className={paragraphClass}>{t('school.daily.events')}</p>
              <p className={paragraphClass}>{t('school.daily.menu')}</p>
              <ul className="mt-4 flex flex-col items-start gap-1">
                <li>
                  <Link to={localizedPath(locale, 'school-life')} className={textLinkClass}>
                    {t('school.daily.schoolLifeLink')}
                    <ArrowRightIcon aria-hidden="true" className="size-4 shrink-0 rtl:-scale-x-100" />
                  </Link>
                </li>
                <li>
                  <Link to={localizedPath(locale, 'football-academy')} className={textLinkClass}>
                    {t('school.daily.footballLink')}
                    <ArrowRightIcon aria-hidden="true" className="size-4 shrink-0 rtl:-scale-x-100" />
                  </Link>
                </li>
              </ul>
            </section>
            {/* Values, well-being, history and the director's message: Q-07, Q-49. */}
            <PendingNotice text={t('school.pending')} />
          </div>
          {photo && (
            <ProvisionalPhoto
              photo={photo}
              alt={t(`mock.homeSlides.${photo.altKey}`)}
              sizes="(min-width: 1152px) 368px, (min-width: 1024px) 33vw, 100vw"
              className="lg:self-start"
            />
          )}
        </div>
        <PageLinks />
      </div>
    </>
  )
}

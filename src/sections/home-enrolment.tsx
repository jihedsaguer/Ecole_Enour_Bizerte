import { ArrowRightIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link, useLocation } from 'react-router'
import { ProvisionalPhoto } from '@/components/shared/provisional-photo.tsx'
import { SectionHeading } from '@/components/shared/section-heading.tsx'
import { Button } from '@/components/ui/button.tsx'
import { homeSlides } from '@/data/mock/home-slides.ts'
import { defaultLocale, localeFromPath, localizedPath } from '@/site.ts'

// Reuses a slider photo (files and licence record) instead of duplicating it.
const photo = homeSlides.find((slide) => slide.id === '5905466')

const headingId = 'home-enrolment-heading'

/** Pre-registration teaser: text and button, with a provisional photo at the inline end from md. */
export function HomeEnrolment() {
  const { t } = useTranslation()
  const locale = localeFromPath(useLocation().pathname) ?? defaultLocale

  return (
    <section aria-labelledby={headingId} className="bg-background">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-2 md:items-center md:gap-12">
        <div>
          <SectionHeading id={headingId}>{t('home.enrolment.heading')}</SectionHeading>
          <p className="mt-4 max-w-prose text-lg leading-relaxed text-foreground">
            {t('home.enrolment.text')}
          </p>
          {/* Same button treatment as the contact call to action. */}
          <Button
            asChild
            className="mt-6 min-h-11 max-w-full gap-2 px-5 text-base font-semibold whitespace-normal focus-visible:border-transparent focus-visible:ring-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid outline-ring"
          >
            <Link to={localizedPath(locale, 'pre-registration')}>
              {t('home.enrolment.button')}
              <ArrowRightIcon aria-hidden="true" className="size-4 rtl:-scale-x-100" />
            </Link>
          </Button>
        </div>
        {photo && (
          // Landscape on phones, portrait crop from md; never mirrored.
          <ProvisionalPhoto
            photo={photo}
            alt={t(`mock.homeSlides.${photo.altKey}`)}
            sizes="(min-width: 768px) 50vw, 100vw"
            objectPosition="30% 50%"
            imgClassName="aspect-4/3 w-full object-cover md:aspect-4/5"
          />
        )}
      </div>
    </section>
  )
}

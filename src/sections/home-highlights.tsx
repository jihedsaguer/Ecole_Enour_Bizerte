import { CalendarClockIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { SectionHeading } from '@/components/shared/section-heading.tsx'
import { highlights } from '@/data/home.ts'
import { HomeTeaserAction } from './home-teaser-action.tsx'

/** Football academy and weekly menu, on the light grey band. */
export function HomeHighlights() {
  const { t } = useTranslation()

  return (
    <div className="bg-muted">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-2 md:gap-12">
        {highlights.map((item) => {
          const headingId = `home-highlights-${item.id}`

          return (
            <div key={item.id}>
              <SectionHeading id={headingId}>
                {t(`home.highlights.${item.id}.heading`)}
              </SectionHeading>
              <p className="mt-4 max-w-prose leading-relaxed text-muted-foreground">
                {t(`home.highlights.${item.id}.text`)}
              </p>
              <HomeTeaserAction
                pageId={item.pageId}
                headingId={headingId}
                pending={
                  item.id === 'menu' ? (
                    // Empty state: no menu is published on the site yet.
                    <p className="mt-4 flex max-w-prose items-start gap-3 bg-background p-4 font-semibold text-foreground">
                      <CalendarClockIcon aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
                      {t('home.highlights.menu.pending')}
                    </p>
                  ) : undefined
                }
              />
            </div>
          )
        })}
      </div>
    </div>
  )
}

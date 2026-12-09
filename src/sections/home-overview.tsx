import { useTranslation } from 'react-i18next'
import { SectionHeading } from '@/components/shared/section-heading.tsx'
import { overviewTeasers } from '@/data/home.ts'
import { HomeTeaserAction } from './home-teaser-action.tsx'

/** The school, learning and school life, in three columns from lg. */
export function HomeOverview() {
  const { t } = useTranslation()

  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 lg:grid-cols-3 lg:gap-12">
      {overviewTeasers.map((teaser) => {
        const headingId = `home-overview-${teaser.id}`

        return (
          <div key={teaser.id}>
            <SectionHeading id={headingId}>
              {t(`home.overview.${teaser.id}.heading`)}
            </SectionHeading>
            <p className="mt-4 max-w-prose leading-relaxed text-muted-foreground">
              {t(`home.overview.${teaser.id}.text`)}
            </p>
            <HomeTeaserAction pageId={teaser.pageId} headingId={headingId} />
          </div>
        )
      })}
    </div>
  )
}

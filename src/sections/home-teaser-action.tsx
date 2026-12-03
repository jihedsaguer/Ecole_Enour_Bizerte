import type { ReactNode } from 'react'
import { ArrowRightIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link, useLocation } from 'react-router'
import { existingPageSegment } from '@/data/home.ts'
import { defaultLocale, localeFromPath, localizedPath } from '@/site.ts'

type HomeTeaserActionProps = {
  /** Target page; the link appears once it is registered in src/site.ts. */
  pageId?: string
  /** Id of the teaser heading, which completes the link's generic text. */
  headingId: string
  /** Shown while the page does not exist; defaults to the "soon" label. */
  pending?: ReactNode
}

/** "Read more" link to a teaser's page, or a pending state until the page exists. */
export function HomeTeaserAction({
  pageId,
  headingId,
  pending,
}: HomeTeaserActionProps) {
  const { t } = useTranslation()
  const locale = localeFromPath(useLocation().pathname) ?? defaultLocale
  const segment = existingPageSegment(pageId)

  if (segment === undefined) {
    return (
      pending ?? (
        <p className="mt-4">
          <span className="inline-block rounded-sm border border-current px-2 py-0.5 text-sm font-semibold text-foreground">
            {t('home.soon')}
          </span>
        </p>
      )
    )
  }

  // Red text only on white or the light grey surface.
  return (
    <Link
      to={localizedPath(locale, segment)}
      aria-describedby={headingId}
      className="mt-2 inline-flex min-h-11 items-center gap-2 font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      {t('home.more')}
      <ArrowRightIcon aria-hidden="true" className="size-4 shrink-0 rtl:-scale-x-100" />
    </Link>
  )
}

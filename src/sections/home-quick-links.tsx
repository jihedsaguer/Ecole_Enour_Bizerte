import type { LucideIcon } from 'lucide-react'
import {
  ArrowRightIcon,
  ClipboardListIcon,
  MessageCircleIcon,
  UtensilsIcon,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link, useLocation } from 'react-router'
import { existingPageSegment, quickLinks } from '@/data/home.ts'
import { cn } from '@/lib/utils.ts'
import { defaultLocale, localeFromPath, localizedPath } from '@/site.ts'

const icons: Record<(typeof quickLinks)[number]['id'], LucideIcon> = {
  preRegistration: ClipboardListIcon,
  menu: UtensilsIcon,
  contact: MessageCircleIcon,
}

// One red per tile, in order (white text: 6.15, 8.73 and 11.31 to 1).
const backgrounds = ['bg-primary', 'bg-primary-strong', 'bg-primary-deep']

const tileClass =
  'flex h-full min-h-20 items-center gap-4 px-4 py-5 text-primary-foreground sm:px-6'

/**
 * Three coloured tiles. A tile links to its page once that page exists; until
 * then it is plain text with a "soon" label, not focusable.
 */
export function HomeQuickLinks() {
  const { t } = useTranslation()
  const locale = localeFromPath(useLocation().pathname) ?? defaultLocale

  return (
    // Overlaps the bottom of the hero from lg only.
    <div className="relative z-30 mx-auto mt-6 max-w-6xl px-4 lg:-mt-10">
      <ul aria-label={t('home.quickLinks.label')} className="grid grid-cols-1 sm:grid-cols-3">
        {quickLinks.map((item, position) => {
          const Icon = icons[item.id]
          const segment = existingPageSegment(item.pageId)
          const background = backgrounds[position % backgrounds.length]
          // The text column shrinks, and long words break only when they must
          // (enlarged text on narrow screens), so tiles never overflow.
          const content = (
            <>
              <Icon aria-hidden="true" strokeWidth={1.5} className="size-8 shrink-0" />
              <span className="min-w-0 flex-1 wrap-break-word">
                <span className="block text-lg leading-snug font-bold">
                  {t(`home.quickLinks.${item.id}`)}
                </span>
                {segment === undefined && (
                  <span className="mt-1 inline-block rounded-sm border border-current px-2 py-0.5 text-sm font-semibold">
                    {t('home.soon')}
                  </span>
                )}
              </span>
            </>
          )

          return (
            <li key={item.id}>
              {segment === undefined ? (
                <div className={cn(tileClass, background)}>{content}</div>
              ) : (
                <Link
                  to={localizedPath(locale, segment)}
                  className={cn(
                    tileClass,
                    background,
                    'underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-primary-foreground',
                  )}
                >
                  {content}
                  <ArrowRightIcon aria-hidden="true" className="size-5 shrink-0 rtl:-scale-x-100" />
                </Link>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

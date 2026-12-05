import { useTranslation } from 'react-i18next'
import { Link, useLocation } from 'react-router'
import { cn } from '@/lib/utils.ts'
import {
  defaultLocale,
  localeFromPath,
  localizedPath,
  pageFromPath,
  pages,
} from '@/site.ts'

type NavLinksProps = {
  /** Layout of the list; the caller wraps it in a labelled <nav>. */
  className?: string
  /** `header`: white on the dark header bar. `footer`: grey, current page white. */
  tone: 'header' | 'footer'
  /** Full-width bold rows with dividers, for the mobile menu. */
  stacked?: boolean
}

const toneClass = {
  // The current page gets a white bar under it, not only a colour.
  header:
    'border-y-2 border-transparent text-base font-semibold text-secondary-foreground underline-offset-4 hover:underline focus-visible:outline-secondary-foreground aria-[current=page]:border-b-current',
  // The current page is white and underlined, not only a colour.
  footer:
    'text-base text-footer-foreground underline-offset-4 hover:text-footer-strong hover:underline focus-visible:outline-footer-strong aria-[current=page]:text-footer-strong aria-[current=page]:underline',
}

/** Links to every page in the current language. */
export function NavLinks({ className, tone, stacked = false }: NavLinksProps) {
  const { t } = useTranslation()
  const { pathname } = useLocation()
  const locale = localeFromPath(pathname) ?? defaultLocale
  const currentId = pageFromPath(pathname)?.id

  return (
    <ul className={className}>
      {pages.map((page) => (
        <li
          key={page.id}
          className={stacked ? 'border-b border-footer-foreground/30' : undefined}
        >
          <Link
            to={localizedPath(locale, page.segment)}
            aria-current={page.id === currentId ? 'page' : undefined}
            className={cn(
              'inline-flex min-h-11 items-center focus-visible:outline-2 focus-visible:outline-offset-2',
              toneClass[tone],
              // No uppercase or letter-spacing in Arabic.
              stacked &&
                'flex w-full text-sm font-bold decoration-2 ltr:tracking-wider ltr:uppercase rtl:tracking-normal rtl:normal-case',
            )}
          >
            {t(`nav.${page.id}`)}
          </Link>
        </li>
      ))}
    </ul>
  )
}

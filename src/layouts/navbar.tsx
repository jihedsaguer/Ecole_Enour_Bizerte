import { MailIcon, PhoneIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { LanguageSwitcher } from '@/components/shared/language-switcher.tsx'
import { contact } from '@/data/contact.ts'
import { Brand } from './brand.tsx'
import { MobileNav } from './mobile-nav.tsx'
import { NavLinks } from './nav-links.tsx'

// Icon-only (44 × 44) below `sm`, with the value kept for screen readers.
const stripLinkClass =
  'inline-flex min-h-11 min-w-11 items-center justify-center gap-2 text-[0.9375rem] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary-foreground sm:justify-start'

export function Navbar() {
  const { t } = useTranslation()

  return (
    // Each band carries its own safe-area padding so its colour reaches the
    // screen edges. Insets are physical, hence pl/pr rather than ps/pe.
    <header>
      <div className="bg-secondary pt-[env(safe-area-inset-top)] pr-[env(safe-area-inset-right)] pl-[env(safe-area-inset-left)] text-secondary-foreground">
        {/* Wraps instead of overlapping when text is enlarged; one row at normal size. */}
        <div className="mx-auto flex min-h-11 max-w-6xl flex-wrap items-center justify-between gap-x-4 px-4">
          <div className="flex flex-wrap items-center gap-x-4">
            <a
              href={contact.email.href}
              className={stripLinkClass}
            >
              <MailIcon aria-hidden="true" className="size-4 shrink-0" />
              <span dir="ltr" className="sr-only sm:not-sr-only">
                {contact.email.display}
              </span>
            </a>
            <a
              href={contact.mobile.href}
              className={stripLinkClass}
            >
              <PhoneIcon aria-hidden="true" className="size-4 shrink-0" />
              <span dir="ltr" className="sr-only sm:not-sr-only">
                {contact.mobile.display}
              </span>
            </a>
          </div>
          <div className="ms-auto">
            <LanguageSwitcher />
          </div>
        </div>
      </div>
      <div className="bg-header pr-[env(safe-area-inset-right)] pl-[env(safe-area-inset-left)] text-secondary-foreground">
        <div className="mx-auto flex min-h-16 max-w-6xl items-center gap-x-6 px-4 lg:min-h-20">
          <div className="min-w-0 flex-1">
            <Brand className="text-base text-secondary-foreground focus-visible:outline-secondary-foreground sm:text-lg" />
          </div>
          <nav aria-label={t('nav.label')} className="hidden lg:block">
            <NavLinks tone="header" className="flex items-center gap-x-8" />
          </nav>
          <MobileNav />
        </div>
      </div>
    </header>
  )
}

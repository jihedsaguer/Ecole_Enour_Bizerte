import { useEffect, useState } from 'react'
import { MenuIcon, XIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useLocation } from 'react-router'
import { Button } from '@/components/ui/button.tsx'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet.tsx'
import { NavLinks } from './nav-links.tsx'

// White icon buttons on dark surfaces. The default focus ring is too faint; use
// a solid white outline instead. Callers set the outline colour without the
// focus-visible variant, so Button's transition-all never animates it from the
// base navy.
const iconButtonClass =
  'size-11 hover:bg-white/10 aria-expanded:bg-white/10 focus-visible:border-transparent focus-visible:ring-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid'

/** Menu button and side sheet with the main navigation, below the `lg` breakpoint. */
export function MobileNav() {
  const { t, i18n } = useTranslation()
  const location = useLocation()
  // The menu stays open only on the location where it was opened, so any
  // navigation (link, Back/Forward, language change) closes it and it never
  // reopens when history returns to that entry.
  const signature = `${location.key}|${location.pathname}|${location.hash}`
  const [openedAt, setOpenedAt] = useState<string | null>(null)
  if (openedAt !== null && openedAt !== signature) {
    setOpenedAt(null)
  }
  const open = openedAt === signature

  useEffect(() => {
    if (!open) return
    // 64rem is Tailwind's `lg:` breakpoint, where the inline navigation
    // (`lg:block` in navbar.tsx) replaces this menu.
    const wide = window.matchMedia('(min-width: 64rem)')
    const closeWhenWide = (event: MediaQueryListEvent) => {
      if (event.matches) setOpenedAt(null)
    }
    wide.addEventListener('change', closeWhenWide)
    return () => wide.removeEventListener('change', closeWhenWide)
  }, [open])

  useEffect(() => {
    if (!open) return
    // A page restored from the back-forward cache keeps its React state, and
    // history moves past it without a router navigation: close the menu then.
    const closeWhenRestored = (event: PageTransitionEvent) => {
      if (event.persisted) setOpenedAt(null)
    }
    window.addEventListener('pageshow', closeWhenRestored)
    return () => window.removeEventListener('pageshow', closeWhenRestored)
  }, [open])

  return (
    <Sheet
      open={open}
      onOpenChange={(next) => setOpenedAt(next ? signature : null)}
    >
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          aria-label={t('mobileNav.open')}
          className={`${iconButtonClass} text-secondary-foreground hover:text-secondary-foreground outline-secondary-foreground aria-expanded:text-secondary-foreground lg:hidden`}
        >
          <MenuIcon aria-hidden="true" className="size-6" />
        </Button>
      </SheetTrigger>
      <SheetContent
        // The sheet opens from the inline end: right in French, left in Arabic.
        side={i18n.dir() === 'rtl' ? 'left' : 'right'}
        showCloseButton={false}
        aria-describedby={undefined}
        // The border belongs on the inner edge, which is the inline start on both
        // sides (the generated left sheet puts it on the inline end).
        className="gap-0 overflow-y-auto border-footer-bar bg-footer pt-[env(safe-area-inset-top)] text-footer-strong pb-[env(safe-area-inset-bottom)] data-[side=left]:border-s data-[side=left]:border-e-0 data-[side=left]:pl-[env(safe-area-inset-left)] data-[side=right]:pr-[env(safe-area-inset-right)]"
      >
        {/* Only the close button is visible; the hidden title stays the dialog's name. */}
        <SheetHeader className="flex-row flex-wrap items-center justify-end py-2 pe-2">
          <SheetTitle className="sr-only">{t('mobileNav.title')}</SheetTitle>
          <SheetClose asChild>
            <Button
              variant="ghost"
              size="icon"
              aria-label={t('mobileNav.close')}
              className={`${iconButtonClass} ms-auto text-footer-strong hover:text-footer-strong outline-footer-strong`}
            >
              <XIcon aria-hidden="true" className="size-6" />
            </Button>
          </SheetClose>
        </SheetHeader>
        <nav aria-label={t('nav.label')} className="px-6 pb-6">
          <NavLinks tone="footer" stacked className="flex flex-col" />
        </nav>
      </SheetContent>
    </Sheet>
  )
}

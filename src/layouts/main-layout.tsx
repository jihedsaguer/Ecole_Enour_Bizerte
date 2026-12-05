import { useTranslation } from 'react-i18next'
import { Outlet } from 'react-router'
import { Footer } from './footer.tsx'
import { Navbar } from './navbar.tsx'

export default function MainLayout() {
  const { t } = useTranslation()

  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main-content"
        // Appears over the dark header, so its outline is white. Safe-area insets
        // are physical: the inline start is left in LTR, right in RTL.
        className="sr-only z-50 bg-background font-semibold text-foreground focus:not-sr-only focus:absolute focus:px-4 focus:top-[calc(env(safe-area-inset-top)+0.5rem)] focus:inline-flex focus:min-h-11 focus:items-center focus:outline-2 focus:outline-offset-2 focus:outline-secondary-foreground ltr:focus:inset-s-[calc(env(safe-area-inset-left)+1rem)] rtl:focus:inset-s-[calc(env(safe-area-inset-right)+1rem)]"
      >
        {t('layout.skipToContent')}
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

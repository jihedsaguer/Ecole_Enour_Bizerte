import type { ReactNode } from 'react'
import { I18nextProvider, useTranslation } from 'react-i18next'
import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useLocation,
} from 'react-router'
import type { Route } from './+types/root'
import { DirectionProvider } from '@/components/ui/direction.tsx'
import { i18nByLocale } from '@/i18n/index.ts'
import { defaultLocale, localeFromPath } from './site.ts'
import '@/styles.css'

export function Layout({ children }: { children: ReactNode }) {
  const locale = localeFromPath(useLocation().pathname) ?? defaultLocale
  const i18n = i18nByLocale[locale]
  const dir = i18n.dir()

  return (
    <html lang={locale} dir={dir}>
      <head>
        <meta charSet="utf-8" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, viewport-fit=cover"
        />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <Meta />
        <Links />
      </head>
      <body>
        <I18nextProvider i18n={i18n}>
          <DirectionProvider dir={dir}>{children}</DirectionProvider>
        </I18nextProvider>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  )
}

export default function App() {
  return <Outlet />
}

export function HydrateFallback() {
  const { t } = useTranslation()
  return <p>{t('loading')}</p>
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const { t } = useTranslation()
  return (
    <main>
      <h1>{t('error.heading')}</h1>
      {isRouteErrorResponse(error) && <p>{error.status}</p>}
    </main>
  )
}

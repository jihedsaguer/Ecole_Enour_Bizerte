import { index, route } from '@react-router/dev/routes'
import type { RouteConfig } from '@react-router/dev/routes'
import { locales, pages } from './site.ts'

export default [
  index('pages/root-redirect.tsx'),
  ...locales.map((locale) =>
    route(locale, 'layouts/main-layout.tsx', { id: locale }, [
      ...pages.map((page) =>
        page.segment
          ? route(page.segment, page.file, { id: `${locale}-${page.id}` })
          : index(page.file, { id: `${locale}-${page.id}` }),
      ),
      route('*', 'pages/not-found.tsx', { id: `${locale}-not-found` }),
    ]),
  ),
  route('*', 'pages/not-found.tsx', { id: 'not-found' }),
] satisfies RouteConfig

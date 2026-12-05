// Single source of truth for locales and localized pages (POC).
// Used by src/routes.ts, react-router.config.ts and the UI. Keep it free of imports.

export const locales = ['fr', 'ar'] as const
export type Locale = (typeof locales)[number]

/**
 * Language of documents that belong to no locale (`/`, `/404`), and the language
 * `/` redirects to when the browser prefers neither. Provisional (Q-03).
 */
export const defaultLocale: Locale = 'fr'

export const pages = [
  { id: 'home', segment: '', file: 'pages/home.tsx' },
  { id: 'school', segment: 'school', file: 'pages/school.tsx' },
  { id: 'school-life', segment: 'school-life', file: 'pages/school-life.tsx' },
  {
    id: 'football-academy',
    segment: 'football-academy',
    file: 'pages/football-academy.tsx',
  },
  {
    id: 'pre-registration',
    segment: 'pre-registration',
    file: 'pages/pre-registration.tsx',
  },
  { id: 'contact', segment: 'contact', file: 'pages/contact.tsx' },
] as const

export const notFoundSegment = '404'

/** POC placeholder. `.invalid` can never resolve; replace with the real domain (Q-20). */
export const siteOrigin = 'https://poc-placeholder.invalid'

export function localizedPath(locale: Locale, segment: string): string {
  return segment ? `/${locale}/${segment}` : `/${locale}`
}

export function localeFromPath(pathname: string): Locale | null {
  const first = pathname.split('/')[1]
  return locales.find((locale) => locale === first) ?? null
}

/**
 * The registry page a localized path (`/<locale>/...`) points to, ignoring empty
 * segments, or undefined when no page matches.
 */
export function pageFromPath(
  pathname: string,
): (typeof pages)[number] | undefined {
  const segment = pathname.split('/').slice(2).filter(Boolean).join('/')
  return pages.find((candidate) => candidate.segment === segment)
}

/** The same page in another language, or that language's home page when there is none. */
export function equivalentPath(pathname: string, target: Locale): string {
  return localizedPath(target, pageFromPath(pathname)?.segment ?? '')
}

export const prerenderPaths: string[] = [
  '/',
  ...locales.flatMap((locale) =>
    pages.map((page) => localizedPath(locale, page.segment)),
  ),
  `/${notFoundSegment}`,
  ...locales.map((locale) => localizedPath(locale, notFoundSegment)),
]

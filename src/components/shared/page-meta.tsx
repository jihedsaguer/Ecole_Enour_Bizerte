import { defaultLocale, locales, localizedPath, siteOrigin } from '../../site.ts'
import type { Locale } from '../../site.ts'

type PageMetaProps = {
  title: string
  description: string
  /**
   * The indexable page being rendered; `locale: null` is the root page `/`, which
   * redirects to a language once hydrated. Omit for pages that must not be indexed.
   */
  page?: { locale: Locale | null; segment: string }
}

const url = (path: string) => `${siteOrigin}${path}`

/** React 19 moves these elements into <head>, during prerendering and in the browser. */
export function PageMeta({ title, description, page }: PageMetaProps) {
  const path = (locale: Locale | null, segment: string) =>
    locale ? localizedPath(locale, segment) : '/'

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      {page ? (
        <>
          <link rel="canonical" href={url(path(page.locale, page.segment))} />
          {locales.map((locale) => (
            <link
              key={locale}
              rel="alternate"
              hrefLang={locale}
              href={url(localizedPath(locale, page.segment))}
            />
          ))}
          <link
            rel="alternate"
            hrefLang="x-default"
            href={url(
              path(page.segment ? defaultLocale : null, page.segment),
            )}
          />
        </>
      ) : (
        <meta name="robots" content="noindex" />
      )}
    </>
  )
}

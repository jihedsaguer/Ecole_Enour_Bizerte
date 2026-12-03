import { useTranslation } from 'react-i18next'
import { Link, useLocation } from 'react-router'
import { cn } from '@/lib/utils.ts'
import { defaultLocale, localeFromPath, localizedPath } from '@/site.ts'

type BrandProps = {
  /** Size, colour and focus outline for the surface it sits on. */
  className?: string
  /** `false` renders plain text, where a home link would only repeat the navigation. */
  linked?: boolean
}

/** Text brand, by default linking to the current language's home page. */
export function Brand({ className, linked = true }: BrandProps) {
  const { t } = useTranslation()
  const locale = localeFromPath(useLocation().pathname) ?? defaultLocale

  if (!linked) {
    return (
      <p className={cn('leading-tight font-bold', className)}>
        {t('brand.name')}
      </p>
    )
  }

  return (
    <Link
      to={localizedPath(locale, '')}
      className={cn(
        'inline-flex min-h-11 items-center leading-tight font-bold focus-visible:outline-2 focus-visible:outline-offset-2',
        className,
      )}
    >
      {t('brand.name')}
    </Link>
  )
}

import { ArrowRightIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link, useLocation } from 'react-router'
import { SectionHeading } from '@/components/shared/section-heading.tsx'
import { Button } from '@/components/ui/button.tsx'
import { defaultLocale, localeFromPath, localizedPath } from '@/site.ts'

// Default Button height is below the 44 px target; the faint default ring is
// replaced by a solid navy outline; labels wrap with enlarged text.
const buttonClass =
  'min-h-11 max-w-full gap-2 px-5 text-base font-semibold whitespace-normal focus-visible:border-transparent focus-visible:ring-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid outline-ring'

const headingId = 'page-links-heading'

/** Closing block of a content page: contact and pre-registration buttons. */
export function PageLinks() {
  const { t } = useTranslation()
  const locale = localeFromPath(useLocation().pathname) ?? defaultLocale

  return (
    <section aria-labelledby={headingId} className="mt-16">
      <SectionHeading id={headingId}>{t('pageLinks.heading')}</SectionHeading>
      <p className="mt-4 max-w-prose text-lg leading-relaxed text-foreground">
        {t('pageLinks.text')}
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <Button asChild className={buttonClass}>
          <Link to={localizedPath(locale, 'contact')}>
            {t('pageLinks.contact')}
            <ArrowRightIcon aria-hidden="true" className="size-4 rtl:-scale-x-100" />
          </Link>
        </Button>
        <Button asChild variant="secondary" className={buttonClass}>
          <Link to={localizedPath(locale, 'pre-registration')}>
            {t('pageLinks.preRegistration')}
            <ArrowRightIcon aria-hidden="true" className="size-4 rtl:-scale-x-100" />
          </Link>
        </Button>
      </div>
    </section>
  )
}

import { ArrowRightIcon, MailIcon, SmartphoneIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link, useLocation } from 'react-router'
import { SectionHeading } from '@/components/shared/section-heading.tsx'
import { Button } from '@/components/ui/button.tsx'
import { contact } from '@/data/contact.ts'
import { defaultLocale, localeFromPath, localizedPath } from '@/site.ts'

// Phone and email read left to right inside Arabic text too.
const directLinkClass =
  'inline-flex min-h-11 items-center gap-2 font-semibold wrap-anywhere text-foreground underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring'

/** Contact call to action (pre-registration has its own section). */
export function HomeContactCta() {
  const { t } = useTranslation()
  const locale = localeFromPath(useLocation().pathname) ?? defaultLocale

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <SectionHeading>{t('home.contactCta.heading')}</SectionHeading>
      <p className="mt-4 max-w-prose text-lg leading-relaxed text-foreground">
        {t('home.contactCta.text')}
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3">
        {/* Default Button height is below the 44 px target. The faint default ring
            is replaced by a solid navy outline. max-w-full and whitespace-normal let
            the label wrap with enlarged text instead of overflowing. */}
        <Button
          asChild
          className="min-h-11 max-w-full gap-2 px-5 text-base font-semibold whitespace-normal focus-visible:border-transparent focus-visible:ring-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid outline-ring"
        >
          <Link to={localizedPath(locale, 'contact')}>
            {t('home.contactCta.button')}
            <ArrowRightIcon aria-hidden="true" className="size-4 rtl:-scale-x-100" />
          </Link>
        </Button>
        <a href={contact.mobile.href} dir="ltr" className={directLinkClass}>
          <SmartphoneIcon aria-hidden="true" className="size-5 shrink-0" />
          {contact.mobile.display}
        </a>
        <a href={contact.email.href} dir="ltr" className={directLinkClass}>
          <MailIcon aria-hidden="true" className="size-5 shrink-0" />
          {contact.email.display}
        </a>
      </div>
    </div>
  )
}

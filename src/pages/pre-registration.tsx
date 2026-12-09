import { MailIcon, SmartphoneIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useLocation } from 'react-router'
import { PageMeta } from '@/components/shared/page-meta.tsx'
import { SectionHeading } from '@/components/shared/section-heading.tsx'
import { contact } from '@/data/contact.ts'
import { PreRegistrationForm } from '@/sections/pre-registration-form.tsx'
import { defaultLocale, localeFromPath } from '@/site.ts'

// Phone and email read left to right inside Arabic text too.
const directLinkClass =
  'inline-flex min-h-11 items-center gap-2 font-semibold wrap-anywhere text-foreground underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring'

export default function PreRegistrationPage() {
  const { t } = useTranslation()
  const locale = localeFromPath(useLocation().pathname) ?? defaultLocale

  return (
    <>
      <PageMeta
        title={t('preRegistration.title')}
        description={t('preRegistration.description')}
        page={{ locale, segment: 'pre-registration' }}
      />
      <div className="mx-auto max-w-6xl px-4 py-12">
        {/* Smaller on phones, and long words break rather than overflow with enlarged text. */}
        <h1 className="text-2xl leading-tight font-bold wrap-break-word text-foreground sm:text-3xl">
          {t('preRegistration.heading')}
        </h1>
        <p className="mt-4 max-w-prose text-lg leading-relaxed text-foreground">
          {t('preRegistration.intro')}
        </p>
        <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <section aria-labelledby="pre-registration-form-heading">
            <SectionHeading id="pre-registration-form-heading">
              {t('preRegistration.form.heading')}
            </SectionHeading>
            <PreRegistrationForm />
          </section>
          <section aria-labelledby="pre-registration-direct-heading">
            <SectionHeading id="pre-registration-direct-heading">
              {t('preRegistration.direct.heading')}
            </SectionHeading>
            <p className="mt-4 max-w-prose leading-relaxed text-foreground">
              {t('preRegistration.direct.text')}
            </p>
            <ul className="mt-4 flex flex-col items-start gap-2">
              <li>
                <a href={contact.mobile.href} dir="ltr" className={directLinkClass}>
                  <SmartphoneIcon aria-hidden="true" className="size-5 shrink-0" />
                  {contact.mobile.display}
                </a>
              </li>
              <li>
                <a href={contact.email.href} dir="ltr" className={directLinkClass}>
                  <MailIcon aria-hidden="true" className="size-5 shrink-0" />
                  {contact.email.display}
                </a>
              </li>
            </ul>
          </section>
        </div>
      </div>
    </>
  )
}

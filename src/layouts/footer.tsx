import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import { MailIcon, MapPinIcon, SmartphoneIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { contact } from '@/data/contact.ts'
import { copyrightYear } from '@/data/site-info.ts'
import { Brand } from './brand.tsx'
import { NavLinks } from './nav-links.tsx'

const linkClass =
  'inline-flex min-h-11 items-center text-base wrap-anywhere text-footer-foreground underline-offset-4 hover:text-footer-strong hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-footer-strong'

// The red rule is decorative; the heading text stays white.
const headingClass =
  'border-b-2 border-primary pb-3 text-[1.0625rem] font-bold text-footer-strong'

type ContactItemProps = {
  icon: LucideIcon
  label: string
  children: ReactNode
}

/** One row of a <dl>: decorative icon, label for screen readers, value. */
function ContactItem({ icon: Icon, label, children }: ContactItemProps) {
  return (
    <div className="flex items-start gap-3">
      <Icon aria-hidden="true" className="mt-3 size-5 shrink-0" />
      <div className="min-w-0">
        <dt className="sr-only">{label}</dt>
        <dd>{children}</dd>
      </div>
    </div>
  )
}

export function Footer() {
  const { t } = useTranslation()

  return (
    // Each band carries its own safe-area padding so its colour reaches the
    // screen edges. Insets are physical, hence pl/pr rather than ps/pe.
    <footer className="bg-footer text-footer-foreground">
      <div className="pr-[env(safe-area-inset-right)] pl-[env(safe-area-inset-left)]">
        {/* A wider contact column keeps the email on one line from 768 px. */}
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-8 md:grid-cols-[1fr_1fr_1.3fr]">
          <div>
            <Brand linked={false} className="text-lg text-footer-strong" />
            <address className="mt-1 not-italic">
              <dl>
                <ContactItem icon={MapPinIcon} label={t('footer.address')}>
                  <span lang={contact.address.lang} dir="ltr" className="block py-2.5">
                    {contact.address.text}
                  </span>
                </ContactItem>
              </dl>
            </address>
          </div>
          <div>
            <h2 className={headingClass}>{t('footer.navHeading')}</h2>
            <nav aria-label={t('footer.navLabel')} className="mt-1">
              {/* Two columns keep the footer within its height budget as pages
                  are added. Long labels wrap inside their column on two snug
                  lines that fit the 44 px row, and break anywhere with
                  enlarged text rather than overflow. */}
              <NavLinks
                tone="footer"
                className="grid grid-cols-2 items-start gap-x-6 [&_a]:leading-snug [&_a]:wrap-anywhere"
              />
            </nav>
          </div>
          <div>
            <h2 className={headingClass}>{t('footer.contactHeading')}</h2>
            <address className="mt-1 not-italic">
              <dl>
                <ContactItem icon={SmartphoneIcon} label={t('footer.mobile')}>
                  <a href={contact.mobile.href} dir="ltr" className={linkClass}>
                    {contact.mobile.display}
                  </a>
                </ContactItem>
                <ContactItem icon={MailIcon} label={t('footer.email')}>
                  <a href={contact.email.href} dir="ltr" className={linkClass}>
                    {contact.email.display}
                  </a>
                </ContactItem>
              </dl>
            </address>
          </div>
        </div>
      </div>
      <div className="bg-footer-bar pr-[env(safe-area-inset-right)] pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)]">
        <p className="mx-auto flex min-h-14 max-w-6xl items-center justify-center px-4 py-3 text-center text-sm">
          {t('footer.copyright', {
            year: copyrightYear,
            name: t('brand.name'),
          })}
        </p>
      </div>
    </footer>
  )
}

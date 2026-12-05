import { useRef, useState, useSyncExternalStore } from 'react'
import type { FormEvent, MouseEvent, ReactNode } from 'react'
import { flushSync } from 'react-dom'
import { CircleAlertIcon, MailIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button.tsx'
import {
  gradeLevels,
  maxLengths,
  phoneDigits,
  recipientEmail,
} from '@/data/pre-registration.ts'
import type { GradeLevel } from '@/data/pre-registration.ts'
import { i18nByLocale } from '@/i18n/index.ts'
import { cn } from '@/lib/utils.ts'

type Values = {
  parentName: string
  phone: string
  email: string
  childName: string
  level: GradeLevel | ''
  message: string
  consent: boolean
}

type FieldName = keyof Values
type Errors = Partial<Record<FieldName, string>>

const emptyValues: Values = {
  parentName: '',
  phone: '',
  email: '',
  childName: '',
  level: '',
  message: '',
  consent: false,
}

// Display order, also the order of the error summary.
const fieldOrder: FieldName[] = [
  'parentName',
  'phone',
  'email',
  'childName',
  'level',
  'message',
  'consent',
]

const fieldId = (name: FieldName) => `pre-registration-${name}`

// The submit button only works once React has attached; before that (or
// without JavaScript) it is disabled, like the hero slider controls.
const subscribeNothing = () => () => {}
const isTrue = () => true
const isFalse = () => false

const controlClass =
  'mt-2 block min-h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-base text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-invalid:border-2 aria-invalid:border-primary'

/**
 * The phone number with Arabic-Indic (٠-٩) and Eastern Arabic-Indic (۰-۹) digits
 * turned into ASCII digits, as typed on Arabic keyboards.
 */
function normalisePhone(phone: string): string {
  return phone
    .trim()
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 0x06f0))
}

/** Error keys (`preRegistration.form.errors.*`) for the current values; empty when valid. */
function validate(values: Values): Partial<Record<FieldName, string>> {
  const errors: Partial<Record<FieldName, string>> = {}
  if (!values.parentName.trim()) errors.parentName = 'parentNameRequired'

  const phone = normalisePhone(values.phone)
  const digits = phone.replace(/\D/g, '').length
  if (!phone) errors.phone = 'phoneRequired'
  else if (
    !/^\+?[\d ]+$/.test(phone) ||
    digits < phoneDigits.min ||
    digits > phoneDigits.max
  )
    errors.phone = 'phoneInvalid'

  const email = values.email.trim()
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    errors.email = 'emailInvalid'

  if (!values.level) errors.level = 'levelRequired'
  if (!values.consent) errors.consent = 'consentRequired'
  return errors
}

/** A mailto: URL to the school, always written in French (fixed French instance). */
function composeMailto(values: Values): string {
  const french = i18nByLocale.fr
  const t = (key: string) => french.t(key)
  const line = (key: string, value: string) =>
    `${t(`preRegistration.email.${key}`)} : ${
      // Same line breaks as the rest of the body.
      value.trim().replace(/\r?\n/g, '\r\n') || t('preRegistration.email.notProvided')
    }`
  const body = [
    t('preRegistration.email.greeting'),
    '',
    t('preRegistration.email.intro'),
    '',
    line('parentName', values.parentName),
    line('phone', normalisePhone(values.phone)),
    line('email', values.email),
    line('childName', values.childName),
    line(
      'level',
      values.level ? t(`preRegistration.form.${values.level}`) : '',
    ),
    line('message', values.message),
    '',
    t('preRegistration.email.consent'),
  ].join('\r\n')

  return `mailto:${recipientEmail}?subject=${encodeURIComponent(
    t('preRegistration.email.subject'),
  )}&body=${encodeURIComponent(body)}`
}

type FieldProps = {
  name: FieldName
  label: string
  required?: boolean
  hint?: string
  error?: string
  children: ReactNode
}

/** Label, optional hint and error message around one control. */
function Field({ name, label, required = false, hint, error, children }: FieldProps) {
  const { t } = useTranslation()
  const id = fieldId(name)

  return (
    <div>
      <label htmlFor={id} className="block font-semibold text-foreground">
        {label}{' '}
        <span className="font-normal text-muted-foreground">
          ({t(required ? 'preRegistration.form.required' : 'preRegistration.form.optional')})
        </span>
      </label>
      {hint && (
        <p id={`${id}-hint`} className="mt-1 text-sm text-muted-foreground">
          {hint}
        </p>
      )}
      {error && <FieldError id={`${id}-error`}>{error}</FieldError>}
      {children}
    </div>
  )
}

/** Error text with an icon and a hidden "Error:" prefix: never colour alone. */
function FieldError({ id, children }: { id: string; children: ReactNode }) {
  const { t } = useTranslation()

  return (
    <p id={id} className="mt-1 flex items-start gap-2 text-sm font-semibold text-primary">
      <CircleAlertIcon aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
      <span>
        <span className="sr-only">{t('preRegistration.form.errorPrefix')} </span>
        {children}
      </span>
    </p>
  )
}

/** Ids of a control's hint and error, for aria-describedby. */
function describedBy(name: FieldName, hasHint: boolean, hasError: boolean) {
  const id = fieldId(name)
  const ids = [hasHint && `${id}-hint`, hasError && `${id}-error`].filter(Boolean)
  return ids.length ? ids.join(' ') : undefined
}

/**
 * Pre-registration form. Nothing is stored or sent by the site: a valid form
 * opens the visitor's email application with a message to the school.
 */
export function PreRegistrationForm() {
  const { t } = useTranslation()
  const hydrated = useSyncExternalStore(subscribeNothing, isTrue, isFalse)
  const [values, setValues] = useState<Values>(emptyValues)
  // null until the first submit; afterwards errors follow the values.
  const [errorKeys, setErrorKeys] = useState<Partial<Record<FieldName, string>> | null>(null)
  const [opened, setOpened] = useState(false)
  const summaryRef = useRef<HTMLDivElement>(null)

  const errors: Errors = {}
  for (const [name, key] of Object.entries(errorKeys ?? {})) {
    // Only the phone message uses min/max; other messages ignore them.
    errors[name as FieldName] = t(`preRegistration.form.errors.${key}`, {
      min: phoneDigits.min,
      max: phoneDigits.max,
    })
  }
  const errorList = fieldOrder.filter((name) => errors[name])

  const update = <K extends FieldName>(name: K, value: Values[K]) => {
    const next = { ...values, [name]: value }
    setValues(next)
    setOpened(false)
    if (errorKeys) setErrorKeys(validate(next))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const found = validate(values)
    if (Object.keys(found).length > 0) {
      // Render the summary now, so it can take focus.
      flushSync(() => {
        setErrorKeys(found)
        setOpened(false)
      })
      summaryRef.current?.focus()
      return
    }
    setErrorKeys({})
    setOpened(true)
    // The page and its values stay; the email application opens over it.
    window.location.href = composeMailto(values)
  }

  const focusField = (event: MouseEvent<HTMLAnchorElement>, name: FieldName) => {
    event.preventDefault()
    document.getElementById(fieldId(name))?.focus()
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="mt-6 max-w-2xl">
      {errorList.length > 0 && (
        <div
          ref={summaryRef}
          tabIndex={-1}
          aria-labelledby="pre-registration-summary-title"
          className="mb-8 border-s-4 border-primary bg-muted p-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <h3
            id="pre-registration-summary-title"
            className="flex items-start gap-2 font-bold text-foreground"
          >
            <CircleAlertIcon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
            {t('preRegistration.form.summaryTitle')}
          </h3>
          <ul className="mt-2">
            {errorList.map((name) => (
              <li key={name}>
                <a
                  href={`#${fieldId(name)}`}
                  onClick={(event) => focusField(event, name)}
                  className="inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  {errors[name]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <p className="text-muted-foreground">{t('preRegistration.form.requiredNote')}</p>

      <div className="mt-6 flex flex-col gap-6">
        <Field
          name="parentName"
          label={t('preRegistration.form.parentName')}
          required
          error={errors.parentName}
        >
          <input
            id={fieldId('parentName')}
            name="parentName"
            type="text"
            autoComplete="name"
            maxLength={maxLengths.parentName}
            aria-required="true"
            aria-invalid={errors.parentName ? true : undefined}
            aria-describedby={describedBy('parentName', false, !!errors.parentName)}
            value={values.parentName}
            onChange={(event) => update('parentName', event.target.value)}
            className={controlClass}
          />
        </Field>

        <Field
          name="phone"
          label={t('preRegistration.form.phone')}
          required
          hint={t('preRegistration.form.phoneHint')}
          error={errors.phone}
        >
          <input
            id={fieldId('phone')}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            dir="ltr"
            maxLength={maxLengths.phone}
            aria-required="true"
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={describedBy('phone', true, !!errors.phone)}
            value={values.phone}
            onChange={(event) => update('phone', event.target.value)}
            className={cn(controlClass, 'text-start')}
          />
        </Field>

        <Field name="email" label={t('preRegistration.form.email')} error={errors.email}>
          <input
            id={fieldId('email')}
            name="email"
            type="email"
            autoComplete="email"
            dir="ltr"
            maxLength={maxLengths.email}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={describedBy('email', false, !!errors.email)}
            value={values.email}
            onChange={(event) => update('email', event.target.value)}
            className={cn(controlClass, 'text-start')}
          />
        </Field>

        <Field name="childName" label={t('preRegistration.form.childName')}>
          <input
            id={fieldId('childName')}
            name="childName"
            type="text"
            autoComplete="off"
            maxLength={maxLengths.childName}
            value={values.childName}
            onChange={(event) => update('childName', event.target.value)}
            className={controlClass}
          />
        </Field>

        <Field
          name="level"
          label={t('preRegistration.form.level')}
          required
          error={errors.level}
        >
          <select
            id={fieldId('level')}
            name="level"
            aria-required="true"
            aria-invalid={errors.level ? true : undefined}
            aria-describedby={describedBy('level', false, !!errors.level)}
            value={values.level}
            onChange={(event) => update('level', event.target.value as GradeLevel | '')}
            className={controlClass}
          >
            <option value="">{t('preRegistration.form.levelPlaceholder')}</option>
            {gradeLevels.map((level) => (
              <option key={level} value={level}>
                {t(`preRegistration.form.${level}`)}
              </option>
            ))}
          </select>
        </Field>

        <Field
          name="message"
          label={t('preRegistration.form.message')}
          hint={t('preRegistration.form.messageHint', { max: maxLengths.message })}
        >
          <textarea
            id={fieldId('message')}
            name="message"
            rows={5}
            maxLength={maxLengths.message}
            aria-describedby={describedBy('message', true, false)}
            value={values.message}
            onChange={(event) => update('message', event.target.value)}
            className={controlClass}
          />
        </Field>

        <div>
          {errors.consent && (
            <FieldError id={`${fieldId('consent')}-error`}>{errors.consent}</FieldError>
          )}
          <div className="mt-2 flex items-start gap-3">
            {/* 24 px box; the whole label is part of the target. */}
            <input
              id={fieldId('consent')}
              name="consent"
              type="checkbox"
              aria-required="true"
              aria-invalid={errors.consent ? true : undefined}
              aria-describedby={[
                `${fieldId('consent')}-privacy`,
                errors.consent && `${fieldId('consent')}-error`,
              ]
                .filter(Boolean)
                .join(' ')}
              checked={values.consent}
              onChange={(event) => update('consent', event.target.checked)}
              className="mt-2.5 size-6 shrink-0 accent-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            />
            <label
              htmlFor={fieldId('consent')}
              className="flex min-h-11 items-center font-semibold text-foreground"
            >
              <span>
                {t('preRegistration.form.consent')}{' '}
                <span className="font-normal text-muted-foreground">
                  ({t('preRegistration.form.required')})
                </span>
              </span>
            </label>
          </div>
          <p
            id={`${fieldId('consent')}-privacy`}
            className="mt-2 max-w-prose text-sm leading-relaxed text-muted-foreground"
          >
            {t('preRegistration.form.privacy')}
          </p>
        </div>
      </div>

      <Button
        type="submit"
        disabled={!hydrated}
        className="mt-8 min-h-11 max-w-full gap-2 px-5 text-base font-semibold whitespace-normal focus-visible:border-transparent focus-visible:ring-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid outline-ring"
      >
        <MailIcon aria-hidden="true" className="size-4" />
        {t('preRegistration.form.submit')}
      </Button>

      {/* Always present, so the message is announced when it appears. Never claims the email was sent. */}
      <p aria-live="polite" className="mt-4 max-w-prose font-semibold text-foreground">
        {opened ? t('preRegistration.form.opened') : null}
      </p>
    </form>
  )
}

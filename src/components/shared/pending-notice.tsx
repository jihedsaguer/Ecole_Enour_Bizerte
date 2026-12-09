import { HourglassIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'

type PendingNoticeProps = {
  /** Translated text naming the information the school has not supplied yet. */
  text: string
}

/** Information still awaited from the school, with a visible label (not colour alone). */
export function PendingNotice({ text }: PendingNoticeProps) {
  const { t } = useTranslation()

  return (
    <div className="mt-4 flex max-w-prose items-start gap-3 bg-muted p-4 text-foreground">
      <HourglassIcon aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
      <p>
        <strong className="block font-semibold">{t('pending.label')}</strong>
        {text}
      </p>
    </div>
  )
}

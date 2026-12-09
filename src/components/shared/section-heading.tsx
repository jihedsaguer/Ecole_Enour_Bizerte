import type { ReactNode } from 'react'
import { cn } from '@/lib/utils.ts'

type SectionHeadingProps = {
  children: ReactNode
  id?: string
  className?: string
}

/** Page section heading (h2): navy, bold, with a decorative 2 px primary rule. */
export function SectionHeading({ children, id, className }: SectionHeadingProps) {
  return (
    <h2
      id={id}
      className={cn(
        // Long words break rather than overflow with enlarged text on narrow screens.
        'border-b-2 border-primary pb-3 text-xl leading-snug font-bold wrap-break-word text-foreground',
        className,
      )}
    >
      {children}
    </h2>
  )
}

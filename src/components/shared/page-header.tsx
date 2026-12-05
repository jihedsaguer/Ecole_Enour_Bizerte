type PageHeaderProps = {
  heading: string
  intro: string
}

/** Page title (h1) and introduction, as on the pre-registration page. */
export function PageHeader({ heading, intro }: PageHeaderProps) {
  return (
    <>
      {/* Smaller on phones, and long words break rather than overflow with enlarged text. */}
      <h1 className="text-2xl leading-tight font-bold wrap-break-word text-foreground sm:text-3xl">
        {heading}
      </h1>
      <p className="mt-4 max-w-prose text-lg leading-relaxed text-foreground">{intro}</p>
    </>
  )
}

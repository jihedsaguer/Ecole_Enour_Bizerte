import { useTranslation } from 'react-i18next'
import { footballHeroPhoto as photo } from '@/data/mock/sport-photos.ts'

/**
 * Full-bleed photo with the page title on a solid navy panel directly under it
 * (never on the photo). The only eagerly loaded, high-priority image of the page.
 */
export function FootballHero() {
  const { t } = useTranslation()

  return (
    <div className="bg-secondary text-secondary-foreground">
      {/* 4:3 on phones, 16:9 from 640 px, about 21:9 from lg; never mirrored. */}
      <img
        src={photo.src}
        srcSet={photo.candidates
          .map((candidate) => `${candidate.src} ${candidate.width}w`)
          .join(', ')}
        sizes="100vw"
        width={photo.width}
        height={photo.height}
        alt={t(`mock.sportPhotos.${photo.altKey}`)}
        loading="eager"
        fetchPriority="high"
        decoding="async"
        style={{ objectPosition: photo.objectPosition }}
        className="aspect-4/3 w-full bg-muted object-cover sm:aspect-video lg:aspect-21/9 lg:max-h-[70dvh]"
      />
      <div className="mx-auto max-w-6xl px-4 py-8">
        {/* Smaller on phones, and long words break rather than overflow with enlarged text. */}
        <h1 className="text-2xl leading-tight font-bold wrap-break-word sm:text-3xl lg:text-4xl">
          {t('footballAcademy.heading')}
        </h1>
        <p className="mt-3 max-w-prose text-lg leading-relaxed">{t('footballAcademy.intro')}</p>
        <p className="mt-5 inline-block rounded-sm bg-background px-3 py-1.5 text-sm font-medium text-foreground">
          {t('provisionalPhoto.caption')}
        </p>
      </div>
    </div>
  )
}

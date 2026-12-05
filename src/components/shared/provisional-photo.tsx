import { useTranslation } from 'react-i18next'
import type { HomeSlide } from '@/data/mock/home-slides.ts'

type ProvisionalPhotoProps = {
  /** A provisional stock photo record (src/data/mock/). */
  photo: HomeSlide
  /** Translated alt text. */
  alt: string
  /** `sizes` attribute matching the photo's layout width. */
  sizes: string
  className?: string
  /** Classes of the image; defaults to the photo's natural ratio at full width. */
  imgClassName?: string
  /** CSS object-position, for cropped frames. */
  objectPosition?: string
}

/** A provisional stock photo with a visible caption; never mirrored, lazy-loaded. */
export function ProvisionalPhoto({
  photo,
  alt,
  sizes,
  className,
  imgClassName = 'h-auto w-full bg-muted',
  objectPosition,
}: ProvisionalPhotoProps) {
  const { t } = useTranslation()

  return (
    <figure className={className}>
      <img
        src={photo.src}
        srcSet={photo.candidates
          .map((candidate) => `${candidate.src} ${candidate.width}w`)
          .join(', ')}
        sizes={sizes}
        width={photo.width}
        height={photo.height}
        alt={alt}
        loading="lazy"
        decoding="async"
        style={objectPosition ? { objectPosition } : undefined}
        className={imgClassName}
      />
      <figcaption className="mt-2 text-sm text-muted-foreground">
        {t('provisionalPhoto.caption')}
      </figcaption>
    </figure>
  )
}

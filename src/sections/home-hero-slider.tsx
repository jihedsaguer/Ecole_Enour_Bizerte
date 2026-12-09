import { useEffect, useState, useSyncExternalStore } from 'react'
import type { CSSProperties, FocusEvent } from 'react'
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  PauseIcon,
  PlayIcon,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button.tsx'
import { homeSlides } from '@/data/mock/home-slides.ts'
import { fadeMs, intervalMs } from '@/data/home-slider.ts'
import { cn } from '@/lib/utils.ts'

// Browser state read through useSyncExternalStore. The server snapshots describe
// the prerendered HTML (motion allowed, page visible, not hydrated), so the first
// client render matches it and nothing reads the browser during rendering.
const reducedMotionQuery = '(prefers-reduced-motion: reduce)'

function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia(reducedMotionQuery)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

const prefersReducedMotion = () => window.matchMedia(reducedMotionQuery).matches

function subscribeVisibility(onChange: () => void) {
  document.addEventListener('visibilitychange', onChange)
  return () => document.removeEventListener('visibilitychange', onChange)
}

const isPageHidden = () => document.visibilityState === 'hidden'
const subscribeNothing = () => () => {}
const isTrue = () => true
const isFalse = () => false

// White icon buttons on the navy control bar: 44 × 44 with a solid white focus
// outline (the default ring is too faint). The outline colour is set without the
// focus-visible variant so Button's transition-all never animates it.
const controlClass =
  'size-11 rounded-md text-secondary-foreground outline-secondary-foreground hover:bg-white/10 hover:text-secondary-foreground focus-visible:border-transparent focus-visible:ring-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid'

const total = homeSlides.length

/**
 * Crossfading photo slider. Autoplay (a user-approved exception) stops with the
 * pause button, on hover, while focus is inside, in a hidden tab and when the
 * visitor prefers reduced motion.
 */
export function HomeHeroSlider() {
  const { t } = useTranslation()
  // `previous` stays visible under the incoming photo while it fades in.
  const [position, setPosition] = useState<{
    index: number
    previous: number | null
  }>({ index: 0, previous: null })
  const [playing, setPlaying] = useState(true)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    prefersReducedMotion,
    isFalse,
  )
  const pageHidden = useSyncExternalStore(
    subscribeVisibility,
    isPageHidden,
    isFalse,
  )
  // Controls stay invisible and disabled in the prerendered HTML, so they are
  // never dead controls without JavaScript; their space is reserved, so nothing
  // shifts on hydration.
  const hydrated = useSyncExternalStore(subscribeNothing, isTrue, isFalse)

  const { index, previous } = position
  const rotating = playing && !reducedMotion
  const running = rotating && !hovered && !focused && !pageHidden

  useEffect(() => {
    if (!running) return
    // One timer per shown photo: any change of photo or pause state clears it,
    // so manual navigation restarts the countdown and timers never stack.
    const timer = window.setTimeout(() => {
      setPosition((current) => ({
        index: (current.index + 1) % total,
        previous: current.index,
      }))
    }, intervalMs)
    return () => window.clearTimeout(timer)
  }, [running, index])

  const show = (target: number) => {
    const next = (target + total) % total
    setPosition((current) =>
      current.index === next ? current : { index: next, previous: current.index },
    )
  }

  const togglePlaying = () => {
    // Starting rotation from the keyboard leaves focus on this button; clear the
    // focus pause so it starts at once (moving focus inside pauses it again).
    if (!playing) setFocused(false)
    setPlaying(!playing)
  }

  const handleBlur = (event: FocusEvent<HTMLElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false)
  }

  return (
    <section
      aria-roledescription={t('slider.roleCarousel')}
      aria-label={t('slider.label')}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={handleBlur}
      className="relative bg-secondary"
    >
      <div
        aria-live={running ? 'off' : 'polite'}
        style={{ '--slide-fade': `${fadeMs}ms` } as CSSProperties}
        className="relative aspect-4/3 w-full overflow-hidden sm:aspect-video lg:aspect-16/7 lg:max-h-[70dvh] lg:min-h-104"
      >
        {homeSlides.map((slide, slideIndex) => {
          const current = slideIndex === index
          // Only the current photo, the one fading out and the next one are
          // rendered (display), so lazy loading fetches one photo ahead.
          const rendered =
            current ||
            slideIndex === previous ||
            slideIndex === (index + 1) % total

          return (
            <div
              key={slide.id}
              role="group"
              aria-roledescription={t('slider.roleSlide')}
              aria-label={t('slider.slide', {
                index: slideIndex + 1,
                total,
              })}
              aria-hidden={current ? undefined : true}
              inert={!current}
              className={cn(
                'absolute inset-0 transition-opacity duration-(--slide-fade) ease-in-out motion-reduce:transition-none motion-reduce:duration-0',
                rendered ? 'block' : 'hidden',
                current && 'z-10',
                current || slideIndex === previous ? 'opacity-100' : 'opacity-0',
                // A photo shown again after being hidden fades in from transparent.
                // Not on first load: the first photo is visible at once.
                current && previous !== null && 'starting:opacity-0',
              )}
            >
              <img
                src={slide.src}
                srcSet={slide.candidates
                  .map((candidate) => `${candidate.src} ${candidate.width}w`)
                  .join(', ')}
                sizes="100vw"
                width={slide.width}
                height={slide.height}
                alt={t(`mock.homeSlides.${slide.altKey}`)}
                loading={slideIndex === 0 ? 'eager' : 'lazy'}
                fetchPriority={slideIndex === 0 ? 'high' : 'low'}
                decoding="async"
                style={{ objectPosition: slide.objectPosition }}
                className="size-full object-cover"
              />
            </div>
          )
        })}
      </div>
      {/* Below the photo on phones; over its bottom inline end from lg, above the
          tile band that overlaps the hero. Same order as the reading direction. */}
      <div className="flex justify-center bg-secondary px-2 py-1 lg:absolute lg:inset-e-4 lg:bottom-14 lg:z-20 lg:rounded-lg lg:px-1">
        <div
          className={cn(
            // Eight 44 px buttons fit one row from about 370 px wide; they wrap below.
            'flex flex-wrap items-center justify-center sm:gap-x-1',
            !hydrated && 'invisible',
          )}
        >
          <Button
            type="button"
            variant="ghost"
            disabled={!hydrated}
            size="icon"
            aria-label={t('slider.previous')}
            onClick={() => show(index - 1)}
            className={controlClass}
          >
            <ChevronLeftIcon aria-hidden="true" className="size-6 rtl:-scale-x-100" />
          </Button>
          {homeSlides.map((slide, slideIndex) => (
            <Button
              key={slide.id}
              type="button"
              variant="ghost"
              disabled={!hydrated}
              size="icon"
              aria-label={t('slider.goTo', { index: slideIndex + 1 })}
              aria-current={slideIndex === index}
              onClick={() => show(slideIndex)}
              className={controlClass}
            >
              <span
                aria-hidden="true"
                className={cn(
                  'size-3 rounded-full border-2 border-secondary-foreground',
                  slideIndex === index && 'bg-secondary-foreground',
                )}
              />
            </Button>
          ))}
          <Button
            type="button"
            variant="ghost"
            disabled={!hydrated}
            size="icon"
            aria-label={t('slider.next')}
            onClick={() => show(index + 1)}
            className={controlClass}
          >
            <ChevronRightIcon aria-hidden="true" className="size-6 rtl:-scale-x-100" />
          </Button>
          {/* Hidden when reduced motion turns autoplay off: nothing to pause. */}
          {!reducedMotion && (
            <Button
              type="button"
              variant="ghost"
              disabled={!hydrated}
              size="icon"
              aria-label={playing ? t('slider.pause') : t('slider.play')}
              onClick={togglePlaying}
              className={controlClass}
            >
              {playing ? (
                <PauseIcon aria-hidden="true" className="size-5" />
              ) : (
                <PlayIcon aria-hidden="true" className="size-5" />
              )}
            </Button>
          )}
        </div>
      </div>
    </section>
  )
}

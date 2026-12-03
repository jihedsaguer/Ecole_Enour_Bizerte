import { useTranslation } from 'react-i18next'
import { HomeHeroSlider } from './home-hero-slider.tsx'

/**
 * Photo slider with the page title on a solid navy panel (never on the photo):
 * under the photo on phones, over its inline start from lg.
 */
export function HomeHero() {
  const { t } = useTranslation()

  return (
    <div className="relative flex flex-col">
      <div className="order-last bg-secondary lg:pointer-events-none lg:absolute lg:inset-x-0 lg:top-0 lg:bottom-10 lg:z-20 lg:flex lg:items-center lg:bg-transparent">
        <div className="mx-auto w-full max-w-6xl px-4 py-6 lg:py-0">
          <div className="text-secondary-foreground lg:pointer-events-auto lg:max-w-md lg:bg-secondary lg:p-8">
            <h1 className="text-2xl leading-tight font-bold sm:text-3xl lg:text-4xl">
              {t('home.heading')}
            </h1>
            <p className="mt-3 text-lg">{t('home.subtitle')}</p>
            <p className="mt-5 inline-block rounded-sm bg-background px-3 py-1.5 text-sm font-medium text-foreground">
              {t('home.provisionalImages')}
            </p>
          </div>
        </div>
      </div>
      <HomeHeroSlider />
    </div>
  )
}

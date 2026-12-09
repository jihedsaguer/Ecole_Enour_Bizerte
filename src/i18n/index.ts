import { createInstance } from 'i18next'
import type { i18n } from 'i18next'
import type { Locale } from '../site.ts'
import { ar } from './locales/ar.ts'
import { fr } from './locales/fr.ts'
import type { LocaleResource } from './resource-type.ts'

const resources = {
  // `satisfies` checks that the French source has every French plural form.
  fr: { translation: fr satisfies LocaleResource<typeof fr, 'fr'> },
  ar: { translation: ar },
}

// One fixed-language instance per locale. The URL picks the instance, so nothing
// ever calls changeLanguage() and rendering one page cannot affect another.
function createFixedInstance(lng: Locale): i18n {
  const instance = createInstance()
  void instance.init({
    lng,
    resources,
    fallbackLng: false,
    initAsync: false, // resources are bundled: ready before the first render
    interpolation: { escapeValue: false }, // React escapes output
  })
  return instance
}

export const i18nByLocale: Record<Locale, i18n> = {
  fr: createFixedInstance('fr'),
  ar: createFixedInstance('ar'),
}

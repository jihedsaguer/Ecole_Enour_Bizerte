import type { Locale } from '../site.ts'

/** CLDR plural categories, which i18next uses as key suffixes (`key_one`, `key_few`, …). */
type PluralCategories = {
  fr: 'one' | 'many' | 'other'
  ar: 'zero' | 'one' | 'two' | 'few' | 'many' | 'other'
}

type AnyCategory = PluralCategories[Locale]

/** A key is plural when the source has `<base>_other`. */
type BaseOf<Key> = Key extends `${infer Base}_other` ? Base : never

/**
 * The shape a locale's resources must have, derived from the French source:
 * the same keys, with each plural key expanded to every form of that language.
 * Missing and unknown keys are type errors.
 */
export type LocaleResource<Source, L extends Locale> = {
  [Key in keyof Source as Key extends `${BaseOf<keyof Source>}_${AnyCategory}`
    ? never
    : Key]: Source[Key] extends string
    ? string
    : LocaleResource<Source[Key], L>
} & {
  [Key in `${BaseOf<keyof Source>}_${PluralCategories[L]}`]: string
}

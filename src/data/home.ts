// Home page tiles and teasers, in display order. Texts live in the locale files
// (`home.<section>.<id>`); icons and colours live in the section components.
import { pages } from '@/site.ts'

type HomeTeaser = {
  /** Also the suffix of the item's translation keys. */
  id: string
  /** Target page in `pages` (src/site.ts). It turns into a link once that page is registered. */
  pageId?: string
}

export const quickLinks = [
  { id: 'preRegistration', pageId: 'pre-registration' },
  { id: 'menu', pageId: 'menu' },
  { id: 'contact', pageId: 'contact' },
] as const satisfies readonly HomeTeaser[]

export const overviewTeasers = [
  { id: 'school', pageId: 'school' },
  { id: 'learning', pageId: 'learning' },
  { id: 'schoolLife', pageId: 'school-life' },
] as const satisfies readonly HomeTeaser[]

export const highlights = [
  { id: 'football', pageId: 'football-academy' },
  { id: 'menu', pageId: 'menu' },
] as const satisfies readonly HomeTeaser[]

/** The segment of a registered page, or undefined while the page does not exist. */
export function existingPageSegment(pageId?: string): string | undefined {
  return pages.find((page) => page.id === pageId)?.segment
}

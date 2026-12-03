# Sitemap and content

The sitemap is **Provisional**: it is a proposal derived from the project information and has not been approved by the school (Q-15). Home is implemented with draft content (2026-12-03, see below); `/` is a language redirect page (2026-12-03); contact and not-found are still test pages, inside the shared layout (2026-12-01). French and Arabic page names, URL slugs and navigation labels are not approved.

## Proposed pages

| Page | Path (per language) | Purpose | Main sections |
|---|---|---|---|
| Home | language home (`/fr`, `/ar`) | First impression and routes into the site | Introduction, highlights, school life preview, current menu link, contact call to action |
| The school | `/school` | Identity and values | Presentation, educational values, student well-being |
| Learning | `/learning` | Teaching offer | Grades 1–6, subjects |
| School life | `/school-life` | Activities and events | Sports, extracurricular activities, events, photos |
| Football academy | `/football-academy` | Dedicated showcase | Coaches, training, equipment, competitions |
| Meal menu | `/menu` | Frequent parent visit | Current week's menu with its dates |
| Admissions | `/admissions` | Help prospective parents | How to enrol, contact call to action |
| Contact | `/contact` | Reach the school | Address, phones, email, hours, map |
| Not found | any other | Recovery | Message and link home |

- **Home as built (2026-12-03, Provisional):** hero slider with the title, subtitle and a "provisional images" label on a navy panel; quick-link tiles Admission, Meal menu, Contact; overview of the school, learning and school life; highlights band with the football academy and the weekly menu (empty state: no menu published); contact and admissions call to action with phone and email. Only Contact is linked; teasers for pages that do not exist yet show "Bientôt" / "قريباً" and become links once the page is registered in `src/site.ts` (Q-37). Texts are user-approved drafts from confirmed facts only (Q-32); slider photos are temporary stock images (Q-33). Layout details: [DESIGN-GUIDELINES.md](DESIGN-GUIDELINES.md#home-page-provisional).
- **Distinct URLs per language (Confirmed).** Each page above exists once per language. The `/fr/…` and `/ar/…` structure is suggested (Provisional), for example `/fr/contact` and `/ar/contact`, with the home pages at `/fr` and `/ar`. Slug language and trailing slashes: Q-27.
- **Root `/` (Confirmed, changed 2026-12-03):** after hydration it redirects to the browser's preferred language (`/fr` or `/ar`, French otherwise), replacing itself in history. Its prerendered page shows both school names and links to both languages, for crawlers and visitors without JavaScript. Details: [ARCHITECTURE.md](ARCHITECTURE.md#locale-routing-and-language-detection), Q-03, Q-38.
- **Adding a page:** register it in `src/site.ts`, which drives routes and prerendering.
- **Photos:** shown within pages. A separate gallery page is Open (Q-16).
- **Legal/privacy page:** need is Open (Q-06).
- Paths and slugs above are working names.

## Shared on every page (Provisional)

Header (official logo, navigation, persistent language switcher), footer (contact summary, navigation), skip-to-content link. All their text is translated. Navigation and the switcher are real links.

Implemented 2026-12-01 on localized pages, with a text brand in place of the logo until a clean version exists (Q-17); restyled 2026-12-02. The header strip shows email and phone; the footer shows the address, mobile and email the user chose ([brief](PROJECT-BRIEF.md#contact-information-unverified-published-by-user-decision-2026-12-01)) and a copyright line. The website is not shown (Q-20). Known mismatch: the contact test page still says it has no real contact details.

## SEO per page

| Item | Rule |
|---|---|
| Title and description | Unique per page and language, translated, factual |
| Heading | One descriptive `h1` |
| Canonical | The page's own URL in its own language |
| `hreflang` | Both language versions, only where they exist |
| Open Graph | Title, description, URL, locale; image only from approved material |
| XML sitemap | Every public localized page; not the not-found page |
| Internal links | Every public page reachable through links, with descriptive text |

**Local SEO (Bizerte):** state the school's name, address and phone consistently. The site shows the values chosen by the user (2026-12-01); school verification is pending (Q-02, Q-04). Mention Bizerte naturally; no keyword stuffing and no unsupported claims. External listings: Q-29.

**Structured data:** verified information only. Omit any property that is unverified or unknown. Until name and contact details are verified, publish none that depends on them.

## Content inventory

| Content | What we have | What is missing | Update frequency |
|---|---|---|---|
| School name | "Ecole Privée Enour" (Confirmed); Arabic "مدرسة النور الابتدائية الخاصة" supplied by the user (2026-12-01); the logo shows "Ecole Enour" and a different Arabic wording (Unverified) | School-approved official French and Arabic names (Q-04) | Rare |
| Logo | `src/assets/logo.jpg` (Confirmed) | Clean, uncut version and variants | Rare |
| Presentation and history | Private primary school, Bizerte, grades 1–6 | Description, history, director's message | Rare |
| Values and well-being | The topics only | All substance and text | Rare |
| Subjects | Arabic, French, English, mathematics, other curriculum subjects | Full list, programmes, timetables | Yearly |
| Sports | Sports activities exist | Which sports, schedules | Occasional |
| Other activities | Requested as a showcase topic | The activities themselves | Occasional |
| Football academy | Coaches, training, equipment, competitions exist | Names, schedules, ages, eligibility, fees, results | Occasional |
| Events | End-of-year celebrations, special events | Dates, descriptions, photos | Occasional |
| Meal menu | Published weekly, changes regularly | An actual menu, format, languages | Weekly |
| Admissions | Nothing | Conditions, process, required documents, dates, fees policy | Yearly |
| Contact | Address, mobile, email, website, chosen by the user 2026-12-01 (**Unverified** by the school); all but the website shown in the header strip and footer (2026-12-02); earlier values superseded | School verification (Q-02), opening hours, map location, social accounts | Rare |
| Photographs | Use of the supplied photographs approved by the director and parents (Confirmed); temporary Pexels stock photos in the Home slider, labelled as provisional (2026-12-03, Q-33) | Files in the repository, captions | Occasional |

Expected overall update rate: one to two times per week (Confirmed).

## Content updates (Confirmed: manual, by the developer)

The director does not edit the site. Proposed procedure (Provisional; owners and timing are Q-28):

1. The school sends the new content (for example, next week's menu).
2. Both French and Arabic text are prepared and approved.
3. The developer updates data files and translation resources.
4. Lint and build, then check both languages, including the generated pages.
5. Deploy, only with authorisation, and confirm the live pages.

Date-bound content (menus, events) always shows its dates. An out-of-date menu must be recognisable as such or replaced by an empty state, even if no new build has happened.

## Content rules

1. **Never invent facts about the school.** This includes names, quotes, testimonials, statistics, dates, founding year, fees, results, accreditations, schedules, menus and translations of official names.
2. **Keep confirmed and mock content separate:** confirmed and unverified data in `src/data/`, temporary data in `src/data/mock/`, temporary text under a `mock` key in the locale files. Content stays out of React components. All text, real or mock, is translated through i18n ([ARCHITECTURE.md](ARCHITECTURE.md#internationalisation)).
3. Mock content must be obviously fake and visibly labelled in the UI with a translated "provisional content" label. Never make up realistic contact details or named people.
4. Unverified values carry a comment in the data file that references the open question. JSON cannot hold comments, so unverified text must also be listed in the open question if locale files are JSON.
5. When information is missing, hide the block or label it as pending, and add a question to [OPEN-QUESTIONS.md](OPEN-QUESTIONS.md).
6. No mock content in a production release.
7. Use authentic photos supplied by the client. No stock or generated images presented as the school, its staff or its students. Do not change or remove existing assets without authorisation.

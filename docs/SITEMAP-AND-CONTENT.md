# Sitemap and content

The sitemap is **Provisional**: it is a proposal derived from the project information and has not been approved by the school (Q-15). Home and Pre-registration (2026-12-03), School life and Football academy (2026-12-04, content pages batch 1) and "Qui sommes-nous" (2026-12-05, batch 2) are implemented with draft content (see below); Learning and Meal menu are still to come; `/` is a language redirect page (2026-12-03); contact and not-found are still test pages, inside the shared layout (2026-12-01). French and Arabic page names, URL slugs and navigation labels are not approved.

## Proposed pages

| Page | Path (per language) | Purpose | Main sections |
|---|---|---|---|
| Home | language home (`/fr`, `/ar`) | First impression and routes into the site | Introduction, highlights, school life preview, current menu link, contact call to action |
| Qui sommes-nous (built 2026-12-05) | `/school` | Identity and values | Presentation, teaching, the school day to day; educational values, student well-being, history and director's message once supplied (Q-07, Q-49) |
| Learning | `/learning` | Teaching offer | Grades 1–6, subjects |
| School life (built 2026-12-04) | `/school-life` | Activities and events | Sports (team sports, individual sports), events, photos; extracurricular activities once confirmed (Q-08) |
| Football academy (built 2026-12-04) | `/football-academy` | Dedicated showcase | Coaches, training, equipment, competitions |
| Meal menu | `/menu` | Frequent parent visit | Current week's menu with its dates |
| Admissions | `/admissions` | Help prospective parents | How to enrol, contact call to action. Partly covered by the Pre-registration page below; the enrolment process itself is Open (Q-12, Q-46) |
| Pre-registration (built 2026-12-03) | `/pre-registration` | Let parents send a pre-registration request | Introduction, form that prepares an email (`mailto:`), direct contact by phone and email |
| Contact | `/contact` | Reach the school | Address, phones, email, hours, map |
| Not found | any other | Recovery | Message and link home |

- **Home as built (2026-12-03, Provisional):** hero slider with the title, subtitle and a "provisional images" label on a navy panel; quick-link tiles Pré-inscription, Meal menu, Contact; overview of the school, learning and school life; highlights band with the football academy and the weekly menu (empty state: no menu published); pre-registration section with an image and a link to the form (added 2026-12-03; the image reuses the provisional stock photo Pexels 5905466 from the slider); contact call to action headed "Contact" with phone and email. Order: hero, tiles, overview, highlights, pre-registration, contact. Contact and Pré-inscription are linked, and since 2026-12-04 the School life and Football academy teasers; teasers for pages that do not exist yet show "Bientôt" / "قريباً" and become links once the page is registered in `src/site.ts` (Q-37). Texts are user-approved drafts from confirmed facts only (Q-32); slider photos are temporary stock images (Q-33). Layout details: [DESIGN-GUIDELINES.md](DESIGN-GUIDELINES.md#home-page-provisional).
- **Pre-registration as built (2026-12-03, Provisional):** `/fr/pre-registration` and `/ar/pre-registration`. Fields: parent name, phone, email (optional), child first name, grade 1–6, message (optional), consent checkbox. Submitting opens the visitor's mail application with a French email to the address in `src/data/contact.ts`; nothing is stored or sent by the site, and the page never says the request was sent. Texts are user-approved drafts, not school-approved (Q-44); recipient, fields, legal basis and process are Open (Q-39, Q-40, Q-42, Q-43, Q-46). Design: [DESIGN-GUIDELINES.md](DESIGN-GUIDELINES.md#forms-provisional); technical design: [ARCHITECTURE.md](ARCHITECTURE.md#pre-registration-form-mailto).
- **Pages as built, content batches 1 and 2 (2026-12-04 and 2026-12-05, Provisional):** navigation order (six links) Accueil, Qui sommes-nous, Vie scolaire, Académie de football, Pré-inscription, Contact. Texts are user-approved drafts from confirmed facts, not school-approved (Q-44); photos are provisional stock images (Q-33). Layout: [DESIGN-GUIDELINES.md](DESIGN-GUIDELINES.md#inner-pages-provisional).
  - **Qui sommes-nous** (`/fr/school`, `/ar/school`, batch 2): title and intro (private primary school in Bizerte, grades 1–6); "Enseignement" (the confirmed subjects; no link while the Learning page does not exist); "L’école au quotidien" (sports, football academy, end-of-year celebrations and special events, weekly menus) with links to School life and Football academy, not to Menu; one pending notice for values, well-being, history and the director's message (Q-07, Q-49); provisional photo 8926541 reused from the slider; closing links. No address and no individual sports. It mentions weekly menus while the Menu page does not exist yet (Q-37).
  - **School life** (`/fr/school-life`, `/ar/school-life`): title and intro; "Activités sportives" (`#sports`) with "Sports collectifs" (the football academy, linked) and "Sports individuels" (`#individual-sports`: one sentence naming boxing as an example, user-supplied and unverified, Q-47; a provisional photo; a pending notice, Q-48); "Fêtes et événements" (end-of-year celebrations and special events, pending notice for dates and descriptions, Q-10); closing contact and pre-registration links. No extracurricular heading: nothing is confirmed beyond sports (Q-08).
  - **Football academy** (`/fr/football-academy`, `/ar/football-academy`): hero photo with the title and intro on a navy panel under it; bands "Entraîneurs et séances d’entraînement", "Équipements", "Compétitions", each stating only the confirmed fact; a pending notice for practical information (Q-09); a link to School life sports and the closing links.
  - **Boxing** is named only in the one School life sentence: not in titles, descriptions, alt texts, Home or the football page.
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
| Presentation and history | Private primary school, Bizerte, grades 1–6; shown on "Qui sommes-nous" since 2026-12-05 | Description, history, director's message (Q-49) | Rare |
| Values and well-being | The topics only | All substance and text | Rare |
| Subjects | Arabic, French, English, mathematics, other curriculum subjects; shown on Home and "Qui sommes-nous" (2026-12-05) | Full list, programmes, timetables (Learning page to come) | Yearly |
| Sports | Sports activities exist (Confirmed); individual sports such as boxing (user-supplied 2026-12-04, **Unverified**, Q-47); shown on School life | Which sports may be named, schedules and other details (Q-08, Q-48) | Occasional |
| Other activities | Requested as a showcase topic | The activities themselves | Occasional |
| Football academy | Coaches, training, equipment, competitions exist; own page since 2026-12-04 | Names, schedules, ages, eligibility, fees, results (Q-09) | Occasional |
| Events | End-of-year celebrations, special events | Dates, descriptions, photos | Occasional |
| Meal menu | Published weekly, changes regularly | An actual menu, format, languages | Weekly |
| Admissions | Nothing | Conditions, process, required documents, dates, fees policy | Yearly |
| Contact | Address, mobile, email, website, chosen by the user 2026-12-01 (**Unverified** by the school); all but the website shown in the header strip and footer (2026-12-02); earlier values superseded | School verification (Q-02), opening hours, map location, social accounts | Rare |
| Photographs | Use of the supplied photographs approved by the director and parents (Confirmed); temporary Pexels stock photos in the Home slider (2026-12-03) and on School life and Football academy (2026-12-04), labelled as provisional (Q-33) | Files in the repository, captions | Occasional |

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

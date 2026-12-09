# Open questions

Unresolved items. When one is answered, move it to **Decision history** with the date and source, and update the affected document. Keep IDs stable.

**Blocks:** `Build` = needed before the related feature is built; `Launch` = needed before publication; `Later` = can wait.

## Product and content management

| ID | Question | Blocks |
|---|---|---|
| Q-28 | Content operations: who sends updates, by when and in which format? Who translates and approves each language, including weekly menus? What turnaround is expected, who covers when the developer is unavailable, is deployment authorisation given per update or as a standing arrangement, and has the school accepted this limitation and any cost? | Launch |
| Q-13 | (Partly answered 2026-12-03: a pre-registration form that prepares an email (`mailto:`) is built, without backend or third party; its open part continues in Q-39 and Q-45.) Is a general contact form also needed? | Later |
| Q-39 | (Partly answered 2026-12-04: pre-registration requests are preferably received by email, at the school's official mailbox.) Who at the school reads and answers the requests, and within what time? (Replaces the open part of Q-13.) | Launch |
| Q-44 | School-approved French and Arabic wording for the Home pre-registration section, the pre-registration page, its form labels, hints, error messages, consent and privacy sentences, and (extended 2026-12-04) the School life, Football academy and (2026-12-05) "Qui sommes-nous" pages: titles, descriptions, headings, sentences, pending notices, link and button labels, photo alt texts and captions (drafts today; LR-06, Q-32). | Launch |
| Q-45 | Later, should the `mailto:` form be replaced by a hosted form service or a small backend (delivery not depending on the visitor's mail application)? Depends on hosting (Q-20) and operations (Q-28). | Later |
| Q-15 | Does the school approve the proposed sitemap and priorities? | Build |
| Q-16 | Is a separate photo gallery page wanted? | Later |
| Q-32 | Does the school approve the French and Arabic Home texts drafted on 2026-12-03 from confirmed facts (title, description, headings, section sentences, call to action, slider labels)? They are user-approved drafts, not school-approved (LR-06, Q-04). | Launch |
| Q-34 | Slider interval: the user first asked for 3 s; 5 s was implemented as the recommended value. Confirm 5 s or change the single constant `intervalMs` in `src/data/home-slider.ts` (3 s at the lowest). | Later |
| Q-36 | The contact test page says it has no real contact details while the header, footer and Home show them. Resolve when the Contact page is built. | Build |
| Q-37 | (Partly answered 2026-12-03: the Admission tile became "Pré-inscription" and links to its page. 2026-12-04: the School life and Football academy teasers now link to their pages. 2026-12-05: the school teaser links to "Qui sommes-nous".) Only Learning and Meal menu remain: Home shows them as non-interactive "Bientôt" / "قريباً" teasers (Menu also as a tile). When will these pages and their content (Q-11, Q-12 and the learning details) be available? Note for the client: the "Qui sommes-nous" page says weekly menus are published, while the site has no Menu page yet. | Build |

## School information (ask the school)

| ID | Question | Blocks |
|---|---|---|
| Q-02 | (Partly answered 2026-12-01: the user chose the published values.) Does the school confirm the address, mobile, email and website now in `src/data/contact.ts`? Are the earlier phone numbers and `contact@ecoleenour.tn` no longer in use? Does `ecolepriveeenour@yahoo.com` receive mail? Does `http://www.ecoleenour.tn/` resolve, and is HTTPS available? How does `ecoleenour.tn` relate to the production domain (Q-20)? | Launch |
| Q-04 | (Partly answered 2026-12-01: the user supplied the Arabic name used in the site.) Does the school confirm "Ecole Privée Enour" and "مدرسة النور الابتدائية الخاصة" as its official names, given that the logo reads "Ecole Enour" and "المدرسة الإبتدائية الخاصة النور"? Who writes and approves each language, including the interface texts drafted for the layout? | Build |
| Q-07 | What are the educational values and well-being practices to present? | Build |
| Q-08 | Which sports and extracurricular activities are offered? (Football academy confirmed; individual sports such as boxing are user-supplied and unverified, Q-47.) | Build |
| Q-09 | Football academy: coaches, schedules, age groups, outside children, fees, competitions, publishable names? | Build |
| Q-10 | Which events, with what dates? Keep past events? | Build |
| Q-11 | Meal menu: what format is it produced in today, which days and meals, which languages, any allergen information, keep past weeks? | Build |
| Q-12 | What are the admission conditions, enrolment process, required documents and dates? May fees be published? | Build |
| Q-21 | Opening hours, map location, official social media accounts? | Launch |
| Q-41 | Is the mobile 27 184 662 also reachable on WhatsApp, and may the site say so or link to it? | Later |
| Q-42 | (Answered 2026-12-04 by the user: `ecolepriveeenour@yahoo.com` works and is the school's official mailbox; it is the recipient of pre-registration requests. Not verified by the school itself; Q-02 stays open for the other values.) | Later |
| Q-46 | What is the real admission process after a pre-registration (steps, documents, dates, places, fees policy)? The site states none of it today. (Relates to Q-12.) | Build |
| Q-47 | Does the school offer boxing and other individual sports, and which ones may be named on the site? Today one School life sentence says the school also offers individual sports, for example boxing: a user-supplied statement of 2026-12-04, **Unverified** by the school (code comment "Q-47" in the locale files). (Sub-question of Q-08.) | Launch |
| Q-48 | Individual sports details: coaches, schedules, age groups, levels, safety measures, equipment, competitions, fees, and the school's rules on showing minors in combat sports (photos, names). None is published today. | Build |
| Q-49 | (Progress 2026-12-05: the page is built from confirmed facts, with one pending notice for values, well-being, history and the director's message; its wording is covered by Q-44.) "Qui sommes-nous" page (`/school`): presentation text, history (founding year and milestones), a director's message, and what may be published about staff. Educational values and well-being stay in Q-07. | Build |

## Brand, media and legal

| ID | Question | Blocks |
|---|---|---|
| Q-05 | Where are the approved photo files? Please add them to the repository or share them, at original quality, with captions. | Launch |
| Q-40 | Which pre-registration fields may be collected (parent name, phone, email, child's first name, grade, message), on what legal basis, and how long does the school keep the emails it receives? | Launch |
| Q-43 | What does Tunisian personal-data law require for the pre-registration form (consent wording, information to give, any declaration), and is a privacy notice page needed? (Sub-question of Q-06.) | Launch |
| Q-06 | May children's names be published? How is the photo approval recorded, and how is a withdrawal handled? What does Tunisian personal-data law require, and is a privacy or legal notice needed? | Launch |
| Q-17 | Can the school supply a clean logo? `src/assets/logo.jpg` includes the address and ribbons, has cut-off edges and no transparency. Needed: SVG or high-resolution transparent PNG, light and dark variants, usage rules. If none exists, may it be cropped or redrawn? | Build |
| Q-24 | Verify the colour tokens marked "Declared only". Does the client approve the proposed roles? Do red and navy suit the multicolour logo? Which error, success, warning and focus colours should be used? | Build |
| Q-25 | Which French and Arabic fonts should be used? | Build |
| Q-18 | Which numeral and date formats should Arabic and French pages use? | Build |
| Q-19 | Is dark mode wanted? (Provisional: no.) | Later |
| Q-33 | Replace the temporary Pexels stock photos with the school's approved photos (depends on Q-05): the five Home slider photos (`src/assets/mock/home/`, records in `src/data/mock/home-slides.ts`, also reused on School life, Football academy and the Home pre-registration section) and, since 2026-12-04, the five sport photos (`src/assets/mock/sport/`, records in `src/data/mock/sport-photos.ts`). Until then they stay as labelled draft mock images; the user will supply the real photos, which the school still approves. Which photos, and with which alt texts and captions? Also (2026-12-04): the sport photos' authors are the handles from the CDN file names, because the Pexels photo pages returned HTTP 403; who verifies the photographer profiles before launch? | Launch |
| Q-35 | The footer address is shown in English ("Avenue Habib Bourguiba, Bizerte, Tunisia, 7000") on Arabic pages too. Is an Arabic (and French) version of the address available and approved? | Launch |

## Technical

| ID | Question | Blocks |
|---|---|---|
| Q-03 | (Partly answered 2026-12-03: `/` redirects to the browser's language, falling back to French, with nothing remembered.) Metadata of documents without a locale: `/` and `/404` use `lang="fr"` and a French-only title and description, while the `/` page itself is bilingual. Keep this, or make them bilingual? Is `x-default` = `/` for the home pages right? | Build |
| Q-27 | URL and canonical policy: confirm the `/fr` and `/ar` structure, shared or translated slugs, trailing-slash normalisation, and canonical URLs that match what the host serves. (The trailing-slash active-link defect was fixed on 2026-12-01; see Decision history.) | Build |
| Q-29 | Local SEO: is there an existing business listing, website or social account? Who owns search and listing accounts? Which approved image is used for social sharing? | Launch |
| Q-20 | Hosting provider, production domain (is `ecoleenour.tn` registered to the school?) and deployment process? The host must serve prerendered files and localized 404 responses ([findings](ARCHITECTURE.md#hosting-findings)); a real deployment must be tested before production approval. | Build |
| Q-22 | Final automated testing stack, and what must be covered? The POC checks were temporary scripts and are not part of the project. | Later |
| Q-23 | Are analytics wanted, and with what consent? | Later |
| Q-30 | Which reliable static preview solution validates the built output locally? `vite preview` returns the root page for URLs without a trailing slash ([details](ARCHITECTURE.md#vite-preview-behaves-incorrectly-open-q-30)). | Build |
| Q-38 | Once hosting is chosen (Q-20) and the URL policy set (Q-27): should `/` be redirected by the host or an edge function (for example from `Accept-Language`, without caching one answer for everyone) instead of, or before, the client-side redirect? The prerendered fallback links must stay. | Later |
| Q-31 | Review the five React Router v8 migration warnings and the Vite `envFile` deprecation notice without unnecessary upgrades. Is a supported way to show the DevTools dock available, or is `/__devtools/` enough? | Later |

## Decision history

| Date | Related | Resolution | Source |
|---|---|---|---|
| 2026-11-29 | Q-06 (part) | The director and parents have approved use of the provided school photographs. The rest of Q-06 stays open. | Client clarification |
| 2026-11-29 | Q-17 (part) | Logo availability confirmed: `src/assets/logo.jpg`. A clean version remains open. | Client; file inspected |
| 2026-11-29 | Colour reference | Confirmed: <https://gsgustaveeiffel.com/>. Exact tokens must be verified: several are, the rest and all roles are Q-24. Fonts are Q-25. | Client clarification |
| 2026-11-29 | Internationalisation | French and Arabic with i18next and react-i18next; no English in the MVP. | Validated decision |
| 2026-11-29 | Q-01 | Closed. MVP content is maintained manually by the developer: no CMS, dashboard, backend or database; the director does not edit; changes need build and deployment. A future CMS is out of scope. Operations are Q-28. | Validated product decision |
| 2026-11-29 | Q-14 | Closed. SEO is a priority; static prerendering of public pages is the preferred direction. Tool is Q-26, URLs Q-27. | Validated product decision |
| 2026-11-29 | Q-03 (part) | Initial preference comes from browser language detection; distinct localized URLs take precedence; persistent switcher. Root behaviour and fallback stay open. | Validated product decision |
| 2026-11-30 | Q-26 | Closed. React Router 7.18.7 Framework Mode with static prerendering (`ssr: false`), on Node 22.13.0, without Docker. Accepted for integration, subject to hosting validation; not approved for production. | Reviewed POC; validated decision |
| 2026-11-30 | Q-03 (part) | `/` is a language-selection page that highlights the browser's preferred language without redirecting. | Validated decision |
| 2026-11-30 | Technical baseline | React 19.3.1, Vite 8.4.0, TypeScript 6, i18next 27.2.10, react-i18next 18.0.3, isbot 5.2.4; no backend or database; no version upgrades without explicit approval. | Validated decision |
| 2026-11-30 | Q-31 (part) | The DevTools workaround relying on an internal path is removed and not replaced. | Validated decision |
| 2026-11-30 | Arabic plurals | Locale resources are typed by `LocaleResource`, requiring each language's plural forms. | POC cleanup |
| 2026-11-30 | Node.js | 22.13.0 is the expected development version; no upgrade. | Validated decision |
| 2026-11-30 | UI foundation (D2) | shadcn/ui on Radix, style `radix-nova`. | User decision |
| 2026-11-30 | UI foundation (D3) | Manual setup: hand-written `components.json`, no `shadcn init`. | User decision |
| 2026-11-30 | UI foundation (D4) | Install the full baseline, pinned exactly: Tailwind CSS 4.3.5, shadcn 4.23.1, tw-animate-css, cn, radix-ui 1.8.1, class-variance-authority, lucide-react. | User decision |
| 2026-11-30 | Imports (D5) | `@/` for new cross-directory imports and in modified files; relative for same-folder files; existing relative imports not refactored. | User decision |
| 2026-11-30 | UI foundation (D6) | Only the shadcn `direction` component is added for now. | User decision |
| 2026-11-30 | Q-24 (part, D7) | Primary text `#212052`, secondary text `#6b6b6b`. | User decision |
| 2026-11-30 | Q-24 (part, D8) | Proposed token mappings accepted provisionally ([theme tokens](DESIGN-GUIDELINES.md#theme-tokens-provisional)). Roles, feedback and focus colours stay open. | User decision |
| 2026-11-30 | Q-25 (part, D9) | System fonts until fonts are chosen. Q-25 stays open. | User decision |
| 2026-11-30 | Starter cleanup (D10) | Removing starter leftovers is a separate task. | User decision |
| 2026-12-01 | Global layout | One shared layout for localized pages (`src/layouts/main-layout.tsx`, replacing `localized-layout.tsx`): skip link, non-sticky header (text brand, navigation, language switcher, mobile menu) and dark footer (brand, navigation, contact). Page content, `/` and the bare `/404` unchanged. | User-approved plan |
| 2026-12-01 | shadcn components (D2) | `button`, `sheet` and `separator` added. Widened by the user: further modern shadcn primitives may be used where they genuinely help, through the existing add procedure and without unapproved packages. | User decision |
| 2026-12-01 | Navigation | Inline navigation from `lg` (1024 px), side sheet below it; revisit the breakpoint as pages are added. Current page marked with `aria-current="page"` by `Link` and `pageFromPath` (not `NavLink`). | User-approved plan |
| 2026-12-01 | Device norms (D5) | Mobile-first; targets at least 44 × 44 px; `viewport-fit=cover` with safe-area insets; `dvh`; no horizontal scrolling from 320 px; reduced motion for the sheet. | User decision |
| 2026-12-01 | Q-02 (part) | Publish only the values the user supplied: address, mobile, email and website ([brief](PROJECT-BRIEF.md#contact-information-unverified-published-by-user-decision-2026-12-01)). Earlier values superseded for the site. School verification stays open. | User decision |
| 2026-12-01 | Q-04 (part) | Text brand: "Ecole Privée Enour" and "مدرسة النور الابتدائية الخاصة" (supplied by the user; differs from the logo wording), temporary until a clean logo (Q-17). Official names stay open. | User decision |
| 2026-12-01 | Layout translations | The new interface texts (brand, skip link, menu, footer labels) are drafts approved by the user, not by the school (Q-04). | User decision |
| 2026-12-01 | Q-24 (part) | Footer tokens, provisional: `#181818` surface, `#ababab` text, `#ffffff` strong text. Focus: solid 2 px navy outline on white, white on the footer. | User-approved plan |
| 2026-12-01 | Q-27 (defect) | Fixed: the active navigation link went stale with trailing-slash URLs (hydration mismatch on the dev server, and wrong `aria-current` in production) because of `NavLink`'s exact match. The URL policy stays open. | QA-verified fix |
| 2026-12-01 | Commit (D11) | The layout work is not committed; committing was not authorised. | User decision |
| 2026-12-02 | Layout restyle | Header, mobile menu and footer restyled after <https://gsgustaveeiffel.com/> (colours and proportions only; its logo, badges, texts, photos, search, dropdowns and Pronote column not copied). Approved decisions D1–D9 follow the planner's recommendations, listed in the rows below. | User request; approved plan |
| 2026-12-02 | Proportions | Compact header and footer (header 108 px on phones, 124 px from `lg`; footer about 250 px on desktop). | User decision (D1–D9) |
| 2026-12-02 | Utility strip | The thin navy strip (email, phone, language switcher) is kept on phones, so the switcher is always visible and works without JavaScript. | User decision (D1–D9) |
| 2026-12-02 | Copyright | A copyright line is added, reversing the 2026-12-01 "no copyright" rule. Its year is a constant in `src/data/site-info.ts`, updated by hand, never read from the clock. | User decision (D1–D9) |
| 2026-12-02 | Footer website | The website row is removed from the footer; `contact.website` stays in the data. Domain question: Q-20. | User decision (D1–D9) |
| 2026-12-02 | Legal link | No legal link in the footer until Q-06 is answered. | User decision (D1–D9) |
| 2026-12-02 | Q-25 (part) | System fonts kept. A Poppins-like font with an Arabic companion is deferred to its own approved task. | User decision (D1–D9) |
| 2026-12-02 | Q-24 (part) | Provisional: mobile menu panel `#181818` (not the reference's `#1f1f1f`); header main bar `#191921` on all widths (new token `header`); copyright bar `#202020` (new token `footer-bar`). Focus outline white on all dark surfaces. | User decision (D1–D9) |
| 2026-12-02 | Header behaviour | Header stays non-sticky; the menu button remains below `lg`. The earlier two-row header on phones is fixed: one row at normal text size. | User decision (D1–D9); QA-verified |
| 2026-12-03 | Home page | Home implemented inside the shared layout: hero slider with the title on a navy panel, three quick-link tiles, overview, highlights band, contact call to action ([details](DESIGN-GUIDELINES.md#home-page-provisional)). The POC counter is removed. Not approved for production. | User-approved plan; QA passed |
| 2026-12-03 | Autoplay exception (D2) | The Home hero slider autoplays (5 s, Q-34) with pause/play, hover, focus and hidden-tab pause and no autoplay under reduced motion, an exception to the "no autoplaying carousels" rule. | User decision |
| 2026-12-03 | Imagery exception (D1) | Five Pexels stock photos (Pexels License) are used temporarily in the Home slider, labelled as provisional illustrations, with licence records in the data file; to be replaced (Q-33). Adding these binary assets was approved. | User decision |
| 2026-12-03 | Q-24 (part) | Provisional tokens `primary-strong` `#980a25` and `primary-deep` `#78091e` for the quick-link tiles. | User-approved plan |
| 2026-12-03 | Slider without JavaScript | First photo shown; controls invisible and disabled until hydration; only three photos rendered at a time. | Implementation decision; QA passed |
| 2026-12-03 | Slider role descriptions | `aria-roledescription` values are translated: "carrousel" / "diapositive" and "عرض شرائح" / "شريحة". | Coordinator decision after QA |
| 2026-12-03 | Home texts | Home and slider texts are user-approved drafts, not school-approved (Q-32). | User decision |
| 2026-12-03 | Q-03 (part) | `/` is no longer a language-selection page: automatic client-side detection after hydration, then a redirect with `replace` to `/fr` or `/ar`. Reverses the 2026-11-30 Q-03 row (selection page without redirect) and settles the root behaviour and fallback left open by the 2026-11-29 Q-03 row; localized URLs are still never redirected and the switcher stays. | User decision; approved plan |
| 2026-12-03 | Q-03 (part) | Detection uses the ordered `navigator.languages`; browsers preferring neither French nor Arabic go to French. No remembered choice (no storage, no cookies). Query string and hash on `/` are dropped. | User decision (approved defaults) |
| 2026-12-03 | Root fallback | `/` stays prerendered and indexable (self-canonical, `hreflang`, `x-default` `/` for the home pages) with visible bilingual links to both languages; its title and description stay French (rest of Q-03). No `<noscript>` meta refresh: React 19 emits it in `<body>`, and it would force every visitor without JavaScript to French. Host or edge redirect: Q-38. | Approved plan; implementation finding; QA passed |
| 2026-12-03 | Q-13 (part) | Pre-registration page (`/fr/pre-registration`, `/ar/pre-registration`) with a form that composes an email to the school and opens the visitor's mail application (`mailto:`). No backend, no third-party service, nothing stored. Open parts: Q-39, Q-45. | User-approved plan (D1–D9); QA passed |
| 2026-12-03 | Email language | The prepared email is always written in French, whatever the page language, through the fixed French i18next instance. | User-approved plan |
| 2026-12-03 | Form limits | Message 300, parent name 60, phone 20, email 100, child's first name 40 characters; short French labels in the email. Reason: the `mailto:` URL stays about 2,950 characters in the worst case (every field full of accented or Arabic text); some mail clients may truncate longer URLs, from about 2,000 characters. | QA finding; fix |
| 2026-12-03 | Phone digits | The phone field accepts Arabic-Indic (٠-٩) and Eastern Arabic-Indic (۰-۹) digits, normalised to ASCII for validation and in the email; the field keeps what was typed. Lenient check: optional "+", digits and spaces, 8 to 15 digits. | QA finding; fix |
| 2026-12-03 | Home | The Admission quick-link tile is renamed "Pré-inscription" / "التسجيل المسبق" and links to the new page. A Home pre-registration section sits between the highlights and the contact call to action; the contact call to action no longer mentions enrolment. Its image reuses the provisional Pexels photo 5905466 (same files and licence record, Q-33). | User-approved plan |
| 2026-12-03 | Footer height | The third navigation link makes the stacked footer taller. Budget relaxed: at most 600 px at 320–390 px, 570 px at 430 px, 300 px at 1440 px. | User-approved plan |
| 2026-12-04 | Q-42, Q-39 (part) | The Yahoo mailbox `ecolepriveeenour@yahoo.com` works and is the school's official mailbox; pre-registration requests are preferably received by email, which confirms the `mailto:` design. The school's own confirmation is still pending (Q-02); who answers and how fast stays open (Q-39). | User statement |
| 2026-12-04 | Content pages, batch 1 | School life (`/fr/school-life`, `/ar/school-life`) and Football academy (`/fr/football-academy`, `/ar/football-academy`) pages built from confirmed facts only, with pending notices for missing information (Q-08, Q-09, Q-10) and closing contact and pre-registration links. Navigation order: Home, School life, Football academy, Pre-registration, Contact. "Qui sommes-nous" (`/school`) comes in batch 2 (Q-49, Q-07). Texts are drafts (Q-44). | User-approved plan (D1–D9); QA passed |
| 2026-12-04 | Footer navigation | The footer navigation uses two columns at every width (labels wrap on two snug lines and break anywhere with enlarged text) to stay within the height budget with five links. One column from `sm` would have measured 655–687 px at 320–430 px. | Implementation decision; QA passed |
| 2026-12-04 | Football page redesign | Full-bleed hero photo with the `h1` and intro on a solid navy panel directly under it, then three alternating text and photo bands (coaches and training, equipment, competitions). No text over any photo. The four confirmed sentences are unchanged. | User-approved plan; QA passed |
| 2026-12-04 | Imagery exception extended | Five more provisional Pexels photos (Pexels License) approved by the user: hero 38116595, bands 8941563, 2128220 and 35579075, and a silhouette in a sports hall, 8736743 (School life, individual sports). Labelled as provisional; to be replaced (Q-33). Band photos ship at 640/1024, 560/1024 and 480/800 px widths (unmodified CDN renditions) to stay within the image budget. Authors per CDN file name, unverified (Q-33). | User decision; QA passed |
| 2026-12-04 | Individual sports | Individual sports are a sub-section of School life `#sports` (`#individual-sports`), with no new page or navigation link. Boxing is named in one School life sentence only, not in titles, descriptions, alt texts, Home or the football page (user-supplied, unverified, Q-47, Q-48). | User decision |
| 2026-12-04 | Pending wording | The football pending notice is neutral ("Les informations pratiques (entraîneurs, horaires…) seront précisées par l’école."). On School life, the generic sports pending notice and the side photo 5905466 were removed; the individual-sports notice replaces the former. | User-approved plan; implementation decision |
| 2026-12-04 | D4 | Competition and team spirit are conveyed by the photos only; the texts make no claims about competition results, solidarity or team spirit. | User-approved plan |
| 2026-12-05 | Content pages, batch 2 | "Qui sommes-nous" (`/fr/school`, `/ar/school`) built from confirmed facts: intro, teaching, the school day to day (sports, football academy, celebrations and events, weekly menus) with links to School life and Football academy, one pending notice (Q-07, Q-49), provisional photo 8926541, closing links. No address, no individual sports. Navigation: Home, Qui sommes-nous, School life, Football academy, Pre-registration, Contact. Meta description shortened after QA to stay at or under 160 characters. | User-approved plan (D2); QA passed |
| 2026-12-05 | Header, six links | Measured on one row at 1024–1920 px in French and Arabic, without overlapping the brand; the 32 px gap is unchanged. | QA passed |
| 2026-12-05 | Footer at 768 px | French footer at 768 px is 321 px tall because "Qui sommes-nous" and other labels wrap in the narrow navigation column. Accepted: the budgets cover 320–390, 430 and 1440 px, and widths 800–1440 px measure at most 299 px. | Coordinator decision after QA |
| 2026-12-05 | Sitemap | `sitemap.xml` (and `robots.txt`) are still absent; SEO-06 and SEO-07 remain to do. | Noted after QA |
| 2026-11-29 | Git status | Not an issue: the project was pushed to GitHub after CLAUDE.md was first generated. | Client clarification |

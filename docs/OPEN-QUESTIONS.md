# Open questions

Unresolved items. When one is answered, move it to **Decision history** with the date and source, and update the affected document. Keep IDs stable.

**Blocks:** `Build` = needed before the related feature is built; `Launch` = needed before publication; `Later` = can wait.

## Product and content management

| ID | Question | Blocks |
|---|---|---|
| Q-28 | Content operations: who sends updates, by when and in which format? Who translates and approves each language, including weekly menus? What turnaround is expected, who covers when the developer is unavailable, is deployment authorisation given per update or as a standing arrangement, and has the school accepted this limitation and any cost? | Launch |
| Q-13 | Is a contact or enrolment form needed? If so, which service receives it and who answers? | Later |
| Q-15 | Does the school approve the proposed sitemap and priorities? | Build |
| Q-16 | Is a separate photo gallery page wanted? | Later |
| Q-32 | Does the school approve the French and Arabic Home texts drafted on 2026-12-03 from confirmed facts (title, description, headings, section sentences, call to action, slider labels)? They are user-approved drafts, not school-approved (LR-06, Q-04). | Launch |
| Q-34 | Slider interval: the user first asked for 3 s; 5 s was implemented as the recommended value. Confirm 5 s or change the single constant `intervalMs` in `src/data/home-slider.ts` (3 s at the lowest). | Later |
| Q-36 | The contact test page says it has no real contact details while the header, footer and Home show them. Resolve when the Contact page is built. | Build |
| Q-37 | Admission and Meal menu have no pages yet; Home shows them as non-interactive "Bientôt" / "قريباً" tiles and teasers (also the school, learning, school life and football academy). When will these pages and their content (Q-07 to Q-12) be available? | Build |

## School information (ask the school)

| ID | Question | Blocks |
|---|---|---|
| Q-02 | (Partly answered 2026-12-01: the user chose the published values.) Does the school confirm the address, mobile, email and website now in `src/data/contact.ts`? Are the earlier phone numbers and `contact@ecoleenour.tn` no longer in use? Does `ecolepriveeenour@yahoo.com` receive mail? Does `http://www.ecoleenour.tn/` resolve, and is HTTPS available? How does `ecoleenour.tn` relate to the production domain (Q-20)? | Launch |
| Q-04 | (Partly answered 2026-12-01: the user supplied the Arabic name used in the site.) Does the school confirm "Ecole Privée Enour" and "مدرسة النور الابتدائية الخاصة" as its official names, given that the logo reads "Ecole Enour" and "المدرسة الإبتدائية الخاصة النور"? Who writes and approves each language, including the interface texts drafted for the layout? | Build |
| Q-07 | What are the educational values and well-being practices to present? | Build |
| Q-08 | Which sports and extracurricular activities are offered? | Build |
| Q-09 | Football academy: coaches, schedules, age groups, outside children, fees, competitions, publishable names? | Build |
| Q-10 | Which events, with what dates? Keep past events? | Build |
| Q-11 | Meal menu: what format is it produced in today, which days and meals, which languages, any allergen information, keep past weeks? | Build |
| Q-12 | What are the admission conditions, enrolment process, required documents and dates? May fees be published? | Build |
| Q-21 | Opening hours, map location, official social media accounts? | Launch |

## Brand, media and legal

| ID | Question | Blocks |
|---|---|---|
| Q-05 | Where are the approved photo files? Please add them to the repository or share them, at original quality, with captions. | Launch |
| Q-06 | May children's names be published? How is the photo approval recorded, and how is a withdrawal handled? What does Tunisian personal-data law require, and is a privacy or legal notice needed? | Launch |
| Q-17 | Can the school supply a clean logo? `src/assets/logo.jpg` includes the address and ribbons, has cut-off edges and no transparency. Needed: SVG or high-resolution transparent PNG, light and dark variants, usage rules. If none exists, may it be cropped or redrawn? | Build |
| Q-24 | Verify the colour tokens marked "Declared only". Does the client approve the proposed roles? Do red and navy suit the multicolour logo? Which error, success, warning and focus colours should be used? | Build |
| Q-25 | Which French and Arabic fonts should be used? | Build |
| Q-18 | Which numeral and date formats should Arabic and French pages use? | Build |
| Q-19 | Is dark mode wanted? (Provisional: no.) | Later |
| Q-33 | Replace the five temporary Pexels stock photos in the Home slider (`src/assets/mock/home/`, records in `src/data/mock/home-slides.ts`) with the school's approved photos (depends on Q-05). Until then they stay as labelled draft mock images; the user will supply the real photos, which the school still approves. Which photos, and with which alt texts and captions? | Launch |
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
| 2026-11-29 | Git status | Not an issue: the project was pushed to GitHub after CLAUDE.md was first generated. | Client clarification |

# Requirements

Status terms are defined in [PROJECT-BRIEF.md](PROJECT-BRIEF.md#how-status-is-marked-all-docs). The Home page is implemented with draft content and temporary stock photos, and a pre-registration page with a `mailto:` form (2026-12-03); School life and Football academy pages followed (2026-12-04), then "Qui sommes-nous" (2026-12-05). None is approved for production. A validated technical experiment has demonstrated parts of the language, routing and SEO requirements with test pages ([results](ARCHITECTURE.md#poc-verification)).

## Functional requirements

| ID | The website must… | Status |
|---|---|---|
| FR-01 | Present the school as a private primary school (grades 1–6) in Bizerte. | Confirmed. On Home and, since 2026-12-05, the "Qui sommes-nous" page (`/school`); history and director's message Open (Q-49) |
| FR-02 | Present the teaching offer: Arabic, French, English, mathematics and other Tunisian primary curriculum subjects. | Confirmed. Stated on Home and "Qui sommes-nous" (2026-12-05); a Learning page is still to come |
| FR-03 | Showcase educational values and student well-being. | Confirmed need; wording and substance Open (Q-07). "Qui sommes-nous" shows a pending notice in their place (2026-12-05) |
| FR-04 | Showcase school life, sports and extracurricular activities. | Confirmed need; activity list beyond sports Open (Q-08). Since 2026-12-04 a School life page presents sports (team sports with the football academy; individual sports, user-supplied and unverified, Q-47, Q-48) and events, with pending notices |
| FR-05 | Present the football academy: coaches, training, equipment, competitions. | Confirmed need; details Open (Q-09). Since 2026-12-04 a Football academy page states the four confirmed facts with provisional photos and a pending notice |
| FR-06 | Present school events, including end-of-year celebrations and special events. | Confirmed need; dates and archive Open (Q-10). Presented on the School life page since 2026-12-04, without dates |
| FR-07 | Publish the weekly meal menu, with its dates, and let the developer replace it regularly. | Confirmed need and method; format and procedure Open (Q-11, Q-28) |
| FR-08 | Show authentic school photographs supplied by the client. | Confirmed, use authorised; files not yet in the repository (Q-05). Temporary labelled stock photos on Home (2026-12-03) and on School life and Football academy (2026-12-04) until then (Q-33) |
| FR-09 | Give contact information and a way to reach the school. | Confirmed need; values chosen by the user and shown in the footer (2026-12-01), not verified by the school (Q-02) |
| FR-10 | Let prospective parents find out how to enrol. | Provisional (follows from "attract new students"); process Open (Q-12, Q-46). Since 2026-12-03 a pre-registration page prepares an email to the school (draft, Q-39, Q-44); it states no admission conditions |
| FR-11 | Offer the interface and content in French and Arabic, with a persistent language switcher. | Confirmed |

## Language and RTL requirements

| ID | Requirement | Status |
|---|---|---|
| LR-01 | French renders left-to-right; Arabic applies right-to-left behaviour across the entire interface. | Confirmed |
| LR-02 | The i18next language, `<html lang>`, `<html dir>` and direction-sensitive layout and component behaviour stay synchronised. | Confirmed |
| LR-03 | Every user-facing text is translated through i18n in both languages, including navigation, page titles and descriptions, headings, calls to action, menus, activities, contact labels, accessibility labels, alt text, empty states, errors and notifications. | Confirmed |
| LR-04 | Layout uses logical (start/end) properties so one component serves both directions. | Provisional |
| LR-05 | Switching language leads to the equivalent page whenever its translation exists. | Confirmed |
| LR-06 | Translations are supplied or approved by the school. Unapproved translations are treated as mock content. | Provisional (Q-04); the layout's interface texts (2026-12-01) and the Home texts (2026-12-03, Q-32) are drafts approved by the user, not yet by the school |
| LR-07 | Translation uses i18next and react-i18next, with resources organised by locale; no hardcoded user-facing text in JSX. | Confirmed (installed) |
| LR-08 | French and Arabic have distinct URLs. | Confirmed |
| LR-09 | The URL structure is `/fr/…` and `/ar/…`. | Provisional (suggested; Q-27) |
| LR-10 | The initial language preference comes from browser language detection (`fr`, `ar`). | Confirmed; other languages fall back to French, nothing remembered (2026-12-03) |
| LR-11 | An explicit localized URL always takes precedence; visitors are never forced away from it. | Confirmed |
| LR-12 | The root `/` redirects, after hydration and without adding a history entry, to the browser's preferred language (`/fr` or `/ar`, French otherwise); its prerendered HTML offers crawlable links to both languages and works without JavaScript. | Confirmed (user decision 2026-12-03, replacing the selection page of 2026-11-30); metadata details Open (Q-03), host redirect Q-38 |
| LR-13 | All interface text and editorial content is available in French and Arabic. | Confirmed |

An English interface is not part of the MVP. English is a taught subject, not a site language. Implementation is described in [ARCHITECTURE.md](ARCHITECTURE.md#internationalisation).

## SEO requirements

Priority and scope are Confirmed (2026-11-29). The POC covers only parts of them, on test pages. Technical approach: [ARCHITECTURE.md](ARCHITECTURE.md#seo-and-rendering).

| ID | Requirement |
|---|---|
| SEO-01 | Public pages are indexable, and both language versions are available to crawlers as HTML. |
| SEO-02 | Semantic HTML. |
| SEO-03 | A specific title and meta description for every page, in each language. |
| SEO-04 | A canonical URL on every public page. |
| SEO-05 | `hreflang` annotations linking the language versions. |
| SEO-06 | An XML sitemap covering both languages. |
| SEO-07 | A `robots.txt`. |
| SEO-08 | Open Graph metadata. |
| SEO-09 | Local SEO for Bizerte, Tunisia. |
| SEO-10 | Structured data built only from verified school information. |
| SEO-11 | Good Core Web Vitals and performance. |
| SEO-12 | Accessible, crawlable internal links, including between languages. |
| SEO-13 | Language versions are discoverable without relying on browser detection. |

Public pages are statically prerendered with React Router 7 (Confirmed, 2026-11-30).

## Technical constraints

| ID | Constraint | Status |
|---|---|---|
| TC-01 | Node.js 22.13.0 is the expected development version. It, React 19.3.1, Vite 8.4.0 and TypeScript 6 stay unchanged without explicit approval. | Confirmed |
| TC-02 | React Router 7.18.7 Framework Mode with `ssr: false` and static prerendering. | Confirmed for integration; production approval pending hosting validation |
| TC-03 | i18next 27.2.10, react-i18next 18.0.3, isbot 5.2.4. | Confirmed |
| TC-04 | No Docker. | Confirmed |

## Visual identity requirements

| ID | Requirement | Status |
|---|---|---|
| VR-01 | Use the official Ecole Enour logo, with its proportions preserved, appropriately on light and dark backgrounds. | Confirmed; supplied as `src/assets/logo.jpg`, clean version needed (Q-17) |
| VR-02 | Use the colour palette of <https://gsgustaveeiffel.com/>, borrowing colours only. | Confirmed reference; exact tokens partly verified, roles Provisional (Q-24) |

Details are in [DESIGN-GUIDELINES.md](DESIGN-GUIDELINES.md#logo).

## Non-functional requirements

| ID | Requirement | Status |
|---|---|---|
| NF-01 | Responsive and usable from small phones to desktop, designed mobile-first. | Provisional |
| NF-02 | Accessible, targeting WCAG 2.2 level AA. | Provisional |
| NF-03 | Fast on mobile connections, with good Core Web Vitals; images sized and compressed. | Confirmed (SEO-11) |
| NF-04 | Maintainable by a small team: simple structure, few dependencies. | Confirmed |
| NF-05 | Search visibility is a priority. | Confirmed (see SEO requirements) |
| NF-06 | Publication of children's images and personal data only with the required consent. | Supplied photographs: authorised (Confirmed). Names, other personal data and legal notices: Open (Q-06) |

Acceptance checks are in [QUALITY-CHECKLIST.md](QUALITY-CHECKLIST.md).

## MVP boundaries

### In scope (Provisional)

- The pages in [SITEMAP-AND-CONTENT.md](SITEMAP-AND-CONTENT.md).
- French and Arabic with RTL, through i18next and react-i18next (**Confirmed**, unlike the rest of this list).
- Content in static, typed data files and translation resources in the repository, maintained by the developer (**Confirmed**).
- The SEO requirements above (**Confirmed**).
- Contact through phone, email and address links.
- A pre-registration form that prepares an email in the visitor's mail application; no data is stored or sent by the site (2026-12-03, Q-13, Q-39, Q-40, Q-43).

### Out of scope

| Item | Status |
|---|---|
| Backend or dedicated database | Confirmed out |
| CMS or administration dashboard (a future CMS is outside the MVP) | Confirmed out |
| Director editing content directly | Confirmed out |
| User accounts, parent or student portal | Provisional out |
| Online enrolment or payments | Provisional out |
| Contact or enrolment form that sends data through a server or third-party service | Provisional out (Q-13, Q-45). In scope since 2026-12-03: the pre-registration form that only opens the visitor's mail application (`mailto:`), with nothing stored or sent by the site (Q-39) |
| News/blog, newsletter, comments, chat | Provisional out |
| English interface | Confirmed out |

### Known limitation

Content is maintained by hand. Every change, including the weekly menu, needs the developer to edit files, build and deploy. At one to two updates per week this is a recurring workload and a dependency on one person: if the developer is unavailable, the site goes out of date. Prerendered pages show what was true at the last build. The school's wish to update content itself is **not met by the MVP** and must be communicated clearly. Procedure and responsibilities: Q-28.

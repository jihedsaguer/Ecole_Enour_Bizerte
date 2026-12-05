# Architecture

Describes **what exists today** and the **intended** structure. Keep the two distinct, and update this file when a planned item becomes real.

## Current state

The application contains the routing, prerendering and two-language foundation, and since 2026-12-01 the shared [global layout](#global-layout) (header, mobile menu, footer). Since 2026-12-03 the Home page (draft texts, temporary stock photos), the root language redirect and a [pre-registration page](#pre-registration-form-mailto) with a `mailto:` form exist; since 2026-12-04 also the School life and Football academy pages (content pages batch 1, draft texts, provisional stock photos), and since 2026-12-05 "Qui sommes-nous" (`/school`, batch 2); Learning and Meal menu are still to come; contact and not-found are still test pages. Nothing is approved for production.

### Validated technical experiment

The foundation was built as a proof of concept (POC) to answer one question: can the existing stack produce SEO-friendly French and Arabic pages without upgrading Node.js or using Docker? **Result: yes, within the [tested scope](#poc-verification)** (run 2026-11-29, cleanup and recheck 2026-11-30).

**Status:** accepted for integration, **not approved for production deployment**; hosting validation is outstanding.

### Confirmed technical baseline

Do not change these versions without explicit approval.

| Item | Version |
|---|---|
| Node.js | 22.13.0 |
| react, react-dom | 19.3.1 |
| vite | 8.4.0 |
| typescript | 6.0.3 (TypeScript 6) |
| react-router, @react-router/node | 7.18.7 |
| @react-router/dev | 7.18.7 |
| i18next | 27.2.10 |
| react-i18next | 18.0.3 |
| isbot | 5.2.4 |

- **Node.js 22.13.0 is the expected development version.** Do not upgrade it without explicit approval.
- No Docker, backend or database.
- `isbot` is required by the default server entry that React Router supplies (there is no `entry.server` file in `src/`). If it is missing, the build plugin edits `package.json` and runs `npm install`.
- Router, i18n and `isbot` versions are pinned exactly in `package.json`. React, Vite and TypeScript are declared as ranges (`^19.3.1`, `^8.4.0`, `~6.0.3`) and held by `package-lock.json`: install with the lockfile and do not run `npm update`.
- `package.json` declares no `engines`, so the Node version is not enforced. A plain `npm install react-router` would pull version 8, which needs Node ≥ 22.22.0.

UI foundation, installed 2026-11-30 and pinned exactly (see [UI foundation](#ui-foundation)): tailwindcss 4.3.5, @tailwindcss/vite 4.3.5, shadcn 4.23.1, tw-animate-css 1.4.0, cn 0.5.2, radix-ui 1.8.1, class-variance-authority 0.7.1, lucide-react 1.84.0.

Also installed: ESLint 10.16.0, typescript-eslint 8.74.0, React Hooks and React Refresh lint plugins, Vite DevTools 0.8.3, `@types/*`. `@vitejs/plugin-react` 6.3.0 is still listed but unused.

### Commands

```bash
npm run dev       # react-router dev
npm run build     # react-router typegen, tsc -b, react-router build
npm run lint      # ESLint over the whole project
npm run preview   # vite preview: serves wrong files for this output, see below
```

There is no `test` script.

### Tooling constraints

- The dev server does not type-check. Use `npm run build`.
- Route types are generated into `.react-router/` (ignored by Git and ESLint) and imported as `./+types/...`. Run type generation before type-checking on its own.
- Two TS project references: `tsconfig.app.json` covers `src/` and the generated types; `tsconfig.node.json` covers `vite.config.ts` and `react-router.config.ts`.
- `src/site.ts` is compiled by both, so it has no imports.
- Path alias `@/*` → `./src/*` in `tsconfig.app.json` and the root `tsconfig.json` (no `baseUrl`). Vite resolves it through `resolve.tsconfigPaths: true`, which the dev server needs: without it the build passed but the dev server returned 500.
- Imports: `@/` for new cross-directory imports and in modified files; relative for same-folder files and `./+types/...`; explicit extensions. Existing relative imports were not refactored. `src/routes.ts`, `src/site.ts` and `react-router.config.ts` keep their imports (loaded by config tooling).
- `verbatimModuleSyntax`: use `import type` for type-only imports.
- `erasableSyntaxOnly`: no enums, runtime namespaces or constructor parameter properties.
- `noUnusedLocals` / `noUnusedParameters` fail the build.
- `strict` is not set in the tsconfig files, but TypeScript 6 enables it by default.
- ESLint is not type-aware. It includes React Hooks and React Refresh rules: component files export only components. Route modules passed without rule changes; adding `meta` or `links` exports would need an allowance. One override turns off only `react-refresh/only-export-components` for `src/components/ui/**`, because generated files export hooks or helpers.
- React Compiler is not enabled.
- Vite DevTools runs with the dev server only. Its dock does not appear on app pages; open `/__devtools/` on the dev server.

## Rendering architecture

- React Router 7 **Framework Mode**, `appDirectory: 'src'`, `ssr: false`, with an explicit `prerender` list ([react-router.config.ts](../react-router.config.ts)).
- Pages are rendered at build time; there is no runtime server. No server `action` or `headers` exports.
- Static output is `build/client/`.
- `reactRouter()` replaces the Vite React plugin. `index.html` and `src/main.tsx` were removed; `src/root.tsx` renders the whole document.
- `src/App.tsx`, `App.css` and `index.css` are unused leftovers of the starter, and `@vitejs/plugin-react` is an unused dependency. Their cleanup is a separate task.
- `root.tsx` imports `src/styles.css` and wraps the app in `<DirectionProvider dir={dir}>` inside `I18nextProvider`. Its viewport meta includes `viewport-fit=cover` (zoom stays allowed).

### Routes: one source of truth

[src/site.ts](../src/site.ts) defines locales, localized pages, path helpers, the prerender list and the site origin. Both [src/routes.ts](../src/routes.ts) and `react-router.config.ts` use it. Add a localized page there, with its component file and its translations.

| Prerendered path | Content |
|---|---|
| `/` | Minimal bilingual page (school names, links to `/fr` and `/ar`); after hydration it redirects to the preferred language (2026-12-03, see [language detection](#locale-routing-and-language-detection)) |
| `/fr`, `/ar` | Home pages (draft content, 2026-12-03) |
| `/fr/school`, `/ar/school` | "Qui sommes-nous" pages (draft content, 2026-12-05) |
| `/fr/school-life`, `/ar/school-life` | School life pages (draft content, 2026-12-04) |
| `/fr/football-academy`, `/ar/football-academy` | Football academy pages (draft content, 2026-12-04) |
| `/fr/pre-registration`, `/ar/pre-registration` | Pre-registration pages with a `mailto:` form (draft content, 2026-12-03, see [pre-registration form](#pre-registration-form-mailto)) |
| `/fr/contact`, `/ar/contact` | Contact test pages |
| `/404`, `/fr/404`, `/ar/404` | Not-found pages (`noindex`) |

Each is written as `<path>/index.html`. The build also writes `__spa-fallback.html`. Wildcard routes handle unknown URLs in the browser.

## Source structure

Present today:

```text
react-router.config.ts
src/
  root.tsx           # document, lang/dir, i18n and direction providers, error boundary
  routes.ts          # route configuration
  site.ts            # locales, pages, paths, prerender list
  styles.css         # Tailwind, shadcn base CSS, theme tokens
  pages/             # route components: root-redirect, home, school, school-life,
                     # football-academy, pre-registration, contact, not-found
  sections/          # page content blocks: home-*.tsx, pre-registration-form.tsx,
                     # football-hero.tsx, page-links.tsx (closing contact and
                     # pre-registration links)
  layouts/           # main-layout.tsx (route layout) and its parts: navbar, brand,
                     # nav-links, mobile-nav, footer
  components/
    ui/              # shadcn/ui generated primitives: direction, button, sheet, separator
    shared/          # language switcher, page metadata, section heading, page header,
                     # pending notice, provisional photo (takes a photo record and alt text)
  data/
    contact.ts       # contact values (non-translatable)
    site-info.ts     # copyright year (constant)
    home.ts          # Home quick links and teasers
    home-slider.ts   # slider timing constants
    pre-registration.ts # grade levels, field limits, phone digit range, recipient
    mock/            # temporary content only: home-slides.ts (stock photo records,
                     # exports the HomeSlide and Licence types), sport-photos.ts
  assets/mock/home/  # temporary stock photos (Q-33)
  assets/mock/sport/ # temporary sport stock photos (Q-33)
  lib/               # small framework-free helpers
    utils.ts         # re-exports cn
  i18n/
    index.ts         # one fixed instance per locale
    resource-type.ts # type every locale must satisfy
    locales/         # fr.ts, ar.ts
```

Planned, created only when the first real file is needed (Provisional):

```text
src/
  hooks/             # only when reusable React logic justifies it
```

### Responsibilities

| Layer | Does | Does not |
|---|---|---|
| Page | Maps to a route, composes sections, sets page title and metadata | Hold large markup blocks or hardcoded content |
| Section | Renders one content block of a page | Define routes |
| Layout | Provides structure shared by pages | Contain page-specific content |
| `components/ui` | Primitives from shadcn/ui | Know anything about the school |
| `components/shared` | Composes primitives for real reuse, driven by props | Exist for a single use or "just in case" |
| Data | Typed facts and structure: IDs, dates, phones, image references, translation keys | Contain JSX, logic or translated text |
| Translation resources | All user-facing text, per locale | Hold structure or logic |

Dependencies point one way: pages → sections → shared → ui. Pages and sections read data and pass it down. `ui` and `shared` do not import pages or sections.

## UI foundation

Installed 2026-11-30 (approved setup). The shared layout is styled (2026-12-01); page content is not.

| Package | Version | Role |
|---|---|---|
| tailwindcss, @tailwindcss/vite | 4.3.5 (dev) | Styling; Vite plugin runs before `reactRouter()` |
| shadcn | 4.23.1 (dev) | CLI, and `shadcn/tailwind.css` imported by `styles.css`: must stay installed |
| tw-animate-css | 1.4.0 (dev) | Animation utilities used by shadcn components |
| radix-ui | 1.8.1 | Primitives behind shadcn components |
| cn | 0.5.2 | Class merging, re-exported by `src/lib/utils.ts` |
| class-variance-authority | 0.7.1 | Component variants (used by `button`) |
| lucide-react | 1.84.0 | Icons (menu, close, header strip and footer contact icons) |

- **Stylesheet:** `src/styles.css`, never `src/app.css` (on Windows it collides with the starter's `App.css`). `@import 'tailwindcss' source('./')` limits class scanning to `src/`. Theme tokens: [DESIGN-GUIDELINES.md](DESIGN-GUIDELINES.md#theme-tokens-provisional).
- **Light only (Q-19):** a `.dark` class variant replaces the OS preference; no dark tokens are defined. **System fonts only** (Q-25); no font package.
- **shadcn configuration:** written by hand in `components.json` (style `radix-nova`, `rtl: true`, base colour neutral, CSS variables, Lucide, `@/` aliases). **Never run `shadcn init`**; it would rewrite configuration and CSS.
- **Components:** `direction` (2026-11-30); `button`, `sheet` and `separator` (2026-12-01). The user allows further modern shadcn primitives where they genuinely help, added with the procedure below and without unapproved packages. `src/root.tsx` uses `<DirectionProvider dir={dir}>`: Radix requires `dir`; the wrapper's `direction` prop is an optional alias. Do not edit generated components.
- **Generated defaults to override:** Button sizes are below 44 px and its focus ring is faint; pass a 44 px size and a solid outline through `className` (`cn` merges conflicting classes). `SheetContent` has a hardcoded English "Close" button: use `showCloseButton={false}` and a translated `SheetClose`. Its sides are physical: choose `side` from `i18n.dir()`, and check which edge gets the border.
- **Nested direction:** sections that set their own `dir` (on `/` and `/404`) still receive the root direction context. A future Radix component there needs its own `DirectionProvider`.
- **Side effect:** Tailwind's preflight removed browser default styles from the POC test pages (links and the counter button look like plain text) until styling is in scope.

### Adding a shadcn/ui component

Needs approval. Install any missing dependency first at a pinned version, then run `npx --no shadcn add <name>` (local CLI). Review the diff: no rewrites of CSS or `components.json`, no new or caret dependencies, `radix-ui` unchanged. Check it in RTL: logical classes, direction inside portals (menus, popovers, sheets), mirrored directional icons, translated built-in text. The default Button height is below the 44 px touch target.

### Not installed

| Technology | Role | Status |
|---|---|---|
| Test framework | Automated tests | Open (Q-22) |
| Fonts | French and Arabic typefaces | Open (Q-25) |

### shadcn/ui versus shared components

shadcn/ui copies component source into the repository. Treat `components/ui/` as the primitive layer: add through its CLI, customise mainly through theme tokens and variants, and keep local edits small and intentional. Build a shared component only when a composition of primitives is genuinely reused or noticeably clarifies the code.

### Internationalisation

**Confirmed**

- French (`fr`) and Arabic (`ar`) using [i18next](https://www.i18next.com/) and [react-i18next](https://react.i18next.com/). English is not in the MVP.
- Every user-facing text goes through i18n: navigation, page titles and descriptions, headings, buttons and calls to action, menus and activities, contact labels, accessibility labels and alt text, empty states, errors, notifications and anything else visible.
- No user-facing text hardcoded in JSX.
- Translation resources are organised by locale. Manually duplicated bilingual object properties (such as `{ fr, ar }` on data records) are not the translation strategy.
- Four things stay synchronised: the i18next language, `<html lang>`, `<html dir>`, and direction-sensitive layout and component behaviour.

**Implemented**

- [src/i18n/index.ts](../src/i18n/index.ts) creates **one instance per locale**, each fixed to its language, with bundled resources and synchronous initialisation.
- `root.tsx` picks the instance from the URL, provides it with `I18nextProvider`, and sets `<html lang>` and `<html dir>` (from `i18n.dir()`).
- **Never call `changeLanguage()`.** Changing language means navigating to another URL.
- `fallbackLng` is off, so a missing translation is not hidden by the other language.
- A component that shows a specific language regardless of the URL passes that instance to `useTranslation` (language options, bilingual not-found page).

**Why separate instances:** in a standalone experiment with the project's packages, two pages rendered concurrently from one shared instance switched with `changeLanguage()` produced Arabic on the French page; separate instances stayed correct. The POC itself, using separate instances, showed no leakage, including a build that prerendered all pages concurrently with identical output.

**Resources**

- `locales/fr.ts` and `locales/ar.ts`, single default namespace, keys grouped by page. French is the source of the key structure.
- [resource-type.ts](../src/i18n/resource-type.ts) defines `LocaleResource<Source, Locale>`. Arabic is annotated with it; French is checked with `satisfies` in `index.ts`. Missing and unknown keys are type errors.

**Plurals**

A key is plural when the French source has `<key>_other`. Each language must then declare all of its forms:

| Locale | Required suffixes |
|---|---|
| `fr` | `_one`, `_many`, `_other` |
| `ar` | `_zero`, `_one`, `_two`, `_few`, `_many`, `_other` |

```ts
// fr.ts
files_one: '{{count}} fichier',
files_many: '{{count}} fichiers',
files_other: '{{count}} fichiers',
// ar.ts needs files_zero, _one, _two, _few, _many and _other
t('files', { count })
```

- The types require every form because i18next silently uses `_other` when one is missing, which is usually wrong Arabic.
- Do not end an ordinary key with `_other`; it would be treated as a plural.
- Ordinal plurals (`_ordinal_…`) are not supported by this type yet.
- The type checks resource completeness. Keys passed to `t()` are **not** type-checked (no i18next `CustomTypeOptions` declaration).
- The POC pages use no plural text; the type was checked with separate compile tests, and i18next's form selection with a separate runtime test.

- Data files, when added, refer to text by translation key. All interface and editorial text lives in the locale resources.
- Mock text goes under a `mock` key in each locale file.
- Menus, events and activities are structured data separate from presentation, with text in both locales, so each update touches both.

### How components consume translations

```tsx
import { useTranslation } from 'react-i18next'

export default function ContactPage() {
  const { t } = useTranslation() // the instance chosen from the URL

  return <h1>{t('contact.heading')}</h1>
}
```

| Need | Approach |
|---|---|
| Text in pages, sections, layouts | `useTranslation()` and `t(key)` |
| Shared components | Receive translated strings as props, unless the text belongs to the component itself |
| shadcn/ui components | Check generated files for built-in English text and translate it |
| Page metadata | Pass translated title and description to `PageMeta` |
| Values inside text, plurals | i18next interpolation and `count`; never concatenate translated fragments |
| Markup inside a sentence | `<Trans>` |
| Dates and numbers | `Intl` with the active language (formats: Q-18) |
| Changing language | `LanguageSwitcher`: a link to the equivalent localized URL |

No custom wrapper around `useTranslation` unless real logic justifies a hook.

### Locale routing and language detection

**Confirmed**

- Distinct French and Arabic URLs.
- A localized URL always determines the language. Browser preference never overrides it or forces a redirect away.
- `/` is no longer a language-selection page (user decision 2026-12-03, reversing 2026-11-30): it detects the browser language and redirects to `/fr` or `/ar`.
- A persistent switcher leads to the equivalent page when it exists.
- Language versions are discoverable without browser detection: crawlable links, `hreflang` and sitemap.

**As implemented**

- Paths are `/fr/…` and `/ar/…`, with the same untranslated segment in both (`contact`). Final URL policy: Q-27.
- `/` (`src/pages/root-redirect.tsx`) is prerendered as a minimal bilingual page: one `h1` with both school names, one line in each language, and crawlable links to `/fr` and `/ar` (each with `hrefLang`, `lang` and `dir`). It keeps its own canonical (`/`), `hreflang` and no `noindex`.
- After hydration, one effect redirects with `navigate(…, { replace: true })`, so Back does not return to `/`. The target is the first supported language in `navigator.languages`, matched on the primary subtag (`ar-TN` → `ar`); otherwise French (`defaultLocale`). Nothing is remembered: no storage, no cookies. `navigator` is read only in the effect, never while rendering. Any query string or hash on `/` is dropped.
- Without JavaScript there is no redirect; the two links remain. There is no `<noscript>` meta refresh: React 19 emits it inside `<body>` (invalid there), and it would send every visitor without JavaScript to French.
- `pageFromPath()` in `site.ts` finds the registry page for a localized path (ignoring empty segments, so trailing slashes match). The switcher's `equivalentPath()` and the navigation's current-page marking both use it.
- Without a matching page, the switcher goes to the other language's home page.
- Provisional, still open (Q-03): the `lang` of `/` and `/404` (`fr`) and their French-only titles and descriptions. A host or edge redirect for `/` is Q-38.

Google advises distinct URLs per language and against automatic language redirects; its crawler does not send `Accept-Language`. Source: [Managing multi-regional and multilingual sites](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites) (consulted 2026-11-29 through search excerpts; the page could not be opened directly). Mitigation here: the redirect happens only on `/`, never on a localized URL; `/` keeps crawlable links to both languages, is the `x-default`, and every localized page has its own canonical and reciprocal `hreflang`. A crawler that runs JavaScript is sent to French, so the Arabic pages rely on these links and on `hreflang` (and later the sitemap) to be found.

## SEO and rendering

**Confirmed:** SEO is a priority; public pages are statically prerendered.

| Output | Rule | State in the POC |
|---|---|---|
| One HTML file per public page and language | Real content, correct `lang`/`dir` | Done for test pages |
| Title and description | Translated, unique | Done, via React 19 elements in `PageMeta` |
| Canonical | The page's own URL; French and Arabic never canonicalise to each other | Done with a placeholder origin; policy open (Q-27) |
| `hreflang` | Absolute, self-referencing, reciprocal | Done; `x-default` provisional: `/` (the detecting redirect page) for the home pages and `/`, the French page otherwise (Q-03) |
| Not-found pages | `noindex`, no canonical, real 404 status | Pages done; status depends on hosting |
| `sitemap.xml` | Generated from the route list in `site.ts` | Not implemented |
| `robots.txt` | Allows public pages, names the sitemap | Not implemented |
| Open Graph | Title, description, URL, locale, approved image | Not implemented |
| Structured data | JSON-LD from verified data only | Not implemented |

`siteOrigin` is `https://poc-placeholder.invalid`. Replace it with the real domain (Q-20); do not assume one.

Performance target: "good" Core Web Vitals (LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1, at the 75th percentile of real visits). **Not measured.**

Prerendered output is fixed at build time. Anything that depends on today's date needs a check in the browser that does not cause a hydration mismatch.

## POC verification

Run on 2026-11-29, on Windows, with Node 22.13.0.

| Verified | Scope |
|---|---|
| Compatibility | All resolved packages declaring a Node requirement accept 22.13.0; no existing package version changed; `npm audit` reported 0 vulnerabilities that day |
| Build and lint | Clean build and `npm run lint` pass |
| Prerendered HTML | The nine files: `lang`, `dir`, translated text, titles, descriptions, canonical, `hreflang` reciprocity, `noindex` |
| Language leakage | None found; sequential and concurrent builds produced identical files |
| Navigation | Language switching and links without reload, metadata and direction updates, browser Back; `/` suggestion with English, Arabic, French and German-then-Arabic preferences; localized URLs not redirected |
| Hydration | Headless Edge: development server, and the build on a local static server; no console errors, server HTML reused. A deliberately altered page produced an error |
| Hosting behaviour | Imitated with a temporary local static server |
| Dev tooling | Hot reload (2026-11-29); the DevTools page at `/__devtools/` loads and an authorization code is printed |
| Plural typing | Compile tests accept complete resources and reject missing or unknown keys and missing forms |

**Not tested:** Linux, production or any real hosting, other browsers, phones, real search indexing, Core Web Vitals or Lighthouse, accessibility, DevTools panels after authorization, plural text in the running pages.

The checks were temporary scripts outside the repository. They are not a test suite and cannot be rerun from the project (Q-22).

### UI foundation verification (2026-11-30)

By qa-engineer: `npm run lint`, `npm run build`, type-check, inspection of the built output, and headless Edge checks. No automated tests. **Not checked:** screen reader, touch devices, other browsers, production host, Lighthouse, a clean `npm ci`.

## Global layout

Implemented 2026-12-01 (approved plan); restyled 2026-12-02 after the reference site (approved plan). Design rules: [DESIGN-GUIDELINES.md](DESIGN-GUIDELINES.md#global-layout-provisional).

- `src/routes.ts` uses `layouts/main-layout.tsx` for each locale (route ids unchanged). It renders one wrapper with the skip link, `Navbar`, `<main id="main-content" tabIndex={-1}>` around the `Outlet`, and `Footer`. `/` and the bare `/404` do not use it.
- Parts, as named exports in `src/layouts/`:
  - `brand.tsx`: text brand; links to the language home, or plain text with `linked={false}` (footer).
  - `nav-links.tsx`: the page list only; the caller supplies the labelled `<nav>`. `tone` is `header` or `footer`; `stacked` gives the mobile menu rows.
  - `navbar.tsx`: utility strip (email and phone from `src/data/contact.ts`, `LanguageSwitcher`) and main bar (brand, navigation, `MobileNav`).
  - `mobile-nav.tsx`: menu button and sheet.
  - `footer.tsx`: reads `src/data/contact.ts` (address, mobile, email; not `website`) and `copyrightYear` from `src/data/site-info.ts`.
- `LanguageSwitcher` is restyled for the dark strip; its logic is unchanged.
- The copyright year is a constant, updated by hand: reading the clock would differ between the prerendered HTML and the browser.
- **Mobile menu state:** local state stores the location signature (`key`, `pathname`, `hash`) at opening and is reset during render when it differs. Any navigation, including the current page, Back/Forward and a language change, closes it, and it does not reopen when history returns to that entry. Two effects run only while it is open: a `matchMedia('(min-width: 64rem)')` listener (the `lg` breakpoint) and a `pageshow` listener that closes it when the page is restored from the back-forward cache.
- **Without JavaScript:** the menu button does nothing below `lg`; the footer navigation and the language switcher still work as links.

### Global layout verification (2026-12-01, restyle 2026-12-02)

By qa-engineer: `npm run lint`, `npm run build`, type-check and headless Edge checks (the restyle also on the dev server). No automated tests. **Not tested:** real devices, Safari, Firefox, screen readers, touch, the browser zoom control, forced colours, Lighthouse, whether the website URL resolves.

### Root redirect verification (2026-12-03)

By qa-engineer: `npm run lint`, `npm run build`, inspection of `build/client/index.html`, and headless Edge checks on the dev server and on a local static server: a matrix of browser language preferences, history behaviour (`replace`), and the page without JavaScript. No automated tests. **Not tested:** real hosting or an edge redirect, other browsers, real devices, screen readers, real search indexing.

## Pre-registration form (mailto)

Implemented 2026-12-03 (approved plan). Design rules: [DESIGN-GUIDELINES.md](DESIGN-GUIDELINES.md#forms-provisional). Page: `src/pages/pre-registration.tsx`; form: `src/sections/pre-registration-form.tsx`; constants: `src/data/pre-registration.ts`.

- **No backend, no third party** (Q-13): submitting builds a `mailto:` URL to `contact.email` and sets `window.location.href` inside the submit handler only, so the visitor's mail application opens with a prepared email. The site stores nothing (no storage API, no cookies) and makes no network request. A hosted form service is a later option (Q-45).
- **Email always in French**, whatever the page language, built with the fixed French i18next instance so the school receives one format. Subject and body are encoded with `encodeURIComponent`, lines separated by `\r\n`.
- **Validation** runs on submit, in the browser only: required parent name, phone, child first name, grade (1–6) and consent; optional email (format checked when present) and message. Length limits: parent name 60, phone 20, email 100, child 40, message 300 characters. The limits keep the worst-case URL at about 2,950 characters (2,943 measured during implementation); some mail clients may truncate above about 2,000.
- **Phone:** Arabic-Indic (U+0660–0669) and Eastern Arabic-Indic (U+06F0–06F9) digits are normalised to ASCII before validation and in the email; 8 to 15 digits are accepted, with spaces and an optional leading `+`.
- **Before hydration** a `useSyncExternalStore` flag (server snapshot `false`) keeps the submit button disabled, since a prerendered form cannot submit anything. Errors focus a summary after a `flushSync` render.
- **Residual risk:** it depends on the visitor having a configured mail application; nothing confirms that the email was sent or received; some clients may truncate long URLs; the recipient is the Yahoo address chosen by the user, not verified by the school (Q-02, Q-42). Fields, legal basis, retention and the privacy notice are Open (Q-40, Q-43); the process and who answers are Open (Q-39, Q-46).

### Pre-registration verification (2026-12-03)

By qa-engineer, after the implementer's own checks and three fixes (URL length, overflow at 320 px with a 200 % text size, Arabic-Indic digits): `npm run lint`, `npm run build` and headless Edge checks on a local static server of `build/client/` in both languages; no production defects reported. No automated tests. **Not tested:** a real mail client opening the URL, screen readers, real devices, other browsers, and Eastern Arabic-Indic digits (U+06F0–06F9) as a separate case.

## Content pages, batch 1 (2026-12-04)

School life and Football academy, registered in `src/site.ts` (navigation order: home, school-life, football-academy, pre-registration, contact). Design: [DESIGN-GUIDELINES.md](DESIGN-GUIDELINES.md#inner-pages-provisional).

- Static content only: texts in the locale files (`schoolLife.*`, `footballAcademy.*`, `pending`, `provisionalPhoto`, `pageLinks`, `mock.sportPhotos`), photo records in `src/data/mock/`. Home teasers turned into links without code changes, because `src/data/home.ts` already targeted these page ids.
- The individual-sports sentence is marked in the locale files as user-supplied and unverified (Q-47).
- `ProvisionalPhoto` takes the photo record and translated alt text from the caller; the Home pre-registration section uses it too, with identical prerendered HTML.
- The footer navigation is a two-column grid at every width (height budget).
- **Image loading:** only the football hero is eager with high fetch priority. On phones the first load still fetches all four football images, because the browser's native lazy-loading distance covers the bands on that short page; the plan's "hero only" expectation does not hold there.

### Batch 1 and sport photos verification (2026-12-04)

By qa-engineer: headless Edge checks on a local static server of `build/client/` and on the dev server, in both languages; no defects reported. Before that, the implementer ran `npm run lint`, `npm run build`, an inspection of the prerendered HTML and headless Edge checks on a static server (widths 320 to 1920, 200 % text, header and footer heights, mobile menu, anchors, hero attributes, band alternation in RTL, console, a quick LCP and CLS reading). No automated tests. **Not tested:** real devices, sharpness of the 480 and 560 px band renditions at device pixel ratios 2 and 3, screen readers, other browsers, real-network LCP, and the identity of the Pexels photographers (profile pages returned HTTP 403, Q-33).

## Content pages, batch 2 (2026-12-05)

"Qui sommes-nous" (`src/pages/school.tsx`), registered in `src/site.ts` right after home (navigation: home, school, school-life, football-academy, pre-registration, contact). It only composes existing pieces (`PageHeader`, `SectionHeading`, `PendingNotice`, `ProvisionalPhoto` with the slider record 8926541, `PageLinks`); texts under `school.*` in the locale files. The Home "school" teaser became a link without code changes. No navbar or footer code changed.

### Batch 2 verification (2026-12-05)

By qa-engineer: headless Edge checks on a local static server of `build/client/` and on the dev server, in both languages; passed. One finding fixed afterwards: the meta description was too long (176 characters in French, 174 in Arabic), shortened to 155 and 153, checked in the built HTML after `npm run lint` and `npm run build`. Before QA, the implementer ran lint, build, an inspection of the prerendered HTML and headless Edge checks on a static server (header at 1024–1920, footer at 320–1920, 200 % text at 320 on every localized page, mobile menu at 320×568, 568×320 and 844×390, Home teasers, console). No automated tests. **Not tested:** the mobile menu at a 200 % text size, real devices, other browsers, screen readers, and a sitemap (none exists yet).

## Hosting findings

| Rule for unknown URLs (local imitation) | HTTP status | Hydration |
|---|---|---|
| A not-found file per language | 404 | Clean (the browser logs the 404 itself) |
| One root `/404` file | 404 | Error on `/fr/…` and `/ar/…`, then the browser re-renders correctly |
| `__spa-fallback.html` | 200 (soft 404) | Error on `/ar/…` |
| React Router dev server | 200 | Not checked |

A host must:

- Serve `/fr` from `fr/index.html`, directly or by redirecting to `/fr/`.
- Ideally return the matching language's not-found file with status 404.
- Not use `__spa-fallback.html` as a catch-all.

If the host redirects to a trailing slash, canonicals without one no longer match the served URL (Q-27). `/404` and `/fr/404` requested directly return 200; they are `noindex`.

### `vite preview` behaves incorrectly (open, Q-30)

| Request | What `vite preview` returns |
|---|---|
| `/` | Correct page |
| `/fr/`, `/ar/`, `/fr/contact/` (trailing slash) | Correct page |
| `/fr`, `/ar`, `/fr/contact`, `/fr/404` | The root page, status 200 |
| Unknown URL | The root page, status 200 |

Wrong files cause React hydration errors and show wrong metadata to anything reading the HTML. **Do not use `npm run preview` to validate output or SEO.** The script is unchanged until a reliable static preview solution is selected.

## Unresolved technical risks

| Risk | Tracked |
|---|---|
| Hosting provider and production domain unknown | Q-20 |
| Trailing-slash normalisation and canonical URLs | Q-27 |
| Fixed 2026-12-01: with trailing-slash URLs (`/fr/`, `/ar/contact/`) the active navigation link went stale, causing a hydration mismatch on the dev server and a wrong `aria-current` in production. Cause: `NavLink`'s exact match; replaced by `Link` with `pageFromPath()`. Trailing-slash policy itself stays open | Q-27 |
| Localized 404 responses depend on the host | Q-20 |
| No valid local preview of the built output | Q-30 |
| Real deployment not tested | Q-20 |
| The Vite DevTools dock is missing from app pages, because DevTools injects it through `index.html`, which Framework Mode does not use. A workaround relying on an internal path was removed; do not add another without approval | Q-31 |
| Five React Router v8 migration warnings, and a repeated Vite `envFile` deprecation notice. Review without unnecessary upgrades | Q-31 |
| React Router 7 is the previous major; version 8 needs a newer Node, which is not approved | Q-31 |

## State and data

Local component state by default; URL for page and locale; the URL selects the matching i18next instance; React context only for truly app-wide values. No global state library and no data-fetching layer: content ships with the build.

### Content management (Confirmed)

Content is maintained by the developer in data files and translation resources, separate from components. No CMS, dashboard, backend or database in the MVP; a future CMS is out of scope. Every change needs a build and deployment. Do not add adapters or service layers in anticipation of a CMS.

## Engineering rules

- SOLID applied pragmatically: small components with one reason to change, narrow props, composition over configuration flags.
- Function components and hooks. Derive values during render; use effects only to synchronise with something outside React.
- Stable keys; no memoisation without a measured need.
- No repositories, factories, service layers, complex feature modules or premature abstractions.
- Two similar uses do not require an abstraction. Extract only if it clearly improves reuse, clarity or maintainability.
- Justify each new dependency.

## Not decided

Root and metadata details (Q-03), host or edge redirect for `/` (Q-38), URL policy (Q-27), hosting, domain and deployment (Q-20), test stack (Q-22), local preview (Q-30), tooling warnings and DevTools dock (Q-31).

## Development roadmap (Provisional)

| Stage | Work | Needs |
|---|---|---|
| 0. Documentation foundation | These documents | Done |
| 1. Rendering decision | React Router 7 static prerendering | Done (validated experiment) |
| 2. Foundation cleanup | Tailwind and shadcn/ui setup (done 2026-11-30); remove test pages and starter leftovers; preview solution | Authorisation to remove files; Q-30 |
| 3. Site shell and SEO base | Layout and navigation (done 2026-12-01); root page, metadata, Open Graph, sitemap, robots, 404 | Q-03, Q-27, production domain, Q-15 |
| 4. Pages and content | Pages in both languages from verified content | School information, photos, logo, colours, fonts |
| 5. Quality and local SEO | Structured data, performance, accessibility, RTL review | Verified name and contacts; Q-22, Q-29 |
| 6. Launch and operations | Hosting validation, deployment, search engine registration, content-update procedure | All `Launch` questions; production approval |

Hosting should be chosen early (stage 2 or 3), because it decides URL and 404 behaviour. Gathering school information can start now.

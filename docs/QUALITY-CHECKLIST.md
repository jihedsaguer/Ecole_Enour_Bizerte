# Quality checklist

Targets are Provisional. No automated test framework is installed (the POC checks were temporary scripts), so everything except lint and type-check/build is currently manual. Report skipped checks as skipped.

## Every change

- [ ] `npm run lint` passes.
- [ ] `npm run build` passes (type-check and prerender) on Node 22.13.0.
- [ ] Checked in the browser with no console errors or warnings.
- [ ] No unrequested dependency added or confirmed version changed; installs follow the lockfile.
- [ ] Documentation updated if behaviour, structure or a decision changed.

## Maintainability

- [ ] Files sit in the layer described in [ARCHITECTURE.md](ARCHITECTURE.md).
- [ ] No abstraction without a clear benefit; no unused code.
- [ ] Content lives in data files and translation resources, not hardcoded in components.
- [ ] Existing shadcn/ui and shared components used before creating new ones.
- [ ] Names are clear; types are explicit at component boundaries; no unjustified `any` or lint disables.

## Content integrity

- [ ] No invented facts, names, quotes, figures or translations.
- [ ] Mock content is in `src/data/mock/` or under the `mock` translation key, and labelled in the UI.
- [ ] Only authentic, approved school photographs; no generated or invented school imagery.
- [ ] No existing asset changed or removed without authorisation.

## Visual identity (UI changes)

- [ ] Official logo only, undistorted, not mirrored, and legible on light and dark backgrounds.
- [ ] Colours come from theme tokens matching [DESIGN-GUIDELINES.md](DESIGN-GUIDELINES.md#colour-palette).
- [ ] Nothing but colours borrowed from the reference website.

## Responsiveness (UI changes)

- [ ] Checked at about 320, 768 and 1280 px wide.
- [ ] No horizontal scrolling, clipping or overlap.
- [ ] Usable by touch.

## French / Arabic (UI changes)

- [ ] Checked in both languages at the widths above.
- [ ] i18next language, `lang` and `dir` agree on first load and after switching.
- [ ] Direction-sensitive components behave correctly in RTL.
- [ ] No user-facing text hardcoded in JSX; locale files pass the `LocaleResource` type check, with every plural form of each language.
- [ ] Logical spacing utilities used; directional icons mirrored.
- [ ] Phones, emails and mixed-direction text read correctly.
- [ ] No untranslated strings or visible keys, including alt text, labels, titles, errors and notifications.
- [ ] Language switcher present on every page and leads to the equivalent page when it exists.
- [ ] A localized URL shows its own language whatever the browser preference, with no forced redirect.
- [ ] `/` redirects to `/ar` for Arabic-first browsers and to `/fr` for French-first and other languages, after hydration and with `replace` (Back does not return to `/`); without JavaScript it shows working links to both languages.
- [ ] No `changeLanguage()` call; no `window` or `navigator` use during rendering.
- [ ] No hydration errors in either language, on the dev server and on the built output.

## SEO (check the built HTML in `build/client/`, not only the dev server)

- [ ] Each public page and language has its own HTML with real content, readable without JavaScript.
- [ ] Correct `lang` and `dir` in the HTML source.
- [ ] Unique translated title and meta description; one `h1`; semantic markup.
- [ ] Canonical is the page's own absolute URL.
- [ ] `hreflang` is self-referencing, reciprocal and points to existing pages; sitemap agrees.
- [ ] Open Graph tags present, with an approved image if any.
- [ ] Sitemap and `robots.txt` valid; nothing public blocked or marked `noindex`.
- [ ] Internal and cross-language links are real, descriptive and unbroken.
- [ ] Unknown URLs return a 404 status with the matching language's page, without hydration errors.
- [ ] New pages are registered in `src/site.ts` and appear in the build output.
- [ ] Structured data validates and contains only verified information.

## Content update (every manual release)

- [ ] French and Arabic updated together and approved.
- [ ] Dates correct on menus and events; no outdated menu presented as current.
- [ ] Lint and build pass; changed pages checked in the built output.
- [ ] Deployment authorised, then live pages confirmed.

## Accessibility (UI changes, target WCAG 2.2 AA)

- [ ] Semantic landmarks, one `h1`, logical heading order.
- [ ] Fully keyboard operable, visible focus, sensible order, no traps.
- [ ] Skip link works.
- [ ] Contrast meets AA.
- [ ] Images have appropriate alt text; icon-only controls have names.
- [ ] Usable at 200% zoom; reduced motion respected.
- [ ] Spot check with a screen reader on key pages before release.

## Testing

- [ ] Manual checks above done for affected pages.
- [ ] Once a test framework is adopted (Q-22): test behaviour that can break, such as locale and direction handling, routing and data-driven empty states. Do not test shadcn/ui internals or chase coverage numbers.

## Before publication

- [ ] All `Launch` items in [OPEN-QUESTIONS.md](OPEN-QUESTIONS.md) resolved.
- [ ] Contact details and official French and Arabic names verified by the school.
- [ ] Clean logo file in place (Q-17).
- [ ] No mock content, `mock` translation keys or imports from `src/data/mock/`.
- [ ] No starter-template content, favicon, title or assets (removal authorised).
- [ ] Every published photo is covered by the director's and parents' approval.
- [ ] School has approved French and Arabic content.
- [ ] SEO checks above pass on the production domain; sitemap submitted.
- [ ] Name, address and phone consistent between site, structured data and listings.
- [ ] Images optimised; Lighthouse mobile run, aiming for 90+ in performance, accessibility, best practices and SEO.
- [ ] Core Web Vitals reviewed: lab results before launch, real-visit data afterwards when available (LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1).
- [ ] Built output served by a static server that maps each path to its `index.html` (not `vite preview`, Q-30); every localized URL loaded directly.
- [ ] Real deployment tested on the chosen host: URLs, trailing slashes, canonicals, 404 status.
- [ ] POC test pages, test strings and the placeholder `siteOrigin` removed.
- [ ] Production deployment explicitly approved.
- [ ] The school has been told it cannot edit content itself, and knows the update procedure and turnaround (Q-28).

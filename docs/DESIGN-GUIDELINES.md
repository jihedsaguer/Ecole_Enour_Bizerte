# Design guidelines

Status terms are defined in [PROJECT-BRIEF.md](PROJECT-BRIEF.md#how-status-is-marked-all-docs). The purple theme, favicon, icons and images currently in the repository belong to the Vite starter template and are not the school's brand.

## Logo

- **Confirmed:** the official Ecole Enour logo is the project's logo and visual identity.
- **Confirmed:** the file is `src/assets/logo.jpg` (added 2026-11-29). The application does not use it yet; the header and footer show a text brand until a clean version exists (Q-17).

### What the file contains

| Property | Observed |
|---|---|
| Format | JPEG, 954 × 960 px, about 79 KiB, no transparency |
| Mark | Multicolour "Ecole Enour" lettering with a yellow figure |
| Arabic line | المدرسة الإبتدائية الخاصة النور |
| Other content | Rainbow ribbons, the French street address, a pink band, part of a house icon |
| Edges | The Arabic line, the address area and the icon are cut off or touch the edges |

It appears to be a crop of promotional material rather than a clean logo file. **A clean version is needed** before it can serve well as a header or footer logo (Q-17): vector or high-resolution transparent PNG, containing only the mark and school name, uncut. Text embedded in the image, including the address, cannot be translated or updated.

### Rules

- Use only the school's official artwork. Do not recreate, redraw or replace it, and never use the reference school's logo.
- Do not edit, crop or remove the supplied file without authorisation, including to cut the mark out of it.
- Preserve proportions: scale uniformly, no stretching, recolouring or added effects.
- Keep clear space around it and keep it legible at small sizes.
- On light backgrounds, check that the yellow figure and thin details remain visible.
- On dark backgrounds, the JPEG shows as a light rectangle. Use an official transparent or dark-background variant, or place it deliberately on a light panel.
- The same logo serves French and Arabic; do not mirror it in RTL.
- Its alt text is translated through i18n.
- Deriving a favicon or social image from it needs the school's approval.

## Colour palette

**Confirmed:** the client wants the colour palette of <https://gsgustaveeiffel.com/>. Only the colours are borrowed. Do not copy that school's logo, images, text, branding assets, fonts or layout.

### Extraction method and limits

Checked on 2026-11-29 in two ways:

1. **Declared:** read from the theme stylesheet (`wp-content/uploads/kingster-style-custom.css`) and the homepage's inline styles.
2. **Rendered:** compared with exact pixel colours in a headless-browser screenshot of the homepage at 1366 px wide.

**Verified** below means declared and clearly present in the rendered homepage. **Declared only** means found in the site's code but not confirmed visually (thin text and borders blend when rendered, or the value is not prominent on the homepage). Other pages and hover states were not checked, no brand guide was consulted, and the site may change. Verification concerns the reference site only: **every project role is Provisional** until approved (Q-24).

### Proposed roles

| Proposed role | HEX | Check | Use on the reference site |
|---|---|---|---|
| Primary (red) | `#c50227` | Verified | Buttons, links, navigation indicator, heading rules |
| Secondary / accent (navy) | `#1c1b3b` | Verified | Top bar; header and link hover per stylesheet |
| Background | `#ffffff` | Verified | Page background |
| Surface | `#f3f3f3` | Declared only | Accordion titles in the theme |
| Dark surface | `#181818` | Verified | Footer background |
| Dark surface, secondary | `#202020` | Verified | Copyright bar |
| Heading text | `#212052` | Verified | Homepage headings |
| Body text | `#6b6b6b` | Declared only | Theme body text |
| Text on primary or navy | `#ffffff` | Verified | Buttons, navigation |
| Footer text | `#ababab` | Declared only | Footer text on the dark surface |
| Border, decorative | `#e6e6e6` | Declared only | Theme default borders |
| Border, form field | `#d7d7d7` | Declared only | Theme input borders |

Also on the homepage, optional and without a role:

- Verified: darker reds `#980a25` and `#78091e` (feature blocks), indigo `#353372` (headings), pale lavender `#d7d6ff` (text on the blue block).
- A large blue block renders as a gradient over an image, roughly `#1b489d` to `#2751a3`. No exact token is proposed.
- The theme's default heading colour `#161616` is declared, but the homepage headings seen are indigo.

**Palette and logo differ:** the logo is multicolour (pink, purple, green, orange, blue, yellow and more), while the reference palette is led by red and navy. The school should confirm they work together (Q-24). No HEX values have been extracted from the logo.

### Contrast guidance (computed)

| Pair | Ratio | Note |
|---|---|---|
| `#ffffff` on `#c50227` | 6.15 | Passes AA |
| `#c50227` on `#ffffff` | 6.15 | Passes AA |
| `#c50227` on `#f3f3f3` | 5.55 | Passes AA |
| `#ffffff` on `#1c1b3b` | 16.54 | Passes AA |
| `#212052` on `#ffffff` | 15.07 | Passes AA |
| `#c50227` on `#1c1b3b` | 2.69 | **Fails**: no red text or thin red icons on navy |
| `#e6e6e6` on `#ffffff` | 1.25 | Decorative only |

- `#d7d7d7` is too faint to be the only boundary of a form field (3:1 needed); use a darker neutral there.
- Check every other pair before using it.
- Error, success, warning and focus colours were not identified (Q-24). The theme uses placeholders until they are approved (see below).
- Values are defined once as theme tokens, including the shadcn/ui variables.

### Theme tokens (Provisional)

Mapping accepted provisionally on 2026-11-30; roles stay open (Q-24). Values live in `src/styles.css`. Light theme only (Q-19).

| Token | Value | Source |
|---|---|---|
| `background`, `card`, `popover` | `#ffffff` | Background |
| `foreground` and the `card`, `popover`, `accent` foregrounds | `#212052` | Heading text, used as primary text |
| `primary` / `primary-foreground` | `#c50227` / `#ffffff` | Primary red |
| `primary-strong`, `primary-deep` (2026-12-03) | `#980a25`, `#78091e` | Darker reds of the reference site; Home quick-link tiles (white text 8.73 and 11.31:1) |
| `secondary` / `secondary-foreground` | `#1c1b3b` / `#ffffff` | Navy |
| `muted`, `accent` | `#f3f3f3` | Surface. shadcn's `accent` is the hover surface, not a brand accent |
| `muted-foreground` | `#6b6b6b` | Body text, used as secondary text |
| `destructive` | `oklch(0.577 0.245 27.325)` | shadcn placeholder, **not approved** |
| `border` | `#e6e6e6` | Border, decorative |
| `input` | `#6b6b6b` | Form field boundary (darker than `#d7d7d7`, see above) |
| `ring` | `#1c1b3b` | Navy, focus |
| `header` (2026-12-02) | `#191921` | Main header bar (close to the reference site's header) |
| `footer` / `footer-foreground` / `footer-strong` (2026-12-01) | `#181818` / `#ababab` / `#ffffff` | Dark surface (footer and mobile menu), footer text, text on primary or navy |
| `footer-bar` (2026-12-02) | `#202020` | Dark surface, secondary: copyright bar, menu border |
| `radius` | `0.625rem` | shadcn default |

Notes (computed; visual appearance not checked):

- Focus: a solid navy ring is 2.69:1 on primary red and 1.00:1 on navy, so filled controls need an offset or another focus treatment. The default `outline-ring/50` (navy at 50%) is 3.26:1 on white and 3.18:1 on `#f3f3f3`.
- `destructive` is 4.76:1 on white but 4.29:1 on `#f3f3f3` (below 4.5:1 for text).
- `border` `#e6e6e6` is 1.25:1 on white: decorative only, never the sole boundary of a control.
- Dark surfaces: primary red `#c50227` on `#181818` is 2.89:1, so there is no red text on dark; red appears only as the decorative 2 px footer heading rule. White is 16.3–17.8:1 on every dark surface (`secondary`, `header`, `footer`, `footer-bar`); `#ababab` is 7.73:1 on `#181818` and 7.10:1 on `#202020`. `muted-foreground` is not used on dark.
- Focus as implemented in the layout (2026-12-02): a solid 2 px white outline with a 2 px offset on every dark surface (header bands, menu, footer), including the skip link that appears over the header. Buttons there override the faint default ring.

## Principles (Provisional)

- **Parents first:** practical information (menu, contact, admissions) is reachable in one or two taps.
- **Honest gaps:** missing school information is shown as a pending notice, never filled with invented content (see [Inner pages](#inner-pages-provisional)).
- **Trustworthy and warm:** professional, child-friendly without being childish.
- **Real over decorative:** authentic photos and plain wording.
- **Mobile first.**
- **Consistent:** the same pattern looks and behaves the same everywhere.

## UI foundation (installed 2026-11-30)

Setup details: [ARCHITECTURE.md](ARCHITECTURE.md#ui-foundation).

- **shadcn/ui** (Radix, style `radix-nova`) supplies UI primitives. Added: `direction`, `button`, `sheet`, `separator`. The user allows further modern primitives where they genuinely help (2026-12-01), without unapproved packages. Do not rebuild primitives it already offers.
- **Tailwind CSS v4** for styling. Colours and radii are defined once as theme tokens (CSS variables); no raw hex values in components.
- **Lucide** icons where an icon adds meaning. Brand/social logos may need another source.
- **Fonts:** system fonts for now; no font is installed (Q-25).
- Tailwind's base styles removed the browser defaults on the POC test page content (links look like plain text; the Home counter button was removed on 2026-12-03). Expected until page styling is in scope; the shared layout is styled.

## Layout and responsiveness

- Design from about 320 px wide upwards, using Tailwind's default breakpoints.
- No horizontal page scrolling.
- Touch targets at least 44 × 44 px (project target). The default shadcn Button height is below this target.
- Constrain long text to a readable line length.
- The starter styles (including the fixed-width `#root` layout) are not loaded by the application and are not to be reused.
- Device norms (2026-12-01): `viewport-fit=cover` with `env(safe-area-inset-*)` padding on the header, footer, sheet and skip link (insets are physical, so these use left/right padding); `dvh`, not `vh` or `h-screen`; no horizontal scrolling from 320 to 1920 px, including landscape phones and a 200 % default font size.

## Global layout (Provisional)

Implemented 2026-12-01; restyled 2026-12-02 after the reference site <https://gsgustaveeiffel.com/> (user request). Code: [ARCHITECTURE.md](ARCHITECTURE.md#global-layout).

Only the look was borrowed. **Not copied** (another institution's identity): its logo, partner badges, texts, photos, search, dropdown menus and Pronote column.

- **Header:** two dark bands, not sticky, on all widths.
  - Utility strip (`secondary`, at least 44 px): email and phone links with icons at the inline start (icon-only below `sm`, the value kept for screen readers), language switcher at the inline end. Kept on phones so the switcher is always visible and works without JavaScript.
  - Main bar (`header`): text brand (temporary until a clean logo, Q-17), inline navigation from `lg` (1024 px; revisit as pages are added), menu button below `lg`.
  - Measured: 108 px up to 1023 px wide, 124 px from 1024 px, one row in both languages at normal text size.
  - Six links (2026-12-05): still one row at 1024, 1180, 1280, 1440 and 1920 px in French and Arabic, each label on one line, with the 32 px gap unchanged. Navigation width 744 px in French and 641 px in Arabic; space between navigation and brand 77 px (French) and 125 px (Arabic) at 1024 px, the tightest case. A seventh link or longer labels need re-measuring at 1024 px.
- **Current page and language:** never colour alone. Header navigation: a 2 px white bar. Switcher: the bar plus bold text. Menu and footer: white and underlined.
- **Mobile menu:** a dark side sheet (`footer`) from the inline end with only a translated close button visible (the title is visually hidden but names the dialog). Items are bold 14 px rows with dividers; uppercase and letter-spacing in French only, never in Arabic. Grey items, current item white and underlined. It closes on Escape, the overlay, the close button, any link (including the current page), Back/Forward, a language change, a back-forward cache restore and widening to `lg`. Without JavaScript it does not open; the strip's switcher and the footer navigation remain.
- **Footer:** `footer` surface with three columns from `md` (stacked below): brand (plain text, not a link) and address; "Navigation"; "Contact" (mobile and email). Column headings are white with a decorative 2 px `primary` rule. Grey links, white on hover and for the current page. A `footer-bar` bottom bar holds the copyright line. The website is not shown (`contact.website` stays in the data; domain is Q-20). No legal link (Q-06), tagline or social icons. Measured (2026-12-01/02, two navigation links): 252 px at 1440 × 900; stacked 523–547 px at 360–430 px and 555 px at 320 px. Height budget relaxed on 2026-12-03 because of the third navigation link (Pré-inscription): at most 600 px at 320–390 px wide, 570 px at 430 px and 300 px at 1440 px.
  - **Two-column navigation (2026-12-04, five links):** the navigation list is a two-column grid at every width; long labels wrap inside their column on two snug lines that keep the 44 px row ("Académie de football" in French at 320 px) and break anywhere with enlarged text. One column from `sm` would measure 655–687 px at 320–430 px.
  - **Measured 2026-12-04** (headless Edge, normal text size): French 600 px at 320 (**exactly at the budget, zero margin**), 591 at 360 and 390, 567 at 430, 297 at 768–1920; Arabic 599 at 320 and 360, 591 at 390, 567 at 430, 296–298 at 768–1920. At a 200 % text size the footer is about 1,625 px tall at 320 px, with nothing clipped or overflowing. 
  - **Six links (2026-12-05):** still three rows, so the narrow widths are unchanged: French 600 px at 320 (zero margin), 591 at 360 and 390, 567 at 430; Arabic 599 at 320 and 360, 591 at 390, 567 at 430. From `md` the navigation column is narrow: at 768 px the French footer is 321 px ("Qui sommes-nous", "Académie de football" and "Pré-inscription" wrap) and the Arabic one 298 px; French 298 px at 1024 and 297 px at 1280–1920, Arabic 296 px from 1024. QA reported at most 299 px at 800–1440 px. The 768 px result is accepted because the budgets cover 320–390, 430 and 1440 px. A seventh link needs a new layout or budget decision.
- **Copyright:** "© 2026", the school name and "all rights reserved", translated (`footer.copyright`). The year is a constant in `src/data/site-info.ts`, updated by hand; never read the clock (hydration). The Arabic visual order was verified without `<bdi>`.
- **Skip link:** first focusable element, visible on focus at the inline start, with a white outline over the dark header.
- **Fonts:** system fonts kept. A reference-like font (Poppins with an Arabic companion) is deferred to its own approved task (Q-25).

Known limits and open items (accepted for now):

- At a 200 % default text size the strip wraps and the header grows to 304–456 px at 320–430 px wide; nothing is clipped or overlapping.
- The contact test page says it has no real contact details while the footer shows them (Q-36).
- After the menu closes on resize, focus falls to the page body.
- The address wraps onto a second line in the footer.

## Home page (Provisional)

Implemented 2026-12-03 inside the shared layout, following the structure of the reference site (user request; its content not copied). Code: `src/pages/home.tsx` composes `src/sections/home-*.tsx`; data in `src/data/home.ts`, `src/data/home-slider.ts` and `src/data/mock/home-slides.ts`. Sections:

1. **Hero:** photo slider with the `h1`, subtitle and a "provisional images" chip on a solid navy panel, never on the photo. Phones: photo 4:3 (16:9 from 640 px), panel under it. From `lg`: photo about 16:7 (at most 70 dvh), panel over its inline start.
2. **Quick links:** three tiles (`primary`, `primary-strong`, `primary-deep`): Pré-inscription (renamed from Admission on 2026-12-03, now a link), Meal menu, Contact. One row from 640 px; they overlap the hero by 2.5 rem from `lg` only. A tile links to its page once that page is registered in `src/site.ts`; until then it is plain text labelled "Bientôt" / "قريباً", not focusable (Q-37).
3. **Overview:** the school, learning, school life; three columns from `lg`, each "read more" link or "soon" label on the same rule.
4. **Highlights** (`muted` band): football academy; weekly menu with its empty state (no menu is published).
5. **Pre-registration** (added 2026-12-03, `src/sections/home-enrolment.tsx`): heading, short text and a 44 px button linking to the pre-registration page (arrow mirrored in RTL), beside an image from `md` (stacked below). The image reuses the provisional slider photo Pexels 5905466 and its licence record (no new image): 4:3 below `md`, 4:5 from `md`, lazy-loaded, with the same "provisional illustration" caption rule (Q-33).
6. **Contact call to action:** heading "Contact" (no longer mentions admissions, 2026-12-03), Contact button, phone and email links (isolated LTR).

Section headings use the shared `SectionHeading` (`h2`, navy, bold, 2 px `primary` rule). Texts are drafts from confirmed facts, approved by the user but not by the school (Q-32).

### Hero slider

- **Autoplay exception (user decision 2026-12-03):** advances every 5 s (Q-34) with a 0.7 s crossfade; both values are constants in `src/data/home-slider.ts`. It pauses with the pause/play button, on hover, while focus is inside, and in a hidden tab; with `prefers-reduced-motion` there is no autoplay, no fade and no pause button, while previous, next and the dots still work. The pause control is what WCAG 2.2.2 (Pause, Stop, Hide) requires for content that moves for more than 5 s.
- Controls: previous, next, one dot per photo (`aria-current`), pause/play, all 44 × 44 px with a white focus outline; chevrons mirror in RTL, photos and media icons do not. Carousel and slide role descriptions, slide labels and control names are translated.
- Without JavaScript the first photo shows and the controls are invisible and disabled (their space is reserved, so hydration shifts nothing).
- Only three photos are rendered at a time (current, fading out, next), so lazy loading fetches one photo ahead. The first photo has a high fetch priority, `srcset` and fixed dimensions.

## Inner pages (Provisional)

Established by School life and Football academy (2026-12-04). Shared pieces: `PageHeader` (`h1` and intro, as on the pre-registration page), `PendingNotice`, `ProvisionalPhoto` (in `src/components/shared/`) and `PageLinks` (`src/sections/page-links.tsx`). Texts are drafts (Q-44).

- **Page header:** `h1` 24 px on phones, 30 px from `sm`, wrapping long words; intro in a readable line length.
- **Pending notice:** shown where the school has not supplied information yet: `muted` surface, an hourglass icon and a visible bold label "En attente de l’école" / "في انتظار معلومات المدرسة" above one sentence naming what is missing. The label, not colour, carries the meaning. At most one per topic; never a placeholder value.
- **Provisional photo:** a `figure` with the visible caption "Photo d’illustration provisoire" / "صورة توضيحية مؤقتة", translated alt text from the caller, `srcset`, `sizes`, width and height, lazy loading and asynchronous decoding; natural ratio unless the caller crops it; never mirrored.
- **Closing links:** a "Contact et pré-inscription" heading, one sentence and two 44 px buttons (Contact in `primary`, Pre-registration in `secondary` navy) with arrows mirrored in RTL.
- **Anchors:** in-page targets (`#sports`, `#individual-sports`) have a small scroll margin; the header is not sticky.
- **Grids:** single-column grids use `grid-cols-1` (`minmax(0, 1fr)`) so a column cannot grow past the page with enlarged text.

### Football academy page

- **Hero:** full-bleed photo, 4:3 below 640 px, 16:9 from 640 px, about 21:9 from `lg` and at most 70 dvh tall, `object-cover` (position 50% 45%). The only eager, high-priority image of the page (`srcset` 640/1280/1920, `sizes="100vw"`). The `h1`, intro and a "provisional photo" chip sit on a solid navy (`secondary`) panel directly under the photo. No text over any photo.
- **Bands:** three text and photo bands (coaches and training, equipment, competitions), each with an `h2` and only the confirmed sentences. Stacked on phones, two columns from `md`; the text column moves to the end on the second band with `md:order-last`, so the photo side alternates and follows the reading direction (text left, right, left in French; right, left, right in Arabic).
- **D4:** competition and team spirit come across through the photos only; no text claims about results, solidarity or team spirit.
- Then the pending notice (Q-09), a link to School life sports (`#sports`) and the closing links.

### School life page

Single column (at most `max-w-3xl`): "Activités sportives" (`#sports`) with an `h3` "Sports collectifs" (football academy sentence and link) and an `h3` "Sports individuels" (`#individual-sports`: one sentence, one provisional photo, one pending notice); "Fêtes et événements" with its pending notice; closing links. The earlier side photo (5905466) was removed because it did not fit a sports section.

## Forms (Provisional)

Established by the pre-registration form (2026-12-03, `src/sections/pre-registration-form.tsx`). Wording is a user-approved draft, not school-approved (Q-44).

- **Native controls** (`input`, `select`, `textarea`, checkbox), not new shadcn primitives: at least 44 px high, 16 px text (avoids zoom on phones), a 1 px `input` border, navy focus outline with offset. Phone and email fields keep `text-start` and accept Latin input in RTL.
- **Labels:** visible above every control. Required and optional are marked in text, "(obligatoire)" / "(facultatif)" and their Arabic drafts, never with an asterisk alone, plus a note at the top of the form. Hints are linked with `aria-describedby`.
- **Validation:** on submit only (`noValidate`, no browser bubbles). An error summary appears above the form and receives focus: a heading with an icon and a list of links that move to each invalid field.
- **Field errors:** text plus a `CircleAlert` icon, with a visually hidden "Erreur :" prefix, under the control; the control gets `aria-invalid` and a 2 px `primary` border. Errors use `primary` red, not the unapproved `destructive` token, and never rely on colour alone.
- **Before hydration** the submit button is disabled (the form cannot work without JavaScript); the direct-contact section below the form remains usable.
- **Status:** a polite live region states that the mail application was opened and the email must be sent from it. It never claims the request was sent or received.
- **Long text:** headings wrap (`wrap-break-word`) so nothing overflows at 320 px with a 200 % text size.

## French / Arabic and RTL

| Topic | Rule |
|---|---|
| Direction | Arabic applies RTL to the entire interface. `dir` and `lang` on `<html>` follow the i18next language (see [ARCHITECTURE.md](ARCHITECTURE.md#internationalisation)); do not flip individual blocks by hand. |
| Text | All visible and assistive text comes from translation resources. |
| Spacing and position | Use logical utilities (`ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`, `text-start`, `border-s`), not left/right ones. |
| Icons | Mirror directional icons (arrows, chevrons, back/next). Do not mirror logos, photos, media controls or clocks. |
| Mixed text | Isolate phone numbers, email addresses and Latin names inside Arabic text (`<bdi>` or `dir="ltr"`). |
| Fonts | Choose fonts with good Arabic and Latin coverage (Open, Q-25). System fonts until then. |
| Typography | No letter-spacing or uppercase styling on Arabic. Check size and line height separately for Arabic. |
| Layout | Allow for different text lengths; avoid fixed-width text containers. |
| Logo and imagery | One logo for both languages; logos and photos are not mirrored. Avoid text baked into images, which cannot be translated. |
| Components | shadcn/ui is configured with `rtl: true` and a root `DirectionProvider`. Verify each component in RTL (menus, sheets, carousels, popovers): logical classes, direction inside portals, mirrored directional icons. Sections with their own `dir` need their own `DirectionProvider` for Radix components. Sheet sides are physical: pick `left` in RTL and `right` in LTR, and keep the border on the inner edge. |
| Numerals and dates | Format conventions are Open (Q-18). |

## Language selection

- The language switcher is available on every page, labels each language in its own script ("Français", "العربية", supplied through translation resources), and does not use flags.
- It is a link to the equivalent page, usable without scripting.
- Never switch language under a visitor who opened a localized URL. A suggestion to change language must be unobtrusive and dismissible, and must not shift the layout.
- The root `/` is not a selection page (Confirmed 2026-12-03, replacing the 2026-11-30 selection page): after hydration it redirects to the browser's preferred language, French otherwise, without remembering any choice. It is shown only briefly, or without JavaScript: centred school names in both languages, one line per language and two 44 px buttons ("Français", "العربية"), each with its own `lang` and `dir`, a solid navy focus outline and no spinner.

## SEO and performance in design

- Use semantic elements and a logical heading order; do not choose heading levels for size.
- Important information is real text, not text inside images.
- Optimise the largest above-the-fold image, reserve space for media and limit font files and weights, including Arabic ones.
- A social sharing (Open Graph) image uses approved material only (Q-29).

## Colour, type and theme

- Text contrast at least 4.5:1 (3:1 for large text and UI boundaries).
- Never convey meaning by colour alone.
- Provisional: ship a light theme only. The starter's `prefers-color-scheme` dark mode is not a requirement (Q-19). The theme defines no dark tokens, and the `dark` variant follows a `.dark` class, not the OS setting.

## Imagery

- **Confirmed:** use authentic school photographs supplied by the client. The director and parents have approved use of the supplied photographs.
- That approval covers the supplied materials. Confirm approval for any other image.
- Never generate or invent photographs of Enour students, teachers or facilities, and do not present stock images as the school.
- Do not change or remove existing assets without authorisation. Make optimised copies and keep the originals.
- No school photo files are in the repository yet (checked 2026-11-29, Q-05).
- **Temporary stock exception (user decision 2026-12-03):** the Home slider uses five Pexels photos (Pexels License, attribution not required) in `src/assets/mock/home/`, with author, source, licence and retrieval date recorded in `src/data/mock/home-slides.ts`. They are labelled on the page as provisional illustrations that do not show the school or its pupils, their alt texts say "illustration photo", and they must be replaced by the school's approved photos (Q-33). One of them (5905466) is reused by the Home pre-registration section.
- **Exception extended (user decision 2026-12-04):** five more Pexels photos in `src/assets/mock/sport/`, records in `src/data/mock/sport-photos.ts`: the Football academy hero (38116595) and bands (8941563, 2128220, 35579075), and a silhouette in a sports hall (8736743) for individual sports on School life. Same labelling; alt texts start "Photo d’illustration provisoire" and make no claim about the school. The individual-sports alt text and caption do not mention boxing. Authors are the handles from the CDN file names, unverified (Q-33).
- **Image weight budgets:** hero photos at most 70 / 180 / 320 KB at 640 / 1280 / 1920 px wide; other photos at most 60 / 150 KB at 640 / 1280 px. When a CDN rendition exceeds the budget, use a smaller unmodified width and name the file after its real width: the football band photos ship at 640/1024, 560/1024 and 480/800 px (earlier, the slider's 8927012 at 1120 px).
- Published copies are compressed and appropriately sized, with width and height set to avoid layout shift.
- Meaningful alt text through i18n in both languages; empty `alt` for decorative images.
- Until photo files are available, use clearly neutral placeholders.

## Motion and states

- Keep motion subtle and respect `prefers-reduced-motion`. No autoplaying carousels or video with sound, except the Home hero slider (user exception 2026-12-03, see [Hero slider](#hero-slider)). Implemented for the sheet: one rule in `src/styles.css` turns off its overlay and content animation; the slider uses `motion-reduce:` utilities.
- Visible keyboard focus on every interactive element.
- Design empty states (for example, no menu published this week), errors and notifications in both languages.

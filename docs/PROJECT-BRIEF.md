# Project brief

Source of truth for **what is known about the school and the project**.

## How status is marked (all docs)

| Status | Meaning |
|---|---|
| **Confirmed** | Provided as project information. Safe to design around. |
| **Unverified** | Provided, but must be checked with the school before publication. |
| **Provisional** | A working decision or proposal. May change without being a defect. |
| **Open** | Not known or not decided. Tracked in [OPEN-QUESTIONS.md](OPEN-QUESTIONS.md) with a `Q-nn` ID. |

Anything about the school that is not listed here as Confirmed or Unverified is unknown. Do not fill the gap.

## The project (Confirmed)

A bilingual (French and Arabic) institutional showcase website for **Ecole Privée Enour**, a private primary school in Bizerte, Tunisia.

### Audiences

| Audience | Priority |
|---|---|
| Parents and prospective parents | Primary |
| Current and prospective students | Secondary |
| School administration | Secondary |

### Business objectives

1. Improve the school's digital presence and professional image.
2. Attract new students.
3. Improve parents' access to information.
4. Showcase educational values, student well-being, school life and extracurricular activities.
5. Be found through search, including local searches for Bizerte. **SEO is a priority** (decided 2026-11-29).

## School information (Confirmed)

- Private primary education, first to sixth grade.
- Teaching includes Arabic, French, English, mathematics and other subjects of the Tunisian primary curriculum.
- Sports activities are organized for students.
- The school has a football academy with coaches, training sessions, equipment, and competitions with other academies and schools.
- School events include end-of-year celebrations and special events.
- Weekly meal menus are published and change regularly.

## Content operations (Confirmed)

- The website uses authentic school photographs supplied by the client (the director). Their files are not yet in the repository (Q-05).
- Content updates are expected about one to two times per week.
- The school wants to update website content independently. **The MVP does not provide this** (see below).

## Product decisions (Confirmed, 2026-11-29)

| Topic | Decision |
|---|---|
| Content management | Content files maintained manually by the developer. No CMS, dashboard, backend or database. The director does not edit content. Every change needs a new build and deployment. |
| SEO | SEO-first website with statically prerendered public pages. |
| Technical foundation (2026-11-30) | React Router 7 static prerendering on the current Node version, without Docker. Accepted for integration, **not yet approved for production**. |
| Language selection | Distinct French and Arabic URLs; an explicit localized URL always wins. Since 2026-12-03, `/` redirects to the browser's preferred language (French otherwise) and keeps links to both languages; it no longer offers a choice page. |

**Operational limitation:** the school expects about one to two updates per week, including weekly menus. Each one depends on the developer being available to edit, translate-check, build and deploy. A late update leaves outdated information online. Who does this, and how fast, is open (Q-28). A future CMS is outside the MVP.

## Photographs, identity and language (Confirmed, clarified 2026-11-29)

- The school director and parents have approved the use of the provided school photographs. No photographs of Enour students, teachers or facilities are to be generated or invented.
- The official Ecole Enour logo is the project's identity. It is available at `src/assets/logo.jpg`; a clean version is still needed (Q-17).
- The client wants the colour palette of <https://gsgustaveeiffel.com/>, as colour inspiration only. See [DESIGN-GUIDELINES.md](DESIGN-GUIDELINES.md#colour-palette).
- French and Arabic, translated with i18next and react-i18next. English is not in the MVP.

## Contact information (Unverified; published by user decision, 2026-12-01)

> Supplied and chosen by the user on 2026-12-01 (`src/data/contact.ts`). Since 2026-12-02 the header strip shows email and phone, the footer shows address, mobile and email, and the website is not shown. The school has not verified them (Q-02).

| Item | Value |
|---|---|
| Address | Avenue Habib Bourguiba, Bizerte, Tunisia, 7000 |
| Mobile | 27 184 662 (link `tel:+21627184662`; `+216` added for dialling) |
| Email | ecolepriveeenour@yahoo.com |
| Website | <http://www.ecoleenour.tn/> (shown as `www.ecoleenour.tn`) |

**Superseded for the site (2026-12-01):** the earlier values are not to be published. Whether they still work is open (Q-02).

| Item | Earlier value |
|---|---|
| Address | Avenue Habib Bourguiba, Centre-ville, Immeuble Chahrazed, 7000 Bizerte, Tunisia |
| Phone | +216 29 09 91 31 |
| Phone | +216 93 75 56 85 |
| Email | contact@ecoleenour.tn |

The supplied logo image also prints the street address (without the postal code). This does not replace verification.

## Individual sports (Unverified; published by user decision, 2026-12-04)

> Supplied by the user on 2026-12-04: the school also offers individual sports, for example boxing. The School life page states this in one sentence (and nowhere else). The school has not confirmed it, nor which individual sports may be named (Q-47); details are unknown (Q-48).

## School names (Unverified)

| Use | Text | Source |
|---|---|---|
| French name, site brand | Ecole Privée Enour | Project information |
| Arabic name, site brand | مدرسة النور الابتدائية الخاصة | Supplied by the user, 2026-12-01 |
| Latin text on the logo | Ecole Enour | Logo |
| Arabic text on the logo | المدرسة الإبتدائية الخاصة النور | Logo; differs from the Arabic name above |

The header and footer show the names above as a temporary text brand until a clean logo is available (Q-17). The school has not confirmed the official wording and spelling (Q-04).

## Technical context

- **Baseline (unchanged without approval):** Node.js 22.13.0 (expected development version), React 19.3.1, TypeScript 6, Vite 8.4.0, npm, ESLint.
- **Also installed:** React Router 7.18.7, i18next, react-i18next, isbot.
- **UI foundation (installed 2026-11-30; the shared layout is styled since 2026-12-01, page content is not):** Tailwind CSS 4.3.5, shadcn/ui (manual setup, Radix), Lucide icons. System fonts, light theme only.
- **Not chosen:** testing stack, hosting, production domain.

Details are in [ARCHITECTURE.md](ARCHITECTURE.md).

## MVP in one paragraph

A responsive, accessible French/Arabic showcase built as a front-end only application, with content held in static data files and translation resources. Public pages are statically prerendered for search engines. The developer maintains content. No CMS, backend or dedicated database. Scope boundaries are in [REQUIREMENTS.md](REQUIREMENTS.md#mvp-boundaries).

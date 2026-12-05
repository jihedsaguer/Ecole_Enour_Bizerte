# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Bilingual French/Arabic (with RTL) showcase website for **Ecole Privée Enour**, a private primary school (grades 1–6) in Bizerte, Tunisia. Parents are the primary audience.

**Current state:** the routing, prerendering and two-language foundation is in place, validated as a technical experiment. The shared layout (header, mobile menu, footer; `src/layouts/main-layout.tsx`) is implemented (2026-12-01). The Home page is implemented (2026-12-03) with user-approved draft text and temporary stock photos, `/` redirects to the browser's language (2026-12-03), a pre-registration page with a `mailto:` form (no backend) is implemented (2026-12-03), the School life and Football academy pages with provisional stock photos are implemented (2026-12-04), and "Qui sommes-nous" (`/school`) is implemented (2026-12-05); Learning and Menu pages are still to come, and contact and not-found are still test pages. Not approved for production.

## Documentation (detailed source of truth)

| File | Read it for |
|---|---|
| [docs/PROJECT-BRIEF.md](docs/PROJECT-BRIEF.md) | Confirmed facts, contact details, status definitions |
| [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md) | Requirements and MVP boundaries |
| [docs/SITEMAP-AND-CONTENT.md](docs/SITEMAP-AND-CONTENT.md) | Pages, content inventory, content rules |
| [docs/DESIGN-GUIDELINES.md](docs/DESIGN-GUIDELINES.md) | Logo, palette, UI, responsive and RTL rules |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Stack, structure, layers, rendering, hosting findings |
| [docs/OPEN-QUESTIONS.md](docs/OPEN-QUESTIONS.md) | Unresolved decisions (`Q-nn`) |
| [docs/QUALITY-CHECKLIST.md](docs/QUALITY-CHECKLIST.md) | Checks before finishing work and before release |

Read the relevant file before working in its area, and update it when a decision changes.

## Stack and commands

- **Fixed versions, change only with explicit approval:** Node 22.13.0 (expected development version; do not upgrade), React 19.3.1, Vite 8.4.0, TypeScript 6, React Router 7.18.7 (Framework Mode; not v8), i18next 27.2.10, react-i18next 18.0.3, isbot 5.2.4 (required by the default server entry).
- **UI stack, pinned exactly (2026-11-30):** tailwindcss and @tailwindcss/vite 4.3.5, shadcn 4.23.1 (dev; its CSS is imported at build, keep it), tw-animate-css 1.4.0, cn 0.5.2, radix-ui 1.8.1, class-variance-authority 0.7.1, lucide-react 1.84.0. System fonts only (Q-25); light theme only (Q-19). No Docker. Check `package.json` before importing anything.

```bash
npm run dev       # react-router dev (does not type-check)
npm run build     # typegen, tsc -b, then prerender into build/client/
npm run lint      # ESLint
npm run preview   # vite preview: returns wrong pages for this output; never use it to validate (Q-30)
```

**Testing:** no test runner, no `test` script, testing stack undecided (Q-22).

## Rendering

- `ssr: false` with static prerendering. No runtime server, `action` or `headers`.
- `src/site.ts` is the source of truth for locales, pages and prerender paths; keep it free of imports.
- `src/root.tsx` renders the document; `src/routes.ts` configures routes. There is no `index.html` or `main.tsx`.
- No `window` or `navigator` during rendering.
- Never rely on internal paths of tools. For DevTools, use `/__devtools/` on the dev server.

## Architecture

- Layers (create folders only when needed): `pages/` route components, `sections/` page blocks, `layouts/` shared structure, `components/ui/` shadcn/ui primitives, `components/shared/` genuinely reusable composites, `i18n/` translations, `data/` static non-translatable content, `hooks/` only when justified.
- Apply SOLID and React best practices pragmatically. No repositories, factories, service layers, complex feature modules or premature abstractions. Repetition alone (twice) does not justify one.
- MVP: no CMS, dashboard, backend or database. The developer maintains content files (kept out of components); every change needs a build and deployment.

## React and TypeScript

- Function components with typed props. Derive values during render; effects only to synchronise with something outside React. Stable keys; no memoisation without a measured need.
- Follow the existing style: kebab-case file names, default exports for route modules and layouts, named exports for shared components, explicit `.ts`/`.tsx` extensions on imports.
- Imports: `@/` (maps to `src/`) for new imports that cross `src` directories and in files you modify; relative for files in the same folder (and `./+types/...`). Do not mass-rewrite existing relative imports. `src/routes.ts`, `src/site.ts` and `react-router.config.ts` keep their imports as they are. `resolve.tsconfigPaths` in `vite.config.ts` is required for the dev server; a passing build does not prove aliases work in dev.
- Component files export only components (React Refresh lint rule).
- `import type` for types. No enums, namespaces or parameter properties. Unused locals and parameters fail the build.
- No unjustified `any` or lint disables.
- Route types are generated in `.react-router/` and imported from `./+types/...`.
- `tsconfig.app.json` covers `src/`; `tsconfig.node.json` covers `vite.config.ts` and `react-router.config.ts`.

## shadcn/ui

Set up manually (`components.json`: style `radix-nova`, `rtl: true`, CSS `src/styles.css`). **Never run `shadcn init`.** Added: `direction`, `button`, `sheet`, `separator`. The user allows further modern primitives where they genuinely help (2026-12-01), through the add procedure below and without unapproved packages.

- Use it for generic primitives instead of building them; add components only when needed. Adding one needs approval: preinstall any missing dependency at a pinned version, run `npx --no shadcn add <name>`, review the diff (no CSS or config rewrites, no new or caret dependencies).
- Do not edit generated files in `src/components/ui/`; ESLint turns off only `react-refresh/only-export-components` there.
- Style through theme tokens; translate any built-in text; check each component in RTL (logical classes, portal direction, mirrored directional icons). The default Button height is below the 44 px touch target.
- `src/root.tsx` wraps the app in `<DirectionProvider dir={dir}>` (Radix requires `dir`). Sections that set their own `dir` (on `/` and `/404`) still get the root direction context; a Radix component there needs its own provider.
- Styles live in `src/styles.css`, never `src/app.css` (collides with `App.css` on Windows).

## Internationalisation and RTL

- French and Arabic only, via i18next + react-i18next.
- All user-facing text, including alt text, ARIA labels, page metadata and errors, comes from the locale resources. No hardcoded text in JSX; no duplicated `{ fr, ar }` properties.
- Type resources with `LocaleResource` (`src/i18n/resource-type.ts`). Plural keys need every form: `fr` one/many/other, `ar` zero/one/two/few/many/other.
- One fixed i18next instance per locale, chosen from the URL. Never call `changeLanguage()` or share a mutable instance.
- Keep the i18next language, `<html lang>`, `<html dir>` and direction-sensitive behaviour in sync. Use logical (start/end) styling and verify both directions.
- Distinct URLs (`/fr`, `/ar`; final policy Q-27). Localized URLs are never redirected. `/` (`src/pages/root-redirect.tsx`) redirects after hydration, with `replace`, to the first of `navigator.languages` that is `fr` or `ar` (French otherwise; nothing remembered); its prerendered HTML keeps crawlable links to both languages. Persistent language switcher to the equivalent page.

## Content, identity and UI

- Never invent facts about the school. Missing information goes to the open questions.
- Real content in `src/data/`; mock content in `src/data/mock/` or the `mock` translation key, labelled in the UI. Publish only the contact values in `src/data/contact.ts` (chosen by the user 2026-12-01, not verified by the school, Q-02); the earlier values in the project brief are superseded.
- Only authentic school photos supplied by the client (approved by director and parents). Never generate school imagery. Do not change or remove existing assets without authorisation.
- Logo: `src/assets/logo.jpg`. Preserve proportions; no editing, cropping or substitution. A clean version is pending (Q-17).
- Colours: the client-chosen reference palette in [docs/DESIGN-GUIDELINES.md](docs/DESIGN-GUIDELINES.md#colour-palette); role mapping is still provisional (Q-24). Borrow colours only.
- Avoid generic generated-looking layouts, excessive cards, arbitrary gradients, decorative animation, duplicated components and unnecessary custom primitives.

## Quality

- Mobile-first, accessible (target WCAG 2.2 AA).
- SEO is a priority: semantic HTML, per-language title and description, canonical, `hreflang`, sitemap, robots.txt, Open Graph, crawlable links; structured data from verified information only. Hosting-dependent points: Q-20, Q-27.
- Before finishing a change, run `npm run lint` and `npm run build` and apply the quality checklist. Report skipped checks as skipped.

## AI behaviour

- Do only what was asked. Do not start the next task or checkpoint on your own.
- Never invent requirements. Ask or record an open question.
- Do not add, remove or upgrade dependencies unless asked; never `npm update` or install without a version.
- Never commit, push, merge or deploy without explicit user authorisation.
- Never claim a check passed without running it.
- Do not create extra documentation, configuration or abstractions nobody requested.

## Agent workflow

The main session orchestrates agents from `.claude/agents/`, **one at a time**. For every non-trivial feature or architectural change:

1. `planner` analyses and plans.
2. Present the plan and **wait for explicit user approval**.
3. `qa-engineer` prepares test cases (automated only if approved tooling supports them).
4. `implementer` builds the approved solution.
5. `qa-engineer` verifies independently.
6. `implementer` fixes reported issues.
7. `qa-engineer` reruns the affected checks.
8. Report the result, including what was not verified, and wait for the user.

Give each agent the context it needs: it does not see this conversation. No agent approves its own work, and an agent's report is never user approval. Trivial fixes need no agents.

## Skills (`.claude/skills/`)

| Skill | Use for | Source (commit) |
|---|---|---|
| `frontend-design` | New pages and significant UI redesigns. The design guidelines and content rules above override it | [anthropics/skills](https://github.com/anthropics/skills/tree/main/skills/frontend-design) (`e4bb5d9`) |
| `tdd` | Behaviour that benefits from automated tests; not trivial markup | [mattpocock/skills](https://github.com/mattpocock/skills) (`255351f`) |
| `diagnosing-bugs` | Non-trivial bugs and regressions; not minor corrections | [mattpocock/skills](https://github.com/mattpocock/skills) (`255351f`) |

Skill files are unmodified upstream copies; do not edit them. Some mention `GLOSSARY.md`, ADRs or a `codebase-design` skill that this project does not have: skip those references. For code review use the built-in `/code-review`.

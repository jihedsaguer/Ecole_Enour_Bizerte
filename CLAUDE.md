# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project state

`ecole-enour-bizerte` is a freshly scaffolded Vite + React 19 + TypeScript app. `src/App.tsx`, `App.css`, `index.css`, the assets, `public/icons.svg` and `README.md` are still the unmodified starter template: there is no project-specific code, routing, state management, or backend yet. The directory is not a git repository.

## Commands

```bash
npm run dev       # Vite dev server with HMR
npm run build     # type-check (tsc -b), then bundle into dist/
npm run lint      # ESLint over the whole project
npm run preview   # serve the built dist/
```

No test runner is installed and there is no `test` script.

Vite transpiles without type-checking, so type errors do not show up in `npm run dev`. Use `npm run build` (or `npx tsc -b` for types only) to catch them.

## Architecture

- Entry chain: `index.html` → `src/main.tsx` (mounts under `StrictMode` into `#root`) → `src/App.tsx`.
- Two kinds of static assets: files in `src/assets/` are imported as modules (hashed and bundled); files in `public/` are served as-is and referenced by root-absolute URL, e.g. `/icons.svg#github-icon` (an SVG sprite used via `<use>`).
- Styling is plain CSS using native nesting. `src/index.css` holds the global theme as CSS custom properties on `:root`, with dark mode driven by `prefers-color-scheme`; it also sets the fixed-width centered `#root` layout. `src/App.css` is component-level.

## TypeScript and tooling constraints

- Two TS project references: `tsconfig.app.json` covers `src/` (DOM types), `tsconfig.node.json` covers only `vite.config.ts` (Node types). A new config-side file must be added to the latter's `include`.
- `verbatimModuleSyntax`: type-only imports must use `import type`.
- `erasableSyntaxOnly`: no enums, runtime namespaces, or constructor parameter properties.
- `noUnusedLocals` / `noUnusedParameters` fail the build.
- ESLint is not type-aware. It includes the React Hooks and React Refresh (Vite) rules, so component files should export only components.
- The React Compiler is not enabled.
- Vite DevTools is configured in `vite.config.ts` for the dev server only (`devtools.apply: 'serve'`).

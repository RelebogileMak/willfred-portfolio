# Willfred Makgato — portfolio

A single-page portfolio built with React 19, TypeScript, and Vite.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Type-check the project and build `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run typecheck` | `tsc -b` only |
| `npm run lint` | ESLint (includes the React Hooks and Fast Refresh rules) |
| `npm run test` | Vitest + React Testing Library |
| `npm run test:watch` | Vitest in watch mode |

Node 20.19+ is required.

## Structure

```
index.html              metadata, theme boot script, font loading
src/
  main.tsx              React root: StrictMode + ErrorBoundary
  App.tsx               page composition
  content.ts            all copy, links, and project data (edit this, not the components)
  types.ts              shared types
  hooks/useTheme.ts     theme state, persistence, and the document dataset attribute
  components/           one component per section, plus shared WindowMockup / ErrorBoundary
  styles.css            design tokens and all layout
```

## Theme contract

Two things must stay in sync, or a returning visitor sees a flash of the wrong palette:

1. The inline bootstrap script in `index.html` sets `data-theme` on `<html>` **before** first paint.
2. `src/hooks/useTheme.ts` reads that same value, then owns it from React.

Both use the storage key `willfred-theme`. A theme is only written to storage after the visitor
explicitly toggles it, so the OS `prefers-color-scheme` preference still applies to first-time
visitors.

When adding a component, style its copy with `--text`; that token is the only text colour in
either theme, so do not introduce another one. Components on a coloured panel (`--lime` /
`--violet` / `--coral`) instead use `--card-ink`, not `--text`: those panels keep their light
backgrounds in both themes.

## Content

Everything a visitor reads lives in `src/content.ts`. `hasResume` flips the two `/resume.pdf`
links back on once that file exists in `public/`.

## Deploying

`npm run build` emits a static `dist/`. The canonical URL, Open Graph tags, `robots.txt`, and
`sitemap.xml` all assume `https://willfredmakgato.com/` — update them together if the domain
changes.

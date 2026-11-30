# Willfred Makgato — portfolio

The personal site of Willfred Makgato, a full-stack developer. It is a single page with a hero
and portrait, an about section, selected work, a live GitHub contributions calendar, and contact
details. Built with React 19, TypeScript, and Vite, with hand-written CSS and no UI framework.

## Quick start

Node.js 20.19 or newer is required.

```bash
npm install
npm run dev
```

Vite prints the local URL. The production build is a static bundle in `dist/`.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the Vite dev server with HMR |
| `npm run build` | Type-check (`tsc -b`) and build `dist/` |
| `npm run preview` | Serve the built `dist/` locally |
| `npm run typecheck` | Type-check only |
| `npm run lint` | ESLint, including the React Hooks and Fast Refresh rules |
| `npm run test` | Run the Vitest suite once |
| `npm run test:watch` | Run Vitest in watch mode |

## Structure

```
index.html                  metadata, pre-paint theme script, Google Fonts
src/
  main.tsx                  React root: StrictMode + ErrorBoundary
  App.tsx                   page composition
  content.ts                contact links, nav items, projects, feature flags
  types.ts                  shared Project / ProjectTone types
  hooks/useTheme.ts         theme resolution, persistence, and data-theme
  components/               one component per section plus shared bits
    SideRail.tsx            monogram rail, vertical label, social links
    Topbar.tsx              navigation, mobile menu, theme toggle
    Hero.tsx                intro, portrait, scroll cue
    About.tsx               short bio
    Work.tsx                selected work, with an empty state
    ProjectCard.tsx         project card and quick-view trigger
    ProjectDialog.tsx       native <dialog> case-study preview
    GithubSection.tsx       current-year contributions calendar
    Contact.tsx             email and social links
    Footer.tsx
    SectionIntro.tsx        section eyebrow and index
    WindowMockup.tsx        decorative browser illustration
    ErrorBoundary.tsx       last-resort fallback UI
  test/setup.ts             jest-dom matchers and Testing Library cleanup
  styles.css                design tokens, layout, and breakpoints
scripts/generate-assets.py  rebuilds the portrait, favicons, and OG image
public/                     generated icons, portrait, OG image, robots, sitemap
assets-src/                 original portrait (never served)
```

## Content and projects

`src/content.ts` holds the visitor-facing data: `contact`, `navItems`, `hasResume`, and `projects`.
Section headings and body copy live in their components, following the existing pattern.

- **Projects** — `projects` is currently empty, so the Work section shows an "in progress" panel
  with a link to GitHub instead of cards. Add a `Project` to the array and the section switches
  back to project cards and the quick-view dialog automatically. A project needs `number`,
  `title`, `description`, `tags`, `tone` (`lime`, `violet`, or `coral`), `preview`, and `details`;
  `link` is optional.
- **Resume** — `hasResume` is `false` until `public/resume.pdf` exists. Set it to `true` to bring
  back both Resume links.
- **Contact details** — `contact` feeds the email, GitHub, and LinkedIn links used by the rail,
  contact section, and GitHub fallback.

## Theme

The site is light by default and switches to dark via `data-theme="dark"` on `<html>`.

- On a first visit, `prefers-color-scheme` decides the theme. The toggle writes an explicit choice
  to `localStorage` under `willfred-theme`, and only that choice is persisted.
- The inline script in `index.html` applies the stored or OS theme **before** first paint. It and
  `src/hooks/useTheme.ts` must stay in sync, or returning visitors see a flash of the wrong palette.
- `useTheme` reads the value the boot script already set, then owns it from React and keeps the
  `<meta name="theme-color">` tag in step with the active background.

## Styling

Design tokens live in `:root` and `:root[data-theme='dark']` in `src/styles.css`:

- `--bg`, `--surface`, `--ink`, `--text`, `--line`, and `--soft-line` for the page.
- `--lime`, `--violet`, and `--coral` for the project panels and decorative accents.
- `--card-ink` and `--card-ink-contrast` for text on those coloured panels.

`--text` is the only text colour used on the page, in both themes. Do not introduce another one:
copy on a `--lime` / `--violet` / `--coral` panel uses `--card-ink` instead (those panels keep
their light backgrounds in dark mode), and labels on ink-filled controls use `--bg`.

Layout is CSS Grid and Flexbox, with breakpoints at 1050px, 760px, and 420px. Fonts are DM Sans
(body), Space Grotesk (display), and DM Mono (labels), loaded from Google Fonts in `index.html`.
`prefers-reduced-motion` shortens animations and transitions.

## GitHub contributions

`GithubSection` fetches the current calendar year from the public
[github-contributions-api](https://github.com/grubersjoe/github-contributions-api) at runtime and
renders a calendar plus the year's total. It shows a loading state while the request is in flight
and a link to the GitHub profile if the service is unavailable. No token, build step, or server is
involved.

## Assets

Run the Pillow-based generator after replacing the source portrait:

```bash
python scripts/generate-assets.py
```

It produces the 400px and 800px JPG/WebP portraits, the favicons and Apple touch icon, and the
1200×630 social share image in `public/`. The original image lives in `assets-src/` and is never
served.

## Testing

The suite uses Vitest, React Testing Library, and jsdom; `src/test/setup.ts` loads the jest-dom
matchers and unmounts components between tests. Coverage includes theme resolution and
persistence, the empty Work state, the project quick-view dialog (with a jsdom `<dialog>`
polyfill), and the GitHub section's year filtering and fallback.

```bash
npm run test
```

## Deploying

`npm run build` emits a static `dist/` that can be hosted anywhere. The canonical URL, Open
Graph/Twitter tags, `robots.txt`, and `sitemap.xml` all assume `https://willfredmakgato.com/` —
update them together if the domain changes.

# AGENTS.md

Guidance for coding agents working in this repository.

## Project

- **Name:** `hellmoo`
- **Purpose:** A community wiki for the **NeoHellmoo** fork, with notes that may also cover other HellMOO/MOO forks.
- **Status:** Site scaffold in place (11ty + Vite + HTMX, GitHub Pages workflow). Shard-backed content/reference model is not built yet. **Continue to update this file as the project is built up.**

## Tooling (use Nub)

This project uses **[Nub](https://github.com/nubjs/nub)** (`packageManager: nub@0.10.0`). Do **not** use npm, yarn, pnpm, or bun commands.

- **Node:** use Node **26** (`.nvmrc` / `engines` specify `26.14.0`). If `node -v` shows something else (e.g. a local alpha), run commands with Node 26 (e.g. `fnm use 26` / `nvm use 26`) before debugging tool issues.

Common commands:

```sh
nub install          # install dependencies
nub add <pkg>        # add a dependency
nub add -D <pkg>     # add a dev dependency
nub run dev          # Eleventy + Vite dev server
nub run build        # production build to _site/
nub run preview      # preview built output
nub run check        # Biome lint + format check
nub run check:fix    # Biome lint + format (write fixes)
nub run lint         # Biome lint only
nub run format       # Biome format (write)
nub run typecheck    # TypeScript type check (tsc --noEmit)
```

## Code Standards

- **Language:** TypeScript (ESM, `"type": "module"`), strict mode enabled (`tsconfig.json`).
- **Lint/format:** Biome (`biome.json`), strict Airbnb-aligned rules.
  - 2-space indent, 100 char line width, single quotes, semicolons, trailing commas.
  - `noExplicitAny` is an error.
  - `noConsole` is an **error** (production-safe code; avoid console output).
  - Unused imports/variables/parameters are errors.
  - Prefer `import type` / `export type`, `node:` import protocol, block statements, and `const`.
- **CSS:** Prefer [Tachyons](https://tachyons.io/) primitives/utilities (and existing generated utilities) over writing new custom CSS. Add missing primitives to `scripts/generate-css.ts` when needed; keep only truly component-specific styles local.
- Run `nub run check` and `nub run typecheck` before finishing changes.

## Project Structure

Current:

```text
.
├── .github/workflows/pages.yml  # GitHub Pages build/deploy workflow
├── src/
│   ├── _data/                   # Global Eleventy data (site metadata + content flatfiles)
│   │   ├── site.json            # Site metadata (name/description/url)
│   │   ├── forks.json           # Fork/connection data (shown on home page)
│   │   ├── schematics.json      # Schematic flatfile (source records)
│   │   ├── items.json           # Item/object flatfile (source records)
│   │   └── resources.json       # Source/resource entries (e.g. MaiMai's Black Book)
│   ├── _includes/layouts/       # Base Nunjucks layouts
│   ├── assets/scripts/main.ts   # Client entry (HTMX import)
│   ├── assets/styles/main.css   # Site styles
│   ├── items/                   # Item list + generated item pages
│   ├── schematics/              # Schematic list + generated schematic pages
│   ├── fragments/               # Static HTMX fragment outputs (planned)
│   └── index.njk                # Home page
├── scripts/
│   └── generate-css.ts          # Generates utility CSS (Open Props + Tachyons-style)
├── AGENTS.md                    # Agent guidance (keep updated)
├── README.md                    # Project overview
├── ambient.d.ts                 # Local type shims
├── biome.json                   # Biome lint/format configuration
├── eleventy.config.ts           # Eleventy + Vite plugin config
├── index.ts                     # Legacy placeholder entry
├── package.json                 # Scripts and dependencies (nub)
├── tsconfig.json                # Strict TypeScript configuration
└── nub.lock                     # Nub lockfile
```

## Site/Build Notes

- 11ty owns content generation; Vite (via `@11ty/eleventy-plugin-vite`) owns asset bundling/HMR. Vite manages its own bundler (Rolldown in current Vite).
- GitHub Pages project base path defaults to `/hellmoo/` (`BASE_PATH` env overrides). Use Eleventy `url` filter for page links; keep Vite-handled asset paths plain (`/assets/...`) so Vite rewrites them with the base.
- HTMX is loaded from `src/assets/scripts/main.ts` for progressive enhancement. Prefer static HTML/fragments (build-time generated) over client-only behavior.
- Styling uses Open Props tokens (granular imports) plus a small Tachyons-style utility layer. `scripts/generate-css.ts` exports `buildCss()`; a Vite plugin in `eleventy.config.ts` virtualizes `./utilities.generated.css` so utilities are generated inside the Vite/Rolldown bundle (no on-disk generated CSS file). `src/assets/styles/main.css` imports the virtual utilities and contains theme/base/component styles.
- Content model: shard-backed Items/Schematics stored as GitHub flatfiles in `src/_data/*.json` with `version`, `added`, `lastUpdated`, extracted fields, `tags` (e.g. `unverified`), `sourceId` (resource ref), and `verbatim` source text. Schematics and items have separate pages (`/schematics/<id>/`, `/items/<slug>/`); component/makes refs link to item pages. Missing refs should become stubs.

When adding new tech, framework, tooling, or project structure, update `README.md` with the relevant tech/structure/commands (and update this file when agent workflow or conventions change).

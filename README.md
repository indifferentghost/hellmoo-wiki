# HellMOO Wiki

A community wiki for the **NeoHellmoo** fork. This wiki may also include information relevant to other HellMOO/MOO forks.

> Status: site scaffold in place (11ty + Vite + HTMX) — shard-backed content is coming next.

## Forks / Connections

| Fork | Website | Connection |
| --- | --- | --- |
| NeoHellmoo | https://neohellmoo.org/ | `telnet play.neohellmoo.org 7777` |
| SamsaraMOO | https://samsara-moo.com/ | `moo.samsara-moo.com 7999` |
| InfernoMOO | (no website) | `inferno.optiquest.org 7777` |

Other forks may be documented here as the wiki grows.

## Tech Stack

- **[Eleventy (11ty)](https://www.11ty.dev/)** — static site generator (TypeScript config)
- **[Vite](https://vite.dev/)** — asset bundling/dev server (managed by the Eleventy Vite plugin; Rolldown-powered in current Vite)
- **[HTMX](https://htmx.org/)** — progressive interactivity for static pages/fragments
- **[Open Props](https://open-props.style/)** — CSS design tokens (granular imports)
- **Tachyons-style utilities** — small functional utility classes mapped to Open Props tokens (generated at build time by a Vite plugin from `scripts/generate-css.ts`)
- **[TypeScript](https://www.typescriptlang.org/)** — strict TS for config, data, and client scripts
- **[Biome](https://biomejs.dev/)** — linting/formatting (strict, Airbnb-aligned)
- **[Nub](https://github.com/nubjs/nub)** — package manager/runtime
- **GitHub Pages** — static hosting via GitHub Actions (`.github/workflows/pages.yml`)

## Development

This project uses **[Nub](https://github.com/nubjs/nub)** as its package manager/runtime.

### Prerequisites

- [Nub](https://github.com/nubjs/nub) (`^0.10.0`)

### Setup

```sh
nub install
```

### Commands

```sh
nub run dev          # Start Eleventy + Vite dev server
nub run build        # Production build to _site/
nub run preview      # Preview the built site
nub run check        # Lint + format check (Biome)
nub run check:fix    # Lint + format with auto-fixes (Biome)
nub run lint         # Lint only
nub run format       # Format files
nub run typecheck    # TypeScript type check
```

For GitHub Pages project-site builds, the base path defaults to `/hellmoo/`. Override with `BASE_PATH=/` for local root builds when needed.

## Project Structure

```text
src/
  _data/           # Global data + flatfile content records
    site.json      # Site metadata (name/description/url)
    forks.json     # Fork/connection data
    schematics.json# Schematic records (versioned, tagged, sourced, verbatim + extracted)
    items.json     # Item/object records
    resources.json # Source/resource entries
  _includes/       # Layouts and shared components
  assets/
    scripts/       # Client TS (HTMX entry)
    styles/        # CSS (Open Props + theme/components; utilities virtualized)
  items/           # Item list + generated item pages
  recipes/         # Recipe reference pages (planned)
  schematics/      # Schematic list + generated schematic pages
  fragments/       # Static HTML fragments for HTMX swaps (planned)
  index.njk        # Home page
scripts/
  generate-css.ts  # Utility CSS generator (virtualized by Vite plugin)
eleventy.config.ts # Eleventy + Vite plugin config
ambient.d.ts       # Local type shims
```

## Code Quality

- TypeScript strict mode (`tsconfig.json`)
- [Biome](https://biomejs.dev/) for linting and formatting with strict, Airbnb-aligned rules
- `noConsole` is enforced as an error to keep production code clean

## Contributing

See `AGENTS.md` for agent/contributor workflow and code standards. When adding new tech or structure, keep this README's development/structure notes up to date.

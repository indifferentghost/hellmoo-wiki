# AGENTS.md

Guidance for coding agents working in this repository.

## Project

- **Name:** `hellmoo`
- **Purpose:** A community wiki for the **NeoHellmoo** fork, with notes that may also cover other HellMOO/MOO forks.
- **Status:** Scaffold only. The site/content has not been started yet. **Continue to update this file as the project is built up.**

## Tooling (use Nub)

This project uses **[Nub](https://github.com/nubjs/nub)** (`packageManager: nub@0.10.0`). Do **not** use npm, yarn, pnpm, or bun commands.

Common commands:

```sh
nub install          # install dependencies
nub add <pkg>        # add a dependency
nub add -D <pkg>     # add a dev dependency
nub run start        # run the entry point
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
- Run `nub run check` and `nub run typecheck` before finishing changes.

## Project Structure

Current (scaffold):

```text
.
├── AGENTS.md        # Agent guidance (keep updated)
├── README.md        # Project overview
├── biome.json       # Biome lint/format configuration
├── index.ts         # Entry point (placeholder)
├── package.json     # Scripts and dependencies (nub)
├── tsconfig.json    # Strict TypeScript configuration
└── nub.lock         # Nub lockfile
```

When adding new tech, framework, tooling, or project structure, update `README.md` with the relevant tech/structure/commands (and update this file when agent workflow or conventions change).

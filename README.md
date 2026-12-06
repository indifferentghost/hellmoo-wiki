# HellMOO Wiki

A community wiki for the **NeoHellmoo** fork. This wiki may also include information relevant to other HellMOO/MOO forks.

> Status: scaffold only — site and content are coming next.

## Forks / Connections

| Fork | Website | Connection |
| --- | --- | --- |
| NeoHellmoo | https://neohellmoo.org/ | `telnet play.neohellmoo.org 7777` |
| SamsaraMOO | https://samsara-moo.com/ | `moo.samsara-moo.com 7999` |
| InfernoMOO | (no website) | `inferno.optiquest.org 7777` |

Other forks may be documented here as the wiki grows.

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
nub run start        # Run the entry point
nub run check        # Lint + format check (Biome)
nub run check:fix    # Lint + format with auto-fixes (Biome)
nub run lint         # Lint only
nub run format       # Format files
nub run typecheck    # TypeScript type check
```

## Code Quality

- TypeScript strict mode (`tsconfig.json`)
- [Biome](https://biomejs.dev/) for linting and formatting with strict, Airbnb-aligned rules
- `noConsole` is enforced as an error to keep production code clean

## Contributing

See `AGENTS.md` for agent/contributor workflow and code standards. When adding new tech or structure, keep this README's development/structure notes up to date.

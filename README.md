# Interactive Video Labs Documentation

This repository contains the official **Interactive Video Labs** documentation
website, built with [Docusaurus 3](https://docusaurus.io/) and TypeScript.

The site explains the organization's cross-package ecosystem:

- A framework-agnostic TypeScript core for cue-driven playback and branching
- React, Vue 3, Angular, and Svelte UI wrappers
- Python storage and backend packages
- The current `ivlabs` CLI and visual Studio authoring application
- Cross-package architecture, quickstart guides, and integration concepts

The published documentation is available at
[interactive-video-labs.github.io](https://interactive-video-labs.github.io/).

## Repository Scope

This repository focuses on ecosystem-level documentation. Package-specific API
details, development instructions, tests, and release policies remain in each
individual SDK or backend repository.

The site includes:

- MDX documentation under [`docs/`](docs/)
- English source docs plus translated trees for Spanish, French, Arabic, and Tamil
- A translated homepage and theme strings under [`i18n/`](i18n/)
- React-based homepage components under [`src/`](src/)
- Static images and sample media under [`static/`](static/)
- Docusaurus configuration and sidebar navigation in
  [`docusaurus.config.ts`](docusaurus.config.ts) and
  [`sidebars.ts`](sidebars.ts)

## Prerequisites

- [Node.js](https://nodejs.org/) 26 or newer
- [pnpm](https://pnpm.io/) 12.31.0

The repository declares `pnpm@12.31.0` in
[`package.json`](package.json), and the CI workflows use the same pnpm and Node.js
versions.

If pnpm is not installed, enable it through Corepack:

```bash
corepack enable
corepack prepare pnpm@12.31.0 --activate
```

## Local Development

Install the locked dependencies:

```bash
pnpm install --frozen-lockfile
```

Start the development server:

```bash
pnpm start
```

Docusaurus serves the site at `http://localhost:3000` by default. Changes to
documentation and site components are reflected by the development server.

## Common Commands

| Command | Purpose |
| --- | --- |
| `pnpm start` | Start the local development server |
| `pnpm run build` | Create the production static site in `build/` |
| `pnpm run serve` | Serve the production build locally |
| `pnpm run typecheck` | Run the TypeScript compiler checks |
| `pnpm run clear` | Clear Docusaurus generated caches |
| `pnpm run write-translations` | Extract translatable theme strings |
| `pnpm run write-heading-ids` | Add explicit heading IDs to Markdown files |

Run the same checks used by CI before opening a pull request:

```bash
pnpm run typecheck
pnpm run build
```

## Documentation Structure

The English source documentation lives in [`docs/`](docs/):

| Path | Content |
| --- | --- |
| `docs/overview/` | Ecosystem overview, architecture, and technology stack |
| `docs/getting-started/` | Installation and first-integration quickstart |
| `docs/core/` | Core engine concepts and capabilities |
| `docs/wrappers/` | Frontend framework wrapper guidance |
| `docs/backend/` | Python storage and backend integration |
| `docs/tooling/` | Current CLI, scaffolding, and Studio authoring guides |
| `docs/contributing/` | Contribution boundaries and repository guidance |

The docs sidebar is configured in [`sidebars.ts`](sidebars.ts). Update that file
when adding, removing, or reordering documentation pages.

## Internationalization

Docusaurus is configured with five locales:

- English (`en`) - default
- Spanish (`es`)
- French (`fr`)
- Arabic (`ar`) - RTL
- Tamil (`ta`)

Translated documentation is stored under
[`i18n/<locale>/docusaurus-plugin-content-docs/current/`](i18n/). Theme and
homepage strings are stored in the locale-specific `code.json` files.

When editing a translated page, update the corresponding file under `i18n/`
instead of changing only the English source.

## CI and Publishing

The GitHub Actions workflows in [`.github/workflows/`](.github/workflows/) do the
following:

- **CI:** Type-checks and builds the site for pushes and pull requests to `main`
- **Publish:** Builds the site when a release is published or the workflow is
  run manually, adds `.nojekyll`, and publishes `build/` to the
  `interactive-video-labs.github.io` repository

The generated `build/` directory is the deployable static output. It should not
be edited directly; make source changes in `docs/`, `src/`, `static/`, or
`i18n/`, then rebuild.

## Contributing

Keep cross-package concepts and workflows in this repository. Put
package-specific APIs, setup steps, tests, and release notes in the relevant
package repository.

Before submitting changes:

1. Update the English source documentation.
2. Update translated documentation where the change applies.
3. Update [`sidebars.ts`](sidebars.ts) when navigation changes.
4. Run `pnpm run typecheck` and `pnpm run build`.

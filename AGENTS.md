# Repository Guidelines

## Project Structure & Module Organization

This repository is an Astro site with React components and Tailwind CSS. Place routes in `src/pages/` (currently `index.astro`), shared page shells in `src/layouts/`, and reusable components in `src/components/`. The `ui/` subdirectory contains UI primitives; `magicui/` contains visual effects. Shared utilities belong in `src/lib/`, and global styles and theme tokens live in `src/styles/global.css`. Put directly served static assets in `public/`. Treat `dist/`, `.astro/`, and `node_modules/` as generated directories.

## Build, Test, and Development Commands

Use Node.js `>=22.23.4` and pnpm. Run commands from the repository root:

- `pnpm install`: install dependencies using `pnpm-lock.yaml`.
- `pnpm dev`: start the local development server, normally at `localhost:4321`.
- `pnpm build`: generate the production site in `dist/`.
- `pnpm preview`: serve the production build for local verification.
- `pnpm astro --help`: inspect available Astro CLI commands.

Keep `pnpm-lock.yaml` synchronized with dependency changes in `package.json`.

## Coding Style & Naming Conventions

Use TypeScript and the existing strict Astro configuration. Follow two-space indentation and match the surrounding file’s quote and semicolon style; no formatter or linter is currently configured. Use PascalCase for Astro components and layouts (`Header.astro`, `Layout.astro`), and preserve lowercase or kebab-case names for existing React primitives (`button.tsx`, `flickering-grid.tsx`). Prefer configured import aliases: `@components/*`, `@layouts/*`, and `@/*`. Reuse Tailwind utilities and shared theme tokens before adding one-off styles.

## Testing Guidelines

There is no automated test framework, test script, or coverage threshold configured. For code changes, run `pnpm build`, then inspect affected pages with `pnpm dev` or `pnpm preview`. Check responsive layouts, keyboard interaction, and browser console errors when changing UI. A successful build does not replace dedicated type checking. If introducing automated tests, document the runner, naming convention, and command alongside the change.

## Commit & Pull Request Guidelines

The history contains only an initial Astro commit, so no established commit convention exists. Use concise, imperative subjects such as `Add shared page layout`, and keep commits focused. Pull requests should describe the change, list verification performed, link relevant issues, and include screenshots for visible UI changes. Call out dependency or configuration changes explicitly. Never commit secrets or local environment files.

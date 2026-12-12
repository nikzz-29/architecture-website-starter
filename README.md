# Residential Studies

Stage 00 serves a single English heading for browser checks. The working title and system font are provisional.

## Local setup

Select Node 24.24.0 from `.node-version` and pnpm 11.17.0 from `package.json` in the same environment. Verify both with `node -v` and `pnpm -v`. Run from the repository root.

```sh
pnpm install --frozen-lockfile
pnpm exec playwright install --only-shell chromium
pnpm dev
```

Open http://localhost:3000. Use `pnpm build` then `pnpm start` for production. The Next.js config prevents generated agent instructions from changing the repository workflow.

Run `pnpm check` for `format:check`, `lint`, `typecheck` (route generation and TypeScript), `test`, `build` and `test:e2e` in order. Standalone E2E requires a current build and free loopback port 3140. Use `pnpm format` to apply formatting.

## Local inputs

The shell and tests work from a clean clone. For media work, restore the owner's private `assets/originals/` tree including MEDIA_SOURCES.csv and the exact exteriors/hero.png using [the manifest](docs/assets-manifest.json). Restore reference.mp4 and contact-sheet-1.png through contact-sheet-5.png under `references/architecture/` for local analysis. Never serve the archives or reference files. No runtime derivatives are needed yet. Keep future approved derivatives local under `public/media/` pending redistribution clearance.

## Resolved toolchain

Next.js 16.5.1 App Router with Turbopack, React and React DOM 19.3.1, TypeScript 6.0.3, eslint-config-next 16.5.1, ESLint 9.39.5, Prettier 3.10.2, Vitest 5.1.2 and Playwright 1.66.0. ESLint 9 is deprecated. The React and JSX accessibility plugins in this configuration declare support through 9. Review their peer ranges before upgrading.

Checked [Node release status](https://nodejs.org/en/about/previous-releases), [Next support policy](https://nextjs.org/support-policy), [installation](https://nextjs.org/docs/app/getting-started/installation), [ESLint configuration](https://nextjs.org/docs/app/api-reference/config/eslint) and the installed package constraints.

# Residential Studies

The Forma cover uses a single photographic scene with a masked foreground and a native full-image dialog. Browsers without native dialog commands need JavaScript to open the cover viewer.

## Local setup

Select Node 24.24.0 from `.node-version` and pnpm 11.17.0 from `package.json` in the same environment. Verify both with `node -v` and `pnpm -v`. Restore the local inputs below before generating media. Run from the repository root.

```sh
pnpm install --frozen-lockfile
pnpm media:hero
pnpm media:exteriors
pnpm media:interiors
pnpm exec playwright install --only-shell chromium
pnpm dev
```

Open http://localhost:3000. Use `pnpm build` then `pnpm start` for production. The Next.js config prevents generated agent instructions from changing the repository workflow.

Run `pnpm check` for `format:check`, `lint`, `typecheck` (route generation and TypeScript), `test`, `build` and `test:e2e` in order. Standalone E2E requires a current build and free loopback port 3140. Use `pnpm format` to apply formatting.

## Local inputs

Before running the media command, restore the owner's private `assets/originals/` tree including MEDIA_SOURCES.csv and the exact exteriors/hero.png using [the manifest](docs/assets-manifest.json). Only for reference analysis, restore reference.mp4 and contact-sheet-1.png through contact-sheet-5.png under `references/architecture/`. Never serve the archives or reference files. The introduction and selector also require exteriors/house-01.jpg, house-02.jpg, house-03.png, house-07.jpg and house-08.jpg. `pnpm media:exteriors` checks source dimensions, removes the uniform padding on house-03 and prepares local WebPs and list thumbnails. `pnpm media:hero` checks its SHA-256, then Sharp 0.35.6 writes a quality-95 WebP and a transparent PNG traced at source resolution. The scene uses the same WebP twice under a shared transform. For the independent interior gallery, restore interiors/interior-1.jpg through interior-6.jpg and run `pnpm media:interiors` to prepare full photographs and portrait thumbnails. Keep all generated files local under `public/media/` pending redistribution clearance.

The build generates `/pavilion.webp` from the procedural pavilion model. Reduced motion and unavailable WebGL use this still. No additional study photograph is required.

## Resolved toolchain

Manrope Variable 5.3.2 from Fontsource (SIL OFL 1.1), Next.js 16.5.1 App Router with Turbopack, React and React DOM 19.3.1, Three.js and @types/three 0.187.0, TypeScript 6.0.3, eslint-config-next 16.5.1, ESLint 9.39.5, Prettier 3.10.2, Vitest 5.1.2 and Playwright 1.66.0. ESLint 9 is deprecated. The React and JSX accessibility plugins in this configuration declare support through 9. Review their peer ranges before upgrading.

Checked [Node release status](https://nodejs.org/en/about/previous-releases), [Next support policy](https://nextjs.org/support-policy), [installation](https://nextjs.org/docs/app/getting-started/installation), [ESLint configuration](https://nextjs.org/docs/app/api-reference/config/eslint) and the installed package constraints.

# Residential Studies

The Forma cover uses a single photographic scene with a masked foreground and a native full-image dialog. Browsers without native dialog commands need JavaScript to open the cover viewer.

## Local setup

Select Node 24.24.0 from `.node-version` and pnpm 11.17.0 from `package.json` in the same environment. Verify both with `node -v` and `pnpm -v`. Restore the local inputs below before generating media. Run from the repository root.

```sh
pnpm install --frozen-lockfile
pnpm media:hero
pnpm media:exteriors
pnpm media:interiors
pnpm media:landscape
pnpm exec playwright install --only-shell chromium
pnpm dev
```

Open http://localhost:3000. Use `pnpm build` then `pnpm start` for production. The Next.js config prevents generated agent instructions from changing the repository workflow.

Run `pnpm check` for `format:check`, `lint`, `typecheck` (route generation and TypeScript), `test`, `build` and `test:e2e` in order. Standalone E2E requires a current build and free loopback port 3140. Use `pnpm format` to apply formatting.

## Local inputs

Before running the media command, restore the owner's private `assets/originals/` tree including MEDIA_SOURCES.csv and the exact exteriors/hero.png using [the manifest](docs/assets-manifest.json). Only for reference analysis, restore reference.mp4 and contact-sheet-1.png through contact-sheet-5.png under `references/architecture/`. Never serve the archives or reference files. The introduction and selector also require exteriors/house-01.jpg, house-02.jpg, house-03.png, house-07.jpg and house-08.jpg. `pnpm media:exteriors` checks source dimensions, removes the uniform padding on house-03 and prepares local WebPs and list thumbnails. `pnpm media:hero` checks its SHA-256, then Sharp 0.35.6 writes a quality-95 WebP and a transparent PNG traced at source resolution. The scene uses the same WebP twice under a shared transform. For the independent interior gallery, restore interiors/interior-1.jpg through interior-6.jpg and run `pnpm media:interiors` to prepare full photographs and portrait thumbnails. Restore landscape/canopy.jpg, steps.jpg and roof.jpg in the landscape directory and run `pnpm media:landscape`. Only the required production variants are tracked in public/media. Additional generated files remain ignored.

The build generates `/pavilion.webp` from the procedural pavilion model. Reduced motion and unavailable WebGL use this still. No additional study photograph is required.

## GitHub Pages

The existing project site is configured for [nikzz-29/architecture-website-starter](https://github.com/nikzz-29/architecture-website-starter) on `main`. Its expected default address is [nikzz-29.github.io/architecture-website-starter/](https://nikzz-29.github.io/architecture-website-starter/). Authenticated GitHub API verification confirmed this repository is public, its default branch is main, and Pages is currently disabled.

### Local static preview

Run the following from the project root after preparing the media. The required runtime media is included in a fresh checkout.

```sh
pnpm build:pages
preview="$(mktemp -d)"
ln -s "$PWD/out" "$preview/architecture-website-starter"
python3 -m http.server 3191 --bind 127.0.0.1 --directory "$preview"
```

Open [the local project URL](http://127.0.0.1:3191/architecture-website-starter/). Check both languages after reload, navigation in both directions, the photo viewers and the pavilion. The export writes `out/` and includes the precomputed pavilion still, browser worker, fonts and Manrope license. Next.js uses the repository prefix at build time. Keep that prefix in sync with any future repository rename.

Pages serves static English HTML. JavaScript restores the project-scoped language preference and updates the document language, title and description. With JavaScript disabled the English version remains available. Normal `pnpm dev` and `pnpm build` use the root URL and server cookie. Run `pnpm build` again before `pnpm start` or standalone Playwright tests after a Pages build.

### Media and publication

The repository includes the required production media files and the delivery variants listed in the manifest. Private references, original source archives, recordings and QA artifacts remain ignored. The owner confirmed authorization for public website use, portfolio use and public GitHub repository redistribution of the eleven exterior derivatives. Permission documents remain private and were not independently reviewed. Interior and landscape license records remain in the media manifest.

A clean checkout needs only Node, pnpm and the frozen dependencies to run `pnpm build:pages`. No external media storage, archive, custom secret or custom Actions variable is required. The workflow uses GitHub's automatic token.

Choose **Settings → Pages → Build and deployment → Source → GitHub Actions**. Enable Actions and allow main in any github-pages environment protection rules. After publication approval, push the reviewed commits to the existing main branch. Every push triggers the complete static build and Pages deployment.

## Image delivery

Run `pnpm media:delivery` only when regenerating variants from the authorized private originals. Sharp produces quality-95 WebP files without enlargement. The manifest records their dimensions and paths. These files are committed, so a clean Pages checkout needs no originals or encoder step.

The landscape and finale use width-based srcset candidates, with sizes allowing for portrait cropping and animation. Native JPEGs remain the largest candidates. Interiors retain original-resolution JPEGs on high-density screens and use dedicated 2560px WebP frames and 1920px WebP ribbon images on standard screens. Thumbnails remain separate.

The hero remains preloaded. Atlas preview photography and gallery primary frames are prepared 1200px before their respective chapter enters. Pending selections decode before replacing the current frame. The first scroll toward an image still requires its network transfer, so very fast navigation on slow connections can outrun preparation.

AVIF was evaluated locally at quality 75 against WebP 95 for three representative crops. It produced smaller files and faster Chromium bitmap decode in that sample. AVIF has not been enabled in production because that limited sample does not establish collection-wide visual and browser equivalence. Native original files and all crops remain preserved.

## Resolved toolchain

Manrope Variable 5.3.2 from Fontsource (SIL OFL 1.1), Next.js 16.5.1 App Router with Turbopack, React and React DOM 19.3.1, Three.js and @types/three 0.187.0, TypeScript 6.0.3, eslint-config-next 16.5.1, ESLint 9.39.5, Prettier 3.10.2, Vitest 5.1.2 and Playwright 1.66.0. ESLint 9 is deprecated. The React and JSX accessibility plugins in this configuration declare support through 9. Review their peer ranges before upgrading.

Checked [Node release status](https://nodejs.org/en/about/previous-releases), [Next support policy](https://nextjs.org/support-policy), [installation](https://nextjs.org/docs/app/getting-started/installation), [ESLint configuration](https://nextjs.org/docs/app/api-reference/config/eslint) and the installed package constraints.

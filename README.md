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

Before running the media command, restore the owner's private `assets/originals/` tree including MEDIA_SOURCES.csv and the exact exteriors/hero.png using [the manifest](docs/assets-manifest.json). Only for reference analysis, restore reference.mp4 and contact-sheet-1.png through contact-sheet-5.png under `references/architecture/`. Never serve the archives or reference files. The introduction and selector also require exteriors/house-01.jpg, house-02.jpg, house-03.png, house-07.jpg and house-08.jpg. `pnpm media:exteriors` checks source dimensions, removes the uniform padding on house-03 and prepares local WebPs and list thumbnails. `pnpm media:hero` checks its SHA-256, then Sharp 0.35.6 writes a quality-95 WebP and a transparent PNG traced at source resolution. The scene uses the same WebP twice under a shared transform. For the independent interior gallery, restore interiors/interior-1.jpg through interior-6.jpg and run `pnpm media:interiors` to prepare full photographs and portrait thumbnails. Restore landscape/canopy.jpg, steps.jpg and roof.jpg in the landscape directory and run `pnpm media:landscape`. Keep generated files in the ignored `public/media/` directory. Website use and public source redistribution have different permission requirements.

The build generates `/pavilion.webp` from the procedural pavilion model. Reduced motion and unavailable WebGL use this still. No additional study photograph is required.

## GitHub Pages

The existing project site is configured for [nikzz-29/architecture-website-starter](https://github.com/nikzz-29/architecture-website-starter) on `main`. Its expected default address is [nikzz-29.github.io/architecture-website-starter/](https://nikzz-29.github.io/architecture-website-starter/). Authenticated GitHub API verification confirmed this repository is public, its default branch is main, and Pages is currently disabled.

### Local static preview

Run the following from the project root after preparing the media. A fresh checkout can instead extract the trusted private bundle into `public/` after checking its SHA-256.

```sh
pnpm build:pages
preview="$(mktemp -d)"
ln -s "$PWD/out" "$preview/architecture-website-starter"
python3 -m http.server 3191 --bind 127.0.0.1 --directory "$preview"
```

Open [the local project URL](http://127.0.0.1:3191/architecture-website-starter/). Check both languages after reload, navigation in both directions, the photo viewers and the pavilion. The export writes `out/` and includes the precomputed pavilion still, browser worker, fonts and Manrope license. Next.js uses the repository prefix at build time. Keep that prefix in sync with any future repository rename.

Pages serves static English HTML. JavaScript restores the project-scoped language preference and updates the document language, title and description. With JavaScript disabled the English version remains available. Normal `pnpm dev` and `pnpm build` use the root URL and server cookie. Run `pnpm build` again before `pnpm start` or standalone Playwright tests after a Pages build.

### Self-contained deployment permission gate

Public repository redistribution remains unverified for these exact runtime files under `public/media/`:

- `cover.webp` and `facade.png`, derived from `exteriors/hero.png`.
- `house-01.webp`, derived from `exteriors/house-01.jpg`.
- `house-02.webp` and `house-02-small.webp`, derived from `exteriors/house-02.jpg`.
- `house-03.webp` and `house-03-small.webp`, derived from `exteriors/house-03.png`.
- `house-07.webp` and `house-07-small.webp`, derived from `exteriors/house-07.jpg`.
- `house-08.webp` and `house-08-small.webp`, derived from `exteriors/house-08.jpg`.

The existing owner attestation in the private `MEDIA_SOURCES.csv` says “permission for use in this website and public portfolio”. It does not explicitly authorize public repository redistribution. This is a missing scope confirmation, not evidence that redistribution is prohibited. Before converting to a self-contained repository, establish that the authorization covers these production derivatives being committed to a public GitHub repository. The website and its deployment workflow remain unchanged pending that confirmation.

### Why the media bundle is separate

The repository has no tracked production photographs. The ignored bundle is generated locally by `scripts/pages-media.mjs` from 55 existing files in `public/media/`, selected from `docs/assets-manifest.json`. It includes runtime photographs, responsive variants, thumbnails and the facade mask. It excludes private references, source archives and rights documents. Original photo bytes already used as runtime JPEGs remain in the bundle to preserve quality.

To regenerate those files, the media preparation commands need the authorized inputs in `assets/originals/`, Sharp and the manifest. Actions only needs the prepared bundle, Node and the frozen pnpm dependencies. It does not need the private original input tree.

A private bundle is a packaging choice required by the current exclusion of media from Git. The supplied exterior permission records attest to website and portfolio use, without explicitly covering public source redistribution. Adding all runtime files to the public repository therefore remains pending that permission. The Unsplash and Pexels assets have individual license records. Keeping one complete bundle avoids changing image URLs or splitting the runtime collection across storage systems.

The only custom deployment credential is the repository Actions secret `PAGES_MEDIA_URL`. Use a read-only HTTPS URL that directly returns the archive without an interactive login. A signed storage URL can supply authorization in the URL itself. `PAGES_MEDIA_SHA256` is a repository Actions variable, not a secret. The workflow uses GitHub's automatic token for Pages and requires no personal access token. Git authentication on this Mac is separate and uses macOS Keychain.

### Media and first publication

1. Review [the manifest](docs/assets-manifest.json) and confirm the owner's authorization covers serving the supplied exterior files on the public website. Interior and landscape licenses are recorded individually under the [Unsplash](https://unsplash.com/license) and [Pexels](https://www.pexels.com/license/) terms. Keep credits intact. Anyone can fetch files served by a public site. Keep raw inputs, rights documents and the media bundle out of Git.
2. Run `pnpm media:pages` to package only the required runtime files. Store `artifacts/pages-media.tar.gz` in owner-controlled private storage accessible over HTTPS to GitHub-hosted runners. The bundle contains full-resolution photographs. Do not attach it to a public release.
3. In repository **Settings → Secrets and variables → Actions**, set the repository secret `PAGES_MEDIA_URL` to a direct, read-only download URL and the repository variable `PAGES_MEDIA_SHA256` to the lowercase SHA-256 printed for that exact archive. Refresh expired URLs and update the digest whenever the archive changes. Missing credentials, integrity failures or missing runtime files stop the build.
4. Enable GitHub Actions and choose **Settings → Pages → Build and deployment → Source → GitHub Actions**. Check any `github-pages` environment protection rules allow `main`.
5. Only when ready to publish, push the reviewed commits to the existing `main` branch. [The workflow](.github/workflows/pages.yml) installs from the frozen lockfile, verifies the archive, builds and uploads only `out/`, then deploys through the Pages environment. Every subsequent push to `main` repeats this. Review the Actions run, open the reported site URL and check the same interactions as the local preview.

See GitHub's [Pages workflow documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) and [hosting limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits).

## Resolved toolchain

Manrope Variable 5.3.2 from Fontsource (SIL OFL 1.1), Next.js 16.5.1 App Router with Turbopack, React and React DOM 19.3.1, Three.js and @types/three 0.187.0, TypeScript 6.0.3, eslint-config-next 16.5.1, ESLint 9.39.5, Prettier 3.10.2, Vitest 5.1.2 and Playwright 1.66.0. ESLint 9 is deprecated. The React and JSX accessibility plugins in this configuration declare support through 9. Review their peer ranges before upgrading.

Checked [Node release status](https://nodejs.org/en/about/previous-releases), [Next support policy](https://nextjs.org/support-policy), [installation](https://nextjs.org/docs/app/getting-started/installation), [ESLint configuration](https://nextjs.org/docs/app/api-reference/config/eslint) and the installed package constraints.

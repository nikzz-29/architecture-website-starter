# Frontend architecture and engineering

## Stack and setup

Use a current supported stable Next.js App Router release, its supported React version, strict TypeScript, Node.js active/maintenance LTS compatible with the selected dependencies, and pnpm. Resolve actual versions against official docs and package peer requirements at setup; do not assume newest means compatible. Pin the runtime and package manager, commit the lockfile and document exact versions. Use the framework's supported default bundler. CSS Modules, native CSS, custom properties and responsive CSS Grid are preferred for precise custom layout; do not add a UI kit. Use ESLint (flat config when supported) and Prettier; run lint independently of build (Next.js 16+ does not run lint during build). Use Vitest, React Testing Library where appropriate, and Playwright for meaningful browser integration. Add GSAP/ScrollTrigger when the task needs timeline orchestration; Lenis only if native scrolling plus GSAP is insufficient and tested for accessibility. Add Three.js/WebGL 2/GLSL only at the graphics stage. No production video pipeline, WebCodecs or second graphics engine. No backend, database, auth or state library unless a later explicit requirement justifies it.

Official starting points: https://nextjs.org/docs/app/getting-started/installation ; https://nextjs.org/docs/app/api-reference/config/eslint ; https://nodejs.org/en/about/previous-releases ; https://gsap.com/docs/v3/Plugins/ScrollTrigger/ ; https://threejs.org/docs/ ; https://playwright.dev/docs/best-practices . Check installed-version documentation where API details matter. If network is unavailable, use verifiable local tooling or report the blocker.

## Boundaries

Grow the tree as actual features appear; no empty scaffolding for speculative components:

```text
src/
  app/                 routes, layouts, metadata and composition
  components/          genuinely shared layout, UI and media primitives
  sections/            page-specific editorial compositions
  features/            explorer, gallery, motion-study as implemented
  motion/              reusable timeline/lifecycle helpers when needed
  graphics/            framework-independent renderer, simulation, shaders
  lib/                 small shared typed utilities and data validation
  styles/              global styles and design tokens
public/media/          approved optimized runtime derivatives only
tests/                meaningful unit, component and e2e tests as needed
```

Dependencies flow from app/sections into features and shared modules. Features may use shared UI, motion, graphics and lib; shared modules never import features or routes. Keep project/media state and selectors within the owning feature; one source of truth for selected project and visible content. Graphics code is independent of React; a small client component owns its lifecycle. Use Server Components by default and client islands only for actual interactivity/browser APIs. Keep secrets server-side if ever needed. Use immutable typed data and validated boundaries; do not mix missing, verified and illustrative fields. No cyclical dependencies, unnecessary public barrel files, giant components, duplicate logic, blanket `use client`, or per-frame React state updates.

Use a single owner for each animated property and coordinate GSAP with any graphics loop. Clean up listeners, observers, timers, ScrollTriggers, RAF and GPU resources on unmount; support Strict Mode and context loss. Stop hidden work and keep essential content available in fallback modes. Use frame-independent smoothing and bounded delta time.

## Assets, tests, and delivery

Preserve `assets/originals/` and `references/` outside public. Record actual filenames, dimensions, focal points, source/credit, permission basis and derived runtime paths in a typed manifest or `docs/assets-manifest.json`. Use responsive AVIF/WebP where appropriate; keep alpha masks in a suitable alpha-capable format. Verify visual quality after encoding. Avoid eager loading of offscreen media and heavy graphics. Do not expose private originals or documentation. Respect recorded owner attestation and any specific restrictions. Redistribution in Git is distinct from website use; keep runtime assets local unless permitted, document their preparation and fresh-clone setup. Keep test fixtures separate from production content.

Configure real scripts for dev, build, start, lint, format, format:check, typecheck, test and test:e2e; add an aggregate check. Use the installed framework's supported route-type generation before TypeScript checks when applicable. Test behaviors rather than implementation details. Use deterministic readiness and accessible selectors, not arbitrary sleep-based assertions. Check asynchronous selection races, keyboard and focus, missing assets and reduced motion as features arrive. Add CI only if the intended remote workflow is known; do not deploy. A failed gate must be reported, not bypassed. Final checks include production build, separate lint/type/format checks, actual integration tests and visual inspection. Keep QA artifacts local and report real browser/hardware limitations.

Use the Git and no-comment rules in `AGENTS.md`. Keep a short README with setup/run commands and asset requirements; update it only when those change.

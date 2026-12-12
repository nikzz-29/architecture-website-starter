# 01 — Architectural cover and glass navigation

Read `docs/VISION.md`, `docs/DESIGN_SYSTEM.md`, `docs/REFERENCE_NOTES.md` (if created), and `references/technical/embers-foundry.txt` only for layering/mask/intro techniques. Inspect the original reference frames near 0s and additional local frames as needed. Inspect the actual hero photo at full resolution. Do not copy reference layout, branding, URLs, generated media or its wheel-lock/video cache. Do not read AXON or future tasks. Verify that stage 00 is approved or the user explicitly authorizes proceeding.

## Compose the settled frame first

Create a real full-width photographic cover using the exact `assets/originals/exteriors/hero.png`. Keep the frontal house and its architecture crisp and recognizable. Preserve the actual image colors; if text needs contrast, use a small local scrim, not a muddy page-wide overlay. Use a single strong oversized display word or short phrase extending across much of the upper field, partly behind the roof/facade. Choose a title with semantic relevance, not a random decorative word. Any secondary title/caption must be clearly subordinate. Use a responsive accessible semantic heading; hide duplicate decorative lettering from assistive technology.

Design at 1440×900 initially: photo dominates; navigation is a refined edge-aligned glass strip, not a thick opaque bar; one compact editorial description sits at a meaningful edge; provide one useful action only if its destination exists. If later destinations are not implemented, use a real local target or defer the control. Do not add dummy tabs, project counters, fake availability, reservation buttons, random icons or a second huge headline. A small visual index is acceptable only if it tracks a real item. Maintain visible geometry at wide widths and recompose on mobile instead of scaling down everything. Keep readable contrast and focus.

## Genuine layering

Produce an accurate alpha mask of the actual roof/facade using local tools, preserving the original file. Compose background photograph → decorative type → correctly registered foreground mask/photo layer → essential content and navigation. Use identical crop, aspect ratio, object position and transforms for the photo and foreground so the edges coincide on resize and throughout motion. Inspect the roofline at full scale for seams, halos and doubled edges. A z-index trick without actual occlusion does not satisfy this. If accurate masking cannot be achieved, report it and keep a clean non-occluded fallback rather than pretending. Do not upload the image to a third party or generate a replacement.

## Restrained entrance

Only after the settled composition is strong, implement a coordinated intro with GSAP if needed: subtle synchronized scale (~1.06–1.12 to 1), masked lettering reveal, then compact navigation/caption. Use ~1.2–1.6s overall as an initial target, not a reference measurement. Avoid a blocking preloader; visible content and controls must remain usable immediately, including reduced motion and JS/animation failure. Keep the building and mask aligned and prevent competing transforms. No global pointer warp or WebGL here. Avoid scroll locking or forced snapping.

## Gate

Run the page and capture actual settled screenshots at 1440×900, 1920×1080, and 390×844 (or document unavailable viewports). Inspect them visually, compare the actual hierarchy, layering, photo fidelity and interface restraint against relevant reference frames, fix weaknesses, then capture revised images. Verify intro motion separately with a real browser interaction/recording or mark unverified. Test resize, keyboard, reduced motion, no overflow and primary control behavior. A screenshot alone cannot prove smooth animation. Run applicable checks; commit completed hero work. Save evidence under `artifacts/qa/01/`, record the actual status in progress. Stop and show the user the hero; no editorial, gallery, map or GPU work until approved.

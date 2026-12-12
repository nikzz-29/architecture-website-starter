# Stage 02 · Awaiting user approval

User approved 00 and 01. Preserve the Forma cover (5a07e4b). No implementation blocker. Stage 03 may be considered only after explicit approval. No reliable site geography has been supplied.

- R1 PASS · Approval recorded in 8f0ffe9. Compared frames at 1.7, 3.5, 4.3 and 5.2 seconds with the approved hero and exterior files. Desktop and mobile cover PNGs matched stage 01 byte for byte with `cmp`.
- R2 PASS · `pnpm media:exteriors` produced five local WebPs and four thumbnails. Reviewed the crops and retained the Brickland Architecture mark as visible text only. Credits remain unverified. Setup in README.
- R3–R4 PASS · e897168 adds an offset introduction, a four-item rail, paired image and caption updates, failure feedback and full-view dialog. Refined the approach and roof crops and aligned the rail with the image at desktop widths. No map or gallery.
- R5 PASS · `pnpm check` passed formatting, lint, type generation, TypeScript, 5 unit tests, production build and 18 Chromium tests. Covered delayed A→B→C, retry, arrow buttons, keyboard, touch emulation, focus return, reduced motion and JS-off links. Corrected initial test assumptions about lazy images and absolute URLs. No physical device or cross-browser verification.
- R6 PASS · Local evidence in `artifacts/qa/02/` includes `final-check.log`, `interaction.log`, `ref-*.jpg`, `encoded.jpg`, `initial-*.png`, inspected `final-intro*.png` and `final-rail*.png` at 1440×900, 1920×1080 and 390×844, `viewer.png`, `brick-mobile.png` and `retry.png`. Sampled the switch animation and checked horizontal overflow at eight widths from 320 to 1920.

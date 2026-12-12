# Stage 08 · Awaiting user approval

User accepted stage 07 at 8565fc0 as the stable engineering baseline. Final visual acceptance remains open. Scope limited to the opening through the residence explorer.

Baseline recorded in 0352038. Opening implementation and regressions at e5c4227. Local evidence below is under `artifacts/qa/08/`.

- R1–R3 PASS · A shared native CSS view timeline pins the cover for up to one viewport of travel. The title sinks behind the registered roof, the photo reframes toward the doorway and a separate foreground layer releases. Clipping and type transforms held through interruption and retraced on reverse. No added library, scroll listener or animation loop.
- R4–R5 PASS for implementation · Compared the original roof-to-portrait sequence and compact selector (`entry.jpg`, `source.jpg`) with browser recordings. The continuous move interprets the rapid reference cut. Borrowed masked exits and staggered settling from the Embers brief. Corrected the heading overlap and early caption cutoff seen in `draft1440.jpg` and `draft390.jpg`. Kept a visible gutter between changing houses. The explorer widens from the portrait column. Gallery and particle code unchanged.
- R6 PASS locally · Wheel reversal, touch, keyboard anchors, resize, reduced motion and offscreen teardown verified in Chromium. Narrow screens use a vertical wipe. Short or very wide screens skip pinning. WebKit 27.2 reproduced the midpoint and reached the explorer with Option+Tab and Enter. Plain Tab stayed on the body in this headless WebKit session (`wk-tab.log`, `wk-alt.log`). Physical devices and Firefox unverified.
- R7 PASS · `pnpm check` passed format, lint, type checks, 9 unit tests, production build and 54 Chromium tests (`final-check.log`). Inspected 0/25/50/75/100% poses in `steps1440.jpg`, `steps1920.jpg`, `steps768.jpg` and `steps390.jpg`. Reviewed frames from slow, reverse, interrupted and fast scripted scrolls in `final1440.mp4` and `final390.mp4` (`final-record.log`, `native-final.log`). Separately, four 4.82 s passes between cover and explorer on Apple M4 via ANGLE Metal at 1440×900 and emulated 390×844 logged p95 requestAnimationFrame intervals of 16.7–16.8 ms, zero over 33 ms (`perf.log`). Display timing unmeasured.

Next decision is user review of the opening. No further scope authorized.

## Stage 07 · Engineering baseline

Stages 00–06 approved by the user. Stage 06 approval at d643518 recorded in cc7f02b.

- R1 PASS · Compared the full reference recording with eight production viewport sizes. Preserved approved compositions, independent interiors and stage 03 omissions.
- R2 PASS · 2c77410 contains viewer focus and scrolling and improves photographic contrast. ec72385 fixes short landscape controls and missing exterior previews.
- R3 PASS locally · Reviewed desktop and mobile journeys in both directions. Verified GPU interaction, recovery, adaptive quality, teardown and static fallbacks on Apple M4. Scroll callback p95 was 16.7–16.8 ms.
- R4 PASS · pnpm check passed formatting, lint, type checks, 9 unit tests, production build and 48 Chromium tests. A clean archive reproduced 23 media files. WebKit navigation passed. Firefox launch failed, physical devices and redistribution rights remain unverified.

[Acceptance report](QA_REPORT.md) includes commands, measurements and limitations. Local evidence in `artifacts/qa/07/` includes `final1440-0.png`, `final390-3.png`, `journey1440.mp4`, `journey390.mp4`, `gpu.log` and `check.log`. Nothing deployed.

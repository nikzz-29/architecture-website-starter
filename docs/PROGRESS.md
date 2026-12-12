# Stage 08 · Site-wide motion awaiting user approval

The user accepted 8565fc0 as the stage 07 engineering baseline. The expanded brief extends the opening at e5c4227 to the full site. Final visual acceptance remains open. Evidence is local under `artifacts/qa/08/upgrade/`.

- A · R1–R4 PASS · 36f801f separates the staggered glass and caption entrances from their scroll exits. Removed a partial heading crop after reviewing `A1440.jpg` and `fixed1440.jpg`. Reused the reference notes and sampled the original recording (`ref.jpg`). Retained native sticky positioning and CSS view timelines for reversible progress. Borrowed masked exits and staggered settling from Embers without input locks or another timeline library.
- B · R5 PASS · 67277be keeps up to three decoded outgoing photos through quick reversals. Selection, caption and full view follow the last successful request. Compared `B1440.jpg`, `layers1440.jpg` and reduced-motion `still.jpg`.
- C · R6–R8 PASS · de5b4ef expands the chosen room horizontally over 64svh on wide screens. The low caption and ribbon stay accessible as the photo opens over the panel, following the reference courtyard sequence. Mobile uses the full-height crop with direct selection. The garden path widens before the pavilion and credits. Reviewed `C1440.jpg` and `C390.jpg`.
- D · R9–R10 PASS · f534af2 uses velocity and exponential damping for a local GLSL lens on the facade and camera movement in the gallery. An empty status region blocked the first gallery probe. Corrected its hit area and verified restoration (`motion1440.mp4`, `motion-diff.log`). One lazy photo context releases on selection, motion preference change or leaving view (`release.log`). Preserved the fluid solver and point budgets, added depth-dependent gaze and light. Slow, fast and reverse strokes matched rest by the 2.2 s comparison (`recovery.log`, `restore.jpg`).
- E · R11–R12 PASS · 6dc7413 shares timing, image-to-dialog framing and directional feedback. Reviewed `ui.mp4`, `ui.log` and `E1440.jpg`. No new controls or dependencies.
- F · R13–R15 PASS locally · 2d82d16 adds regression coverage. Initial desktop reversal mismatch in `check.log`. Now assert End and Home reached their destinations before comparing poses. Eight repeated cases passed (`repeat.log`). Final `pnpm check` passed format, lint, type generation, TypeScript, 10 unit tests, production build and 58 Playwright tests (`final-check.log`). Verified wheel, touch emulation, resize, keyboard, rapid selection, reduced motion and GPU fallbacks. Reviewed sampled frames from `site1440.mp4` and `site390.mp4` including slow, reverse, interrupted and fast scripted passes. See `states1440.jpg` and `states390.jpg` for five poses per sequence.

Headless Chromium 160.0.8195.19 on Apple M4 via ANGLE Metal. Four separate 4.82 s full-page passes at 1440×900 and emulated 390×844 had p95 RAF intervals of 16.7–16.8 ms and zero over 33 ms (`perf.log`). The study logged 480 active point draws in 7.982 s with 18.3 ms p95 spacing. Injected timing switched 65,536 → 16,384 → 65,536 points. Context restoration and teardown exercised (`gpu.log`). These are local browser timings. Physical devices, display cadence and Firefox remain unverified. WebKit 27.2 showed no horizontal travel in one early probe. Two later probes reproduced the reversed pose, selection and return (`preview.log`, `wk.log`).

Next decision is user acceptance. Nothing published or deployed.

## Earlier opening review

Baseline recorded in 0352038. Opening implementation and regressions at e5c4227. Local evidence below is under `artifacts/qa/08/`.

- R1–R3 PASS · A shared native CSS view timeline pins the cover for up to one viewport of travel. The title sinks behind the registered roof, the photo reframes toward the doorway and a separate foreground layer releases. Clipping and type transforms held through interruption and retraced on reverse. No added library, scroll listener or animation loop.
- R4–R5 PASS for implementation · Compared the original roof-to-portrait sequence and compact selector (`entry.jpg`, `source.jpg`) with browser recordings. The continuous move interprets the rapid reference cut. Borrowed masked exits and staggered settling from the Embers brief. Corrected the heading overlap and early caption cutoff seen in `draft1440.jpg` and `draft390.jpg`. Kept a visible gutter between changing houses. The explorer widens from the portrait column. Gallery and particle code unchanged.
- R6 PASS locally · Wheel reversal, touch, keyboard anchors, resize, reduced motion and offscreen teardown verified in Chromium. Narrow screens use a vertical wipe. Short or very wide screens skip pinning. WebKit 27.2 reproduced the midpoint and reached the explorer with Option+Tab and Enter. Plain Tab stayed on the body in this headless WebKit session (`wk-tab.log`, `wk-alt.log`). Physical devices and Firefox unverified.
- R7 PASS · `pnpm check` passed format, lint, type checks, 9 unit tests, production build and 54 Chromium tests (`final-check.log`). Inspected 0/25/50/75/100% poses in `steps1440.jpg`, `steps1920.jpg`, `steps768.jpg` and `steps390.jpg`. Reviewed frames from slow, reverse, interrupted and fast scripted scrolls in `final1440.mp4` and `final390.mp4` (`final-record.log`, `native-final.log`). Separately, four 4.82 s passes between cover and explorer on Apple M4 via ANGLE Metal at 1440×900 and emulated 390×844 logged p95 requestAnimationFrame intervals of 16.7–16.8 ms, zero over 33 ms (`perf.log`). Display timing unmeasured.

## Stage 07 · Engineering baseline

Stages 00–06 approved by the user. Stage 06 approval at d643518 recorded in cc7f02b.

- R1 PASS · Compared the full reference recording with eight production viewport sizes. Preserved approved compositions, independent interiors and stage 03 omissions.
- R2 PASS · 2c77410 contains viewer focus and scrolling and improves photographic contrast. ec72385 fixes short landscape controls and missing exterior previews.
- R3 PASS locally · Reviewed desktop and mobile journeys in both directions. Verified GPU interaction, recovery, adaptive quality, teardown and static fallbacks on Apple M4. Scroll callback p95 was 16.7–16.8 ms.
- R4 PASS · pnpm check passed formatting, lint, type checks, 9 unit tests, production build and 48 Chromium tests. A clean archive reproduced 23 media files. WebKit navigation passed. Firefox launch failed, physical devices and redistribution rights remain unverified.

[Acceptance report](QA_REPORT.md) includes commands, measurements and limitations. Local evidence in `artifacts/qa/07/` includes `final1440-0.png`, `final390-3.png`, `journey1440.mp4`, `journey390.mp4`, `gpu.log` and `check.log`. Nothing deployed.

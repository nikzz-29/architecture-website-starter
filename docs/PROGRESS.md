# Stage 09B · Awaiting user visual approval

The user approved 09A at c349ded as the current visual baseline. The 09B atlas is c081429 with chapter anchoring and regressions at ba49577. Next decision is user review. No work on 09C.

## Motion pacing revision · ac862e4 · awaiting user review

- R1–R2 · Measured sticky travel as container height minus stage height. At 1440×900 the shared opening formerly had 1,530px total. It now has 3,960px, divided at the paired photographs into 220svh each for Hero and Editorial. The atlas has 2,520px (280svh), up from 1,485px. At 390×844 the opening grew from 1,266px to 3,376px (200svh each). The narrow atlas remains in normal flow.
- R3 · Native CSS view timelines had no scrub. A 0.75s trial left a long tail and a backward frame. Use a single exponential offset on visual layers with 0.48s to decay by 99%, capped at 19% of viewport height and tapered at both boundaries. Release below 1px and bypass jumps over 30vh. The sticky lock stays tied to actual scroll. No GSAP, wheel interception or snapping. Unsupported interpolation leaves CSS in control.
- R4–R5 · Opening framing starts at 14%, second image at 21%, comparison at 50%, inset by 72%. Copy opens at 65% (68% narrow), rows stagger from 69–89%, link from 82–95%. Atlas overview, spread, full frame, comparison and gallery handoff land at 0/20/46/75/100%. Photography eases through the midpoint while text settles earlier. Selection remains independent. Corrected chapter tracking and position restoration after reduced-motion changes, including coalesced events that initially failed the gallery regression.
- R6 · Local Chromium evidence in `artifacts/qa/pacing/`. Reviewed samples from `before.mp4` → `desktop.mp4` and `beforeMobile.mp4` → `mobile.mp4`. At 120px per 125ms the largest sampled desktop secondary-image step fell from 187 to 18px and atlas width step from 381 to 46px. Time from first row fully revealed to pin release grew from 250 to 733ms desktop and 250 to 600ms mobile (`measurements.log`). Also exercised slow, fast, interrupted and accelerating wheel bursts. Five atlas widths matched on reversal across release (`sweeps.log`). See `pulse5.log` and `final-resize.log`.
- Final `pnpm check` passed formatting, lint, types, 10 unit tests, production build and 68 browser tests including keyboard, gallery, pointer displacement, renderer lifecycle and fallback (`final.log`). Focused motion and renderer repeats passed 24/24 (`rerun.log`). Mobile and trackpad-like inputs were emulated. No physical device or hardware GPU performance claim. Compared against saved reference frames, as the original recording remains unavailable. The earlier rapid End → Home timing limitation remains open. Await approval before 09C.

## Earlier 09B evidence

Local files are in `artifacts/qa/09B/`. The original video is still missing. Used the committed design and reference notes and inspected saved frames at 3.5, 4.3, 5.2 and 19.2 seconds plus the later expansion sequence (`refs.jpg`, `expand.jpg`, `seq.jpg`). The reference keeps the selection visible beside the main field, then grows a photograph over both. Here the index moves across the photograph as it expands. No map, plans or room associations.

- R1 · PASS locally. Four named choices and eight selectable crops from their respective exteriors. Compared `old.jpg`, `housesAt1440.jpg`, `housesAt390.jpg` and `details.jpg`. Corrected descriptions after inspecting the cropped views.
- R2 · PASS locally. Native 165svh desktop travel. The overview becomes a layered spread, fills the viewport near halfway, reframes the entrance behind a compact comparison strip and opens a photographic link to the independent interiors. Resolved header contrast and link overlap from `draft1440.jpg`. Reviewed `beats1440.jpg`, `beats1920.jpg` and `final.log`. Narrow, short, reduced-motion and unsupported views use ordinary document flow. No proximity snap. A wheel movement 22px past the boundary followed by a 10px reversal held both exact positions for 650ms (`edge.log`). Settling would erase those small adjustments.
- R3 · PASS locally. Directional masks, caption, position, feature text and active choice follow decoded selections. Reviewed sampled recording frames from `atlas1440.mp4`, `atlas1920.mp4` and `atlas390.mp4`. Rapid changes ended on Evening light through reversal, viewer and gallery return. The desktop lens canvas reached opacity 1 during movement and 0 at rest (`motion.log`).
- R4 · PASS on final pnpm check (`final-check.log`). Repository formatting, lint, type generation, TypeScript, 10 unit tests, production build and 64 Playwright tests including error recovery, keyboard, touch emulation and GPU fallback. Physical devices unverified.

| Viewport               |   0% |  25% |  50% |  75% | 100% |
| ---------------------- | ---: | ---: | ---: | ---: | ---: |
| 1440 × 900 · scroll Y  | 2430 | 2801 | 3173 | 3544 | 3915 |
| 1920 × 1080 · scroll Y | 2916 | 3362 | 3807 | 4253 | 4698 |

## Verification notes

Reinstated the tracked manifest unchanged after checking all 17 source dimensions, runtime paths and hero hash. Formatted the supplied untracked creative direction with four blank lines. Existing test assertions remain intact.

Changing motion preference could move the pavilion offscreen when the atlas pin returned. The chapter index now preserves a visible boundary on preference changes. Earlier repeats still showed intermittent pavilion recreation and immediate End → Home failures (`retest.log`). The rapid key sequence also failed on a bare scrolling document (`native.log`). No keyboard interception. See `probe.log` for ten successful instrumented pavilion cycles.

Final production probes reproduced the same pavilion position and active canvas after four of four preference cycles (`confirm.log`). In a separate rapid-key probe with 100 ms between reaching the bottom and pressing Home, two of five attempts still showed the bottom after 620 ms (`settled.log`). This keyboard timing edge case remains open.

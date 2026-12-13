# Stage 09B · Awaiting user visual approval

The user approved 09A at c349ded as the current visual baseline. The 09B atlas is c081429 with chapter anchoring and regressions at ba49577. Next decision is user review. No work on 09C.

## Evidence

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

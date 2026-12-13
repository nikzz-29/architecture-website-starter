# Stage 09C · Not approved · Image quality revision awaiting review

The user approved 09A at c349ded as the current visual baseline. The 09B atlas is c081429 with chapter anchoring and regressions at ba49577. The user approved 09B and its motion pacing refinement at ac862e4 (documented in a7cc06c). Only 09C is authorized.

## Source recovery · 340df16 · blocked pending user review

- Recovered six Pinterest CDN download URLs from the JPEGs’ macOS metadata. Recorded these, the corresponding Pinterest originals, dimensions and SHA-256 digests in the manifest. The CDN originals matched visually and by asset identifier. This establishes image identity only. The original publishers and pin pages used for download remain unconfirmed.
- No verified 2560px-wide source. Pinterest originals for files 1–6 respectively were 1024×1536 PNG, 736×1104 JPEG, 564×846 JPEG, 1145×1374 PNG, 800×1200 JPEG and 736×736 JPEG. Only 1 and 4 were larger. Reverse searches and publisher checks found other uploads including a soft 1000×1500 kitchen for 3 and a differently cropped [1800×942 image](https://archatrina.net/wp-content/uploads/2026/06/gallery5_5_11zon.webp) for 6. A 2560px living room showed different stairs and furnishings. Google reverse search was challenged. Search coverage is incomplete.
- The interiors permission row covers eligible user-supplied board photos. No independent coverage for alternate downloads was established. No replacements adopted. All six still need higher-resolution authorized sources. No design, motion or 09D changes.
- Evidence in `artifacts/qa/09C-recovery/`: `pairs.png` compares supplied files with same-ID originals, `review.png` shows alternate leads, `detail.png` shows native crops. After `pnpm media:interiors` all 24 pre-existing runtime file hashes matched. Six Chromium 1920×1080 DPR 2 captures at the isolated 1.12× entry scale matched the previous PNG hashes exactly (`live/`, `verified.log`, `runtime.png`). Existing softness remains. Formatting, types, 10 unit tests and two targeted Playwright media tests passed.

## Interior image quality · 3485de7

- R1 and R3 · Diagnosed the six JPEGs and browser resources in [the source audit](INTERIOR_QUALITY.md). The previous quality-91 WebPs retained dimensions but introduced another lossy encode. Full-width crops magnify originals only 564–800px wide. All six need larger authorized copies for native desktop detail. The largest shortfall is `interior-3.jpg` at 564×846.
- R2 · Corrected the pipeline within the source limit. Run `pnpm media:interiors` to copy original bytes and generate separate 1× and 2× control thumbnails. No preview fallback in the ribbon, no upscaling or sharpening. Earlier preparation, decoded selection and one primary URL across the atlas link, masks, crop, ribbon, viewer and direct links. Full-bleed sharpness remains limited by the originals.
- R4 and R5 · Layout and scroll timings preserved. Reviewed six interiors at 1440×900 and 1920×1080 with DPR 1 and 2, native-pixel details, viewer opening and settled states, isolated 1.12× entry scale and 390×844 touch emulation. See `artifacts/qa/09C-quality/comparison.html`, `mobile.png`, `geometry.log`, `zoom.log` and `finalperf.log`. Forward and reverse ribbon travel matched at 611.91px. Local Chromium only.
- `pnpm check` passed formatting, lint, types, 10 unit tests, production build and 74 browser tests (`check.log`). Updated JPEG URL expectations and failure mocks. New high-density tests verify all six HTTP bodies against originals and reject old primary WebP requests. The initial thumbnail locator assumed a relative src, corrected for Chromium's absolute URL. User review required. No work on 09D.

## Interior sequence and landscape · 0c1c8ab

Prior chapters and the pavilion are unchanged. Stage 09D is proposed only after approval.

- Reference · The original recording remains unavailable. Used the committed design and reference notes and inspected saved frames at 10.5, 22, 23, 23.8 and 24.5 seconds, both Stage 08 review sheets and the local photos. The courtyard expands over the reference index and the interior keeps its caption low. Adapted those relationships and the wide landscape reset to independent photographs. No new associations or property data.
- R1 · PASS locally. All six selections retain their own framing, caption, observed detail and full view. The persistent thumbnail controls also work outside the ribbon. Reviewed `rooms.jpg`, `roomsPhone.jpg`, `shortNew0.jpg` and `pointer.log`. Corrected a collapsed ribbon image and a blank panel during switching.
- R2 · PASS locally. Desktop expansion through 24%, ribbon reveal from 21%, horizontal travel from 31–65%, selection and inset return through 88%, then the right edge opens into the garden. CSS subtracts the rendered track width from its container width, including both gutters. Confirmed alignment after resizing. Native scroll never changes the selected interior. Reused the 0.48s response for both chapters. Narrow screens use shorter vertical pins. Short, reduced-motion and unsupported views stay in flow.
- R3 · PASS locally. The entrance expands across the gallery seam, pulls back from the path and reframes the whole facade against graphite. The main note opens over 8–36%, planting study over 32–69%. Corrected incomplete opening text and a mobile crop that repeated the entire photograph.
- R4 · PASS locally. In `artifacts/qa/09C/`, reviewed 0/25/50/75/100% at `beats1440.jpg`, `beats1920.jpg`, `beats390.jpg` and sampled motion from `trial.mp4`, `wide.mp4`, `phone.mp4`. Replayed 120px wheel steps every 125ms forward and back, fast reversal, interrupted bursts, smaller accelerating deltas, slow movement, rapid selection and viewer dismissal. Widening the ribbon interval reduced the maximum forward step from 41.3 to 29.6 CSS px. No reversed steps during steady input. See `measurements.log`. At these dimensions the recordings reflect the final motion. A later short-landscape adjustment exposes the associated note at 720×390.
- Final `pnpm check` passed formatting, lint, types, 10 unit tests, production build and 72 browser tests including error recovery, keyboard focus, touch emulation and GPU fallback (`final.log`). New alignment tests initially sampled the earlier tuning positions. Corrected the sampled endpoints to 31/65% and kept the equality check. No existing assertions changed.
- Limits · Chromium emulation only. Longest sampled animation-frame interval within either pin was 17ms on these recorded passes. After garden release, the first forward pass into the pavilion included a 316ms desktop gap and a 267ms mobile gap. Cause unconfirmed. No physical GPU, trackpad or handset validation. Earlier rapid End → Home timing remains open.

| Viewport    | Interior travel | Garden travel |
| ----------- | --------------: | ------------: |
| 1440 × 900  |          3060px |        1980px |
| 1920 × 1080 |          3672px |        2376px |
| 390 × 844   |          1182px |        1097px |

## Motion pacing revision · ac862e4 · approved

- R1–R2 · Measured sticky travel as container height minus stage height. At 1440×900 the shared opening formerly had 1,530px total. It now has 3,960px, divided at the paired photographs into 220svh each for Hero and Editorial. The atlas has 2,520px (280svh), up from 1,485px. At 390×844 the opening grew from 1,266px to 3,376px (200svh each). The narrow atlas remains in normal flow.
- R3 · Native CSS view timelines had no scrub. A 0.75s trial left a long tail and a backward frame. Use a single exponential offset on visual layers with 0.48s to decay by 99%, capped at 19% of viewport height and tapered at both boundaries. Release below 1px and bypass jumps over 30vh. The sticky lock stays tied to actual scroll. No GSAP, wheel interception or snapping. Unsupported interpolation leaves CSS in control.
- R4–R5 · Opening framing starts at 14%, second image at 21%, comparison at 50%, inset by 72%. Copy opens at 65% (68% narrow), rows stagger from 69–89%, link from 82–95%. Atlas overview, spread, full frame, comparison and gallery handoff land at 0/20/46/75/100%. Photography eases through the midpoint while text settles earlier. Selection remains independent. Corrected chapter tracking and position restoration after reduced-motion changes, including coalesced events that initially failed the gallery regression.
- R6 · Local Chromium evidence in `artifacts/qa/pacing/`. Reviewed samples from `before.mp4` → `desktop.mp4` and `beforeMobile.mp4` → `mobile.mp4`. At 120px per 125ms the largest sampled desktop secondary-image step fell from 187 to 18px and atlas width step from 381 to 46px. Time from first row fully revealed to pin release grew from 250 to 733ms desktop and 250 to 600ms mobile (`measurements.log`). Also exercised slow, fast, interrupted and accelerating wheel bursts. Five atlas widths matched on reversal across release (`sweeps.log`). See `pulse5.log` and `final-resize.log`.
- Final `pnpm check` passed formatting, lint, types, 10 unit tests, production build and 68 browser tests including keyboard, gallery, pointer displacement, renderer lifecycle and fallback (`final.log`). Focused motion and renderer repeats passed 24/24 (`rerun.log`). Mobile and trackpad-like inputs were emulated. No physical device or hardware GPU performance claim. Compared against saved reference frames, as the original recording remains unavailable. The earlier rapid End → Home timing limitation remains open.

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

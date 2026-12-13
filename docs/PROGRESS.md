# Stage 09A · Awaiting user visual approval

The user retained Stage 08 (8833c91) as an engineering baseline and rejected its visual direction. The opening is now a3cf011 with regression coverage at 8975c80. No later stage started. Next decision is user review of 09A.

## Implementation and evidence

Local evidence lives in `artifacts/qa/09A/`. The original recording was absent. Reviewed its saved opening frames at `../00/0.jpg`, `../00/1.7.jpg` and `../08/entry.jpg` against the first rejection sheet (`negative.jpg`). The reference layers a roof over type, balances two lower corners and follows with a vertical photograph beside ruled information. The rejected introduction left much of a dark frame unused.

- R1 · The original masked Forma photograph fills the cover. The glass index, full view, short reading prompt and linked photo preview frame the building. Counts come from the four facade and six interior choices checked against the baseline inventory.
- R2 · Two separately labelled entrances become overlapping photos on warm stone with three observations and a link into the explorer. Shortened the text and moved the photo exchange earlier after seeing the heading cross a mobile caption. Replaced the sideways text reveal that widened the page. Compare `first390.jpg` with `final390.jpg`.
- R3 · Native scroll drives the frame and camera. At 25% the title descends behind the roof, at 50% the second entrance fills the right panel, at 75% it becomes an inset while the ruled observations open, and at 100% the action settles and the pin releases. Reduced motion, short viewports and unsupported timelines use document flow. All 15 samples in `final.log` showed matching mask and photo rectangles and zero horizontal overflow.
- R4 · Six chapter anchors track scroll position with a compact index after the spread. No proximity settling because it would move a deliberately paused comparison and compete with reverse scrubbing. Wheel and emulated touch reversed to zero, then click and tap reached the reading and explorer (`input.log`, `boundarytrue.jpg`).
- R5 · Chromium production captures. Each row gives actual scroll Y in CSS pixels. See `beats{width}.jpg`, `final{width}-{percent}.png`, `journey{width}.mp4` and `journey.log` for slow, reverse, interrupted and fast scripted passes.

| Viewport    |  0% | 25% | 50% |  75% | 100% | Explorer |
| ----------- | --: | --: | --: | ---: | ---: | -------: |
| 1440 × 900  |   0 | 383 | 765 | 1148 | 1530 |     2430 |
| 1920 × 1080 |   0 | 459 | 918 | 1377 | 1836 |     2916 |
| 390 × 844   |   0 | 317 | 633 |  950 | 1266 |     2110 |

## Verification boundaries

Initial landscape failures (`run.log`) exposed excessive anchor spacing at 720 × 390. Restricted the offset to narrower layouts and reserved room at the explorer boundary. Final `verified.log` records scoped Prettier, pnpm lint, typecheck, test (10 passed), build and test:e2e --workers=3 (60 passed), including keyboard, resizing, gallery and GPU lifecycle and fallback regressions. Browser emulation only. No physical device or GPU throughput claim.

The working tree lacked several tracked documents. Used 8833c91 for prior progress, design guidance, reference notes and the manifest. The test run temporarily linked the unmodified inventory from `artifacts/qa/09A/manifest.json` into `docs/assets-manifest.json`. The original deletion remains, so unit tests require that fixture again. Repository-wide pnpm format:check flagged the supplied `docs/CREATIVE_DIRECTION_09.md`, left unchanged.

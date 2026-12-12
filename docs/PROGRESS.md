# Stage 08 · In progress

User accepted stage 07 at 8565fc0 as the stable engineering baseline. Final visual acceptance remains open. Scope limited to the opening through the residence explorer.

## Stage 07 · Engineering baseline

Stages 00–06 approved by the user. Stage 06 approval at d643518 recorded in cc7f02b.

- R1 PASS · Compared the full reference recording with eight production viewport sizes. Preserved approved compositions, independent interiors and stage 03 omissions.
- R2 PASS · 2c77410 contains viewer focus and scrolling and improves photographic contrast. ec72385 fixes short landscape controls and missing exterior previews.
- R3 PASS locally · Reviewed desktop and mobile journeys in both directions. Verified GPU interaction, recovery, adaptive quality, teardown and static fallbacks on Apple M4. Scroll callback p95 was 16.7–16.8 ms.
- R4 PASS · pnpm check passed formatting, lint, type checks, 9 unit tests, production build and 48 Chromium tests. A clean archive reproduced 23 media files. WebKit navigation passed. Firefox launch failed, physical devices and redistribution rights remain unverified.

[Acceptance report](QA_REPORT.md) includes commands, measurements and limitations. Local evidence in `artifacts/qa/07/` includes `final1440-0.png`, `final390-3.png`, `journey1440.mp4`, `journey390.mp4`, `gpu.log` and `check.log`. Nothing deployed.

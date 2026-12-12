# Stage 07 · In progress

User approved 00–06, including the independent gallery and omission of the map, plans and technical comparison. Stage 06 approved at d643518. Final acceptance pending.

## Stage 06 · Approved

- R1 PASS · 9419a3b records approval and lower-screen observations. Reviewed the full reduced-motion page, architectural sequences and Embers timing and masking principles.
- R2–R3 PASS · b6eb947 keeps the cover and facade mask together, eases the title behind the roof, opens the portrait toward its heading and expands the interior from the caption panel. Native CSS view timelines reverse with scroll. No input interception, pinning or extra animation loop. Unsupported timelines retain the static layouts. Reduced the heading crop on reversal and slowed the initial gallery expansion after reviewing both recordings.
- R4 PASS · 191a97b moves point preparation to a short-lived worker. Production headless Chromium 160.0.8195.19 on Apple M4 via ANGLE Metal. Initial downward passes logged 78/81 ms long frames near pavilion initialization. After the change, four 4.82 s scripted scroll passes at 1440×900 and 390×844, down and up, had 16.7 ms p95 RAF intervals and no long frames. These are browser callbacks, not display timings. GPU regression measured 480 point draws in 7.98 s and verified context restoration, teardown and adaptive tiers. Rest matched stage 05, including after slow, fast and reverse strokes at 2.2 s.
- R5 PASS · aa0cc98 adds regression coverage. `pnpm check` passed formatting, lint, type generation, TypeScript, 9 unit tests, production build and 44 browser tests. Verified wheel reversal, touch, interrupted resize, anchors, rapid selection, reduced motion and blocked workers. A manual End probe initially timed out immediately after resize, then passed after layout settled. Both reduced-motion full pages matched exactly. Normal desktop cover differed by at most 3/255 per RGB channel. Mobile emulation only, no other engines tested. No open blocker.

Evidence in `artifacts/qa/06/` includes `sequence.jpg`, `expand.jpg`, `before*.png`, `after*.png`, `first*.webm`, `final1440.mp4`, `final390.mp4`, `finaldesktop.jpg`, `finalmobile.jpg`, `final.log`, `native-final.log`, `compare.log`, `first-perf.log`, `perf.log`, `gpu.log`, `recovery.log` and `verified.log`.

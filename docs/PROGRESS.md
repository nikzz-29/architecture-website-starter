# Stage 06 · In progress

User approved 00–05, including the independent gallery and omission of the map, plans and technical comparison. Stage 05 handoff 37d36de. Stage 06 alone authorized.

## Stage 05 · Approved

- R1 PASS · Approval and Three.js 0.187.0 in 1cd067d. Revisited the lower display at 0 and 10.5 seconds and the existing analysis. The study follows the garden with one edge-aligned heading and a wide architectural silhouette.
- R2 PASS · f54feca introduced the conceptual pavilion and build-time WebP still. Inspected rest states before physics. Reframed clipped steps, weighted slab edges and screens, shaded glazing. Fixed perspective preserves the facade during strokes. No claim of a scan.
- R3 PASS · b28cfc7 adds the WebGL 2 fluid field, projected forces and spring recovery. Nine half-float framebuffers complete on Metal. Linear half-float fields and nearest particle data. Narrowed the wake and corrected a clear-alpha flash. 600 px strokes in 190, 198 (reverse) and 1500 ms produced distinct wakes. Entry and 2.2 s recovery PNGs matched rest exactly. Stationary input produced no extra draws.
- R4 PASS · Production headless Chromium 160.0.8195.19 on Apple M4 via ANGLE Metal, 1440×940 DPR 1, 2160×1080 buffer. 480 point draws over 7.983 s of continuous strokes, 60.0 draws/s, median interval 16.7 ms and p95 16.9 ms. Submission timing only. Injected 50/16 ms intervals verified 65,536 → 16,384 → 65,536 points. Verified resize, repeated React unmount, idle/offscreen stop, context loss and restoration, unsupported WebGL, incomplete target, reduced motion and JS-off still. Tracked release of scene textures, targets, buffers and programs plus context loss for Three.js internal resources. No GPU memory measurement. Mobile touch and native vertical scroll tested in emulation only.
- R5 PASS · b6b28fd adds tests. `pnpm check` passed formatting, lint, type generation, TypeScript, 9 unit tests, production build and 38 Chromium tests. Aligned desktop and mobile cover and explorer PNGs matched stage 04. Gallery differences limited to 330 desktop and 246 mobile thumbnail-area pixels, no layout change. Previous sections unchanged. No stage blocker.

Local evidence in `artifacts/qa/05/` includes `rest1440.png`, `framed1440.png`, `final1440.png`, `mobile.png`, `touch.png`, `unsupported.png`, `reduced.png`, `pavilion.mp4`, `motion.png` (slow, fast, reverse), `motion.log`, `diffs.log`, `runtime.log`, `mobile.log`, `compare.log` and `verified.log`.

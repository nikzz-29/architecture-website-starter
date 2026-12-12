# Stage 05 · In progress

User approved stages 00–04, including omission of the map, floor plans and technical comparison. Preserve the Forma cover and four-residence explorer. Stage 05 alone authorized.

## Stage 04 · Approved

- R1 PASS · Compared the lower display at 10.5 and 21–24.5 seconds with the supplied photographs. Recorded approval and prepared six full WebPs and six thumbnails (d19363b). Both media scripts passed and all nine exterior output hashes were unchanged.
- R2 PASS · 8a95ec3 adds an independent interior collection with separate selection state, compact thumbnails, keyboard navigation, full-frame viewing, retry and static links. No verified room-to-house associations. Refined the pendant crop and caption contrast.
- R3 PASS · Reframed house-02 around the path and shrubs, moving mobile text above them. The 825 px source limits wide-screen sharpness. Credits identify the collection, cover adaptation and visible mark. Individual photographers remain unverified. Back to top tested.
- R4 PASS · `pnpm check` passed formatting, lint, type generation, TypeScript, 5 unit tests, production build and 32 Chromium tests after correcting ambiguous selectors and resize test framing. Verified delayed and failed loads, selection independence, touch, focus, reduced motion and JS-off links. Sampled opacity during selection. Mobile emulation only.
- R5 PASS · Inspected desktop and mobile renders including all six selections. Actual cover and initial explorer PNGs matched stages 01 and 02 byte for byte at 1440×900 and 390×844. Local evidence under `artifacts/qa/04/` includes `frames.jpg`, `encoded.jpg`, `initial-*.png`, `final-all*.jpg`, `final-*-end.png`, `full-*.png`, `retry-*.png`, `compare.log`, `runtime.log` and `final-check.log`. No stage blocker.

# 09C · Archived board photography audit

This audit predates the licensed replacements. See [current progress](PROGRESS.md) and [the media manifest](assets-manifest.json) for the active collection.

Stage 09C remains unapproved. No change to layout, photo positions, filters, control behavior, pin travel or motion timings.

## File and browser trace

All paths in the first column are relative to `assets/originals/interiors/`. The prior runtime used `/media/interior-N.webp` (Sharp WebP quality 91). The corrected runtime uses `/media/interior-N.jpg`. The latter files are byte-for-byte copies of the originals. All six supplied files are 4:2:0 JPEGs. Their original encoder settings are unknown. No larger authorized versions were found. Saved HTML and cache resources are excluded.

| File           | JPEG size |  Bytes | Old WebP size |  Bytes | New currentSrc dimensions | Cover position | Limiting detail                          |
| -------------- | --------- | -----: | ------------- | -----: | ------------------------- | -------------- | ---------------------------------------- |
| interior-1.jpg | 736×1104  | 111521 | 736×1104      | 138554 | 736×1104                  | 50% 53%        | Stair rods and treads                    |
| interior-2.jpg | 736×1104  | 100002 | 736×1104      | 134430 | 736×1104                  | 50% 30%        | Handrail, bulbs and wall texture         |
| interior-3.jpg | 564×846   |  74024 | 564×846       |  85134 | 564×846                   | 50% 43%        | Most enlargement, wood grain and shelves |
| interior-4.jpg | 736×883   | 109554 | 736×883       |  74064 | 736×883                   | 50% 52%        | Cabinet edges and worktop                |
| interior-5.jpg | 800×1200  | 101187 | 800×1200      | 122104 | 800×1200                  | 50% 46%        | Upholstery and low-light details         |
| interior-6.jpg | 736×736   |  60127 | 736×736       |  70638 | 736×736                   | 50% 51%        | Counter edges, stools and lighting       |

The dominant loss is enlargement. Before and after, Next Image uses fill and unoptimized with no primary sizes or srcset. Chromium loaded the full intrinsic size at both DPRs. Smaller primary variants would discard information, and larger ones would invent samples. The previous lossy encode added a second, smaller loss. Native detail crops show only a modest change at full bleed. The settled viewer preserves more of the source framing.

## Render geometry

The main cover fills 1440×900 or 1920×1080 CSS px, targeting 2880×1800 or 3840×2160 physical px at DPR 2. Source pixels contributing to the viewport are estimated before masks or edge translations. For a width-driven cover the crop is source width by source width × viewport height / viewport width. Divide both by the additional zoom. Values below are rounded and ordered by increasing viewport size.

| Files | Cover source crop | At 1.12× entry    | Physical px per source px at 1.12× and DPR 2 | Settled contain width in CSS px | Viewer opening scale |
| ----- | ----------------- | ----------------- | -------------------------------------------- | ------------------------------- | -------------------- |
| 1, 2  | 736×460 / 736×414 | 657×411 / 657×370 | 4.38 / 5.84                                  | 600 / 720                       | 2.40 / 2.67          |
| 3     | 564×353 / 564×317 | 504×315 / 504×283 | 5.72 / 7.63                                  | 600 / 720                       | 2.40 / 2.67          |
| 4     | 736×460 / 736×414 | 657×411 / 657×370 | 4.38 / 5.84                                  | 750 / 900                       | 1.92 / 2.13          |
| 5     | 800×500 / 800×450 | 714×446 / 714×402 | 4.03 / 5.38                                  | 600 / 720                       | 2.40 / 2.67          |
| 6     | 736×460 / 736×414 | 657×411 / 657×370 | 4.38 / 5.84                                  | 900 / 1080                      | 1.60 / 1.78          |

The large viewer transform maps the contained photograph back to its cover framing at time zero. It does not multiply the cover zoom again. Viewer height settles to 900 or 1080 CSS px. The desktop entry reaches 1.12× at the viewport boundary and relaxes to 1×. The outgoing mask scales to 1.055×, ribbon hover to 1.055× and pointer pan adds up to 3.6% scale while moving. No blur filter on the photograph, canvas, shader texture or GPU image downsampling path was found in the gallery. The blur is behind controls. The shade affects perceived brightness.

All six need higher-resolution versions of the same photos for full-width desktop detail. For a 1920px viewport, allow at least 2151 native pixels across at DPR 1 or 4301 at DPR 2 for the 1.12× entry alone, preserving each source aspect ratio. Allow extra headroom for pointer motion. No synthetic enlargement or sharpening.

## Preparation and evidence

Run `pnpm media:interiors` with the authorized originals present. Only the six small controls use responsive WebP files (144×192 and 288×384, quality 92, smart subsampling from the JPEG, previously 144×192 at quality 84). The ribbon starts preparing full JPEGs earlier during approach and no longer layers a small preview underneath. The selected frame stays in place until the requested image loads through Next Image's decode-aware callback. Crop, previous layer, main image, ribbon, dialog and direct links share the JPEG URL. Images and QA remain local.

See `artifacts/qa/09C-quality/comparison.html` for paired device-pixel PNGs and unscaled details. Each row corresponds to one file in filename order. Captures used Chromium at DPR 1 and 2, identical 20% pin positions and the viewer opening frozen at time zero and then settled. The separate zoom sheets hold the real entry transform at the visible 20% position for inspection because the maximum naturally occurs at the viewport boundary. This inspection pose is not an ordinary scrolling frame. The JSON files preserve currentSrc, object fit, bounds, scroll offset, transforms and requests. See `geometry.log`, `zoom.log` and `finalperf.log`.

The first performance probe found a stale WebP request on the atlas link into Interiors. Only its URL changed after the main comparisons. The final DPR 2 tests reject that legacy request. On the final build two 1440×900 DPR 1 sweeps of 25 wheel steps each way (120px every 125ms) recorded 606,769 encoded interior image bytes per run including thumbnails, previously 656,850. The last ribbon image response ended 609 and 625ms before crossing the nominal reveal threshold, previously 110 and 94ms. This is response timing on localhost, not a network or decode guarantee. Each pass returned to the starting scroll offset. Ribbon travel was 611.91 CSS px. Sampled p95 frame intervals were 16.7–16.8ms before and after.

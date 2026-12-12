# Art direction and visual system

Read `docs/VISION.md` for the overall story. This is a starting system, not a fixed visual template. Calibrate it against the real media and approved hero. Record user-approved changes here so future scenes inherit the same language.

## Composition

Use the full viewport width; avoid a single narrow centered wrapper. Start with a fluid 12-column desktop grid, gutters around `clamp(16px, 3vw, 64px)`, 16–24px gaps at 1440px. Use edge-aligned text, scale contrast, purposeful overlaps, and varying image proportions. Reserve absolute positioning for genuinely layered elements, not the entire layout. Let content flow on short screens and at zoom; full-height scenes are optional and use stable viewport units with fallbacks. At 1440×900, 1920×1080 and 390×844, the focal point and primary action must remain apparent. Wide compositions should not just magnify the desktop template.

Visual density comes from relevant images, clear hierarchy and real content. A quiet area that frames a building or makes text readable is valuable; an arbitrary empty band is not. Keep one dominant gesture per scene, secondary information and compact controls only where helpful. Do not force multiple headings, floating badges or panels onto every screen. Avoid card-grid repetition, generic centered CTA blocks, decorative coordinates, meaningless indexes and pseudo-technical graphics.

## Color, type, surfaces

Starting palette: graphite #101112, panel #181A1B, off-white #F1EFE9, muted #A6A7A3, warm accent #E87550, hairline rgba(255,255,255,.14). Adjust to actual media and accessible contrast. Use light or warm editorial surfaces when they improve the sequence; do not make every section uniformly dark. No blanket heavy black overlay: protect only text regions with local scrims. Preserve photo tones, highlight detail and shadow information.

Choose one licensed, contemporary sans with real light/regular/medium weights (roughly 300–500). Manrope or another suitable family is an option, not a mandated font. Prefer locally served WOFF2. An optional mono style is for meaningful technical labels only. Use fluid sizing, carefully tuned line heights and spacing. Hero display can occupy most of the width, section display roughly 48–100px at desktop, body 15–18px and interface 13–15px as starting ranges. Do not shrink essential text to micro-label sizes. Use one dominant display heading, not two competing ones. Maintain semantic heading structure even when decorative lettering is aria-hidden.

Glass is a selective material, primarily the navigation or a context panel over imagery: thin edge, restrained blur and tint, reliable contrast and an opaque fallback. Avoid generic pill overload, thick outlines, fake glass glows, gradients everywhere or a bright rectangular CTA that dominates a photograph. Make controls distinguishable and comfortably operable with keyboard and touch.

## Images and motion

Use sharp, proportional crops and actual focal points; no stretching or claiming native 4K from smaller originals. Keep masks perfectly registered to their source images at every breakpoint. Do not distort building geometry to demonstrate a shader. Motion guides attention, reveals depth or preserves continuity between states. Static content must still look excellent. Use local, smooth transitions rather than animated everything; ordinary UI feedback ~150–300ms, text reveal ~450–850ms, larger scene transitions ~700–1200ms as tuning baselines. Do not invent timing measurements from the reference.

## Visual review

Before committing a scene, inspect actual settled renders and relevant interactions, compare against specific reference principles, and fix observable weaknesses. Ask what every UI item does and why it belongs there. Remove it if it cannot be explained. Record only durable approved system decisions; do not fill this file with screenshots or task logs.

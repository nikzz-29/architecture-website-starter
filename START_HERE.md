# Start here — modular architecture website workflow

This pack contains instructions only, to be merged into the existing clean project root. It does not contain a frontend, images or original technical references. Preserve your existing `assets/` and `references/` folders. This workflow replaces `MASTER_PROMPT_V3.md`, the old `START_HERE.md`, `LAUNCH_PROMPT.md` and `DESIGN_REWORK.md`. Archive obsolete prompts outside the workspace (or remove them yourself if no longer needed) so they cannot compete with the current instructions. Do not delete user media. Keep the original `axon.txt` and `embers-foundry.txt` unchanged. The old `references/review/` is not needed.

```text
architecture-website/
  AGENTS.md
  START_HERE.md
  docs/
    VISION.md
    DESIGN_SYSTEM.md
    ARCHITECTURE.md
    PROGRESS.md
  tasks/
    00_FOUNDATION.md
    01_HERO.md
    02_EXPLORER.md
    03_MAP.md
    04_GALLERY.md
    05_WEBGL.md
    06_TRANSITIONS.md
    07_POLISH.md
  references/
    architecture/
      reference.mp4
      contact-sheet.jpg
    technical/
      axon.txt
      embers-foundry.txt
  assets/originals/
    exteriors/hero.png
    exteriors/         (other supplied exterior photos)
    interiors/         (supplied interior photos)
    plans/             (optional)
    MEDIA_SOURCES.csv
  .gitignore           (preserve or establish safe rules)
```

The primary hero is mandatory. Reference MP4 and contact sheet are for analysis only. Non-hero images must follow the approved Pinterest/source rule. Owner-confirmed permissions are recorded in the existing CSV; do not invent license details. Production video and dedicated detail photography are intentionally excluded.

Open the root in Codex. Use `LAUNCH_PROMPT.md` for the first stage only. After each stage, inspect the real site/screenshots and either request focused corrections or explicitly approve the stage. To continue, send the appropriate command from `STAGE_COMMANDS.md`. Do not send all prompts together. A fresh chat/session after each approved stage can reduce accumulated context; `AGENTS.md`, progress and the active task carry necessary continuity. Keep the same repository and files. If Codex does not load AGENTS automatically, the commands explicitly tell it to read the file. Do not reuse the old giant prompt.

---
name: beinno-design-system
description: "Use when doing UI work in a Beinno app. Follow its DESIGN.md."
---

# Beinno Design System

Every Beinno app has its own design system, written down in that app's
DESIGN.md and taken from the app's current code. This skill makes any UI change
follow that file. It does not set up a shared visual style across the family:
each app keeps its own look. The only shared rules are the Beinno basics below.

## When to use

- Any change a user can see: pages, components, styles, themes, icons, copy
  layout, email/HTML templates, charts, marketing pages inside an app repo.
- Reviewing a PR that touches UI files (`*.tsx`, `*.jsx`, `*.vue`, `*.svelte`,
  `*.css`, `*.scss`, `tailwind.config.*`, theme/token files).
- Writing or reviewing a project's DESIGN.md (see
  references/design-md-review.md).
- Not for: backend-only changes, or creating a new brand. A redesign needs its
  own approved brief, and the DESIGN.md is updated before the code.

## Step 0: find the DESIGN.md

1. Look in the project index below for the path.
2. If it is not listed, look for `DESIGN.md` at the repo root, then in `docs/`.
3. Read the whole file before editing any UI code: YAML tokens, component rules,
   Do's and Don'ts, HARD RULES.
4. No DESIGN.md yet: do not invent tokens. Copy the nearest existing component
   and the token/theme files already in the repo
   (`tailwind.config.*`, `globals.css` / `:root` CSS variables, `theme.ts`),
   and tell the project brain that the file is missing.

## Rules

- Follow the project's DESIGN.md over this skill, your own taste and any
  generic style guide. If they conflict, DESIGN.md wins.
- Reuse existing components (`components/ui/*`, the shared design-system
  package) before you write a new one. Look for the pattern with
  `search_files` first; a second Button, Modal or Toast is a bug.
- Use named tokens only: Tailwind theme classes (`bg-primary`, `text-muted-foreground`),
  CSS variables (`var(--primary)`), or theme keys. Use them exactly as the
  DESIGN.md names them.
- Never add a raw colour (`#3b82f6`, `rgb(...)`, `hsl(...)`, Tailwind arbitrary
  values like `bg-[#123456]`) outside the token files.
- Never add a font family, font file or `@import` of a web font that is not in
  DESIGN.md.
- Never add one-off spacing, radius, shadow or z-index values
  (`p-[13px]`, `rounded-[7px]`, `z-[9999]`). Use the scale. If the scale
  really lacks a step, add a token to the theme and to DESIGN.md in the same PR.
- Keep text contrast at WCAG AA: 4.5:1 for body text, 3:1 for text 24px and up
  (or 18.66px bold) and for UI parts such as borders, focus rings and icons. Check
  both light and dark themes.
- Support dark mode wherever the app has it. Use the theme's semantic tokens,
  because hard-coded `bg-white`/`text-black` breaks the other theme.
- Support Arabic RTL wherever the app ships Arabic: use logical properties
  (`ms-*`/`me-*`, `ps-*`/`pe-*`, `start-*`/`end-*`, `text-start`,
  `margin-inline-start`) instead of `ml-*`/`mr-*`/`left`/`right`. Mirror
  direction icons (arrows, chevrons, back). Do not mirror logos, media controls,
  numbers or code.
- Keep every interactive element usable by keyboard. It needs a visible focus
  ring, a hit target of at least 24x24px (44x44px on touch-first screens), a
  label on icon-only buttons (`aria-label`), and a label tied to each form field.
- Design every data view for loading, empty, error and success states.
- Respect `prefers-reduced-motion`. Use only the motion durations and easing
  named in DESIGN.md.
- When code and DESIGN.md disagree and the change you are making doesn't need
  to settle it, do not fix it in your PR. Report it so beinno-plane can file a
  Plane ticket. Small fixes over time, no big rewrites.
- `AGENTS.md`/`CLAUDE.md` are protected agent-instruction files: in headless
  runs (kanban workers) the write is refused without user approval. Do not
  route around the guard: leave the edit for an interactive pass and track it
  as a blocked follow-up card.

## Shared Beinno basics

These hold in every app. App-level DESIGN.md adds to them and never
contradicts them.

Logo
- Use only the official logo files in the repo (the path in that app's
  DESIGN.md, usually `public/` or `assets/`). Never redraw, retype or AI-generate
  the logo.
- Do not stretch, crop, rotate, recolour, outline or add effects to the logo.
  Scale it in proportion only.
- Give it clear space on every side at least equal to the height of its mark or
  first letter. Do not put it on busy images or on backgrounds below 3:1 contrast.
- Use the light/dark variant that matches the theme. If there is only one
  variant and it fails contrast, ask the project brain. Do not recolour it.
- The logo does not mirror in RTL.

Promo videos and marketing assets
- Ship every promo video in two language versions: English and Egyptian Arabic
  (Egyptian colloquial, not Modern Standard Arabic).
- Set all Arabic text on screen (captions, titles, lower thirds, CTA) right to
  left, right-aligned, in a font that shapes Arabic correctly. Check for broken
  letter joins and reversed word order in the rendered frames.
- Use only product claims, UI and screenshots that are real. Show real
  screenshots of the app; do not use AI-generated imitations of the UI.
- Hand promo work to beinno-video through the family video-handoff flow.

## Workflow for a UI change

1. Read DESIGN.md (Step 0) and the component you are changing plus its nearest
   siblings.
2. Build with existing components and named tokens only.
3. Self-check the diff for raw values. Run a grep before you commit:

   ```bash
   git diff --cached -U0 -- '*.tsx' '*.jsx' '*.ts' '*.css' '*.scss' '*.vue' '*.svelte' \
     | grep -E '^\+' | grep -nE '#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(|\[(#|[0-9]+px)|font-family|z-\[' \
     || echo "no raw values"
   ```

   Every match must be inside a token/theme file or have a reason in the PR.
   Also run the project's lint guard if it has one.
4. Run the app and take screenshots of the changed screens, using the browser
   tool and `capture_screenshot()`. Take at least: desktop and mobile width,
   light and dark (if supported), LTR and Arabic RTL (if supported), plus
   empty/error state where there is one.
5. Compare the screenshots against DESIGN.md with `vision_analyze`: tokens,
   spacing rhythm, type scale, component rules, contrast, RTL mirroring. Fix
   what is off before you go on.
6. Report: the screens checked, screenshot paths, contrast results, and any
   code vs. spec mismatches you found but did not fix (these go to Plane).

UI work is not done until step 5 has passed on real screenshots. "Looks right
in the code" does not count.

## Counter-examples

Vague: "Use the brand colours and keep it consistent."
Actionable: "Use `bg-primary text-primary-foreground` from
`tailwind.config.ts`; no `bg-[#2563eb]`."

Vague: "Make sure it works in Arabic."
Actionable: "Replace `ml-2` with `ms-2`, mirror the back chevron with
`rtl:rotate-180`, screenshot `/ar/settings` and confirm it is right-aligned."

Vague: "Checked accessibility."
Actionable: "Muted text `--muted-foreground` on `--background` measures 4.8:1
in light mode and 5.1:1 in dark mode; icon button has `aria-label=\"Close\"`."

## Project index

Each project brain records its DESIGN.md path here once it is committed.
`pending` means there is no reviewed DESIGN.md yet: follow Step 0, item 4.

| Project | DESIGN.md path | Status |
|---|---|---|
| model-compass | /home/hazemhagrass/workspace/beinno/model-compass/DESIGN.md (repo root, branch design-system/design-md) | reviewed |
| beinno-launchpad | /home/hazemhagrass/workspace/beinno/be-inno-showcase/DESIGN.md (repo root), branch develop @ 2277a0b | in review (fixes pending) |
| ahwa | /home/hazemhagrass/workspace/nextjs/ahwa-30c22efa/DESIGN.md (repo root, on PR #2773, not yet merged to develop) | in review |
| nowinv | pending | wave 2 |
| llm-telemetry (+ Hive) | pending | wave 2 |
| ai-compute | `/home/hazemhagrass/workspace/beinno/ai-computer/apps/ai-model-router/DESIGN.md` (app-level, not repo root; merged to main @ 0ddc4f3, 2026-11-29) | merged |
| unraid-contributions | /home/hazemhagrass/workspace/unraid-vitals/DESIGN.md (repo root, on branch docs/design-system, PR #126, not yet merged) | in review (designer PASS, awaiting Hazem merge) |
| recipe-finder | /home/hazemhagrass/workspace/beinno/recipe-finder/DESIGN.md (branch docs/design-md, PR #16, not yet merged to develop) | reviewed, PR open |
| intelli-draft | /home/hazemhagrass/workspace/beinno/IntelliDraft/DESIGN.md (repo root, branch feat/design-tokens, PR #29 @ 028daa8c0ff27be1b36a5e2ec78e7194f0d45dc7, not yet merged) | in review (PR #29) |
| deal-pulse | pending | wave 2 |
| horus | `BeinnoLLC/horus` `docs/design/DESIGN.md` | in review, PR 8 (branch `docs/design-md-token-spec`) |

Enter each path as an absolute repo path plus its location in the repo
(for example `<repo>/DESIGN.md`), along with the branch or commit where it landed.

## References

- references/design-md-review.md: open when writing or reviewing a project's
  DESIGN.md (format, required sections, how to check it against the code,
  the lint command). Input is always the project brain's code audit at
  `docs/design-audit.md`. If the repo already has a DESIGN.md, verify and
  update it against the audit; never rewrite it from scratch.

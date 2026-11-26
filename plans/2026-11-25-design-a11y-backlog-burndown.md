---
id: 2026-11-25-design-a11y-backlog-burndown
title: Land PR #206, then burn down the remaining DESIGN.md mismatch tickets (AICOMPUTE-21..34) in small PRs, with an automated a11y check in e2e so the fixes stay fixed
project: ai-compute (/home/hazemhagrass/workspace/beinno/ai-computer)
status: awaiting-acceptance
created: 2026-11-25
tickets: []
---
# Land #206, burn down the design a11y backlog, guard it with axe

## Context (evidence from tonight's analysis)
- `main` = `origin/main` = `da5d79d` (merge of PR #205, 2026-11-22 08:20 EET). No commit on
  `main` since the 11-24 plan.
- **Sweep result:** `plans/` holds 2 earlier plans (2026-11-21, 2026-11-24). Both are still
  `awaiting-acceptance`, so no tickets were created tonight.
- **Work done since the 11-24 plan, through day-time approvals (Hazem via Donna, 2026-11-25):**
  - Kanban `t_3a5e44d8` (beinno-plane, done 00:25): AICOMPUTE-2/4/6/7/14/17/20 moved from
    In Review to Done, each with a merge-SHA comment. AICOMPUTE-18 got the upstream-block comment.
    Plane read-back: 40 items, 17 Done, 23 Backlog, 0 In Review. This covers 11-24 Proposal 1 and
    most of Proposal 8.
  - **PR #206 opened** (`fix/AICOMPUTE-24-design-a11y-quick-fixes`, head `08d68b7`, 10 files,
    +149/-33): fixes AICOMPUTE-24 (M4), -27 (M7), -28 (M8), -29 (M9). CI green on run
    45501377928 (all 6 jobs + Sourcery). `mergeable=MERGEABLE`, `reviewDecision` empty.
  - Checkpoint `state/task-checkpoints/2026-11-25-design-a11y-quick-fixes.md` still has
    `[ ] qa`, `[ ] reviewer` and `[ ] Plane updates` open. The coder run
    (`20261124T222457Z-bbff608e7d84`, model `hy4-flash-free`) exited 0 but is `task_verified:
    false`.
- **Design backlog in Plane:** AICOMPUTE-21..33 map 1:1 to DESIGN.md mismatches M1..M13
  (`t_78b178ef`). AICOMPUTE-34 is the `#06070c` follow-up from the merge train. After #206,
  10 of these remain open.
- Kanban `ai-compute`: 68 cards, 67 done, 1 blocked (`t_0afb2cae`, the DESIGN.md pointer line,
  now 12 days old).
- Disk `/`: 96% used (828G of 915G, 41G free), up from 90% on 11-24.
- The local `.11` pool refused connections at 22:22 (`20261124T222232Z-297adea4a583`:
  "No usable model for local/coder") but answered `/api/tags` tonight.
- Limits: this brain has no Plane tool. Plane state comes from beinno-plane card results, not a
  live query. All counts below are `grep` on `main` (`apps/ai-model-router/src`, `*.tsx`).

## Findings
1. **PR #206 is green but has no QA or review yet.** It is the first PR of the design backlog and
   it touches every panel (all 14 `outline-none` removed, global focus ring, new `--fg-dim`).
   Until it merges, every other design PR conflicts with it. (evidence: `gh pr view 206`,
   checkpoint checklist above)
2. **M1/AICOMPUTE-21 and AICOMPUTE-34 are the same work.** Both are the `#06070c` to
   `--on-accent` migration. `#06070c` still appears **34** times in `.tsx` (DESIGN.md:568 counted
   33). Two open tickets for one change will drift. (evidence: `grep -rn 06070c src --include=*.tsx`)
3. **M2/AICOMPUTE-22 (light-OS bug) is still fully present.** 36 `dark:` variants remain, 10 in
   `ComparePanel.tsx` and 12 in `PlaygroundPanel.tsx`. Tailwind v4 `dark:` follows the OS
   setting, so on a light OS those panels render white fields on the dark page. This is a
   visible bug, not polish. (evidence: DESIGN.md:569, `grep -c 'dark:'`)
4. **M11/AICOMPUTE-31 (a11y semantics) is the biggest remaining gap.**
   - 0 `role="tab"`/`tablist`: AppShell tabs are plain buttons (`AppShell.tsx:81`).
   - The Logs event dialog (`LogsPanel.tsx:266-273`) has no `role="dialog"`, no `aria-modal`,
     no Escape handler (0 `Escape` in `src`), and no focus trap.
   - Only one live region in the app (`HermesPanel.tsx:1755-1756`). Toasts elsewhere are silent
     to screen readers.
   - `aria-label` is up to 19 (DESIGN.md said 3), so some of this is already done.
5. **Nothing keeps a11y fixed after it lands.** The 7 Playwright specs (`e2e/01..07`) check
   flows only, `package.json` has no `@axe-core/playwright`, and Playwright only takes screenshots
   on failure (`playwright.config` line 23). PR #206's 4 vitest tests check CSS text, not the
   rendered page. A later PR could bring `outline-none` back and CI would still pass.
6. **M6/AICOMPUTE-26: 90 raw pixel font sizes** (63 × `text-[11px]`, 26 × `text-[10px]`,
   1 × `text-[9px]`), up from the 77 DESIGN.md counted. `pnpm lint:design` ratchets hex and
   off-palette colours but not font sizes, so this number grows unchecked.
7. **M10/AICOMPUTE-30 and M13/AICOMPUTE-33 are dead tokens.** The `@theme inline` names
   (`bg-panel`, `text-dim`, `accent2`...) have 0 uses, and `--bg-soft` has 0 uses outside
   `globals.css`. These are small deletions that end the two-naming-systems confusion.
8. **M5/AICOMPUTE-25 (no shared primitives) is structural.** 95 `<button>` elements and no
   Button, Input, Dialog or Toast export in `ui.tsx` (exports: Card, Stat, Empty, Donut, BarList,
   AreaChart, HourHistogram, ContextGauge). Items 2-4 above are cheaper and safer after a
   `Button` and `Dialog` primitive exist.
9. **M12/AICOMPUTE-32 (screenshot verification) was never done.** DESIGN.md:579 still says
   "app not running". The e2e stack (`e2e/start-fresh.sh` + `mock-provider.mjs`) can now boot the
   app, so the blocker is gone.
10. **Still open from 11-24 (unchanged tonight):** no auth-guard invariant test (no `*.test.ts`
    references `route.ts`); `middleware.ts` deprecation; `source-map-js` advisory; GitHub-Issues
    tooling in `scripts/`; untracked `plans/` and `AICOMPUTE-ticket-report.md`. These stay in the
    11-24 plan and are not repeated here.

## Proposals (ranked by impact/effort)
1. **Finish PR #206.** Impact H, effort S.
   - QA on head `08d68b7`: gates plus a manual keyboard pass (Tab through Hermes, Router, Logs)
     and a reduced-motion check. Then one reviewer for this PR alone, with a verdict on the
     exact head SHA. No web browsing in the reviewer brief; verdict by minute 30.
   - Hazem approves the merge. beinno-plane moves AICOMPUTE-24/27/28/29 to Done with the merge
     SHA.
2. **Add an axe check to the e2e job.** Impact H, effort S.
   - Add `@axe-core/playwright` and one spec that logs in and runs axe on each main tab and the
     Logs dialog. Fail on `serious`/`critical`. Start with today's violations as a baseline list,
     so CI goes red only on new ones (same ratchet idea as `lint:design`).
   - Land it right after #206, so every later design PR shows its a11y delta.
3. **Merge AICOMPUTE-21 and AICOMPUTE-34 into one ticket and do the `--on-accent` migration.**
   Impact M, effort S.
   - beinno-plane closes one as duplicate of the other. Then one PR: add `--on-accent`, replace
     all 34 uses, lower `HEX_BASELINE` to match, and reword the DESIGN.md prose that causes the
     Tailwind CSS warning (11-24 Finding 11).
4. **Add `Button` and `Dialog` primitives to `ui.tsx` (AICOMPUTE-25, first slice).** Impact M,
   effort M.
   - `Dialog` gets `role="dialog"`, `aria-modal`, Escape to close, focus trap and focus return.
     Move the Logs dialog onto it first. This closes the dialog half of AICOMPUTE-31.
   - `Button` covers the primary/ghost/danger variants. Migrate one panel per PR, not all 95
     buttons at once.
5. **Fix the light-OS bug (AICOMPUTE-22).** Impact M, effort M.
   - Restyle ComparePanel and PlaygroundPanel with tokens and drop their 22 `dark:` variants,
     then the remaining 14. Add a `--scrim` token for `bg-black/70`.
   - Verify with Playwright `colorScheme: 'light'` screenshots before and after.
6. **Tabs and live regions (rest of AICOMPUTE-31).** Impact M, effort S.
   - `role="tablist"`/`tab`/`aria-selected` and arrow-key navigation on AppShell tabs; a shared
     `aria-live="polite"` toast region. The axe spec from item 2 confirms them.
7. **Delete dead tokens (AICOMPUTE-30, -33).** Impact L, effort S. One chores PR: remove the
   unused `@theme inline` names and `--bg-soft`, and record `var()` as the house style in
   DESIGN.md. Note: PR #206 quotes contrast on `bg-soft`, so check it before deleting.
8. **Font-size tokens plus a ratchet (AICOMPUTE-26).** Impact L, effort M. Add named text tokens,
   move 9px/10px to the 11px minimum, and extend `lint:design` to count raw `text-[Npx]` with a
   baseline of 90 that only goes down.
9. **Screenshot pass (AICOMPUTE-32).** Impact L, effort S. After items 1-6, beinno-designer runs
   the e2e stack and captures Hermes, Router, Analytics, Logs dialog and Compare at 1280px and
   390px, then updates DESIGN.md's mismatch table to match.

## Risks & non-goals
- **Risks**
  - #206 changes `--fg-dim` and focus styling globally. Review it against every panel, not just
    the diff.
  - The axe baseline must list violations by rule and selector, not by count, or a fix in one
    place hides a regression elsewhere.
  - Disk is at 96%. Use the main checkout only, one design PR at a time, no extra worktrees
    (standing rule). `node_modules` plus Playwright browsers may need cleanup first; ask before
    deleting anything.
  - Worker cap: 4 shared root Pi workers and an exclusive checkout lock. One reviewer per PR.
  - The `#206` coder ran on a free model; its claims are unverified until QA checks them.
- **Non-goals**
  - No visual redesign and no new colours beyond `--on-accent`, `--scrim` and text-size tokens.
  - No light theme (only stop the OS setting from breaking the dark one).
  - No migration of all 95 buttons in one PR.
  - Nothing from the 11-24 plan is duplicated here; that plan still waits on its own decision.
  - No GitHub issues. No merge without Hazem. The nightly cycle pushes nothing.

## Acceptance criteria
- [ ] PR #206 has a QA report and a reviewer verdict on its merged head SHA, is merged, and
      AICOMPUTE-24/27/28/29 are Done in Plane with that merge SHA.
- [ ] The e2e CI job runs an axe spec over every main tab and the Logs dialog. A temporary
      re-added `outline-none` (or equivalent) makes it fail, recorded in the PR body.
- [ ] Plane has one ticket for the `--on-accent` migration (the other closed as duplicate), and
      `grep -rn 06070c apps/ai-model-router/src --include=*.tsx` returns 0.
- [ ] `ui.tsx` exports `Dialog` and `Button`; the Logs dialog closes on Escape, traps focus and
      has `role="dialog"` + `aria-modal="true"`.
- [ ] `grep -rno 'dark:' apps/ai-model-router/src --include=*.tsx | wc -l` returns 0, and a
      Playwright `colorScheme: 'light'` screenshot of Compare and Playground shows the dark theme.
- [ ] AppShell tabs expose `role="tab"` and `aria-selected`; axe reports no serious/critical
      violations on any main tab.
- [ ] `lint:design` fails when raw `text-[Npx]` uses exceed their baseline, and the baseline is
      below 90.
- [ ] DESIGN.md's mismatch table matches a fresh 1280px/390px screenshot pass (M12 closed).

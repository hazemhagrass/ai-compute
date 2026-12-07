---
id: 2026-11-21-pr-queue-and-tracker-truth
title: Drain the 9-PR review queue, make the trackers tell the truth, and lock in the auth guard with a test
project: ai-compute (/home/hazemhagrass/workspace/beinno/ai-computer)
status: awaiting-acceptance
created: 2026-11-21
tickets: []
---
# Drain the PR queue, fix tracker drift, lock in the auth guard

## Context (evidence from tonight's analysis)
- `main` is at `c8cc398` (merge of PR #196, 2026-11-19 08:13 EET), in sync with `origin/main`.
  The last batch merged five PRs (#190, #191, #192, #195, #196) on 2026-11-19. CI on `main`
  is green (run 44470662627).
- Nothing has merged since. **9 PRs are open**, all targeting `main`, none with a review
  decision recorded on GitHub (`gh pr view <n> --json reviewDecision` is empty for every one):
  | PR | Ticket | Opened | CI |
  |---|---|---|---|
  | #202 | AICOMPUTE-6 scheduled backups | 11-17 | green |
  | #200 | AICOMPUTE-4 security headers | 11-14 | green |
  | #199 | AICOMPUTE-2 login rate limit | 11-14 | green |
  | #198 | AICOMPUTE-18 TypeScript 7.0.2 | 11-14 | **red** |
  | #197 | AICOMPUTE-8 Playwright smoke | 11-14 | green (incl. e2e) |
  | #194 | AICOMPUTE-7 pricing freshness | 11-14 | green |
  | #193 | DESIGN.md + token lint guard | 11-13 | green |
  | #189 | AICOMPUTE-17 ESLint 10 | 11-11 | green |
  | #188 | docker-troubleshooting skill doc | 11-11 | green |
- GitHub reports `mergeable=UNKNOWN` for all nine: their green checks predate the 11-19 merges,
  so none has been tested against the current `main`.
- The ai-compute kanban board has two blocked cards and no active work (`hermes kanban --board ai-compute list`).
- The disk at `/` is 90% full (`df -h /home`: 781G of 915G used).

## Findings
1. **The review queue is the bottleneck, not implementation.** Seven Phase-8 tickets have code
   waiting in PRs (table above). Their CI results are 4 to 10 days old and predate the 11-19
   merges. The automated reviewer is also unavailable: Sourcery's comment on #202 (2026-11-17)
   says the 7-day review budget was used up.
2. **PR #198 cannot merge as it stands.** Its `ai-model-router` job fails with
   `Error: typescript-eslint does not support TS 7.0.` (run 43634961619). This is a block in an
   upstream tool, not in our code. #198 and #189 (ESLint 10) both edit the same lint toolchain,
   so they have to land in a set order.
3. **Two open PRs edit the same file.** `apps/ai-model-router/src/components/SettingsPanel.tsx`
   is changed by both #194 and #197 (`gh pr view --json files`), so whichever merges second
   will need a rebase.
4. **Plane does not match GitHub.** `AICOMPUTE-ticket-report.md` (generated 2026-11-18, left
   untracked in the main checkout) shows AICOMPUTE-8 as **Completed 2026-11-14 18:58**, but
   PR #197 is still open and unmerged.
5. **Two kanban cards have been stuck for days.**
   - `t_a0e62056` (beinno-plane, AICOMPUTE-6 final-review comment): blocked for 80h and
     flagged `stuck_in_blocked`. Its own block reason says it was superseded by `t_11612134`.
     It should be archived, not retried.
   - `t_0afb2cae` (beinno-git, PR #193): blocked since 2026-11-13. It needs Hazem to approve a
     pointer line in root `CLAUDE.md` and `apps/ai-model-router/CLAUDE.md`, which are protected
     files.
6. **The repo's tracker tooling still assumes GitHub Issues, which breaks the Plane-only rule.**
   - `docs/plans/README.md:7` says "Tickets live as GitHub issues", and
     `scripts/sync-plans.mjs:7` reads live issue state from `hazemhagrass/ai-compute` issues.
   - `.github/workflows/ci.yml` (job `plans in sync`, lines 81-101) runs that script on every
     push to `main`.
   - `scripts/create-skill-issues.sh` and `scripts/seed-issues.sh` call `gh issue create`.
   - Phase 8 (epic AICOMPUTE-1, all current work) is missing from the `PHASES` list in
     `sync-plans.mjs` (lines 13-25 stop at phase 7) and has no `docs/plans/phase-08-*.md`.
     The progress tables have not been updated since 2026-09-29.
7. **No test keeps the auth guard in place.** `src/middleware.ts:13` only checks that a session
   cookie exists; it does not check that the cookie is valid. Every handler calls
   `requireAuth()` itself. Tonight's count found 82 handler exports and 82 `requireAuth()` calls
   across 47 `route.ts` files (the only exception is `api/auth/route.ts`), so the app is correct
   today. But no test enforces this: a new route that forgets `requireAuth()` would be reachable
   with any made-up cookie value, and CI would stay green.
8. **Most route handlers have no tests.** Only 7 of 48 `src/app/api/**/route.ts` have
   route-level tests (models, playground, compare, hermes/presets, hermes/profiles,
   router-live, tiers). The other 41 are covered only through `src/lib/*` unit tests. That
   includes every mutating route under `providers/[id]/keys/**`, `budgets/**`, `import`,
   `retention` and `subscriptions/**`.
9. **AICOMPUTE-5 (bearer-token service auth) has not started.** The 2026-11-18 report puts it in
   the same unstarted state as the epic, and no branch or PR exists for it.
10. **Next.js 16 may have deprecated `src/middleware.ts` in favour of `proxy.ts`.** This needs to
    be confirmed from the `pnpm build` output before anyone acts on it. The app pins
    `next 16.4.5`.

## Proposals (ranked by impact/effort)
1. **Merge train batch 2 (low-risk PRs first).** Impact H, effort M. Seven tickets' worth of
   finished code is waiting, and the CI evidence gets older every day.
   - Rebase each PR on `c8cc398` and re-run the gates (typecheck, lint, test, build, plus e2e
     for #197).
   - Have one reviewer per 1-2 PRs give a verdict.
   - Order: #188, then #193 (once the CLAUDE.md pointer is approved), then #200, #199, #194,
     #202, #197. Rebase SettingsPanel conflicts in that order.
   - Merging still needs Hazem's per-batch approval.
2. **Clean up the tracker.** Impact H, effort S. These are small Plane fixes that stop
   reporting false status.
   - Move AICOMPUTE-8 back to In Review until #197 merges.
   - Archive the superseded kanban card `t_a0e62056`.
   - Decide `t_0afb2cae` (the CLAUDE.md pointer approval).
   - Delete or relocate the stray `AICOMPUTE-ticket-report.md`.
3. **Add an auth-guard invariant test.** Impact H, effort S.
   - A vitest test that globs `src/app/api/**/route.ts` and fails if any exported
     GET/POST/PUT/PATCH/DELETE handler outside `api/auth` does not call `requireAuth()`.
   - Add a behavioural check that a forged cookie gets a 401 from one representative route.
   - This closes a regression path to a silent auth bypass at almost no cost.
4. **Retire the GitHub-Issues tracker tooling.** Impact M, effort M.
   - Either point `sync-plans.mjs` at Plane (read-only, token from env) or freeze `docs/plans`
     as history and remove the `plans in sync` CI job.
   - Delete `create-skill-issues.sh` and `seed-issues.sh`.
   - Add Phase 8 to the trackers.
   - Rewrite `docs/plans/README.md` to say that Plane is the only ticket system.
5. **Sequence the toolchain upgrades.** Impact M, effort S.
   - Land #189 (ESLint 10) first.
   - Park #198 (TS 7) as blocked until typescript-eslint supports TS 7.0, and note that in
     AICOMPUTE-18.
   - Check the upstream support once a week instead of leaving #198 red.
6. **Add route-level tests for the mutating key and budget routes.** Impact M, effort M.
   - Start with `providers/[id]/keys/**` (activate, verify, delete), `budgets/[id]`, `import`
     and `retention`.
   - Cover: 401 without a session, 400 on schema-invalid input, and the happy path against a
     temp `AMR_DATA_DIR`.
7. **Start AICOMPUTE-5 (bearer-token service auth).** Impact M, effort M/L. This is the last
   unstarted Phase-8 ticket, and Proposal 3's invariant test should land first so the new auth
   path is covered from day one. Planner first, then coder → qa → reviewer.
8. **Check the `middleware` → `proxy` deprecation.** Impact L, effort S. Read the `pnpm build`
   warnings. If the deprecation is real, file one rename ticket and keep the guard test green
   across the rename.

## Risks & non-goals
- **Risks**
  - Rebasing several PRs onto a moved `main` can cause semantic conflicts that CI does not
    catch. Every rebased PR needs a reviewer verdict on its new head SHA, not the old one.
  - Pointing `sync-plans.mjs` at Plane needs a Plane token in CI. If that is not acceptable,
    choose the freeze option.
  - The worker cap is 4 shared Pi workers per family, and each checkout is exclusively locked.
    Reviews have to run 1-2 PRs per job.
- **Non-goals**
  - No new features.
  - No forced TS 7 workaround (such as disabling typescript-eslint).
  - No GitHub issues of any kind.
  - No merge to `main` without Hazem's explicit approval.

## Acceptance criteria
- [ ] Each of PRs #188, #189, #193, #194, #197, #199, #200, #202 is either merged (with Hazem's
      approval) or has a recorded reviewer verdict on its current head SHA, rebased on current `main`.
- [ ] #198 is labelled blocked-upstream, and AICOMPUTE-18 in Plane carries the
      typescript-eslint error text and run link.
- [ ] Plane AICOMPUTE-8's state matches PR #197's merge state, and a Plane audit shows zero
      ticket/PR mismatches for AICOMPUTE-2..8 and 17/18.
- [ ] Kanban board `ai-compute` shows zero cards blocked for more than 48h.
- [ ] A vitest test fails when a `route.ts` handler outside `api/auth` lacks `requireAuth()`.
      Proven by a temporary negative run noted in the PR body.
- [ ] `grep -rn "gh issue create" scripts/` returns nothing, and `docs/plans/README.md` names
      Plane as the ticket system.
- [ ] At least 5 more `route.ts` files have route-level tests covering 401, 400 and the happy path.

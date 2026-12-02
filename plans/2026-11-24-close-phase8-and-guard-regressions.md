---
id: 2026-11-24-close-phase8-and-guard-regressions
title: Close out Phase 8 honestly in Plane, add the missing auth-guard invariant test, and clear the low-cost tech debt the 11-21 merge train left behind
project: ai-compute (/home/hazemhagrass/workspace/beinno/ai-computer)
status: awaiting-acceptance
created: 2026-11-24
tickets: []
---
# Close out Phase 8, guard the auth invariant, clear merge-train debt

## Context (evidence from tonight's analysis)
- `main` = `origin/main` = `da5d79d` (merge of PR #205, 2026-11-22 08:20 EET). Every job in the
  last `main` CI run passed (run 44993303494: ai-model-router, e2e, ollama-router 3.10/3.12,
  skill library, plans in sync).
- **Most of the 2026-11-21 plan has been done, outside that plan.** That plan is still
  `awaiting-acceptance`, but the work went through day-time approvals instead:
  - Merged on 11-21: #188, #189, #193, #194, #197, #199, #200, #202.
  - Merged on 11-22 (follow-ups): #203 (AICOMPUTE-38), #204 (AICOMPUTE-39), #205 (AICOMPUTE-35).
  - Kanban cards `t_dc71df6b`, `t_d4ab674d`, `t_001a8817` and `t_37385ba9` recorded the Plane
    updates.
- **One PR is still open:** #198, AICOMPUTE-18, TypeScript 7.0.2.
  - Head `fca391e`, last updated 2026-11-14, `mergeable=UNKNOWN`.
  - CI is red: run 43634961619, job `ai-model-router`.
- **The Plane backlog has 4 of the 7 merge-train follow-ups still open:**
  - AICOMPUTE-34: `#06070c` → `--on-accent` migration.
  - AICOMPUTE-36: security headers cleanup.
  - AICOMPUTE-37: E2E suite hygiene.
  - AICOMPUTE-40: tier import route cleanup.
  - These IDs come from the `t_001a8817` result. AICOMPUTE-35, 38 and 39 are Done.
  - AICOMPUTE-5 (bearer-token service auth) has still not started: no branch, and no commit
    mentions it (`git log --all`).
- Kanban board `ai-compute`: 65 cards. 64 are done and 1 is blocked (`t_0afb2cae`).
- Disk `/` is 90% used (778G of 915G).
- Limits of tonight's view: this brain has no direct Plane tool. Plane state below comes from
  beinno-plane card results, not a live query.

## Findings
1. **Plane does not show merged work as closed.**
   - AICOMPUTE-2, -4, -6, -7 and -17 were all merged on 11-21, but were left **In Review**.
     The beinno-plane results say "no merged/ready-for-verification state exists", in
     `t_dc71df6b` and in `t_d4ab674d`.
   - But AICOMPUTE-8, -35, -38 and -39 were moved to **Done** (`t_37385ba9`), so a Done state
     does exist.
   - Result: the same outcome, a PR merged with CI green, shows as two different states. The
     Phase-8 epic AICOMPUTE-1 cannot show its real progress.
2. **The kanban board still has one stale blocked card.**
   - `t_0afb2cae` (beinno-git, "commit DESIGN.md + pointers + design-token lint guard") is still
     blocked. It waits on approval for pointer lines in `CLAUDE.md`.
   - But its PR #193 merged on 2026-11-21 (`349dfaf`).
   - The pointer lines were never added: `grep -n DESIGN.md CLAUDE.md
     apps/ai-model-router/CLAUDE.md` finds nothing.
   - So the only open decision is the pointer line itself. The card is a stale wrapper around it.
3. **Still nothing enforces the auth guard.** This carries over from 2026-11-21 Finding 7.
   - `apps/ai-model-router/src/middleware.ts:13` only checks that a session cookie exists.
   - Tonight's count: 49 `route.ts` files, 88 exported handlers, 84 `requireAuth()` calls.
   - The only file without the guard is `src/app/api/auth/route.ts`, which has 4 handlers,
     all of which are meant to be public. So every route is guarded today.
   - No test enforces this. A search of `src/**/*.test.ts` finds no test that globs `route.ts`
     files.
4. **Next.js confirms `middleware.ts` is deprecated.** Run 44993303494 (`next build` step) logs:
   `⚠ The "middleware" file convention is deprecated. Please use "proxy" instead.` (codemod
   `@next/codemod middleware-to-proxy`). This was a "check" item on 11-21 and is now confirmed.
   Renaming the auth-critical file is safest once Finding 3's invariant test exists.
5. **PR #198 (TS 7) is still blocked upstream.**
   - `npm view typescript-eslint peerDependencies` today: 8.74.0 requires
     `typescript >=4.8.4 <6.1.0`.
   - #198 has no label and no change in 10 days.
   - The app pins `"typescript": "^5"` (`apps/ai-model-router/package.json:35`).
6. **One high-severity production advisory.**
   - `pnpm audit --prod` reports `source-map-js` <1.2.2 (GHSA-68fv-2mgg-jv7q, event-loop DoS),
     reached through `next > postcss > source-map-js`.
   - It is only reached at build time, so runtime exposure is low. But it makes the audit fail,
     and a `pnpm.overrides` pin fixes it.
7. **Some routes now have tests, but the mutating routes still have none.**
   - 14 of 49 API routes now have route-level tests, up from 7 on 11-21: auth, health, export,
     settings, compare, models, models/[id], playground and 6 hermes routes.
   - Still untested at route level: `providers/[id]/keys/**`, `budgets/**`, `import`,
     `retention` and `subscriptions/**`.
8. **The repo's tracker tooling still points at GitHub Issues.** This carries over from 11-21
   Finding 6 and is unchanged.
   - `docs/plans/README.md:7` says "Tickets live as GitHub issues".
   - `scripts/create-skill-issues.sh` and `scripts/seed-issues.sh` are still present.
   - `.github/workflows/ci.yml:121-137` (job `plans in sync`) still runs
     `scripts/sync-plans.mjs`.
   - `docs/plans/` still stops at `phase-07-skills.md` and has no Phase 8.
9. **Planning artefacts are not under version control.**
   - `git status` shows `?? plans/` and `?? AICOMPUTE-ticket-report.md`. The report is a stale
     Plane snapshot from 11-18.
   - The software-factory plans exist only in the working checkout, so one `git clean` would
     wipe the plan history.
10. **Merged remote branches pile up.**
    - 8 `origin/*` branches are fully merged into `main` and not deleted (`git branch -r
      --merged origin/main`): AICOMPUTE-2/6/7/8/17 features and AICOMPUTE-35/38/39 fixes.
    - This is minor. It goes against the "remove once merged" hygiene rule.
11. **A small build warning comes from the docs.**
    - Next build logs "Found 1 warning while optimizing generated CSS" for a literal
      `.bg-\[var\(--\.\.\.\)\]` class.
    - Its only source is the prose at `apps/ai-model-router/DESIGN.md:577`. Tailwind's content
      scan picks the class up from the markdown file.

## Proposals (ranked by impact/effort)
1. **Make Plane tell the truth for Phase 8.** Impact H, effort S.
   - Through beinno-plane, move AICOMPUTE-2, -4, -6, -7 and -17 to Done, with a merge-evidence
     comment on each (PR, merge SHA, CI run). Done is the state that AICOMPUTE-8/35/38/39
     already use.
   - Update epic AICOMPUTE-1 with a remaining-work list: 5, 18, 34, 36, 37, 40.
   - Archive kanban card `t_0afb2cae` once item 2 below is decided.
2. **Decide the DESIGN.md pointer line.** Impact M, effort S.
   - The change is one line in root `CLAUDE.md` (AGENTS.md is a symlink to it) and one line in
     `apps/ai-model-router/CLAUDE.md`.
   - Hazem approves the protected-file write, or declines it. Either way, the 11-day-old
     blocked card closes.
3. **Auth-guard invariant test.** Impact H, effort S.
   - A vitest test that globs `src/app/api/**/route.ts` and fails if an exported
     GET/POST/PUT/PATCH/DELETE handler outside `api/auth` lacks `requireAuth()`.
   - Plus one behavioural test: a forged cookie returns 401 from a representative route.
   - New Plane ticket under AICOMPUTE-1. Path: coder → qa → reviewer.
4. **Rename `middleware.ts` to `proxy.ts`.** Impact M, effort S.
   - Do this after item 3 lands, so the invariant test and the e2e suite (AICOMPUTE-8) cover
     the rename.
   - The build warning must disappear and no behaviour may change. Verify with e2e 401/redirect
     checks.
5. **Pin `source-map-js` ≥1.2.2 through `pnpm.overrides`.** Impact M, effort S.
   - After the pin, `pnpm audit --prod` must report 0 high.
   - Can share a PR with item 4, or be a separate chore PR.
6. **Burn down the 4 open follow-ups in one or two small PRs.** Impact M, effort S/M.
   - AICOMPUTE-36 (security headers cleanup) first, because it touches security.
   - Then AICOMPUTE-37 (e2e hygiene), AICOMPUTE-34 (`#06070c` migration, with the ratchet
     lowered from `HEX_BASELINE=37` and the stale DESIGN.md:577 note reworded so item 11's CSS
     warning disappears), and AICOMPUTE-40.
   - One reviewer per 1-2 PRs, with a verdict on the head SHA.
7. **Start AICOMPUTE-5 (bearer-token service auth).** Impact M, effort M/L.
   - It is the last unstarted Phase-8 feature. It should start only after item 3, so the new
     auth path is covered from day one.
   - Route it to a planner first, then complex-coder, because it changes the auth model.
8. **Park #198 formally.** Impact L, effort S.
   - Label it `blocked-upstream`.
   - Comment the `typescript-eslint` peer range (`<6.1.0`) and the failing run link on
     AICOMPUTE-18.
   - Check upstream monthly instead of leaving a red PR without context.
9. **Retire the GitHub-Issues tracker tooling.** Impact M, effort M. Carried over from 11-21
   Proposal 4.
   - Delete `create-skill-issues.sh` and `seed-issues.sh`.
   - Rewrite `docs/plans/README.md` to name Plane as the ticket system.
   - Either freeze `docs/plans` as history and drop the `plans in sync` CI job, or add Phase 8
     and point the sync at Plane read-only.
10. **Version-control the plans and clean up after merges.** Impact L, effort S.
    - Commit `plans/` on a docs branch with the next daytime PR, and delete the stray
      `AICOMPUTE-ticket-report.md`.
    - Delete the 8 merged remote branches through beinno-git, which needs Hazem's OK.

## Risks & non-goals
- **Risks**
  - The proxy rename touches the auth entry point. It must not land without item 3's test and
    a green e2e run on the exact head SHA.
  - The `pnpm.overrides` pin could conflict with the next Next.js bump. Remove the override
    once `next` ships a fixed `postcss`.
  - Moving tickets to Done in bulk needs evidence on each ticket. A Done without its merge SHA
    is no better than a stale In Review.
  - Worker cap: the root family shares 4 Pi workers and each checkout is exclusively locked.
    Keep reviews to 1-2 PRs per job.
- **Non-goals**
  - No new features beyond AICOMPUTE-5.
  - No TS 7 workaround (such as disabling typescript-eslint).
  - No GitHub issues of any kind.
  - No merge to `main` and no branch deletion without Hazem's explicit approval.
  - Nothing is pushed by the nightly cycle.

## Acceptance criteria
- [ ] Plane shows AICOMPUTE-2, -4, -6, -7, -8, -17, -35, -38 and -39 all in the same terminal
      state, each with a merge-SHA comment. Epic AICOMPUTE-1 lists the remaining tickets.
- [ ] Kanban board `ai-compute` has 0 blocked cards older than 48h, and `t_0afb2cae` is
      archived or done.
- [ ] A vitest test fails when a `route.ts` handler outside `api/auth` lacks `requireAuth()`.
      A temporary negative run proves it, and the PR body records that run.
- [ ] The `next build` log on `main` no longer contains `"middleware" file convention is
      deprecated`, and the e2e job is green on that commit.
- [ ] `pnpm audit --prod` in `apps/ai-model-router` reports 0 high and 0 critical.
- [ ] AICOMPUTE-34, -36, -37 and -40 are each merged or have a reviewer verdict on their
      current head SHA.
- [ ] AICOMPUTE-18 / PR #198 carries the upstream-block evidence, the peer range and the run
      link.
- [ ] `grep -rn "gh issue create" scripts/` returns nothing, and `docs/plans/README.md` names
      Plane.
- [ ] `git status` in the main checkout shows no untracked `plans/` or
      `AICOMPUTE-ticket-report.md`.

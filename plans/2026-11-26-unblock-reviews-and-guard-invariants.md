---
id: 2026-11-26-unblock-reviews-and-guard-invariants
title: Unblock the review route, land the auth-guard invariant, and guard a11y before more design work
project: ai-compute (/home/hazemhagrass/workspace/beinno/ai-computer)
status: awaiting-acceptance
created: 2026-11-26
tickets: []
---
# Unblock the review route, then lock in auth and a11y invariants

## Context (evidence from tonight's analysis)
- Sweep: `plans/` holds the 2026-11-21, 2026-11-24 and 2026-11-25 plans. All three are `status: awaiting-acceptance` with `tickets: []`; none is accepted, so **no Plane ticket was created tonight**. No declined plan was touched.
- `main` = `origin/main` = `da5d79d` (merge of PR #205). No commit on `main` since 2026-11-22; last `main` CI run 44993303494 is success. Git status shows only untracked `plans/` and `AICOMPUTE-ticket-report.md`.
- Two open PRs: #206 (design a11y, head `08d68b7`, CI 45501377928 success on all 7 checks, `mergeable=MERGEABLE`, `reviewDecision` empty, sole comment is Sourcery's review guide); #198 (TypeScript 7, head `fca391e`, label `blocked`, now `mergeable=CONFLICTING`).
- Work done since the 11-25 plan through day-time approvals: AICOMPUTE-41 created In Progress for the auth-guard invariant test (`t_9c066d81`); PR #198 parked (`t_c776edc7`); duplicate `--on-accent` tickets AICOMPUTE-21/-34 merged (`t_625aaf48`); 8 merged branches deleted (`t_a8fe691f`).
- No branch or PR implements AICOMPUTE-41: `git branch -a` lists only `main`, `fix/AICOMPUTE-24-design-a11y-quick-fixes` and `feature/AICOMPUTE-18-typescript-7`.
- Kanban `ai-compute`: 75 cards, 74 done, 1 blocked (`t_0afb2cae`, 13 days old). PR #193 merged on 11-21, but `grep DESIGN.md CLAUDE.md apps/ai-model-router/CLAUDE.md` still finds no pointer line.
- Worker route is the bottleneck: the latest 8 worker runs in `state/worker-runs` (2026-11-25) all exited 1 with `(no answer)`. Checkpoints record `.11` 503 `fleet busy: 2 request(s) already running`, a shared 10-minute model bench, and all paid root Pi routes refused. `agent-worker opencode` is disabled for root; an alternative reviewer route needs Hazem's approval.
- Disk `/` is 94% used (811G/915G, 58G free). This cron session has no live Plane tool; ticket facts come from beinno-plane kanban results and checkout evidence.

## Findings
1. **PR #206 is a one-PR gate on four design tickets.** It is green and mergeable with no human review decision; its checkpoint still has `[ ] qa` and `[ ] reviewer` open because Pi/local worker attempts returned no answer (`gh pr view 206`; `state/task-checkpoints/2026-11-25-design-a11y-quick-fixes.md:30-34`). It touches globals.css and 7 panels, so later design PRs conflict with it until it lands.
2. **AICOMPUTE-41 exists but no code does.** There are 49 `route.ts` files, 88 exported GET/POST/PUT/PATCH/DELETE handlers and 84 `requireAuth()` calls; 0 test files mention `route.ts`. The only unprotected handler file is the intentionally public `api/auth/route.ts` (evidence: `grep` counts in `apps/ai-model-router/src`; `t_9c066d81`). A new route forgetting the guard would pass CI.
3. **Nothing checks rendered a11y.** The e2e suite has 7 flow specs (`e2e/01..07`), no `@axe-core/playwright` in `package.json`, and `playwright.config.ts:23` screenshots only on failure. PR #206 adds `src/app/design-a11y.test.ts`, but it asserts CSS text, not rendered DOM. On `main`: 0 `role="dialog"`, 0 `role="tab"`, 0 `Escape` handlers in `.tsx`.
4. **Design debt is still present on `main` and the docs are stale.** `grep` finds 34 `#06070c` uses (DESIGN.md:568 says 33), 36 `dark:` variants, 90 raw `text-[Npx]` sizes, 14 `outline-none`; `scripts/check-design-tokens.sh:17-18` ratchets only hex (37) and off-palette (81), not font sizes. PR #206 removes the 14 `outline-none` but is not merged.
5. **The repo still tells contributors tickets live in GitHub Issues.** `docs/plans/README.md:7`, `scripts/create-skill-issues.sh:6-27` (`gh issue create`), `scripts/sync-plans.mjs:7` (repo issues) and its `PHASES` list which stops at phase 7 (lines 13-25), and `.github/workflows/ci.yml:121-137` (`plans in sync`). `docs/plans/` has no Phase 8.
6. **The stale kanban decision is still open.** `t_0afb2cae` has been blocked since 2026-11-13 waiting on two protected `CLAUDE.md` pointer lines; PR #193 merged on 11-21 and the pointer lines are still absent.
7. **PR #198 has degraded from red to conflicting.** It has the `blocked` label but `mergeable=CONFLICTING` as of tonight while `main` moved; its upstream peer range (`typescript-eslint <6.1.0`) has not changed evidence-wise.
8. **Planning artefacts are fragile.** `plans/` and the stale 2026-11-18 `AICOMPUTE-ticket-report.md` are untracked; one `git clean` would erase the factory history. Disk at 94% limits new worktrees (standing one-folder rule).
9. **The auth entry point is still deprecated.** `src/middleware.ts` exists, `src/proxy.ts` does not; CI run 44993303494's build warns `The "middleware" file convention is deprecated`. Renaming it before finding 2 is fixed would be unsafe.

## Proposals (ranked: impact/effort)
1. **Get a real reviewer verdict on PR #206 head `08d68b7`, then close out its four tickets.** Impact H, effort S. Use a non-benched alternate reviewer route (subject to Hazem's approval) with a 30-minute verdict rule, no web browsing, plus a keyboard/reduced-motion QA pass already evidenced by the running-instance curl checks. Merge only with Hazem's approval; then beinno-plane moves AICOMPUTE-24/-27/-28/-29 to Done with the merge SHA.
2. **Implement AICOMPUTE-41, the auth-guard invariant test.** Impact H, effort S. Vitest test globbing `src/app/api/**/route.ts` fails when an exported handler outside `api/auth` lacks `requireAuth()`; add one forged-cookie 401 behavioural test; prove the negative temporarily and record it in the PR body. Start via the first available worker route; if all routes are benched, record the blocker instead of looping.
3. **Add an axe e2e guard with a rule/selector baseline.** Impact H, effort S/M. Add `@axe-core/playwright`, one logged-in spec covering every main tab and the Logs dialog, fail on new serious/critical violations, and demonstrate failure by temporarily reintroducing `outline-none`. Land after #206 so each later design PR shows its delta.
4. **Do the single `--on-accent` migration.** Impact M, effort S. AICOMPUTE-21/-34 are already merged as duplicates; one PR replaces all 34 `#06070c` uses, lowers `HEX_BASELINE`, updates DESIGN.md M1 (33 → actual count) and rewords the prose causing the Tailwind CSS warning. Add a `text-[Npx]` ratchet from 90 as a second small slice.
5. **Make the tracker tooling truthful and version-control the plans.** Impact M, effort S. Remove `scripts/create-skill-issues.sh` and `seed-issues.sh`; rewrite `docs/plans/README.md` to name Plane; freeze `docs/plans` as history and drop `plans in sync`, or add Phase 8 and point it read-only at Plane. Commit `plans/` in a docs PR and delete the stale report (deletions after review).
6. **Decide the pointer line and archive `t_0afb2cae`.** Impact M, effort S. Hazem approves or declines the two-line `CLAUDE.md` change; either way close the 13-day-old card with the decision recorded.
7. **Sequence the remaining hardening.** Impact M, effort S. After item 2, rename `middleware.ts` to `proxy.ts` and pin `source-map-js >=1.2.2` through `pnpm.overrides`; verify no new build warning, e2e green, and `pnpm audit --prod` clean.
8. **Keep PR #198 parked with current evidence.** Impact L, effort S. Its `blocked` label is correct but add the new `CONFLICTING` state and failing run link to AICOMPUTE-18; re-check upstream only monthly.

## Risks & non-goals
- Nightly cycle creates no tickets from non-accepted plans, pushes nothing and merges nothing. Hazem approves each merge and any protected-file or deletion work.
- The reviewer route is unresolved: 11-25 failures were queue/bench exhaustion, not proof of no credits. Do not silently downgrade to a benched model; repeated identical failures are a blocker, not a retry loop.
- Disk is at 94%: use the main checkout only, no extra worktrees, and ask before deleting caches or files.
- The axe baseline must name rules and selectors, not just counts, or a fix in one panel can hide a regression elsewhere.
- Auth-critical rename must follow the invariant test and a green e2e run on the exact head SHA.
- Non-goals: no TS 7 workaround, no GitHub issues, no visual redesign, no bulk button migration, no feature work beyond the existing backlog.

## Acceptance criteria
- [ ] PR #206 has a QA report and a reviewer verdict on head `08d68b7`; if merged, AICOMPUTE-24/-27/-28/-29 are Done in Plane with that merge SHA.
- [ ] AICOMPUTE-41 has an open PR (or is Done) containing the invariant test; a temporary negative run is recorded in its PR body.
- [ ] The e2e CI job runs an axe spec over every main tab and the Logs dialog; the serious/critical baseline is recorded by rule and selector, and a reintroduced `outline-none` makes it fail.
- [ ] `grep -rn 06070c apps/ai-model-router/src --include=*.tsx` returns 0 and DESIGN.md's M1 row matches the actual count; the duplicate ticket stays merged.
- [ ] `grep -rn "gh issue create" scripts/` returns nothing; `docs/plans/README.md` names Plane; `plans in sync` is either removed or Phase 8 is documented and the sync is Plane-based.
- [ ] Kanban `ai-compute` has 0 cards blocked longer than 48h and `t_0afb2cae` records an explicit approve/decline decision.
- [ ] `git status` shows no untracked `plans/` or `AICOMPUTE-ticket-report.md`, and `main` CI is green on the current head.
- [ ] PR #198 carries the `blocked` label plus `CONFLICTING` and upstream peer-range evidence in AICOMPUTE-18.

# AI Model Router code audit for DESIGN.md

Baseline: `origin/main` at `da5d79d` (2026-11-29). App root `apps/ai-model-router`. Every number below was measured on that commit over 144 source files (19 `.tsx`, 125 `.ts`, 23,096 lines) with `*.test.*` excluded; the command behind each section is named so it can be re-run. Documentation files are not token sources. Nothing here was inferred from a design tool.

Status on `chore/AICOMPUTE-design-wave2`: M1, M2a, M2b, M3, M5, M6 and M10 are fixed locally, with per-ticket commits and green gates. This audit remains the `origin/main` baseline, so its counts describe the pre-fix state.

Fix branch in flight, not merged: `fix/AICOMPUTE-24-design-a11y-quick-fixes` (`08d68b7`) changes `--fg-dim`, adds a `focus-visible` ring, removes 14 `outline-none` declarations and adds a `prefers-reduced-motion` block. Every statement below describes `main`, where none of that exists yet.

## 1. UI stack and versions

`apps/ai-model-router/package.json` on `da5d79d` (`git show origin/main:apps/ai-model-router/package.json`):

- Runtime: `next 16.4.5`, `react 19.3.1`, `react-dom 19.3.1`, `better-sqlite3 ^13.0.3`, `diff ^9.0.0`, `yaml ^2.9.1`, `zod ^4.6.7`.
- Build and test: `typescript ^5`, `tailwindcss ^4` through `@tailwindcss/postcss ^4`, `eslint ^10.12.0`, `eslint-config-next 16.4.5`, `vitest ^5.0.5`, `@playwright/test ^1.65.0`, `@types/node ^26.6.5`.
- No component library (no shadcn/ui, Radix, MUI, Chakra), no icon package, no charting package, no `clsx`, and no `@google/design.md` dependency. Charts are hand-written SVG in `src/components/ui.tsx`; the design linter is invoked with `npx`.
- No `tailwind.config.*` file exists. The theme aliases live in `globals.css` under `@theme inline` (lines 29 to 43).

UI surfaces: exactly one. `apps/ollama-router` is a Python service with 10 tracked files (`ollama_router/{__init__,__main__,bench,ollama,registry,router,server}.py`, `tests/test_router.py`, `README.md`, `.gitignore`); it has no `static/` directory, no HTML and no CSS, so it holds no design tokens and no second front end. Command: `git ls-tree -r --name-only origin/main -- apps/ollama-router`.

## 2. Token source and exact values

Single source: `apps/ai-model-router/src/app/globals.css`, `:root` at lines 3 to 27. Token names below are the exact CSS variable names used in code.

| Token | Value | Line | Role in code |
|---|---|---|---|
| `--bg` | `#07080c` | 4 | page background, scrollbar thumb border |
| `--bg-soft` | `#0c0e14` | 5 | defined, 0 uses in component source |
| `--panel` | `#10131b` | 6 | card and surface background |
| `--panel-2` | `#151925` | 7 | nested surface, inputs, hover fill |
| `--border` | `#212738` | 8 | default border, card and input borders |
| `--border-soft` | `#1a1f2e` | 9 | dividers, stat borders, chart grid |
| `--fg` | `#e8ecf5` | 10 | primary text |
| `--fg-muted` | `#8b94ad` | 11 | secondary text |
| `--fg-dim` | `#5c657d` | 12 | tertiary text, caps labels, placeholders; fails AA (M7) |
| `--accent` | `#6c8cff` | 13 | primary action, focus border, active tab |
| `--on-accent` | `#06070c` | 14 | defined and used 4 times; components repeat the literal 34 times elsewhere (M1) |
| `--accent-2` | `#a56cff` | 15 | gradient end stop, router progress bar |
| `--good` | `#3ddc97` | 16 | success |
| `--warn` | `#ffb45c` | 17 | warnings, budget badges |
| `--bad` | `#ff6b7e` | 18 | errors, destructive actions, unread dot |
| `--chart-1` to `--chart-8` | `#6c8cff`, `#a56cff`, `#3ddc97`, `#ffb45c`, `#ff6b7e`, `#4fd6e8`, `#ffd76c`, `#ff8ac4` | 19 to 27 | categorical series, exported as `CHART_COLORS` |

`@theme inline` aliases (lines 29 to 43) map `bg`, `panel`, `panel2`, `line`, `fg`, `muted`, `dim`, `accent`, `accent2`, `good`, `warn`, `bad`, plus `--font-sans` and `--font-mono`. No component uses the generated classes: the house pattern is `bg-[var(--token)]`, 720 uses.

Correction from an earlier draft of this audit: `globals.css` defines no component classes. There is no `.btn`, `.btn-primary`, `.card`, `.card-highlight`, `.tab`, `.tab-line`, `.input` or `.slow-scroll` rule in this repository; the file holds only `:root`, `@theme inline`, the universal border rule, the `html`/`body` surfaces and gradients, `color-scheme` on inputs, the scrollbar, two keyframe sets and `.amr-in` / `.amr-pulse`.

## 3. Fonts actually loaded

`src/app/layout.tsx` imports `Geist` and `Geist_Mono` from `next/font/google` with `subsets: ["latin"]`, `display: "swap"` and the variables `--font-geist-sans` / `--font-geist-mono`; both are variable fonts with no explicit `weights` array. `<html lang="en">` carries `antialiased`. No `@font-face`, remote font link, Arabic font or second family exists anywhere in `src`.

## 4. Type, spacing, radius, shadow and z-index in real use

Counts are over `src/**/*.tsx` excluding tests.

- Type: `text-sm` 131, `text-xs` 111, `text-2xl` 6, `text-lg` 5, `text-xl` 1, no `text-base`. Pixel sizes: `text-[11px]` 63, `text-[10px]` 26, `text-[9px]` 1 (90 total; `HermesPanel.tsx` 39, `RouterPanel.tsx` 13, `ProvidersPanel.tsx` 9, `LogsPanel.tsx` 9). `font-mono` 93, `tabular-nums` 16, `uppercase` 38, `font-medium` and `font-semibold` 60 each.
- Spacing: no custom scale. Most used `py-2` 128, `py-1` 126, `px-3` 86, `px-2` 77, `py-1.5` 52, `gap-2` 51, `py-2.5` 46, `gap-3` 36, `px-4` 27, `px-5` 25, `gap-4` 24.
- Radius: `rounded-lg` 70, `rounded-xl` 57, `rounded-md` 48, bare `rounded` 33, `rounded-full` 20, `rounded-2xl` 3, `rounded-sm` 1, `rounded-t-sm` 1. No arbitrary `rounded-[...]`.
- Shadow: `shadow-xl` 2 (toasts, notification menu), `shadow-2xl` 1 (log dialog), no shadow tokens, no arbitrary values.
- z-index: `z-50` 2, `z-40` 1, `z-10` 1, no arbitrary values.
- Breakpoints: Tailwind defaults only. `sm:` 14, `md:` 14, `xl:` 13, `lg:` 5, no custom media query, no `dir`-based layout switch.
- Motion: `amr-fade-up` 0.28s ease-out both (`.amr-in`, 7 uses), `amr-pulse` 1.4s ease-in-out infinite (4 uses), one `animate-pulse`, 13 `transition*` utilities, `duration-300` 1, `duration-500` 2. `grep -c prefers-reduced-motion globals.css` returns 0 (M8).

## 5. Core components and paths

- `src/components/ui.tsx`: `Card`, `Stat`, `Empty`, `Donut`, `BarList`, `AreaChart`, `HourHistogram`, `ContextGauge`, `CHART_COLORS`, `fmtUsd`, `fmtNum`, `fmtPct`. No Button, Input, Select, Textarea, Badge, Dialog or Toast primitive is exported.
- `src/components/AppShell.tsx`: wordmark, 11 tabs, toast stack, notification menu.
- `src/components/LoginForm.tsx`: password setup and login.
- Panels: `HermesPanel`, `RouterPanel`, `ModelsPanel`, `ProvidersPanel`, `SettingsPanel`, `AnalyticsPanel`, `DashboardPanel`, `PlaygroundPanel`, `ComparePanel`, `LogsPanel`, `HealthPanel`, `BudgetBanner`, `PricingFreshnessBadge`.
- Inline elements: 95 `<button`, 83 `<input`, 23 `<select`, 4 `<textarea`, 13 `<table`. `Card` is used 55 times. Heaviest panels by buttons: `HermesPanel` 38, `ModelsPanel` 14, `SettingsPanel` 10.

## 6. Dark mode mechanism

No toggle, no light theme, no `.dark` class strategy, no `prefers-color-scheme` rule in `globals.css`; `:root` applies the dark palette unconditionally. Tailwind v4's `dark:` variant follows the OS setting: 36 uses, `PlaygroundPanel.tsx` 20 and `ComparePanel.tsx` 16. With a light OS those panels render white form controls inside the dark page; the live computed check taken for this audit measured the input background at `rgb(255, 255, 255)` while the body stayed `rgb(7, 8, 12)`, which gives `--fg` on white 1.18:1. Evidence: `docs/screenshots/06-compare-light-os-mismatch.png`.

## 7. Arabic and RTL support

None. `<html lang="en">` with no `dir`; no locale routing, no Arabic font, no logical-property utilities (`ms-*`, `me-*`, `ps-*`, `pe-*`, `text-start`). The 9 `dir=` occurrences are sort-direction props on `SortHeader` in `DashboardPanel.tsx`; the single `arabic` string is a model-capability keyword in `src/lib/engine.ts`. No RTL screenshot can exist until RTL is supported.

## 8. Violations with counts

- Raw hex in TSX: 34, all `#06070c`. By file: `HermesPanel.tsx` 17, `RouterPanel.tsx` 5, `ModelsPanel.tsx` 3, `AnalyticsPanel.tsx` 2, `AppShell.tsx` 2, `DashboardPanel.tsx` 1, `LoginForm.tsx` 1, `ProvidersPanel.tsx` 1, `SettingsPanel.tsx` 1.
- Off-palette Tailwind colours: the repo ratchet (`scripts/check-design-tokens.sh`) counts 81, concentrated in `PlaygroundPanel.tsx` 38 and `ComparePanel.tsx` 33, then `DashboardPanel.tsx` 4, `SettingsPanel.tsx` 4, `AppShell.tsx:249`, `LogsPanel.tsx:267`.
- `dark:` variants: 36 (`PlaygroundPanel.tsx` 20, `ComparePanel.tsx` 16).
- Pixel type sizes: 90.
- `aria-label` 19, `aria-hidden` 1, `outline-none` 14, `focus-visible:` 0.
- `prefers-reduced-motion` 0.
- Unused aliases: `--color-*` (0 uses), `--bg-soft` (0 uses).

## 9. Accessibility measurements

The measured contrast table, the composited translucent surfaces and the AA statements live in `apps/ai-model-router/DESIGN.md` under Accessibility, so there is one place to update. Summary: `fg` and `fg-muted` pass on every surface; `fg-dim` fails (3.02:1 to 3.44:1 solid, 3.08:1 to 3.30:1 composited); `border` fails the 3:1 non-text requirement at 1.25:1; white on `bad` fails at 2.74:1; there is no visible focus ring; tabs, dialog and toasts lack their roles.

## 10. Screenshots

Captured at 1280x900 from a local production build at `22ad363` (main plus the a11y fixes `08d68b7`), throwaway `AMR_DATA_DIR` and `HERMES_HOME`, port 3117, no secrets. Computed styles were read from the live DOM; the local vision model was unavailable, so review used computed styles, element geometry and the PNGs rather than automated image analysis.

| Path | Screen | Mode |
|---|---|---|
| `docs/screenshots/01-hermes-dark-ltr.png` | Hermes landing (default tab) | OS dark, LTR |
| `docs/screenshots/02-router-dark-ltr.png` | Router tab | OS dark, LTR |
| `docs/screenshots/03-analytics-dark-ltr.png` | Analytics tab | OS dark, LTR |
| `docs/screenshots/04-logs-dark-ltr.png` | Logs tab | OS dark, LTR |
| `docs/screenshots/05-compare-dark-ltr.png` | Compare tab | OS dark, LTR |
| `docs/screenshots/06-compare-light-os-mismatch.png` | Compare tab, OS light | contrast failure evidence |

390px, light theme and Arabic RTL were not captured: the app has no light theme and no RTL support, and mobile review is not in scope yet (M12).

## 11. Open items

The numbered list with severities, file:line evidence and Plane ticket ids is the Known mismatches table at the end of `apps/ai-model-router/DESIGN.md`. Nothing in this audit is filed separately, and no GitHub issue exists or should exist: tickets live in Plane, project `AI Compute`.

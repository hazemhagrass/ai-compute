---
version: alpha
name: AI Model Router
description: Dark-only operator console for AI providers, keys, routing, prompt logs and cost analytics (ai-compute, apps/ai-model-router).
colors:
  # Source: src/app/globals.css :root. Token names equal the CSS variable names (var(--<name>)).
  bg: "#07080c"
  bg-soft: "#0c0e14"
  panel: "#10131b"
  panel-2: "#151925"
  border: "#212738"
  border-soft: "#1a1f2e"
  border-hover: "#2d364d"
  fg: "#e8ecf5"
  fg-muted: "#8b94ad"
  fg-dim: "#7d87a1"  # raised from #5c657d by 08d68b7 (M7, AICOMPUTE-27)
  accent: "#6c8cff"
  accent-2: "#a56cff"
  on-accent: "#06070c"
  good: "#3ddc97"
  warn: "#ffb45c"
  bad: "#ff6b7e"
  overlay: "#000000b3"
  chart-1: "#6c8cff"
  chart-2: "#a56cff"
  chart-3: "#3ddc97"
  chart-4: "#ffb45c"
  chart-5: "#ff6b7e"
  chart-6: "#4fd6e8"
  chart-7: "#ffd76c"
  chart-8: "#ff8ac4"
typography:
  # Families: Geist (--font-geist-sans) and Geist Mono (--font-geist-mono), loaded with next/font/google in src/app/layout.tsx.
  # Keys are the Tailwind classes used in code. Sizes and line heights are Tailwind v4 defaults.
  text-2xl:
    fontFamily: Geist
    fontSize: 1.5rem
    fontWeight: 600
    lineHeight: 2rem
    letterSpacing: "-0.025em"
  text-xl:
    fontFamily: Geist
    fontSize: 1.25rem
    fontWeight: 600
    lineHeight: 1.75rem
  text-lg:
    fontFamily: Geist
    fontSize: 1.125rem
    fontWeight: 600
    lineHeight: 1.75rem
  text-sm:
    fontFamily: Geist
    fontSize: 0.875rem
    fontWeight: 400
    lineHeight: 1.25rem
  text-sm-semibold:
    fontFamily: Geist
    fontSize: 0.875rem
    fontWeight: 600
    lineHeight: 1.25rem
    letterSpacing: "-0.025em"
  text-xs:
    fontFamily: Geist
    fontSize: 0.75rem
    fontWeight: 400
    lineHeight: 1rem
  text-2xs:
    fontFamily: Geist
    fontSize: 0.6875rem
    fontWeight: 400
    lineHeight: 1.5
  label-caps:
    fontFamily: Geist
    fontSize: 11px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0.05em
  mono-stat:
    fontFamily: Geist Mono
    fontSize: 1.25rem
    fontWeight: 600
    lineHeight: 1.75rem
    fontFeature: "\"tnum\""
  mono-xs:
    fontFamily: Geist Mono
    fontSize: 0.75rem
    fontWeight: 400
    lineHeight: 1rem
    fontFeature: "\"tnum\""
spacing:
  # Tailwind v4 default 0.25rem step. Keys are the class suffix (p-2, gap-3, px-4).
  "0.5": 2px
  "1": 4px
  "1.5": 6px
  "2": 8px
  "2.5": 10px
  "3": 12px
  "3.5": 14px
  "4": 16px
  "5": 20px
  "6": 24px
  "8": 32px
  container-max: 100rem
rounded:
  # Tailwind v4 default radius scale, as used in components.
  sm: 0.25rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  2xl: 1rem
  full: 9999px
components:
  # textColor is --on-accent (#06070c). Components use var(--on-accent) (43 uses,
  # 0 raw literals) since wave 2. See Known mismatches M1.
  app-background:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.fg}"
  card:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.fg}"
    rounded: "{rounded.2xl}"
    padding: 20px
  card-header-subtitle:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.fg-dim}"
    typography: "{typography.text-xs}"
  stat:
    backgroundColor: "{colors.panel-2}"
    textColor: "{colors.fg}"
    typography: "{typography.mono-stat}"
    rounded: "{rounded.xl}"
    padding: 12px 16px
  stat-label:
    backgroundColor: "{colors.panel-2}"
    textColor: "{colors.fg-dim}"
    typography: "{typography.label-caps}"
  stat-sub:
    backgroundColor: "{colors.panel-2}"
    textColor: "{colors.fg-muted}"
    typography: "{typography.text-2xs}"
  empty:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.fg-dim}"
    typography: "{typography.text-sm}"
    rounded: "{rounded.xl}"
    padding: 32px 24px
  nav-bar:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.xl}"
    padding: 6px
  nav-tab:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.fg}"
    typography: "{typography.text-sm}"
    rounded: "{rounded.lg}"
    padding: 10px 16px
  nav-tab-hover:
    backgroundColor: "{colors.panel-2}"
    textColor: "{colors.fg}"
  nav-tab-hint:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.fg-dim}"
    typography: "{typography.text-2xs}"
  nav-tab-active:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.text-sm}"
    rounded: "{rounded.lg}"
    padding: 10px 16px
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.text-sm-semibold}"
    rounded: "{rounded.xl}"
    padding: 10px 20px
  button-primary-sm:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.text-xs}"
    rounded: "{rounded.lg}"
    padding: 6px 12px
  button-primary-gradient:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.text-sm-semibold}"
    rounded: "{rounded.xl}"
    padding: 12px 16px
  button-primary-gradient-end:
    backgroundColor: "{colors.accent-2}"
    textColor: "{colors.on-accent}"
  button-secondary:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.fg}"
    typography: "{typography.text-sm}"
    rounded: "{rounded.xl}"
    padding: 10px 20px
  button-secondary-hover:
    backgroundColor: "{colors.panel-2}"
    textColor: "{colors.fg}"
  button-danger:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.bad}"
    typography: "{typography.text-xs}"
    rounded: "{rounded.lg}"
    padding: 6px 12px
  input:
    backgroundColor: "{colors.panel-2}"
    textColor: "{colors.fg}"
    typography: "{typography.text-sm}"
    rounded: "{rounded.lg}"
    padding: 10px 12px
  input-toolbar:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.fg}"
    typography: "{typography.text-sm}"
    rounded: "{rounded.xl}"
    padding: 10px 16px
  input-placeholder:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.fg-dim}"
  table-header:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.fg-dim}"
    typography: "{typography.text-xs}"
  table-cell-numeric:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.fg-muted}"
    typography: "{typography.mono-xs}"
  badge-warn:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.warn}"
    typography: "{typography.text-2xs}"
    rounded: "{rounded.full}"
    padding: 2px 8px
  notification-count:
    backgroundColor: "{colors.bad}"
    textColor: "{colors.on-accent}"
    typography: "{typography.text-2xs}"
    rounded: "{rounded.full}"
  alert-error:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.bad}"
    typography: "{typography.text-sm}"
    rounded: "{rounded.xl}"
    padding: 12px 16px
  toast:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.fg}"
    typography: "{typography.text-sm}"
    rounded: "{rounded.xl}"
    padding: 12px 16px
  toast-good:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.good}"
  toast-bad:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.bad}"
  dialog:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.fg}"
    rounded: "{rounded.2xl}"
  progress-track:
    backgroundColor: "{colors.panel-2}"
    rounded: "{rounded.full}"
    height: 8px
  chart-accent-series:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.accent}"
  chart-secondary-series:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.good}"
  chart-palette-text:
    backgroundColor: "{colors.bg-soft}"
    textColor: "{colors.chart-6}"
  chart-palette-7:
    backgroundColor: "{colors.bg-soft}"
    textColor: "{colors.chart-7}"
  chart-palette-8:
    backgroundColor: "{colors.bg-soft}"
    textColor: "{colors.chart-8}"
  chart-palette-1-5:
    backgroundColor: "{colors.border-soft}"
    textColor: "{colors.chart-1}"
  chart-palette-2:
    backgroundColor: "{colors.border-soft}"
    textColor: "{colors.chart-2}"
  chart-palette-3:
    backgroundColor: "{colors.border-soft}"
    textColor: "{colors.chart-3}"
  chart-palette-4:
    backgroundColor: "{colors.border-soft}"
    textColor: "{colors.chart-4}"
  chart-palette-5:
    backgroundColor: "{colors.border}"
    textColor: "{colors.chart-5}"
---

# AI Model Router design system

## Overview

Shared Beinno basics (logo use, promo videos in English and Egyptian Arabic) apply as written in the `beinno-design-system` skill. The app currently ships no logo file of its own (`public/` holds only the Next.js starter SVGs); the wordmark is the text "AI Model **Router**" with the accent gradient on "Router".

AI Model Router (repo `ai-computer`, app `apps/ai-model-router`, project ai-compute) is a single-operator admin console: one page for every AI provider, key and endpoint, a router that recommends a model per task, prompt logs and cost analytics. The user is a technical owner who reads dense tables, ids and dollar figures, so the tone is quiet, dark, data-first: near-black surfaces, one blue accent with a violet partner, monospaced numbers.

Stack: Next.js 16.4, React 19.3, Tailwind CSS v4 (`@tailwindcss/postcss`), no component library. Token source files:

- `src/app/globals.css`: the `:root` CSS variables (the only colour source), the `@theme inline` Tailwind mapping, body gradients, scrollbar, keyframes.
- `src/app/layout.tsx`: font loading (`next/font/google`), `<html lang="en">`.
- `src/components/ui.tsx`: shared primitives and `CHART_COLORS`.

Theme: dark only. There is no light theme, no theme toggle and no `.dark` class. `color-scheme: dark` is set on `input, textarea, select`. Because the app has one theme, this file uses plain token names; if a light theme is ever added, add sibling `-light` tokens and a Light theme subsection (the Beinno convention is a suffix on the non-default theme).

Screenshots: the four PNGs under `docs/design/` are copies of `docs/screenshots/01` to `04`, first committed in `fb0e342` (2026-11-29), before wave 2 (`2b40ca2`) landed: they predate the `border-hover` token, the `--text-2xs` scale, the move of the `Field`/`inputCls` primitives into `ui.tsx` and the wider use of `--on-accent`. They are kept as a visual reference only and do not show the current build. They were captured at 1280x900, dark theme, LTR. No light theme or RTL exists, so light and RTL captures cannot exist; 390px was not captured.

This file describes the code as it is on `main` at `5680264` (measured 2026-12-02), after PR #209 (a11y), PR #210 (primitives) and PR #211 (pixel text) and after wave 2 (M1, M2a, M3, M6, M10). Gaps between the code and the rules below are listed under Known mismatches; this document records them, it does not fix them.

Repo footprint: `ai-computer` holds two apps and only one of them has a UI. `apps/ai-model-router` (Next.js, this file) is the repo's single UI surface. `apps/ollama-router` is a Python service: 10 tracked files in total, 8 of them under `ollama_router/` and `tests/` (plus `.gitignore` and `README.md` at the app root), no `static/` directory, no HTML or CSS, so it contributes no design tokens and no second front end to reconcile. Every token in this file comes from `apps/ai-model-router/src/app/globals.css`. Audit scope: 144 source files (19 `.tsx`, 125 `.ts`), tests excluded.

## Colors

All colours are CSS variables in `src/app/globals.css :root`. Components reference them as Tailwind arbitrary values, for example `bg-[var(--panel)]`, `text-[var(--fg-dim)]`, `border-[var(--border)]`, often with an opacity modifier (`bg-[var(--panel)]/80`, `bg-[var(--bad)]/10`, `border-[var(--bad)]/40`). This is the house pattern: 790 uses.

`@theme inline` maps only the two font families. The former Tailwind colour aliases (`bg-panel`, `text-dim`, `accent2` and the rest) had 0 uses, so they were deleted; the house pattern is the single `var(--token)` namespace. See M10.

Surfaces
- **bg (#07080c)** `--bg`: page background on `html, body`; also the scrollbar thumb border.
- **bg-soft (#0c0e14)** `--bg-soft`: defined, currently unused in components.
- **panel (#10131b)** `--panel`: cards (at 80% with `backdrop-blur-sm`), nav bar (60%), toolbar inputs (70%), dialogs, toasts, menus.
- **panel-2 (#151925)** `--panel-2`: nested surfaces: stats, form inputs (60%), hover fill for tabs and secondary buttons, chart tracks, tooltips.

Lines
- **border (#212738)** `--border`: default border colour (`* { border-color: var(--border) }`), card and input borders, scrollbar thumb.
- **border-soft (#1a1f2e)** `--border-soft`: dividers inside cards (card header rule), stat borders, chart grid lines.
- **border-hover (#2d364d)** `--border-hover`: scrollbar thumb hover. Contrast is 1.54:1 on `--panel` and 1.66:1 on `--bg`; the hover state is intentionally subtle, below the 3:1 non-text threshold. See M3.

Text
- **fg (#e8ecf5)** `--fg`: primary text and numbers.
- **fg-muted (#8b94ad)** `--fg-muted`: secondary text, numeric columns, stat sub-lines, header tagline.
- **fg-dim (#7d87a1)** `--fg-dim`: tertiary text: card subtitles, caps labels, table headers, placeholders, axis labels, empty states. Meets AA for small text on every surface (5.58:1 on bg, 5.17:1 on panel, 4.89:1 on panel-2, 4.99:1 or better on the composited translucent fills). Raised from #5c657d by `08d68b7`, which failed AA at 3.02 to 3.44:1. See M7.

Accent and status
- **accent (#6c8cff)** `--accent`: the single interaction colour: active tab, primary buttons, focus border, range inputs (`accent-color`), the main chart series.
- **accent-2 (#a56cff)** `--accent-2`: only as the end stop of the accent gradient (`from-[var(--accent)] to-[var(--accent-2)]`) on the wordmark, the two gradient CTAs and the router progress bar.
- **good (#3ddc97)** `--good`: success, healthy, second chart series.
- **warn (#ffb45c)** `--warn`: warnings, budget badges.
- **bad (#ff6b7e)** `--bad`: errors, destructive actions, unread count dot.
- **on-accent (#06070c)** `--on-accent`: text and icons on an accent fill. All accent text now uses `var(--on-accent)` (0 raw literals); contrast on accent is 6.55:1. See M1.

Charts
- **chart-1 to chart-8** `--chart-1` ... `--chart-8`: categorical series palette, exposed in JS as `CHART_COLORS` in `ui.tsx` and applied through inline `style` (`stroke`, `background`). chart-1 to chart-5 equal accent, accent-2, good, warn, bad; chart-6 `#4fd6e8`, chart-7 `#ffd76c`, chart-8 `#ff8ac4` are chart-only.

Background atmosphere: `body` has two fixed radial gradients built from rgba literals of accent (`rgba(108, 140, 255, 0.09)`) and accent-2 (`rgba(165, 108, 255, 0.08)`). These live in `globals.css`, which is allowed.

## Typography

Families
- **Geist** (`--font-geist-sans`, mapped to Tailwind `--font-sans`): all UI text. Body stack: `var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif`.
- **Geist Mono** (`--font-geist-mono`, Tailwind `font-mono`): numbers, money, ids, model ids, timestamps, code and keys (94 uses, tests excluded), usually with `tabular-nums` (16 uses).
- Both are loaded with `next/font/google`, subset `latin`, variable font. `<html>` has `antialiased`. No other fonts, no Arabic font.

Scale in use (six steps: 11, 12, 14, 18, 20 and 24px)

| Class | Size / line height | Uses | Role |
|---|---|---|---|
| `text-2xl font-semibold tracking-tight` | 24px / 32px | 6 | Page title (`AppShell` h1), big numbers |
| `text-xl` | 20px / 28px | 1 | `Stat` value (mono, semibold) |
| `text-lg` | 18px / 28px | 5 | Section numbers, donut centre value |
| `text-sm` | 14px / 20px | 134 | Default body, inputs, buttons, tab labels |
| `text-sm font-semibold tracking-tight` | 14px | | `Card` title (h3) |
| `text-xs` | 12px / 16px | 116 | Secondary text, tables, small buttons, legends |
| `text-[length:var(--text-2xs)]` | 11px | 92 | Caps labels (`uppercase tracking-wider`), stat sub-lines, mono meta, tab hints, axis labels, tooltips, badges, notification count |

Weights: 400 default, `font-medium` (500) for labels and list names, `font-semibold` (600) for titles, values and primary buttons (63 + 60 weight classes). No `text-base`, no `text-3xl` or larger. `text-base` is not used: body copy is 14px.

Caps label pattern: `text-[length:var(--text-2xs)] uppercase tracking-wider text-[var(--fg-dim)]`; form-field labels (`Field` in `ui.tsx:123`) add `font-medium`, the `Stat` label does not. 39 `uppercase` uses, 21 `tracking-wider`.

Rules: numbers that are compared (money, tokens, percentages) use `font-mono tabular-nums`. Format them with `fmtUsd`, `fmtNum`, `fmtPct` from `ui.tsx`. The 9/10/11px sizes collapse to `--text-2xs: 0.6875rem` (11px); raw pixel font sizes are 0 and guarded by `check-design-tokens.sh` (M6).

## Layout

- Spacing: Tailwind v4 default 4px step. Most used: `2` (8px), `3` (12px), `1` (4px), `4` (16px), `1.5`, `2.5`, `5`. Card body `p-5`, card header `px-5 py-3.5`, stat `px-4 py-3`, gaps `gap-2` to `gap-6`. Arbitrary spacing is rare (`gap-[3px]` in `HourHistogram`).
- Container: `AppShell` root `mx-auto w-full max-w-[100rem] flex-1 px-4 py-6 sm:px-6 lg:px-8`. The login page is a narrow centred column.
- Shell: header (title, tagline, counters, notification bell) above a horizontal, scrollable tab bar (`nav` with `overflow-x-auto`, 11 tabs: Hermes, Router, Playground, Compare, Analytics, Dashboard, Logs, Providers, Settings, Health, Models). There is no sidebar. One panel renders below in `<main className="amr-in">`.
- Grids: panels use `grid` with `sm:grid-cols-2`, `md:` and `xl:` column changes for stat rows and two-column layouts.
- Breakpoints: Tailwind v4 defaults, no custom screens. `sm` 40rem (640px, 15 uses), `md` 48rem (768px, 15), `lg` 64rem (1024px, 6), `xl` 80rem (1280px, 13), `2xl` unused. Mobile first.
- RTL: none. `lang="en"`, no `dir` attribute, physical properties (`ml-*`, `left-*`, `text-left`, `right-5`). The app is an English-only admin tool, so Arabic RTL is out of scope unless Hazem decides otherwise. If RTL is added, switch to logical properties first.

## Elevation & Depth

Depth comes from surface steps (bg, then panel, then panel-2), 1px borders and translucency, not shadows.

- Cards: `bg-[var(--panel)]/80 backdrop-blur-sm` over the body gradients.
- Shadows: no shadow tokens. Tailwind defaults are used only on floating layers: `shadow-xl` on toasts and the notification menu, `shadow-2xl` on the log detail dialog and the unused `Dialog` primitive in `ui.tsx` (4 uses total).
- Scrim: `bg-[var(--overlay)] backdrop-blur-sm` behind the log detail dialog (the overlay token, 70% black).
- z-index layers (Tailwind defaults, no arbitrary values): `z-10` chart tooltip, `z-40` notification menu, `z-50` toasts and dialog.

## Shapes

Tailwind v4 radius scale.

| Class | Value | Uses | Where |
|---|---|---|---|
| `rounded-2xl` | 16px | 4 | `Card`, login form, log dialog, the unused `Dialog` primitive |
| `rounded-xl` | 12px | 59 | Stat, Empty, nav bar, large buttons, toolbar inputs, toasts, alerts, menus |
| `rounded-lg` | 8px | 71 | Tabs, form inputs, small buttons, menu items |
| `rounded-md` | 6px | 49 | Compact buttons, tooltips |
| `rounded`, `rounded-sm`, `rounded-t-sm` | 4px | 39 (37 bare, 1 `rounded-sm`, 1 `rounded-t-sm`) | Tiny chips, legend swatches, histogram bar tops |
| `rounded-full` | 9999px | 21 | Progress tracks and fills, badges, status dots, count bubble |

Nesting rule in practice: outer container one step larger than its children (Card 2xl, Stat xl, input lg).

## Components

All shared primitives are in `src/components/ui.tsx`. The `ui.tsx` primitives in place: `Button`, `Input`, `Select`, `Field`, `Table`, `Th`, `Td`, `Badge`, `Dialog`, `Card`, `Stat`, `Empty`, the chart primitives (`Donut`, `BarList`, `AreaChart`, `HourHistogram`, `ContextGauge`) and `CHART_COLORS`. Adoption is partial: `Field` and `inputCls` are adopted (47 `<Field>` uses, 53 `inputCls` uses), as are `Card` (55 uses), `Stat` (11) and `Empty` (32); `Button`, `Input`, `Select`, `Badge`, `Table`/`Th`/`Td` and `Dialog` are defined but not used (the 97 buttons, 84 inputs, 24 selects and 14 tables are still hand-written, and the only dialog is hand-written in `LogsPanel.tsx`); no `Toast` exists yet. Panels are in `src/components/*Panel.tsx`; the shell is `src/components/AppShell.tsx`; toast state is `useToasts` in `src/components/store.ts`. There are 97 `<button>`, 84 `<input>`, 24 `<select>`, 4 `<textarea>` and 14 `<table>` elements in the codebase, most still inline.

### Card (`ui.tsx`, `Card`)
Props: `title`, `subtitle`, `action`, `className`. `rounded-2xl border border-[var(--border)] bg-[var(--panel)]/80 backdrop-blur-sm`; optional header `border-b border-[var(--border-soft)] px-5 py-3.5` with `text-sm font-semibold tracking-tight` title and `text-xs` fg-dim subtitle; body `p-5`.
- Do: wrap every panel section in `Card`; put actions in the `action` slot.
- Don't: rebuild a card with a custom `section` and different radius or padding.

### Stat (`ui.tsx`, `Stat`)
Props: `label`, `value`, `sub`, `tone` (`default | good | warn | bad | accent`). `rounded-xl border-[var(--border-soft)] bg-[var(--panel-2)]/60 px-4 py-3`; caps label; value `font-mono text-xl font-semibold tabular-nums` coloured by tone; sub `text-[length:var(--text-2xs)]` fg-muted.
- Do: use `tone` for meaning (bad for errors, warn for budget), not decoration.
- Don't: add a local KPI tile with hardcoded colours; use `Stat` (the DashboardPanel tile used `text-amber-400` before AICOMPUTE-22; it is tokenised now, see M2a).

### Empty (`ui.tsx`, `Empty`)
Dashed `rounded-xl border-[var(--border)]`, `min-h-[8rem]`, centred `text-sm` fg-dim. Used by every chart primitive for its empty state.
- Do: use it for every empty list, table or chart, with one plain sentence.

### Charts (`ui.tsx`: `Donut`, `BarList`, `AreaChart`, `HourHistogram`, `ContextGauge`)
Hand-written SVG and divs, colours from `CHART_COLORS` and tokens via inline `style`. `AreaChart`: accent line (2.5px) with an accent gradient fill, good dashed second series, border-soft dashed grid. `ContextGauge`: good / warn / bad by fill thresholds (0.7, 0.85) with a fg-dim 70% marker. Each shows `Empty` when it has no data.
- Do: pass colours as `var(--chart-n)` or status tokens. Don't: hardcode series colours.

### Navigation tabs (`AppShell.tsx`)
Bar: `rounded-xl border bg-[var(--panel)]/60 p-1.5`, horizontal scroll. Tab: `rounded-lg px-4 py-2.5`, label `text-sm font-medium`, hint `text-[length:var(--text-2xs)]`. Inactive hover `bg-[var(--panel-2)]`. Active `bg-[var(--accent)] text-[var(--on-accent)]`, hint at 70%. `transition-colors`.
- States: the bar is `role="tablist"` with `aria-label="App sections"` and arrow-key navigation (`AppShell.tsx:110`, handler `AppShell.tsx:47`), each tab is `role="tab"` with `aria-selected` and a roving `tabIndex` (`AppShell.tsx:122` to `:124`). Keyboard focus shows the shared accent `focus-visible` ring from `globals.css` (AICOMPUTE-29).

### Buttons (mostly inline)
Variants found, by frequency:
- **Primary solid**: `rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--on-accent)] hover:opacity-90 disabled:opacity-50`. Small: `rounded-lg px-3 py-1.5 text-xs`. Compact: `rounded-md px-3 py-1.5 text-sm`.
- **Primary gradient** `bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)]` (6 uses: the two logo spans `AppShell.tsx:52` and `LoginForm.tsx:50`, the Login submit and Router "recommend" buttons `LoginForm.tsx:108` / `RouterPanel.tsx:217`, the progress fill `RouterPanel.tsx:419`, and the primary `Button` variant `ui.tsx:41`). The full string quoted here is the Login submit's `LoginForm.tsx:108`: `w-full rounded-xl bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] px-4 py-3 text-sm font-semibold text-[var(--on-accent)] hover:opacity-90 disabled:opacity-50`; the other uses share the gradient core but differ in padding and extras (`RouterPanel.tsx:217` is `px-4 py-3.5` with `transition-opacity`, the logo spans add `bg-clip-text text-transparent`).
- **Secondary**: `rounded-xl border border-[var(--border)] px-5 py-2.5 text-sm hover:bg-[var(--panel-2)]`, plus `rounded-lg px-3 py-1.5 text-xs` and `rounded-md` sizes.
- **Danger**: `rounded-lg border border-[var(--bad)]/40 px-3 py-1.5 text-[var(--bad)] hover:bg-[var(--bad)]/10`.
- **Text link button**: `text-xs hover:underline`, fg-muted or bad.
- **Icon button**: notification bell, `rounded-lg border px-2.5 py-1.5`, has `aria-label="Notifications"`.
States: hover is opacity 90% (primary) or panel-2 fill (secondary); disabled is `opacity-50` (39 `disabled:` uses); loading is a label change ("Working…"); keyboard focus uses the shared accent `focus-visible` ring from `globals.css` (AICOMPUTE-29).
- Do: use the `Button` primitive (ui.tsx:62 exports it). Don't: introduce new colours (ComparePanel and PlaygroundPanel used `bg-indigo-600 text-white` until AICOMPUTE-45 moved them to `bg-[var(--accent)] text-[var(--on-accent)]`).

### Form fields (inline)
- Form input: `mt-1.5 w-full rounded-lg border border-[var(--border)] bg-[var(--panel-2)]/60 px-3 py-2.5 text-sm focus:border-[var(--accent)]`; mono variant for keys and ids.
- Toolbar input / select: `rounded-xl border bg-[var(--panel)]/70 px-4 py-2.5 text-sm placeholder:text-[var(--fg-dim)] focus:border-[var(--accent)]`.
- Label: wrapping `<label>` with the caps label span above the field (implicit association). Help text `text-[length:var(--text-2xs)] text-[var(--fg-dim)]`. Error: `rounded-lg border-[var(--bad)]/40 bg-[var(--bad)]/10 px-3 py-2 text-xs text-[var(--bad)]`.
- Range: native, `accent-color: var(--accent)`.
- Focus: the border changes to accent, and one shared `globals.css` rule draws a 2px accent `focus-visible` ring with a 2px offset on buttons, tabs, links, inputs, selects and textareas (0 `outline-none`, AICOMPUTE-29). Accent on panel is 6.04:1, so the colour itself clears 3:1, and the offset puts the ring over the surrounding surface.

### Tables (inline)
Plain `<table>` in DashboardPanel, AnalyticsPanel, ModelsPanel, LogsPanel. Header `text-xs uppercase text-[var(--fg-dim)]` (or `thead text-[var(--fg-dim)]`); rows `border-t border-[var(--border)]` (or `/50`); cells `py-2` or `px-3 py-2`; numeric columns `text-right font-mono tabular-nums`. Sortable headers use `SortHeader` in DashboardPanel.
- Do: right-align and mono every numeric column.

### Badges and status dots (inline)
Badge: `rounded-full bg-[var(--warn)]/15 px-2 py-0.5 text-[length:var(--text-2xs)] text-[var(--warn)]` (same pattern with good / bad / accent). Chip toggle: `rounded-full border px-2.5 py-1 text-[length:var(--text-2xs)] transition-colors`. Dot: `h-1.5 w-1.5 rounded-full bg-[var(--bad)]` or warn. Count bubble: `rounded-full bg-[var(--bad)] text-[length:var(--text-2xs)] font-semibold text-[var(--on-accent)]`.

### Alerts and banners
Error banner: `rounded-xl border border-[var(--bad)]/40 bg-[var(--bad)]/10 px-4 py-3 text-sm text-[var(--bad)]`. `BudgetBanner.tsx` follows the same tinted pattern with warn.

### Toasts (`AppShell.tsx` + `useToasts` in `store.ts`)
Fixed `bottom-5 right-5 z-50`, stack `gap-2`. Each: `amr-in max-w-sm rounded-xl border px-4 py-3 text-sm shadow-xl backdrop-blur`, background panel, border and text coloured by tone (good, bad, default border/fg) via inline `style`. Each stack announces as `role="status"` with `aria-live="polite"` (`AppShell.tsx:193` to `:194`).
- Do: call `onToast` / `push` from panels. Don't: build another toast layer.

### Dialog (`LogsPanel.tsx`, log detail)
Scrim `fixed inset-0 z-50 flex items-start justify-center overflow-auto bg-[var(--overlay)] p-4 backdrop-blur-sm`, closes on scrim click or Escape. Panel `amr-in mt-8 w-full max-w-3xl rounded-2xl border bg-[var(--panel)] shadow-2xl`, header like Card, is `role="dialog"` with `aria-modal="true"` and an `aria-label` (`LogsPanel.tsx:332` to `:334`); Escape closes it, a Tab handler cycles focus inside the dialog and focus returns to the opener on close (handler `LogsPanel.tsx:293` to `:316`, focus return in the cleanup `:319` to `:322`). It is the only dialog in the rendered UI.

### Notification menu (`AppShell.tsx`, `NotificationBell`)
Popover `absolute right-0 z-40 mt-2 w-80 rounded-xl border bg-[var(--panel)] p-2 shadow-xl`, items `rounded-lg px-2.5 py-2 text-xs hover:bg-[var(--panel-2)]`, read items fg-dim. Closes on outside mousedown; no Escape, no menu roles.

## Do's and Don'ts

Do
- Use the `:root` variables for every colour: `bg-[var(--token)]`, `text-[var(--token)]`, with opacity modifiers for tints.
- Build sections from `Card`, numbers from `Stat`, empty states from `Empty`, charts from the `ui.tsx` chart primitives and `CHART_COLORS`.
- Use accent for the one main action on a view; use the gradient CTA only for a full-width hero action.
- Put numbers, ids and money in `font-mono tabular-nums` and format them with `fmtUsd` / `fmtNum` / `fmtPct`.
- Design every data view for loading (`amr-pulse` "syncing…"), empty (`Empty`), error (bad alert) and success (toast).

Don't
- Don't use Tailwind palette colours (`zinc-*`, `indigo-*`, `red-*`, `white`, `black`) or `dark:` variants: the app is dark-only and has its own palette.
- Don't add a raw hex, `rgb()` or `hsl()` in any `.tsx` file.
- Don't add fonts, shadows, radii or z-index values outside the scales above.
- Don't add a second Button, Input, Dialog or Toast implementation; extract a shared primitive into `ui.tsx` instead.
- Don't rely on colour alone for status; pair it with text ("down", "over budget").

## Motion

Defined in `globals.css`:
- `.amr-in`: keyframes `amr-fade-up` (opacity 0 to 1, translateY 6px to 0), `0.28s ease-out both`. Used on the main panel, toasts, dialog and `BarList` rows (with a 30ms stagger via `animationDelay`). 7 uses.
- `.amr-pulse`: opacity 1 to 0.45, `1.4s ease-in-out infinite`. Used for "syncing…" and live states. 4 uses.

In components: `transition-colors` / `transition-opacity` / `transition-all` / `transition-[width]` (14 `transition` uses) with Tailwind default 150ms, `duration-300` (histogram bars) and `duration-500 ease-out` (bar and progress widths), one `animate-pulse`.

Reduced motion: the `@media (prefers-reduced-motion: reduce)` block in `globals.css` disables `.amr-in`, `.amr-pulse`, `animate-pulse` and all transitions (AICOMPUTE-28). `main` before `08d68b7` had no such rule and played everything regardless of the OS setting (M8). Allowed durations when the preference is not set: 150ms (Tailwind default), 280ms (`amr-in`), 300ms, 500ms, 1.4s (pulse loop). Easing: `ease-out` for entrances, `ease-in-out` for loops.

## Accessibility

Target: WCAG 2.2 level AA, dark theme only, keyboard operable. Four criteria carry the weight in an operator console, and each one has a measured answer below.

- **1.4.3 Contrast (Minimum), AA**: normal text at least 4.5:1; large text (24px, or 18.66px bold) at least 3:1.
- **1.4.11 Non-text Contrast, AA**: control boundaries, states and meaningful graphics at least 3:1 against adjacent colours.
- **2.4.7 Focus Visible, AA**: every keyboard-operable control shows a visible focus indicator.
- **4.1.2 Name, Role, Value, A**: every control exposes an accessible name and role.

Contrast, computed from the token hex values (solid backgrounds; translucent surfaces are composited below). Theme is `Dark` for the app's own tokens and `Light (OS)` for the measured user-OS light form-control mismatch, since the app ships no light theme.

| Pair | Theme | Ratio | Required | Pass |
|---|---|---|---|---|
| fg #e8ecf5 / bg #07080c | Dark | 16.92 | 4.5 | pass |
| fg #e8ecf5 / panel #10131b | Dark | 15.69 | 4.5 | pass |
| fg #e8ecf5 / panel-2 #151925 | Dark | 14.82 | 4.5 | pass |
| fg-muted #8b94ad / bg | Dark | 6.61 | 4.5 | pass |
| fg-muted #8b94ad / panel | Dark | 6.13 | 4.5 | pass |
| fg-muted #8b94ad / panel-2 | Dark | 5.79 | 4.5 | pass |
| fg-dim #7d87a1 / bg | Dark | 5.58 | 4.5 | pass |
| fg-dim #7d87a1 / panel | Dark | 5.17 | 4.5 | pass |
| fg-dim #7d87a1 / panel-2 | Dark | 4.89 | 4.5 | pass |
| #06070c / accent #6c8cff | Dark | 6.55 | 4.5 | pass |
| #06070c / accent-2 #a56cff | Dark | 5.93 | 4.5 | pass |
| accent #6c8cff / bg, panel, panel-2 | Dark | 6.51 / 6.04 / 5.71 | 4.5 | pass |
| accent-2 #a56cff / bg, panel, panel-2 | Dark | 5.90 / 5.47 / 5.17 | 4.5 | pass |
| good #3ddc97 / panel | Dark | 10.51 | 4.5 | pass |
| warn #ffb45c / panel | Dark | 10.55 | 4.5 | pass |
| bad #ff6b7e / panel | Dark | 6.77 | 4.5 | pass |
| fg #e8ecf5 / #ffffff (light-OS form controls) | Light (OS) | 1.18 | 4.5 | fail |
| #06070c / bad #ff6b7e (count bubble) | Dark | 7.34 | 4.5 | pass |
| border #212738 / panel | Dark | 1.25 | 3.0 | fail |
| border #212738 / bg | Dark | 1.35 | 3.0 | fail |

Translucent surfaces, composited over their parent as the code writes them (sRGB, hex of the result):

| Pair | Theme | Ratio | Required | Pass |
|---|---|---|---|---|
| fg / card `panel`/80 over bg (#0e1118) | Dark | 15.96 | 4.5 | pass |
| fg-muted / card `panel`/80 over bg (#0e1118) | Dark | 6.24 | 4.5 | pass |
| fg-dim #5c657d / card `panel`/80 over bg (#0e1118) | Dark | 3.25 | 4.5 | fail |
| fg-dim #7d87a1 / card `panel`/80 over bg (#0e1118) | Dark | 5.26 | 4.5 | pass |
| fg / nav bar `panel`/60 over bg (#0c0f15) | Dark | 16.21 | 4.5 | pass |
| fg-muted / nav bar `panel`/60 over bg (#0c0f15) | Dark | 6.33 | 4.5 | pass |
| fg-dim #5c657d / nav bar `panel`/60 over bg (#0c0f15) | Dark | 3.30 | 4.5 | fail |
| fg-dim #7d87a1 / nav bar `panel`/60 over bg (#0c0f15) | Dark | 5.35 | 4.5 | pass |
| fg / toolbar input `panel`/70 over bg (#0d1016) | Dark | 16.08 | 4.5 | pass |
| fg-muted / toolbar input `panel`/70 over bg (#0d1016) | Dark | 6.28 | 4.5 | pass |
| fg-dim #5c657d / toolbar input `panel`/70 over bg (#0d1016) | Dark | 3.27 | 4.5 | fail |
| fg-dim #7d87a1 / toolbar input `panel`/70 over bg (#0d1016) | Dark | 5.31 | 4.5 | pass |
| fg / form input `panel-2`/60 over panel (#131721) | Dark | 15.14 | 4.5 | pass |
| fg-muted / form input `panel-2`/60 over panel (#131721) | Dark | 5.92 | 4.5 | pass |
| fg-dim #5c657d / form input `panel-2`/60 over panel (#131721) | Dark | 3.08 | 4.5 | fail |
| fg-dim #7d87a1 / form input `panel-2`/60 over panel (#131721) | Dark | 4.99 | 4.5 | pass |
| bad / alert `bad`/10 over panel (#281c25) | Dark | 5.97 | 4.5 | pass |
| warn / badge `warn`/15 over panel (#342b25) | Dark | 7.86 | 4.5 | pass |

fg-dim is used for small text (the 11px `--text-2xs` labels, table headers, placeholders, subtitles; before wave 2 it also served 9px and 10px labels) and now clears 4.5:1 on every background token (lowest 4.89:1 on a solid panel-2, 4.99:1 on the composited form input). Input borders at 1.25:1 still do not meet the 3:1 non-text contrast for the field boundary; the fill difference (panel-2 on panel) is also low.

Focus: a single `focus-visible` rule in `globals.css` draws a 2px accent ring with a 2px offset on buttons, tabs, links, inputs, selects and textareas (AICOMPUTE-29). Accent on panel is 6.04:1, and the offset puts the ring over the surrounding surface even on accent-filled tabs and buttons. Inputs keep their accent border change in addition to the ring.

What that means for AA:

- **Text (1.4.3)**: fg and fg-muted clear 4.5:1 on every solid and composited surface (lowest 5.79). fg-dim at #5c657d did not: 3.02:1 to 3.44:1 on solids, 3.08:1 to 3.30:1 composited, and it is the colour of 10px and 11px caps labels, table headers, placeholders, subtitles and axis labels. That was the one text failure on `main`, ticket AICOMPUTE-27; `#7d87a1` clears every pair and the fix is on `main` since `08d68b7`.
- **Non-text (1.4.11)**: accent on panel 6.04:1 clears the focus ring; `border` at 1.25:1 on panel and 1.35:1 on bg does not, so the input boundary is carried only by the fill step (panel-2/60 over panel) which is itself low (M11).
- **Text on accent**: #06070c on accent 6.55:1 and on accent-2 5.93:1 pass. The count bubble now uses `var(--on-accent)` on `var(--bad)` at 7.34:1, so it passes too.
- **Focus (2.4.7)**: `main` before `08d68b7` had no `focus-visible` rule, 14 `outline-none` declarations and 0 `focus-visible:` utilities, so inputs showed only a border colour change and buttons and tabs fell back to an unstyled browser default (AICOMPUTE-29). `main` since `08d68b7` has one 2px accent ring with a 2px offset that sits on the surrounding surface and no `outline-none` declarations.
- **Semantics (4.1.2)**: `aria-label` x22, `aria-hidden` x1, `role=` x8, `aria-modal` x2, `aria-live` x2 (in `HermesPanel` and the AppShell toast). Fixed on `main` since `5a362da` (AICOMPUTE-31): tabs are `role="tab"` inside `role="tablist"` with `aria-selected` and arrow-key navigation (`AppShell.tsx:110`, `:122`), the log dialog is `role="dialog"` with `aria-modal="true"`, Escape close, a focus trap and focus return (`LogsPanel.tsx:332`, handler `:293` to `:316`, focus return `:321`), and toasts announce as `role="status"` with `aria-live="polite"` (`AppShell.tsx:193` to `:194`). The remaining M11 gap: input borders stay below the 3:1 UI minimum (1.18:1 on panel-2, 1.35:1 on bg).
- **Targets (2.5.8)**: compact buttons `px-3 py-1.5 text-xs` are about 28px tall, above the 24px minimum; text link buttons can fall below it.
- **Reduced motion**: no `prefers-reduced-motion` rule on `main` before `08d68b7` (M8); the `@media (prefers-reduced-motion: reduce)` block is on `main` since `08d68b7` (AICOMPUTE-28).
- **Not measured**: gradient text (wordmark) and the body radial gradients; both are decorative and sit behind panels. Tinted alert and badge text was measured on the composite, not through the blur.
- **Screenshot evidence**: `docs/design/01` to `04` are copies of `docs/screenshots/01` to `04`, first committed in `fb0e342` (2026-11-29), before wave 2 (`2b40ca2`); they predate `--border-hover`, the `--text-2xs` scale, the move of the `Field`/`inputCls` primitives into `ui.tsx` and the wider use of `--on-accent`. `06` records the light-OS `dark:` failure. No light theme and no RTL exist, so those screenshots cannot exist; 390px was not captured (M12).

## HARD RULES

1. Colours come only from the `:root` variables in `src/app/globals.css`; reference them as `var(--token)`.
2. A new colour is added as a `:root` token (and to this file) before any component uses it.
3. No raw hex, `rgb()`, `hsl()` or arbitrary colour (`bg-[#...]`, `text-[#...]`) in `.tsx` / `.ts` files; no Tailwind palette colours (`zinc-*`, `indigo-*`, `red-*`, `white`, `black`) and no `dark:` variants.
4. Fonts are Geist and Geist Mono via `next/font` in `layout.tsx` only; numbers use `font-mono tabular-nums`.
5. Reuse the `ui.tsx` primitives (`Card`, `Stat`, `Empty`, charts, `CHART_COLORS`, `fmt*`); new shared UI goes into `ui.tsx`, never a second copy in a panel.
6. Every interactive element has a visible focus indicator (`focus-visible:` ring in accent); `outline-none` is never used without one. The shared ring lives in `globals.css` (AICOMPUTE-29): do not add a second focus style.
7. Radius, shadow, z-index and spacing use the Tailwind scales listed above; no arbitrary `rounded-[..]`, `shadow-[..]`, `z-[..]`.
8. Icon-only buttons have an `aria-label`; every data view handles loading, empty and error states.
9. Animations use `amr-in`, `amr-pulse` or the listed durations, and must respect the `prefers-reduced-motion` block in `globals.css` (M8, AICOMPUTE-28).

## Known mismatches

Code versus this spec, measured on `main` at `5680264` (measured 2026-12-02), 144 source files, tests excluded. Severity: **Blocker** breaks a user task, an AA criterion or the visual system; **Friction** costs every user or every contributor time; **Polish** is cheap consistency work. Each row has one Plane ticket in `AI Compute` (plane.beinno.com) unless marked evidence-only: M1 AICOMPUTE-34, M2a AICOMPUTE-22, M2b AICOMPUTE-45, M3 AICOMPUTE-23, M4 AICOMPUTE-24, M5 AICOMPUTE-25, M6 AICOMPUTE-26, M7 AICOMPUTE-27, M8 AICOMPUTE-28, M9 AICOMPUTE-29, M10 AICOMPUTE-30, M11 AICOMPUTE-31. M12 is evidence only and M13 remains open. Ids were confirmed against Plane by `beinno-plane`, not guessed.

Status on `main` at `5680264` (measured 2026-12-02), after wave 2 (PR #209, #210, #211): M1, M2a, M2b, M3, M4, M6, M7, M8, M9, M10 are fixed. M5 is partly met: the primitives and their tests landed, but only `Field` and `inputCls` are adopted, so its ticket stays open until the rest are used panel by panel. M11 is partly fixed on `main` in `5a362da`: the tab semantics, the log dialog (role, Escape, focus trap) and the toast live region are in, the input borders stay below the 3:1 UI minimum. Still open: the border part of M11 (the last Blocker item), the evidence-only M12, and M13, where `--bg-soft` is kept on purpose because the contrast suite asserts on it. Their Plane tickets stay open until the fix lands on `main`.

| ID | Severity | Mismatch | Where (file:line) | Proposed fix | Plane |
|---|---|---|---|---|---|
| M1 | Polish | Fixed (AICOMPUTE-34, wave 2 `2b40ca2`): text on accent was the raw literal `#06070c` in 34 places although `--on-accent` was defined; components now have 0 raw literals and 43 `var(--on-accent)` uses | `globals.css:15` defines it; `HermesPanel.tsx` 17; `RouterPanel.tsx` 5; `SettingsPanel.tsx` 5; `AppShell.tsx` 3; `ModelsPanel.tsx` 3; `AnalyticsPanel.tsx` 2; `ProvidersPanel.tsx` 2; `ui.tsx` 2; `ComparePanel.tsx`, `DashboardPanel.tsx`, `LoginForm.tsx`, `PlaygroundPanel.tsx` 1 each | Done: the literals were replaced with `var(--on-accent)` | AICOMPUTE-34 |
| M2a | Friction | Fixed (AICOMPUTE-22 and AICOMPUTE-45, finished by wave 2 `2b40ca2`): off-palette Tailwind colour classes: the ratchet counted 81 uses, then 10 after AICOMPUTE-45, now 0 (baseline 0); its comment records the last class, `bg-emerald-500`, becoming `var(--good)` | `scripts/check-design-tokens.sh:21` (baseline 0), comment at `:14` | Done: every off-palette class was replaced with tokens; zero remain | AICOMPUTE-22 |
| M2b | Blocker | Fixed (AICOMPUTE-45, already on main): 36 `dark:` variants followed the OS `prefers-color-scheme` in Tailwind v4, so a light OS put white form controls on the dark page: fg on white measured 1.18:1 | `PlaygroundPanel.tsx` 20 (`:193`); `ComparePanel.tsx` 16 (`:22`); evidence `docs/screenshots/06-compare-light-os-mismatch.png` | The `dark:` pairs are gone (0 left in `src`): inputs are `border-[var(--border)] bg-[var(--panel-2)]`, primary buttons `bg-[var(--accent)] text-[var(--on-accent)]`, body/helper text `var(--fg)` / `var(--fg-muted)`, errors and roles `var(--bad)` / `var(--good)` | AICOMPUTE-45 |
| M3 | Polish | Fixed (AICOMPUTE-23, wave 2 `2b40ca2`): the scrollbar thumb hover was the raw value `#2d364d` | `globals.css:89` (at `2b40ca2^`); the hover is now `var(--border-hover)` at `globals.css:80`, token defined at `globals.css:10` | Done: the raw value became the `--border-hover` token | AICOMPUTE-23 |
| M4 | Blocker | Fixed (AICOMPUTE-24, already on main): `HourHistogram` used `var(--accent2)`, which is undefined (the variable is `--accent-2`), so the bar gradient was invalid and bars with calls rendered unfilled | `ui.tsx:558` | Uses `var(--accent-2)`; fixed in `08d68b7` | AICOMPUTE-24 |
| M5 | Friction | The primitives in `ui.tsx` exist (Button `:62`, Input `:94`, Select `:102`, Table `:132`, Badge `:162`, Dialog `:179`) but inline styling still dominates: 97 buttons, 84 inputs, 24 selects, 14 tables styled inline; `Toast` is the missing primitive | all panels; heaviest in `HermesPanel.tsx`, `ModelsPanel.tsx`, `ProvidersPanel.tsx`, `ComparePanel.tsx`, `PlaygroundPanel.tsx` | Adopt the primitives over time and add `Toast` | AICOMPUTE-25 |
| M6 | Friction | Fixed (AICOMPUTE-26, wave 2 `2b40ca2`): pixel font sizes 9/10/11px in 90 places with no named token, and 9px and 10px below a comfortable reading size | `HermesPanel.tsx` 39; `RouterPanel.tsx` 13; `ProvidersPanel.tsx` 9; `LogsPanel.tsx` 9 (all at `2b40ca2^`); `globals.css:21` defines `--text-2xs` (0.6875rem, 11px) | Done: the sizes became the `--text-2xs` scale (92 uses); 0 raw pixel font sizes remain (ratchet baseline 0) | AICOMPUTE-26 |
| M7 | Blocker | Fixed (AICOMPUTE-27, already on main): fg-dim #5c657d failed AA for text at 3.44:1 on bg, 3.19:1 on panel, 3.02:1 on panel-2, 3.25:1 composited on a card | `globals.css:13`; used for 10px and 11px labels, table headers, placeholders, subtitles | `--fg-dim` is now #7d87a1 (5.58 / 5.17 / 4.89, 4.99 or better composited); fixed in `08d68b7` | AICOMPUTE-27 |
| M8 | Friction | Fixed (AICOMPUTE-28, already on main): no `prefers-reduced-motion` handling, so `amr-in`, `amr-pulse` and every transition played regardless of the OS setting | `globals.css` (`grep -c` returned 0) | A reduce block disables `amr-in`, `amr-pulse`, `animate-pulse` and transitions; fixed in `08d68b7` | AICOMPUTE-28 |
| M9 | Blocker | Fixed (AICOMPUTE-29, already on main): no visible focus, 14 `outline-none`, 0 `focus-visible:`; inputs showed only a 1px border colour change, buttons and tabs the unstyled browser default | all panels; `AppShell.tsx` tabs | One shared accent `focus-visible` ring in `globals.css`, all 14 `outline-none` removed; fixed in `08d68b7` | AICOMPUTE-29 |
| M10 | Friction | Fixed (AICOMPUTE-30, wave 2 `2b40ca2`): 12 unused `@theme inline` colour aliases (`--color-bg`, `--color-panel`, `--color-panel2`, `--color-line`, `--color-fg`, `--color-muted`, `--color-dim`, `--color-accent`, `--color-accent2`, `--color-good`, `--color-warn`, `--color-bad`; 0 uses) sat beside the `bg-[var(--...)]` house pattern: two naming systems for one palette | `globals.css:32` now holds only the font aliases | Done: the colour aliases were removed; `var()` in arbitrary values is the one pattern | AICOMPUTE-30 |
| M11 | Blocker | Partly fixed on `main` in `5a362da` (AICOMPUTE-31): tabs were plain buttons without `role="tab"`, the log dialog had no `role="dialog"`, Escape or focus trap, and toasts had no live region; all three are in place now. Tabs are `role="tab"` / `role="tablist"` with `aria-selected` and arrow-key navigation (`AppShell.tsx:110`, `:122`), the dialog is `role="dialog"` with `aria-modal="true"`, Escape close, a focus trap and focus return (`LogsPanel.tsx:332`, handler `:293` to `:316`, focus return `:321`), toasts are `role="status"` with `aria-live="polite"` (`AppShell.tsx:193` to `:194`), and `design-a11y.test.ts:110`, `:132`, `:150` cover all three. Still short of AA: input borders stay below the 3:1 UI minimum, 1.18:1 (`--border` on `--panel-2`), 1.35:1 on `--bg`. The count bubble is fixed: `--on-accent` on `--bad` reads 7.34:1 | `AppShell.tsx:297` (count bubble), `AppShell.tsx:110`/`:122` (tabs), `AppShell.tsx:193` (toasts), `LogsPanel.tsx:332` (log dialog), all forms | Lift the input borders above 3:1: lighten `--border` or give the fill step a stronger boundary | AICOMPUTE-31 |
| M12 | Polish | Screenshots cover 1280x900 OS dark LTR only; 390px, light theme and Arabic RTL were never captured because no light theme or RTL support exists | `docs/screenshots/01` to `06` | Capture 390px once mobile review is in scope | evidence-only |
| M13 | Polish | `--bg-soft` is defined and unused | `globals.css:5` | Use or remove | still open: kept on purpose, `design-a11y.test.ts:63` asserts contrast on it |

Totals: 14 rows. Fixed on `main` at `5680264`: M1, M2a, M2b, M3, M4, M6, M7, M8, M9, M10; fixed on `main` in `5a362da`: the tab, dialog and toast items of M11. Partly met: M5 (primitives landed, only `Field` and `inputCls` adopted) and M11 (the input borders stay below the 3:1 UI minimum). Still open: the border part of M11, the evidence-only M12, and M13, where `--bg-soft` is kept on purpose because the contrast suite asserts on it. Their Plane tickets stay open until the fix lands on `main`.

Lint-gate: `npx -y @google/design.md@0.4.0 lint apps/ai-model-router/DESIGN.md`, run from the repo root, must exit 0 with 0 errors on the final SHA before any gated merge; current result (2026-12-02, this file): exit 0, **0 errors, 3 warnings, 1 info** (it was 8 warnings while `fg-dim` was still #5c657d).

- Six `contrast-ratio` warnings cleared with the M7 fix: `components.card-header-subtitle`, `components.empty`, `components.nav-tab-hint`, `components.input-placeholder` and `components.table-header` reported 3.19:1 (#5c657d on #10131b) and `components.stat-label` reported 3.02:1 (#5c657d on #151925). At #7d87a1 every one of those pairs passes.
- The remaining `contrast-ratio` warning is gone: `components.notification-count` now uses `#06070c` on `#ff6b7e` at 7.34:1.
- The remaining warnings are `missing-primary` (no `primary` colour is declared; the code calls its brand colour `accent`, and this file keeps the code name on purpose, so the warning is accepted rather than fixed by renaming a token every component already uses) and `orphaned-tokens` for `border-hover` and `overlay` (both defined in `globals.css` and used by the code, the scrollbar thumb hover and the dialog scrim respectively, but the linter only scans component references).
- `token-summary` (info): 25 colours, 10 typography scales, 7 rounding levels, 12 spacing tokens, 42 components.

The linter reads only the pairs declared in the front matter, so it does not see the composited translucent rows or the on-accent count bubble in the page body; those numbers come from the measured tables above.

How the numbers in this file were produced: `grep` counts over `apps/ai-model-router/src/**/*.{ts,tsx}` excluding `*.test.*` for every class, hex and attribute count; `git show origin/main:...` for the token block; WCAG 2.x relative-luminance maths over the token hex values with sRGB alpha compositing for the translucent rows; `apps/ai-model-router/scripts/check-design-tokens.sh` for the off-palette ratchet, which is narrower than a raw scan because it counts a fixed alias set (81 before AICOMPUTE-45, 10 after; wave 2 then took the count to 0 and the baseline to 0).

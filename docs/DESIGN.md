---
version: alpha
name: AI Compute
description: Repo-level design system for ai-computer. Governs the one shipped UI, the dark-only operator console in apps/ai-model-router. Every value below is taken from apps/ai-model-router/src/app/globals.css and the component source.
colors:
  # Source: apps/ai-model-router/src/app/globals.css :root, lines 4 to 26. Token names equal the CSS variable names, so `colors.fg-dim` is `var(--fg-dim)`.
  bg: "#07080c"
  bg-soft: "#0c0e14"
  panel: "#10131b"
  panel-2: "#151925"
  border: "#212738"
  border-soft: "#1a1f2e"
  fg: "#e8ecf5"
  fg-muted: "#8b94ad"
  fg-dim: "#5c657d"
  accent: "#6c8cff"
  on-accent: "#06070c"
  accent-2: "#a56cff"
  good: "#3ddc97"
  warn: "#ffb45c"
  bad: "#ff6b7e"
  chart-1: "#6c8cff"
  chart-2: "#a56cff"
  chart-3: "#3ddc97"
  chart-4: "#ffb45c"
  chart-5: "#ff6b7e"
  chart-6: "#4fd6e8"
  chart-7: "#ffd76c"
  chart-8: "#ff8ac4"
typography:
  # Families: Geist (--font-geist-sans) and Geist Mono (--font-geist-mono), loaded with next/font/google in src/app/layout.tsx, latin subset. Keys are the Tailwind classes used in code, so a key is greppable.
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
  text-11px:
    fontFamily: Geist
    fontSize: 11px
    fontWeight: 400
    lineHeight: 1.5
  label-caps:
    fontFamily: Geist
    fontSize: 11px
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: 0.05em
  text-10px:
    fontFamily: Geist
    fontSize: 10px
    fontWeight: 400
    lineHeight: 1.5
  text-9px:
    fontFamily: Geist
    fontSize: 9px
    fontWeight: 600
    lineHeight: 1.5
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
  mono-11px:
    fontFamily: Geist Mono
    fontSize: 11px
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: "\"tnum\""
rounded:
  # Tailwind v4 default radius scale. There is no custom radius token.
  sm: 0.25rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  2xl: 1rem
  full: 9999px
spacing:
  # Tailwind v4 default 0.25rem step. Keys are the class suffix, so `spacing.3` is p-3 / gap-3.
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
  container-max: 1600px
components:
  app-background:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.fg}"
  card:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.fg}"
    rounded: "{rounded.2xl}"
    padding: 20px
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.text-sm-semibold}"
    rounded: "{rounded.xl}"
    padding: 10px 20px
  input:
    backgroundColor: "{colors.panel-2}"
    textColor: "{colors.fg}"
    typography: "{typography.text-sm}"
    rounded: "{rounded.lg}"
    padding: 10px 12px
  tab-active:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.text-sm}"
    rounded: "{rounded.lg}"
    padding: 10px 16px
---

# AI Compute design system

## Overview

This repo holds agent skills, AI tooling configuration and one web app. Only one surface has a user interface, and this file is the repo-level entry point to its design system: the shared scales, the cross-app rules, and the list of places where the code and the rules disagree.

Measured on `origin/main` at `da5d79d` (2026-11-29) over 144 source files (19 `.tsx`, 125 `.ts`), with `*.test.*` excluded. Every count and colour below comes from that scan, `apps/ai-model-router/src/app/globals.css`, or a contrast calculation over the token hex values. Nothing is invented or copied from an older document.

| Surface | Stack | Design spec |
|---|---|---|
| `apps/ai-model-router` | Next.js 16.4.5, React 19.3.1, Tailwind CSS v4 (`@tailwindcss/postcss ^4`), no component library, Geist fonts via `next/font/google` | `apps/ai-model-router/DESIGN.md` (canonical app spec, Google DESIGN.md format) |
| `apps/ollama-router` | Python package (`ollama_router/`: `router.py`, `server.py`, `ollama.py`, `registry.py`, `bench.py`) plus `tests/test_router.py` | none: it ships no UI |
| `skills/`, `hermes/`, `claude/`, `scripts/`, `docs/` | Markdown, YAML, shell | none: content, not interface |

There is no second web client in this repo. A static Ollama client (`static/index.html`, `static/styles.css`) was reported for `apps/ollama-router`, but `git ls-files` at this commit lists exactly one `.html`/`.css` file in the whole repo: `apps/ai-model-router/src/app/globals.css`. Nothing else in this repo has a palette, a font or a layout to follow.

The product is a single-operator admin console: one page for AI providers, keys and endpoints, a router that recommends a model per task, prompt logs and cost analytics. The reader is technical and scans dense tables, ids and dollar figures, so the tone is quiet and data first: near-black surfaces, one blue accent with a violet partner, monospaced numbers, no decoration that does not carry information.

Token sources, in order of authority:

1. `apps/ai-model-router/src/app/globals.css`: the `:root` variables (the only colour source), the `@theme inline` Tailwind mapping, the body gradients, the scrollbar, the keyframes.
2. `apps/ai-model-router/src/app/layout.tsx`: font loading and `<html lang="en">`.
3. `apps/ai-model-router/src/components/ui.tsx`: the shared primitives and `CHART_COLORS`.

Document map:

- `docs/DESIGN.md` (this file): repo entry point, shared scales, cross-app rules, hard rules, open mismatches. Update it when a palette, type, radius or motion value changes.
- `apps/ai-model-router/DESIGN.md`: the canonical app spec in Google DESIGN.md format, with the full per-component token table and the fidelity record. When this file and the app spec disagree on a component detail, the app spec wins and this file gets corrected.
- `apps/ai-model-router/scripts/check-design-tokens.sh` (`pnpm lint:design`): the ratchet that fails when raw hex or off-palette Tailwind colour counts rise above their committed baseline.
- `docs/design-audit.md`, `docs/screenshots/01` to `06`, and a refreshed `apps/ai-model-router/DESIGN.md` exist on the local branch `design/design-md-wave2` at `3a5b13e` and are not on `main` yet. Until that branch merges, the app spec on `main` is the older `7ab47bc` baseline and this file is the current measurement.

## Colors

Every colour is a CSS variable in `globals.css` `:root`. Components read them as Tailwind arbitrary values, `bg-[var(--panel)]`, `text-[var(--fg-dim)]`, `border-[var(--border)]`, often with an opacity modifier (`bg-[var(--panel)]/80`, `bg-[var(--bad)]/10`). That pattern is used 720 times in component source and is the house style.

| Token | Value | Role in code | On `panel` |
|---|---|---|---|
| `bg` | `#07080c` | page background, scrollbar thumb border | n/a |
| `bg-soft` | `#0c0e14` | defined, no component uses it (M13) | n/a |
| `panel` | `#10131b` | cards at 80 percent, nav bar at 60, toolbar inputs, dialogs, toasts, menus | n/a |
| `panel-2` | `#151925` | nested surfaces: stats, form inputs at 60, hover fill, chart tracks, tooltips | n/a |
| `border` | `#212738` | default border (`* { border-color: var(--border) }`), input and card borders | 1.25:1 |
| `border-soft` | `#1a1f2e` | dividers inside cards, stat borders, chart grid lines | 1.13:1 |
| `fg` | `#e8ecf5` | primary text and numbers | 15.69:1 |
| `fg-muted` | `#8b94ad` | secondary text, numeric cells, stat sub-lines | 6.13:1 |
| `fg-dim` | `#5c657d` | tertiary text: captions, caps labels, table headers, placeholders, axis labels, empty states | 3.19:1, fails AA for small text (M7) |
| `accent` | `#6c8cff` | the interaction colour: active tab, primary button, focus border, range input, main chart series | 6.04:1 |
| `on-accent` | `#06070c` | text and icons on accent fills | 6.55:1 on `accent`, 5.93:1 on `accent-2` |
| `accent-2` | `#a56cff` | end stop of the accent gradient only (wordmark, two gradient CTAs, progress bar) | 5.47:1 |
| `good` | `#3ddc97` | success, healthy, third chart series | 10.51:1 |
| `warn` | `#ffb45c` | warnings, budget badges | 10.55:1 |
| `bad` | `#ff6b7e` | errors, destructive actions, unread dot | 6.77:1 |
| `chart-1` to `chart-8` | see front matter | categorical chart series, exposed only through `CHART_COLORS` in `ui.tsx` | chart-6 10.71:1, chart-7 13.43:1, chart-8 8.56:1 |

`chart-1` to `chart-5` repeat `accent`, `accent-2`, `good`, `warn`, `bad`. `chart-6` to `chart-8` exist only for charts.

Rules:

- Never write a colour outside `globals.css`. Component code says `var(--token)`, always.
- Text on an accent fill uses `var(--on-accent)`, never the literal `#06070c`. Today 4 uses do it correctly in `SettingsPanel.tsx` and 34 literals remain (M1).
- Status colour is never the only carrier. Pair it with a word ("down", "over budget", "stale").
- The two body radial gradients (`rgba(108, 140, 255, 0.09)` and `rgba(165, 108, 255, 0.08)`, `background-attachment: fixed`) belong to `globals.css`. Do not reproduce them in a component.

## Typography

Two families, both loaded with `next/font/google` in `src/app/layout.tsx` with the `latin` subset:

- **Geist** (`--font-geist-sans`, mapped to `--font-sans`): all interface text. Body stack is `var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif`.
- **Geist Mono** (`--font-geist-mono`, `font-mono`): numbers, money, ids, model ids, timestamps, keys (93 uses), with `tabular-nums` on 16 of them.

Scale in real use on this checkout:

| Class | Size / line height | Uses | Role |
|---|---|---|---|
| `text-2xl font-semibold tracking-tight` | 24px / 32px | 6 | page title (`AppShell` h1), headline numbers |
| `text-xl` | 20px / 28px | 1 | `Stat` value |
| `text-lg` | 18px / 28px | 5 | section numbers, donut centre value |
| `text-sm` | 14px / 20px | 131 | default body, inputs, buttons, tab labels |
| `text-xs` | 12px / 16px | 115 | secondary text, tables, small buttons, legends |
| `text-[11px]` | 11px | 63 | caps labels, stat sub-lines, mono meta |
| `text-[10px]` | 10px | 26 | tab hints, axis labels, tooltips, badges |
| `text-[9px]` | 9px | 1 | notification count |

Weights: 400 default, `font-medium` (60 uses) for labels and list names, `font-semibold` (60) for titles, values and primary buttons. `text-base` is never used (0 uses): body copy is 14px.

The caps label pattern is `text-[11px] font-medium uppercase tracking-wider text-[var(--fg-dim)]`, used for form labels and stat labels (38 `uppercase` uses, 20 `tracking-wider`).

Rules:

- Numbers that get compared use `font-mono tabular-nums` and one of `fmtUsd`, `fmtNum`, `fmtPct` from `ui.tsx`.
- New text uses a named step from the table. Do not add a fourth pixel size: 90 uses of 9px to 11px are already the largest open typography debt (M6), and new work should reach for `text-xs` (12px) first.
- No new font family, no `@font-face`, no `@import` of a web font, no Arabic font until RTL support is actually added.

## Layout

Spacing uses the Tailwind v4 default 4px step with no custom scale. Most used steps by class count: `2` (8px, 264), `3` (12px, 211), `1` (4px, 152), `4` (16px, 86), `1.5` (79), `5` (20px, 55), `2.5` (54), `0.5` (31). Arbitrary spacing appears once (`gap-[3px]` in `HourHistogram`).

Container: `AppShell` root is `mx-auto w-full max-w-[100rem] flex-1 px-4 py-6 sm:px-6 lg:px-8`, so 1600px maximum with 16px, 24px and 32px side padding as the viewport grows. The login screen is a narrow centred column.

Grids: 33 `grid-cols` uses, responsive variants `sm:grid-cols` (13), `xl:grid-cols` (9), `md:grid-cols` (6), `lg:grid-cols` (4).

Breakpoints, Tailwind v4 defaults, no custom screens:

| Prefix | Width | Uses | Where it does work |
|---|---|---|---|
| `sm` | 40rem / 640px | 14 | padding, two column stat rows |
| `md` | 48rem / 768px | 14 | panel grid changes |
| `lg` | 64rem / 1024px | 5 | shell padding, wide tables |
| `xl` | 80rem / 1280px | 13 | dense dashboard and analytics grids |
| `2xl` | 96rem / 1536px | 0 | unused, and the container stops growing at 1600px |

Mobile first: base classes are the narrow layout and prefixes widen it. There is no sidebar and no `dir` based layout switch.

### RTL and Arabic

There is no RTL support today, and this is a deliberate stance, not an oversight: `<html lang="en">` in `layout.tsx` with no `dir`, 0 logical-property utilities (`ms-*`, `me-*`, `ps-*`, `pe-*`, `text-start`, `text-end`), no locale routing and no Arabic font. The 9 `dir=` matches in component source are `SortHeader` sort-direction props in `DashboardPanel.tsx`, not text direction.

The app is an English admin tool for one operator, so Arabic is out of scope until Hazem asks for it. When it is added, do it in this order, as one change, not incrementally:

1. Set `dir` on `<html>` per locale (or `dir="rtl"` for a single Arabic build) and add `lang="ar"`.
2. Convert physical utilities to logical ones across the panels (`ml-*` to `ms-*`, `left-0` to `start-0`, `text-left` to `text-start`), and mirror direction icons (chevrons, arrows) only, never logos, numbers, charts or code.
3. Add an Arabic font through `next/font`, with an Arabic subset, and put it in the body stack behind the Latin family so Latin model ids keep Geist.
4. Re-check every contrast pair in both directions and screenshot an Arabic screen at 1280px and 390px before calling it done.

## Elevation & Depth

Depth comes from surface steps (`bg`, then `panel`, then `panel-2`), 1px borders and translucency, not from shadows.

- Cards sit at `bg-[var(--panel)]/80 backdrop-blur-sm` (3 `backdrop-blur` uses) over the fixed body gradients.
- Shadows are used only on floating layers: `shadow-xl` twice (toasts, notification menu), `shadow-2xl` once (log detail dialog). No shadow token exists and no arbitrary shadow is used.
- Scrim behind the log dialog is `bg-black/70 backdrop-blur-sm`, a raw Tailwind colour (M2).
- z-index uses Tailwind defaults only, 4 uses: `z-10` chart tooltip, `z-40` notification menu, `z-50` toasts and dialog. No arbitrary `z-[...]`.

## Shapes

Tailwind v4 default radius scale, counted on this checkout:

| Class | Value | Uses | Where |
|---|---|---|---|
| `rounded-2xl` | 16px | 3 | `Card`, login form, log dialog |
| `rounded-xl` | 12px | 57 | stat, empty state, nav bar, large buttons, toolbar inputs, toasts, alerts, menus |
| `rounded-lg` | 8px | 70 | tabs, form inputs, small buttons, menu items, icon buttons |
| `rounded-md` | 6px | 48 | compact buttons, tooltips |
| `rounded` / `rounded-sm` | 4px | 37 / 1 | tiny chips, legend swatches, histogram bars |
| `rounded-full` | 9999px | 20 | progress tracks and fills, badges, status dots, count bubble |

Nesting rule in practice: the outer container is one step larger than its children (card 2xl, stat xl, input lg, chip md). No arbitrary `rounded-[...]` exists and none may be added.

## Components

All shared primitives live in `apps/ai-model-router/src/components/ui.tsx`. The shell, tab bar, toast stack and notification menu live in `AppShell.tsx`; toast state is `useToasts` in `store.ts`. There is no Button, Input, Select, Table, Badge, Dialog or Toast primitive: 95 buttons, 83 inputs, 23 selects, 4 textareas and 13 tables are written inline in the panels (M5). Until those primitives exist, the class strings below are the contract.

### Cards (`ui.tsx`, `Card`)
`rounded-2xl border border-[var(--border)] bg-[var(--panel)]/80 backdrop-blur-sm`, optional header `border-b border-[var(--border-soft)] px-5 py-3.5` with a `text-sm font-semibold tracking-tight` title and a `text-xs` fg-dim subtitle, body `p-5`. Props: `title`, `subtitle`, `action`, `className`.
- Do: wrap every panel section in `Card`, and put buttons in the `action` slot.
- Don't: rebuild a card as a plain `section` with a different radius or padding.

### Stats (`ui.tsx`, `Stat`)
`rounded-xl border-[var(--border-soft)] bg-[var(--panel-2)]/60 px-4 py-3`, caps label, value in `font-mono text-xl font-semibold tabular-nums`, sub-line `text-[11px]` fg-muted. `tone` is `default | good | warn | bad | accent`.
- Do: choose `tone` for meaning (bad for errors, warn for budget pressure).
- Don't: build a local KPI tile with its own colours (DashboardPanel does, M2).

### Empty states (`ui.tsx`, `Empty`)
Dashed `rounded-xl border-[var(--border)]`, `min-h-[8rem]`, centred `text-sm` fg-dim, one plain sentence. Used by every chart primitive for its empty state.
- Do: use it for every empty list, table or chart.
- Don't: hide a section when it has no data, and don't put a call to action in it without also saying what the section is for.

### Charts (`ui.tsx`: `Donut`, `BarList`, `AreaChart`, `HourHistogram`, `ContextGauge`)
Hand written SVG and divs. Colours come from `CHART_COLORS` (`var(--chart-1)` to `var(--chart-8)`) and tokens, applied through inline `style`. `AreaChart` draws a 2.5px accent line with an accent gradient fill, a dashed `good` second series and dashed `border-soft` grid. `ContextGauge` switches good / warn / bad at 0.7 and 0.85 fill.
- Do: pass `var(--chart-n)` or a status token, and show `Empty` with no data.
- Don't: hardcode a series colour, and don't add a ninth chart colour without adding a token to `:root` and to both DESIGN.md files.

### Tabs and navigation (`AppShell.tsx`)
Horizontal scrollable bar (`overflow-x-auto rounded-xl border bg-[var(--panel)]/60 p-1.5`), 11 tabs. Tab is `rounded-lg px-4 py-2.5`, label `text-sm font-medium`, hint `text-[10px]`, inactive hover `bg-[var(--panel-2)]`, active `bg-[var(--accent)] text-[var(--on-accent)]` with the hint at 70 percent.
- Do: add a tab as data in the existing tab list, never as a custom nav item.
- Don't: add a second navigation pattern (sidebar, dropdown) to a panel.
- Known gap: no `role="tab"` or `aria-selected` on the tabs (M11).

### Buttons (inline, 95 uses)
Five variants, by frequency:
- Primary solid: `rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--on-accent)] hover:opacity-90 disabled:opacity-50`. Small: `rounded-lg px-3 py-1.5 text-xs`.
- Primary gradient (2 uses: login submit, router recommend): `w-full rounded-xl bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] px-4 py-3 text-sm font-semibold text-[var(--on-accent)] hover:opacity-90 disabled:opacity-50`.
- Secondary: `rounded-xl border border-[var(--border)] px-5 py-2.5 text-sm hover:bg-[var(--panel-2)]`, with `rounded-lg` and `rounded-md` sizes.
- Danger: `rounded-lg border border-[var(--bad)]/40 px-3 py-1.5 text-[var(--bad)] hover:bg-[var(--bad)]/10`.
- Text link and icon button: `text-xs hover:underline`; icon buttons are `rounded-lg border px-2.5 py-1.5` and carry `aria-label`.
States: hover is opacity 90 (primary) or a `panel-2` fill (secondary), disabled is `opacity-50` (37 `disabled:` uses), loading is a label change, focus is the browser default minus whatever `outline-none` removes (M9).
- Do: copy an existing variant string exactly, and keep one primary action per view.
- Don't: introduce a new colour for a button (`bg-indigo-600 text-white` appears in Playground and Compare, M2).

### Form fields (inline, 83 inputs, 23 selects, 4 textareas)
- Form input: `mt-1.5 w-full rounded-lg border border-[var(--border)] bg-[var(--panel-2)]/60 px-3 py-2.5 text-sm focus:border-[var(--accent)]`, mono variant for keys and ids.
- Toolbar input and select: `rounded-xl border bg-[var(--panel)]/70 px-4 py-2.5 text-sm placeholder:text-[var(--fg-dim)] focus:border-[var(--accent)]`.
- Label: a wrapping `<label>` with the caps label span above the field. Help text is `text-[11px]` fg-dim. An error is `rounded-lg border-[var(--bad)]/40 bg-[var(--bad)]/10 px-3 py-2 text-xs text-[var(--bad)]`.
- Range inputs are native with `accent-color: var(--accent)`. Form controls set `color-scheme: dark` in `globals.css`, which is what keeps native pickers dark.
- Do: label every field, and put the error next to the field it belongs to.
- Don't: use `dark:` variants on a field. That is exactly how Compare and Playground produce white controls on a light OS under a dark page (36 uses, 1.18:1, M2).

### Tables (inline, 13 uses)
Plain `<table>` in Dashboard, Analytics, Models and Logs panels. Header `text-xs uppercase text-[var(--fg-dim)]`, rows `border-t border-[var(--border)]` or `/50`, cells `py-2` or `px-3 py-2`, numeric columns `text-right font-mono tabular-nums`. Sortable headers use `SortHeader` in `DashboardPanel.tsx`.
- Do: right align and mono every numeric column, and keep the header row the same in every table.
- Don't: put a button row inside a table cell without a confirm step for destructive actions.

### Badges and status dots (inline)
Badge: `rounded-full bg-[var(--warn)]/15 px-2 py-0.5 text-[10px] text-[var(--warn)]`, same shape with good, bad and accent. Chip toggle: `rounded-full border px-2.5 py-1 text-[11px] transition-colors`. Dot: `h-1.5 w-1.5 rounded-full bg-[var(--bad)]` or warn. Count bubble: `rounded-full bg-[var(--bad)] text-[9px] font-semibold text-white`, whose white on bad is 2.74:1 (M11).
- Do: keep badges to one line and one status each.
- Don't: use a status colour as decoration, and don't use pure white text on a status fill.

### Alerts and banners
Error banner: `rounded-xl border border-[var(--bad)]/40 bg-[var(--bad)]/10 px-4 py-3 text-sm text-[var(--bad)]`. `BudgetBanner.tsx` follows the same tinted pattern with warn.
- Do: lead with what happened, then the number or link that fixes it.

### Toasts (`AppShell.tsx` plus `useToasts` in `store.ts`)
Fixed `bottom-5 right-5 z-50`, stack `gap-2`. Each toast is `amr-in max-w-sm rounded-xl border px-4 py-3 text-sm shadow-xl backdrop-blur`, with panel background and border and text coloured by tone through inline `style`. No `role="status"` or `aria-live` on the stack; the only live region in the app is a status div in `HermesPanel.tsx` (M11).
- Do: call `onToast` or `push` from a panel, one message per outcome.
- Don't: add a second toast layer, or report an error only in a toast when the panel also needs to show it.

### Dialog (`LogsPanel.tsx`, log detail, the only dialog)
Scrim `fixed inset-0 z-50 bg-black/70 p-4 backdrop-blur-sm`, closes on scrim click. Panel `amr-in mt-8 w-full max-w-3xl rounded-2xl border bg-[var(--panel)] shadow-2xl`, header built like a card header. No `role="dialog"`, no `aria-modal`, no Escape handler and no focus trap (M11).
- Do: reuse this shape for a second dialog and fix the semantics at the same time.
- Don't: add a dialog without Escape handling, focus return and `aria-modal`.

### Notification menu (`AppShell.tsx`, `NotificationBell`)
Popover `absolute right-0 z-40 mt-2 w-80 rounded-xl border bg-[var(--panel)] p-2 shadow-xl`, items `rounded-lg px-2.5 py-2 text-xs hover:bg-[var(--panel-2)]`, read items fg-dim. Closes on outside mousedown only, no Escape, no menu roles.

## Do's and Don'ts

Do:

- Take every colour from `:root` as `var(--token)`, and use opacity modifiers for tints instead of new hex values.
- Build sections from `Card`, numbers from `Stat`, empty states from `Empty`, charts from the `ui.tsx` primitives and `CHART_COLORS`.
- Keep one primary action per view, and use the gradient CTA only for a full width hero action.
- Put money, counts and ids in `font-mono tabular-nums` and format them with `fmtUsd`, `fmtNum` or `fmtPct`.
- Design every data view for loading, empty, error and success.
- Change the design system by changing `globals.css` and the DESIGN.md files in the same commit, then lower the ratchet baseline if the change removes violations.

Don't:

- Don't use Tailwind palette colours (`zinc-*`, `indigo-*`, `red-*`, `white`, `black`) or `dark:` variants. The app is dark only and has its own palette.
- Don't write a raw hex, `rgb()` or `hsl()` value in any `.tsx` or `.ts` file outside a token file.
- Don't add a font, shadow, radius or z-index value outside the scales above.
- Don't add a second Button, Input, Dialog or Toast implementation. Extract a primitive into `ui.tsx` instead.
- Don't carry status by colour alone.
- Don't fix a mismatch opportunistically inside an unrelated change. Record it (see Known mismatches) and let it get a ticket.

## Motion

Defined in `globals.css`:

- `.amr-in`: keyframes `amr-fade-up`, opacity 0 to 1 with `translateY(6px)` to 0, `0.28s ease-out both`. Used 7 times: main panel, toasts, dialog, `BarList` rows with a 30ms stagger.
- `.amr-pulse`: opacity 1 to 0.45, `1.4s ease-in-out infinite`. Used 4 times for "syncing" and live states.

In components: `transition-colors` (9), `transition-opacity` (1), `transition-all` (1), two arbitrary transitions, `duration-300` (1, histogram bars), `duration-500` (2, bar and progress widths), one `animate-pulse`.

Allowed durations: 150ms (Tailwind default), 280ms (`amr-in`), 300ms, 500ms, and the 1.4s pulse loop. Easing is `ease-out` for entrances and `ease-in-out` for loops.

Reduced motion is not handled on `main`: there is no `prefers-reduced-motion` block in `globals.css` (M8). The rule stands regardless: any new animation must be disabled by a reduced-motion rule, and the shared block belongs in `globals.css`, not in a component. Branch `fix/AICOMPUTE-24-design-a11y-quick-fixes` (`08d68b7`) contains that block already.

## Accessibility

Target is WCAG 2.2 AA: 4.5:1 for body text, 3:1 for text at 24px or 18.66px bold, and 3:1 for interface parts (borders that define a control, focus rings, icons).

Contrast, computed from the token hex values on solid backgrounds. Translucent cards sit between `panel` and `bg`, so the `bg` column is the worst case.

| Foreground | `bg` | `panel` | `panel-2` | AA text |
|---|---|---|---|---|
| `fg` #e8ecf5 | 16.92 | 15.69 | 14.82 | pass |
| `fg-muted` #8b94ad | 6.61 | 6.13 | 5.79 | pass |
| `fg-dim` #5c657d | 3.44 | 3.19 | 3.02 | **fail** (M7) |
| `accent` #6c8cff | 6.51 | 6.04 | 5.71 | pass |
| `accent-2` #a56cff | 5.90 | 5.47 | 5.17 | pass |
| `good` #3ddc97 | n/a | 10.51 | 9.92 | pass |
| `warn` #ffb45c | n/a | 10.55 | 9.97 | pass |
| `bad` #ff6b7e | n/a | 6.77 | 6.39 | pass |

Text on fills: `on-accent` #06070c on `accent` is 6.55:1 and on `accent-2` 5.93:1, both pass. Pure white on `bad` is 2.74:1 and fails (M11).

Non-text: `border` on `panel` is 1.25:1 and `border-soft` on `panel` 1.13:1, so an input boundary defined only by its border does not meet 3:1 (M11). `accent` on `panel` is 6.04:1, which is why the accent focus ring colour is sound. The light OS failure is the sharpest one: form controls that follow `dark:` go to `#ffffff` while the page stays `#07080c`, and `fg` on `#ffffff` is 1.18:1.

Focus and keyboard: 14 `outline-none` uses and 0 `focus-visible:` rules in component source on `main`; inputs show only a 1px accent border change (M9). Every interactive element still needs a visible focus indicator, so new work adds `focus-visible` styling and the shared ring lands in `globals.css`.

Semantics: 19 `aria-label`, 1 `aria-hidden`, 3 `role=` and 1 `aria-live` in component source. Tabs have no tab roles, the dialog has no dialog role or focus trap, the toast stack is not a live region. Icon-only buttons do carry `aria-label` (for example the notification bell).

Targets: compact buttons at `px-3 py-1.5 text-xs` are about 28px tall, above the 24px minimum. Text link buttons can fall below it.

Never assume a pair passes. Compute it: relative luminance per WCAG, then `(L1 + 0.05) / (L2 + 0.05)`. A rendered screenshot at 1280px and 390px is required evidence for any UI change, and `docs/screenshots/` on the pending design branch shows the shape that evidence takes.

## HARD RULES

1. Colours come only from `:root` in `apps/ai-model-router/src/app/globals.css` and are read as `var(--token)`.
2. A new colour is a `:root` token first, then a row in this file and in the app DESIGN.md, then a use. Never the other order.
3. No raw hex, `rgb()`, `hsl()`, `bg-[#...]` or Tailwind palette colour (`zinc-*`, `indigo-*`, `red-*`, `white`, `black`) in `.tsx` or `.ts`, and no `dark:` variants.
4. Text on accent is `var(--on-accent)`, not `#06070c`.
5. Fonts are Geist and Geist Mono through `next/font` in `layout.tsx` only. Numbers are `font-mono tabular-nums`.
6. Reuse `Card`, `Stat`, `Empty`, the chart primitives and `CHART_COLORS`. New shared UI goes into `ui.tsx`, never a second copy in a panel.
7. Radius, spacing, shadow and z-index come from the Tailwind scales in this file. No arbitrary `rounded-[...]`, `shadow-[...]`, `z-[...]`, `p-[...]`.
8. Every interactive element has a visible focus state, every icon-only button an `aria-label`, and every data view loading, empty and error handling.
9. Motion uses `amr-in`, `amr-pulse` or the listed durations, and must be covered by the `prefers-reduced-motion` rule.
10. `pnpm lint:design` must pass in `apps/ai-model-router`. If you remove a raw value, lower the baseline in `scripts/check-design-tokens.sh` in the same commit.

Shared Beinno basics (logo use, two language versions for promo video) live in the family `beinno-design-system` skill and are not repeated here. This app ships no logo of its own: the wordmark is the text "AI Model Router" with the accent gradient on "Router".

## Known mismatches

Re-measured on `da5d79d`. The app spec's ID column is kept so the two files and the Plane tickets use the same labels. "Fix ready" names the branch that already contains a fix, which still needs a reviewer and a merge.

| ID | Mismatch on `main` today, with evidence | Where | Fix ready |
|---|---|---|---|
| M1 | 34 literal `#06070c` remain, although `--on-accent` exists (globals.css line 14) and 4 uses already read it | HermesPanel 17, RouterPanel 5, ModelsPanel 3, ProvidersPanel 2, AnalyticsPanel 2, AppShell 2, DashboardPanel 1, LoginForm 1, SettingsPanel 1 | no |
| M2a | 98 off-palette Tailwind colour classes (ratchet counts 81 in its narrower pattern): PlaygroundPanel 45, ComparePanel 35, settings.rules.ts 6, SettingsPanel 5, DashboardPanel 5, AppShell 1, LogsPanel 1 | those files | no |
| M2b | 36 `dark:` variants (PlaygroundPanel 20, ComparePanel 16). Tailwind v4 `dark:` follows the OS, so a light OS puts `#ffffff` controls under a `#07080c` page: `fg` on white is 1.18:1 | PlaygroundPanel, ComparePanel | no |
| M3 | Scrollbar thumb hover is the raw value `#2d364d` | globals.css line 77 | no |
| M4 | `HourHistogram` uses `var(--accent2)`, which does not exist (the variable is `--accent-2`), so the bar gradient is invalid | ui.tsx 381 | yes, `08d68b7` |
| M5 | No Button, Input, Select, Table, Badge or Dialog primitive: 95 buttons, 83 inputs, 23 selects, 4 textareas, 13 tables inline | all panels | no |
| M6 | 90 uses of 9px to 11px text with no named token (63 at 11px, 26 at 10px, 1 at 9px) | HermesPanel and others | no |
| M7 | `--fg-dim` #5c657d fails AA for small text: 3.44 on bg, 3.19 on panel, 3.02 on panel-2, over 139 text uses | globals.css line 12 | yes, `08d68b7` (#7d87a1: 5.58, 5.17, 4.89) |
| M8 | No `prefers-reduced-motion` handling | globals.css | yes, `08d68b7` |
| M9 | No visible focus: 14 `outline-none`, 0 `focus-visible:` rules | all panels, AppShell | yes, `08d68b7` |
| M10 | `@theme inline` aliases (`bg-panel`, `text-dim`, `accent2`) are defined and used 0 times, while components use `var()` 720 times: two names for one colour | globals.css lines 29 to 44 | no |
| M11 | Semantics: white on `bad` 2.74:1, input borders 1.25:1, tabs without tab roles, dialog without role/Escape/focus trap, toast stack without a live region | AppShell, LogsPanel, panels | no |
| M12 | Screenshot evidence covers 1280px dark LTR only, and lives on the pending branch; 390px mobile, light OS and RTL were never captured because there is no light theme and no RTL | docs/screenshots (pending branch) | partial |
| M13 | `--bg-soft` is defined and used 0 times | globals.css line 5 | no |

Two claims from the older app spec no longer hold on `main` and are corrected here: M1's remedy ("add `--on-accent` to `:root`") is already done, and the accessibility counts moved (19 `aria-label` now, not 3; 95 buttons, not 84; 90 pixel-size uses, not 77). The refreshed app spec on `design/design-md-wave2` carries the newer counts.

## Changing the design system

1. Change the token in `globals.css` first, with the reason in the commit message.
2. Add or update the row in `apps/ai-model-router/DESIGN.md` and in this file, with the measured contrast for every pair the token is used on.
3. Run, from `apps/ai-model-router`:

```bash
pnpm lint:design    # token ratchet, must exit 0
pnpm typecheck      # next typegen && tsc --noEmit
pnpm lint           # eslint src --max-warnings 0
pnpm test           # vitest run
pnpm build
```

4. Check the rendered result at 1280px and 390px, in the browser, before reporting. A token change with passing tests and no screenshot is not verified.
5. If the change removes raw values, lower `HEX_BASELINE` or `OFF_PALETTE_BASELINE` in `scripts/check-design-tokens.sh` in the same commit, so the gain cannot come back.

# AI Model Router code audit for DESIGN.md

Source of truth: current checkout `fix/phase-docs-plane-only-wording` at `22ad363d2d8eff054a2e79ad3086ac603416d338`. App root: `apps/ai-model-router`. Every claim below comes from files in this repo or from a live local run of the production build. No tokens were invented.

## 1. UI stack and versions

`apps/ai-model-router/package.json`:

- Next.js `15.5.14`, React `19.2.3`, react-dom `19.2.3`.
- Tailwind CSS `^4.2.2` through `@tailwindcss/postcss ^4.2.2`; no `tailwind.config.*` file exists. Theme aliases are declared in CSS with `@theme inline` in `src/app/globals.css` lines 28 to 43.
- lucide-react `^0.577.0` (icons), recharts `^3.7.0` (charts), clsx `^2.1.1`, zod `^4.3.6`.
- TypeScript `^5.9.3`, Vitest `^4.0.18`, Playwright `^1.58.2`, `@google/design.md ^0.6.2`.
- No shadcn/ui, Radix, MUI, Chakra or other component library is installed.
- Node requirement: `>=20.19.0`.

Other UI in this repo: `apps/ollama-router/static/index.html` and `static/styles.css` form a separate static Ollama client. They do not import the router tokens and are outside the Next.js app. `docs/screenshots/` contains the evidence captured for this audit.

## 2. Token sources and exact values

Primary source: `apps/ai-model-router/src/app/globals.css`, `:root`, lines 2 to 27. Token names below are the exact CSS variable names used in code.

| Token | Value | Role in code |
|---|---|---|
| `--bg` | `#07080c` | app background |
| `--bg-soft` | `#0c0e14` | defined; no usage found in component source |
| `--panel` | `#10131b` | card and surface background |
| `--panel-2` | `#151925` | nested surface background |
| `--border` | `#212738` | primary border and focus-ring offset surface |
| `--border-soft` | `#1a1f2e` | subtle border |
| `--fg` | `#e8ecf5` | primary text |
| `--fg-muted` | `#8b94ad` | secondary text |
| `--fg-dim` | `#7d87a1` | tertiary text, labels, placeholders |
| `--accent` | `#6c8cff` | primary action, focus ring, active tab |
| `--on-accent` | `#06070c` | defined; components still use literal `#06070c` instead of `var(--on-accent)` |
| `--accent-2` | `#a56cff` | gradient and chart accent |
| `--good` | `#3ddc97` | success |
| `--warn` | `#ffb45c` | warning |
| `--bad` | `#ff6b7e` | error |
| `--chart-1` | `#6c8cff` | chart series 1 |
| `--chart-2` | `#a56cff` | chart series 2 |
| `--chart-3` | `#3ddc97` | chart series 3 |
| `--chart-4` | `#ffb45c` | chart series 4 |
| `--chart-5` | `#ff6b7e` | chart series 5 |
| `--chart-6` | `#4fd6e8` | chart series 6 |
| `--chart-7` | `#ffd76c` | chart series 7 |
| `--chart-8` | `#ff8ac4` | chart series 8 |

`@theme inline` aliases in the same file: `--color-bg: var(--bg)`, `--color-panel: var(--panel)`, `--color-panel2: var(--panel-2)`, `--color-line: var(--border)`, `--color-fg: var(--fg)`, `--color-muted: var(--fg-muted)`, `--color-dim: var(--fg-dim)`, `--color-accent: var(--accent)`, `--color-accent2: var(--accent-2)`, `--color-good: var(--good)`, `--color-warn: var(--warn)`, `--color-bad: var(--bad)`, `--font-sans: var(--font-geist-sans)`, `--font-mono: var(--font-geist-mono)`. Source grep found no component using the `--color-*` alias classes; components use `bg-[var(--...)]`, `text-[var(--...)]` and the custom `.btn`, `.btn-primary`, `.card`, `.tab`, `.input` classes.

## 3. Fonts actually loaded

`src/app/layout.tsx` imports `Geist` and `Geist_Mono` from `next/font/google`, with `subsets: ["latin"]`, `display: "swap"`, variables `--font-geist-sans` and `--font-geist-mono`. Both are variable fonts; no explicit weight array is passed. `src/lib/security-headers.ts` mentions next/font only in a comment about same-origin hosting. No `@font-face`, remote font `<link>`, Arabic font, or other family is loaded.

Rendered check at 1280x900: `getComputedStyle(document.body).fontFamily` returned `Geist, "Geist Fallback", ui-sans-serif, system-ui, sans-serif`.

## 4. Type, spacing, radius, shadow and z-index in real use

Type: Tailwind defaults. Source grep over `src/**/*.tsx` excluding tests found `text-sm` 131 uses, `text-xs` 111, `text-2xl` 6, `text-lg` 5, `text-xl` 1. Pixel sizes `text-[9px]`, `text-[10px]` and `text-[11px]` total 90 uses across source files, led by `src/components/HermesPanel.tsx` (39), `src/components/RouterPanel.tsx` (13), `src/components/ProvidersPanel.tsx` (9) and `src/components/LogsPanel.tsx` (9). `font-mono tabular-nums` is used for numbers.

Spacing: no custom scale file. Tailwind spacing classes dominate. Most frequent: `px-3` 83, `py-2` 82, `px-2` 74, `py-1` 74, `py-1.5` 52, `gap-2` 50, `py-2.5` 46, `gap-3` 36, `pr-3` 28, `px-4` 27, `pb-2` 27, `gap-4` 24. No `container` class was found.

Radius: `rounded-lg` 70, `rounded-xl` 57, `rounded-md` 48, `rounded` 33, `rounded-full` 20, `rounded-2xl` 3, `rounded-sm` 1. These are Tailwind defaults (6px, 8px, 12px, 16px, full). No arbitrary `rounded-[...]` was found.

Shadow: no shadow token. `globals.css` defines box shadows only on `.btn-primary`, `.card-highlight`, `button.btn:hover`, `.slow-scroll` and `.tab-line`. Tailwind `shadow-xl` appears twice and `shadow-2xl` once; `src/components/ui.tsx` uses the glow shadow on its cards.

z-index: `z-50` twice, `z-40` once, `z-10` once in component source. No `z-[...]` arbitrary value was found.

Breakpoints: Tailwind v4 defaults only (sm 40rem, md 48rem, lg 64rem, xl 80rem, 2xl 96rem). Source counts: `sm:` 14, `md:` 14, `xl:` 13, `lg:` 5. No custom media query for layout and no `dir` based layout switch.

Motion: `globals.css` defines `amr-fade-up 0.28s ease-out both`, `amr-pulse 1.4s ease-in-out infinite`, and `.slow-scroll` with a 9s linear scroll animation. Component transitions use Tailwind `transition-colors` (9), `transition` (2), `transition-all` (1), `transition-opacity` (1), `duration-300` (1), `duration-500` (2) and `animate-pulse` (1). A `prefers-reduced-motion: reduce` block sets `animation: none !important` and `transition: none !important` for all elements.

## 5. Core components and paths

- `src/components/ui.tsx`: shared data-display primitives `Card`, `Stat`, `Empty`, `Donut`, `BarList`, `AreaChart`, `HourHistogram`, `ContextGauge`, plus `CHART_COLORS` and `fmtUsd`, `fmtNum`, `fmtPct`. No Button, Input, Select, Textarea, Badge, Dialog or Toast primitive is exported.
- `src/components/AppShell.tsx`: tab navigation, header wordmark, toast stack, dialog/sheet containers, keyboard shortcut hint. Uses `.tab`, `.btn`, `.card` and `var(--*)` tokens.
- `src/components/LoginForm.tsx`: password setup and login forms.
- `src/components/HermesPanel.tsx`, `RouterPanel.tsx`, `ModelsPanel.tsx`, `ProvidersPanel.tsx`, `SettingsPanel.tsx`, `AnalyticsPanel.tsx`, `DashboardPanel.tsx`, `PlaygroundPanel.tsx`, `ComparePanel.tsx`, `LogsPanel.tsx`, `HealthPanel.tsx`, `BudgetBanner.tsx`, `PricingFreshnessBadge.tsx`: feature panels. Native `<button>`, `<input>`, `<select>` and `<table>` elements are styled inline, not through shared form primitives.
- Counts in component source: 95 `<button`, 83 `<input`, 23 `<select`, 4 `<textarea`, 13 `<table`. Only `Card`, `Empty` and the chart primitives from `ui.tsx` are reused widely; `Card` appears 55 times.

## 6. Dark mode mechanism

There is no theme toggle and no light theme. `:root` in `globals.css` applies the dark palette unconditionally. There is no `.dark` class strategy and no `@media (prefers-color-scheme: dark)` rule in `globals.css`.

Tailwind v4's `dark:` variant does follow the OS `prefers-color-scheme` by default. Only `PlaygroundPanel.tsx` (20) and `ComparePanel.tsx` (16) use `dark:` classes. Live check at 1280x900:

- OS dark: Compare input background computed to `lab(15.7305 0.613764 -2.16959)` (zinc-800), text `rgb(232, 236, 245)`, body background `rgb(7, 8, 12)`.
- OS light: the same input background computed to `rgb(255, 255, 255)` while body background stayed `rgb(7, 8, 12)` and text stayed `rgb(232, 236, 245)`. Contrast of `--fg` `#e8ecf5` on `#ffffff` is 1.18:1.

Evidence screenshot: `docs/screenshots/06-compare-light-os-mismatch.png`.

## 7. Arabic and RTL support

No Arabic UI support was found. `src/app/layout.tsx` sets `<html lang="en">` and no `dir`. There is no locale routing, no Arabic font and no logical-property utility usage (`ms-*`, `me-*`, `ps-*`, `pe-*`, `text-start`). The 9 `dir=` matches in component source are sort-direction props on `SortHeader` in `DashboardPanel.tsx` lines 86 to 90 and 128 to 131, not text direction. The single `arabic` match is a model-capability keyword in `src/lib/engine.ts` line 174. No RTL screenshot was taken because the app does not support RTL.

## 8. Violations with counts and example paths

Source scan over `src/**/*.ts*` excluding `*.test.*`:

- Raw hex colours in TSX: 34 uses. By file: `HermesPanel.tsx` 17, `RouterPanel.tsx` 5, `ModelsPanel.tsx` 3, `ProvidersPanel.tsx` 2, `AnalyticsPanel.tsx` 2, `AppShell.tsx` 2, `DashboardPanel.tsx` 1, `LoginForm.tsx` 1, `SettingsPanel.tsx` 1. Examples: `ProvidersPanel.tsx:121` `#06070c`, `ModelsPanel.tsx:243` `#06070c`, `AppShell.tsx` wordmark gradient stops.
- Off-palette Tailwind colours (zinc, gray, slate, neutral, red, green, blue, white, black, including opacity suffixes): 81 uses. By file: `PlaygroundPanel.tsx` 38, `ComparePanel.tsx` 33, `DashboardPanel.tsx` 4, `SettingsPanel.tsx` 4, `AppShell.tsx` 1, `LogsPanel.tsx` 1. Examples: `PlaygroundPanel.tsx:193` `text-zinc-700 dark:text-zinc-300`; `ComparePanel.tsx:22` `border-zinc-300 bg-white dark:border-zinc-600 dark:bg-zinc-800`; `AppShell.tsx:249` `text-white`.
- `dark:` variants: 36 uses, all in `PlaygroundPanel.tsx` (20) and `ComparePanel.tsx` (16).
- Pixel font sizes: 90 uses of `text-[9px]`, `text-[10px]`, `text-[11px]`; examples in `HermesPanel.tsx`, `RouterPanel.tsx`, `LogsPanel.tsx`.
- `aria-label` attributes: 19. `aria-hidden`: 0. `outline-none`: 0.
- No duplicated Button, Input, Select, Textarea, Badge, Dialog or Toast primitive was found, but the absence of those primitives leads to 95 inline buttons and 83 inline inputs with repeated class strings.
- `docs/design-audit.md` and `DESIGN.md` themselves are documentation, not token sources. The tracked `apps/ai-model-router/DESIGN.md` at this checkout had a stale front matter value `--fg-dim` recorded as `#5c657d` while the code has `#7d87a1`; this audit corrects that in the updated spec.

`pnpm lint:design` (the repo token ratchet) passed with exit 0, but it checks a narrow alias set and did not flag the raw hex, off-palette classes or OS-dependent `dark:` mismatch above.

## 9. Screenshots

Captured from the local production build at this checkout, 1280x900 viewport, throwaway `AMR_DATA_DIR` and `HERMES_HOME`, port 3117. No secrets were used; the local password was a disposable e2e value.

| Path | Screen | Mode |
|---|---|---|
| `docs/screenshots/01-hermes-dark-ltr.png` | Hermes landing (default tab) | OS dark, LTR |
| `docs/screenshots/02-router-dark-ltr.png` | Router tab | OS dark, LTR |
| `docs/screenshots/03-analytics-dark-ltr.png` | Analytics tab | OS dark, LTR |
| `docs/screenshots/04-logs-dark-ltr.png` | Logs tab | OS dark, LTR |
| `docs/screenshots/05-compare-dark-ltr.png` | Compare tab | OS dark, LTR |
| `docs/screenshots/06-compare-light-os-mismatch.png` | Compare tab with OS light | contrast failure evidence |

Light theme and Arabic RTL screenshots were not taken because the app has no light theme and no RTL support. Screenshots were captured through CDP and their file sizes and paths were verified on disk. Computed styles were read from the live DOM; the local vision model was unavailable, so visual review used computed styles, element geometry and captured PNGs rather than automated image analysis.

## 10. Code versus spec gaps for future Plane tickets

No Plane writes were made. These are the read-only findings for beinno-plane to file:

1. Raw `--on-accent` replacement: `src/components/*` uses literal `#06070c` 34 times although `:root` defines `--on-accent`.
2. Off-palette Tailwind colours: 81 uses, concentrated in `PlaygroundPanel.tsx` and `ComparePanel.tsx`.
3. OS-dependent `dark:` mismatch: 36 `dark:` variants in `PlaygroundPanel.tsx` and `ComparePanel.tsx` render white form controls under a light OS while the custom palette stays dark. Measured contrast 1.18:1 for `--fg` on white.
4. Pixel type sizes: 90 uses of 9px to 11px in `HermesPanel.tsx`, `RouterPanel.tsx`, `ProvidersPanel.tsx` and `LogsPanel.tsx`.
5. Missing form and dialog primitives: 95 inline buttons and 83 inline inputs across panels; `src/components/ui.tsx` has only data-display helpers.
6. Unused aliases and tokens: `--color-*` aliases in `globals.css` lines 28 to 43 have no component usage; `--bg-soft` is unused.
7. Stale DESIGN.md front matter found at this checkout: `fg-dim` was `#5c657d` instead of code value `#7d87a1`. Corrected in the updated spec on this branch.

# Writing and reviewing a Beinno DESIGN.md

Open this when you write a project's DESIGN.md from a brain's audit, or when
you review one. The format is Google's DESIGN.md spec
(`google-labs-code/design.md`, CLI `@google/design.md`): YAML front matter that
holds the tokens, then a Markdown body.

## Inputs to require from the project brain

The project brain owns the code audit and saves it in its repo as
`docs/design-audit.md` (or the repo's docs location). Do not audit a repo
yourself and do not start writing until the audit includes these, each with
file paths:

- UI stack and versions (Tailwind v3/v4, shadcn/ui, Radix, MUI, plain CSS...).
- Token sources: `tailwind.config.*`, `globals.css` / `:root` variables,
  `theme.ts`, MUI theme, and the exact names and values from them.
- Fonts actually loaded: `next/font`, `@font-face`, `<link>`, with the weights.
- Type scale, spacing, radius, shadow and z-index values in real use.
- Core components and where they live: button, input/select/checkbox, form
  layout, table, card, nav/menu, dialog/sheet, toast, badge, tabs.
- Dark mode mechanism (class, media query, none).
- Arabic/RTL support (`dir` handling, locale routing, Arabic font) or none.
- Breakpoints and layout containers.
- Motion: durations, easing, animation library.
- Violations: raw hex/rgb uses, one-off fonts, duplicate components, with counts
  and example paths.
- Screenshots of 3 to 5 key screens, light and dark, LTR and RTL where supported.

If an item is missing, ask the brain for it. Do not fill it in from a guess.

## File rules

- Location: `DESIGN.md` at the repo root, unless the repo keeps docs in `docs/`.
- Front matter starts with `version: alpha`, `name: <Product name>`, and a
  one-line `description`.
- Token names match the code names. If the code says `--primary` /
  `bg-primary`, the token is `colors.primary`. If the code says
  `brand-500`, the token is `colors.brand-500`. Never rename to make it look
  nicer, because agents must be able to grep the name.
- Token values are the real values from the code. When the code uses
  `hsl(var(--primary))` with `--primary: 222 47% 11%`, write the resolved colour
  (`"hsl(222 47% 11%)"`) and name the CSS variable in the prose.
- For dark mode, add sibling tokens with a `-dark` suffix (`background-dark`)
  or a clearly labelled Dark theme subsection. Use the same pattern in every
  Beinno DESIGN.md.
- Put hex colours and negative dimensions in quotes.
- Component variants are sibling keys (`button-primary-hover`), not nested.
- Components reference tokens (`"{colors.primary}"`), not raw values.

## Body sections, in this order

1. Overview: what the product is, who uses it, the tone in two or three lines,
   the stack, and the token source files.
2. Colors: each token with its role and its code name.
3. Typography: families, scale, weights, Arabic font and line-height rules.
4. Layout: spacing scale, containers, grid, breakpoints, RTL rules.
5. Elevation & Depth: shadows, z-index layers.
6. Shapes: radius scale and where each is used.
7. Components: one subsection per core component, with its path in the repo,
   its variants, its states (hover/focus/disabled/loading/error), and Do/Don't
   lines.
8. Do's and Don'ts: global rules.

After those, add (in this order, as unknown sections, which the spec keeps):

- Motion: durations, easing, reduced-motion behaviour.
- Accessibility: contrast results table (pair, ratio, pass/fail, light/dark),
  focus style, target sizes.
- HARD RULES: 5 to 10 one-line rules that a lint guard or reviewer can check,
  for example "No raw colours outside `app/globals.css` and `tailwind.config.ts`".
- Known mismatches: code vs. spec gaps, each with its Plane ticket ID once filed.

## Fidelity review (spec vs. real code)

For every DESIGN.md, check:

- 10 tokens at random: grep each name in the repo. The value must match the
  token file exactly.
- Each component path exists, and the variants listed are the ones the code
  exports.
- Fonts listed are the fonts loaded. No extra fonts, none missing.
- Breakpoints match `tailwind.config.*` / CSS media queries.
- Screenshots of the live or local app match the described colours, radius and
  type scale (`vision_analyze`).
- Nothing aspirational is presented as current. A desired future state goes
  under Known mismatches with a ticket, not in the token block.
- An inherited DESIGN.md is a claim, not evidence. Re-measure every token
  against the code on the branch you are committing to: a spec written on a
  pending branch can describe values that never landed, and every contrast
  ratio derived from it is then wrong.

## Consistency review (across Beinno projects)

- Same section order, same front-matter keys, same dark-mode token convention.
- Shared Beinno basics (logo, promo video languages) are referenced, not
  re-written differently.
- HARD RULES and Known mismatches sections exist in every file.

## Lint gate

Run before handing the file back:

```bash
npx -y @google/design.md lint DESIGN.md
```

- Fix every error (`broken-ref`) before handing the file back.
- Fix `contrast-ratio` warnings or list each one under Known mismatches with a
  ticket.
- Expect `section-order` warnings for nothing; reorder until the warning is gone.
- An `orphaned-tokens` warning is allowed for tokens used only in prose rules.
  Say so in the review.
- The lint is shallow. It validates structure and token references, not that
  values match the code, so a clean run (0 errors, few warnings) can coexist
  with wrong colours and failing contrast. Never cite a passing lint as proof
  the spec is true; token-by-token comparison against the code is the gate.

Report the lint output summary (errors / warnings) with the review.

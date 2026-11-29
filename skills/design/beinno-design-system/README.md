# Beinno Design System

<!-- robot-banner -->
<div align="center">
  <img src="assets/robot.svg" alt="beinno-design-system robot" width="200">
</div>

A skill for doing UI work in a Beinno app the way that app already looks. Every Beinno product keeps its own visual language in its own `DESIGN.md`, taken from its current code. This skill finds that file, follows it, and keeps it honest when the code moves.

## What it does

It does not impose one shared style across the family. It makes each app's own spec the source of truth for its own UI, and it makes a spec change a measured update rather than a taste argument.

| Rule | Prevents |
| --- | --- |
| Find the app's DESIGN.md before touching UI | A new screen in colours the app never used |
| Treat the token block as the only colour source | A hex literal that drifts from the palette |
| Measure contrast, do not eyeball it | Grey body text shipping at 3:1 |
| Re-measure an inherited spec against the code | A spec that describes a pending branch as shipped |
| Keep a passing lint out of the truth claim | "Lint is clean" reported as "the spec is correct" |
| File every real mismatch as a ticket | A known defect that dies in a review comment |
| Check the spec still matches after a refactor | A design document that quietly became fiction |

## When to use this

Use it when you are:

- Adding or changing UI in a Beinno app that already has a `DESIGN.md`.
- Writing or refreshing that `DESIGN.md` from the app's real code.
- Reviewing a design doc, or a UI pull request, for fidelity to the spec.
- Reconciling specs across Beinno projects without flattening their differences.

Do not use it as: a shared visual style guide for unrelated products, a replacement for a real accessibility audit, or a licence to restyle an app to your own taste.

## Quick start

1. Find the spec: `DESIGN.md` at the app root, or under `apps/<app>/`.
2. Read the token block, not the prose, before writing any class.
3. Make the change with that app's tokens, radii, spacing and type scale.
4. If the change moves a token, update the spec in the same commit.
5. Lint the spec (`npx -y @google/design.md lint DESIGN.md`) and compare the values against the code yourself.

## References

- `references/design-md-review.md`: the review pass for a spec, including the fidelity and lint gates.

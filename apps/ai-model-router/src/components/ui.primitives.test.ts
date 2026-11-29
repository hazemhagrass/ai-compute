import { describe, expect, it } from "vitest";

import {
  badgeToneClasses,
  buttonClass,
  buttonSizeClasses,
  buttonVariantClasses,
  inputClass,
  inputVariantClasses,
} from "./ui";

describe("shared UI primitives", () => {
  it("exposes exactly the five button variants", () => {
    expect(Object.keys(buttonVariantClasses).sort()).toEqual([
      "danger",
      "ghost",
      "gradient",
      "primary",
      "secondary",
    ]);
  });

  it("exposes exactly the two input variants", () => {
    expect(Object.keys(inputVariantClasses).sort()).toEqual(["default", "mono"]);
  });

  it("uses tokens and no raw palette classes", () => {
    const classes = [
      ...Object.values(buttonVariantClasses),
      ...Object.values(buttonSizeClasses),
      ...Object.values(inputVariantClasses),
      ...Object.values(badgeToneClasses),
    ].join(" ");
    expect(classes).toContain("var(--accent)");
    expect(classes).not.toMatch(
      /\b(?:text|bg|border|ring)-(?:slate|gray|zinc|neutral|red|green|blue|white|black)-\d/,
    );
    expect(classes).not.toMatch(/#[0-9a-f]{3,8}\b/i);
  });

  it("composes a variant with a caller class", () => {
    const cls = buttonClass({ variant: "danger", size: "sm", className: "ml-2" });
    expect(cls).toContain("var(--bad)");
    expect(cls).toContain("text-xs");
    expect(cls).toContain("ml-2");
    expect(inputClass({ variant: "mono" })).toContain("font-mono");
  });
});

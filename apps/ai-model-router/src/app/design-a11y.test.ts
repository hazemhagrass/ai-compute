import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const srcDir = fileURLToPath(new URL("../", import.meta.url));
const globals = readFileSync(join(srcDir, "app/globals.css"), "utf8");
const ui = readFileSync(join(srcDir, "components/ui.tsx"), "utf8");

function componentSources(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return componentSources(path);
    return entry.name.endsWith(".tsx") ? [readFileSync(path, "utf8")] : [];
  });
}

const sources = componentSources(srcDir);

function token(name: string): string {
  const match = globals.match(new RegExp(`\\b${name}:\\s*(#[0-9a-fA-F]{6})`));
  return match?.[1] ?? "";
}

function luminance(hex: string): number {
  const channels = [0, 2, 4].map((offset) => {
    const channel = parseInt(hex.slice(offset + 1, offset + 3), 16) / 255;
    return channel <= 0.04045
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return (
    0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2]
  );
}

function contrast(foreground: string, background: string): number {
  const a = luminance(foreground);
  const b = luminance(background);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

describe("design accessibility fixes", () => {
  it("uses the defined --accent-2 token, never --accent2", () => {
    const histogramStart = ui.indexOf("function HourHistogram(");
    expect(histogramStart).toBeGreaterThan(-1);
    const histogramRest = ui.slice(histogramStart + "function HourHistogram(".length);
    const histogramEnd = histogramRest.search(/\n(?:export )?function /);
    const histogram =
      histogramEnd === -1 ? histogramRest : histogramRest.slice(0, histogramEnd);

    expect(histogram).toContain(
      "linear-gradient(180deg, var(--accent) 0%, var(--accent-2) 100%)",
    );
    expect(histogram).not.toContain("var(--accent2)");
    expect(sources.some((source) => source.includes("var(--accent2)"))).toBe(false);
    expect(globals).not.toContain("var(--accent2)");
  });

  it("keeps --fg-dim at 4.5:1 or better on every background token", () => {
    const foreground = token("fg-dim");
    expect(foreground).not.toBe("");
    for (const background of ["bg", "bg-soft", "panel", "panel-2"]) {
      const color = token(background);
      expect(color).not.toBe("");
      expect(contrast(foreground, color)).toBeGreaterThanOrEqual(4.5);
    }
  });

  it("gives every interactive element a shared accent focus ring", () => {
    const rule = globals.match(/button:focus-visible[\s\S]*?\n}/)?.[0] ?? "";
    expect(rule).toContain("outline: 2px solid var(--accent)");
    expect(rule).toContain("outline-offset: 2px");
    for (const selector of [
      "button:focus-visible",
      "a:focus-visible",
      "input:focus-visible",
      "select:focus-visible",
      "textarea:focus-visible",
    ]) {
      expect(rule).toContain(selector);
    }
    expect(sources.some((source) => source.includes("outline-none"))).toBe(false);
  });

  it("guards LogsPanel: no list item owns a click handler", () => {
    const logsPanel = readFileSync(join(srcDir, "components/LogsPanel.tsx"), "utf8");
    expect(logsPanel).toContain('type="button"');
    expect(logsPanel).toContain("aria-label={`Open log details for ");

    for (const source of sources) {
      for (const match of source.matchAll(/<li\b([^>]*)>/g)) {
        expect(match[1]).not.toContain("onClick");
      }
    }
  });

  it("honours prefers-reduced-motion for named animations and transitions", () => {
    const block =
      globals.match(/@media \(prefers-reduced-motion: reduce\) \{[\s\S]*?\n\}/)?.[0] ??
      "";
    expect(block).not.toBe("");
    for (const selector of [".amr-in", ".amr-pulse", ".animate-pulse"]) {
      expect(block).toContain(selector);
    }
    expect(block).toContain("animation: none !important");
    expect(block).toContain("transition: none !important");
  });

  it("gives the AppShell nav tablist and tab semantics with arrow-key navigation", () => {
    const appShell = readFileSync(join(srcDir, "components/AppShell.tsx"), "utf8");
    const nav = appShell.match(/<nav[\s\S]*?<\/nav>/)?.[0] ?? "";
    expect(nav).not.toBe("");
    expect(nav).toContain('role="tablist"');
    expect(nav).toContain('aria-label="App sections"');
    expect(nav).toContain('role="tab"');
    expect(nav).toContain("aria-selected={tab === t.id}");
    expect(nav).toContain("tabIndex={tab === t.id ? 0 : -1}");
    expect(nav).toContain("onKeyDown={handleTablistKeyDown}");

    const handler =
      appShell.match(/function handleTablistKeyDown[\s\S]*?\n\}/)?.[0] ?? "";
    expect(handler).not.toBe("");
    for (const key of ["ArrowRight", "ArrowLeft", "Home", "End"]) {
      expect(handler).toContain(`"${key}"`);
    }
    expect(handler).toContain("event.preventDefault()");
    expect(handler).toContain("setTab(nextTab.id)");
    expect(handler).toContain("tabRefs.current.get(nextTab.id)?.focus()");
  });

  it("makes the log-detail dialog modal with Escape close, focus trap and focus return", () => {
    const logsPanel = readFileSync(join(srcDir, "components/LogsPanel.tsx"), "utf8");
    const dialog = logsPanel.match(/<div[\s\S]*?role="dialog"[\s\S]*?<\/header>/)?.[0] ?? "";
    expect(dialog).toContain('role="dialog"');
    expect(dialog).toContain('aria-modal="true"');
    expect(dialog).toContain("aria-label={`Log details for ${e.modelLabel}`}");

    const effect = logsPanel.match(/const dialogRef[\s\S]*?\n  \}, \[\]\);/)?.[0] ?? "";
    expect(effect).toContain('"Escape"');
    expect(effect).toContain("onCloseRef.current()");
    expect(effect).toContain('"Tab"');
    expect(effect).toContain("dialog.contains(active)");
    expect(effect).toContain("last.focus()");
    expect(effect).toContain("first.focus()");
    expect(effect).toContain("previouslyFocused?.focus()");
    expect(effect).toContain('querySelectorAll<HTMLElement>(');
  });

  it("announces toasts through a polite live region", () => {
    const appShell = readFileSync(join(srcDir, "components/AppShell.tsx"), "utf8");
    const container =
      appShell.match(/<div[^>]*>\s*\{toasts\.map/)?.[0] ?? "";
    expect(container).toContain('role="status"');
    expect(container).toContain('aria-live="polite"');
  });
});

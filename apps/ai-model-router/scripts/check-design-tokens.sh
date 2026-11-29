#!/usr/bin/env bash
# Design-token ratchet for apps/ai-model-router (see DESIGN.md).
#
# Counts raw hex colours, off-palette Tailwind colour classes and raw pixel
# font sizes in src/**/*.tsx (test files excluded). Fails when a count rises
# above its committed baseline. When you remove violations, lower the baseline
# in the same commit so the ratchet keeps the gain.
#
# Run from apps/ai-model-router: pnpm lint:design
set -euo pipefail

cd "$(dirname "$0")/.."

# Baselines on chore/AICOMPUTE-design-wave2 after merging origin/main d708cc6
# (AICOMPUTE-45 had already taken raw hex from 37 to 34 and off-palette from 81
# to 10). Wave 2 finishes the job: the last raw hex is the --on-accent definition
# in globals.css (not scanned; .tsx only), the last off-palette class
# (bg-emerald-500, pre-existing) is now var(--good), and no pixel text sizes are
# left, so all three counts are zero. Lower only, never raise.
HEX_BASELINE=0
OFF_PALETTE_BASELINE=0
PIXEL_TEXT_BASELINE=0

# Raw colours: six or eight digit hex anywhere, plus three or four digit
# shorthand only inside a Tailwind arbitrary value (bg-[#fff]). The narrow
# shorthand rule keeps issue references such as (#156) in comments out.
HEX_RE='#[0-9a-fA-F]{6,8}\b|\[#[0-9a-fA-F]{3,4}\]'
OFF_PALETTE_RE='\b(text|bg|border|ring|fill|stroke|divide|from|to|via|outline|decoration|caret|accent)-(slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|white|black)(-[0-9]{2,3})?(/[0-9]+)?\b'
# Any numeric font size, however it is spelled: text-[10px],
# text-[length:10px], fractional values, rem/em/pt/ch/ex/vw/vh, and the
# functional forms text-[calc(5px+5px)], text-[clamp(0.75rem,1vw,1rem)],
# text-[min(1rem,12px)], plus the arbitrary property [font-size:10px].
# The pattern does not require a digit at the start of the brackets, because
# calc()/clamp() put a function name there, and the token form
# text-[length:var(--text-2xs)] still does not match (no numeric unit).
PIXEL_TEXT_RE='text-\[[^]]*[0-9]+(\.[0-9]+)?(px|rem|em|pt|ch|ex|vw|vh)\b[^]]*\]|\[font-size:[^]]*[0-9][^]]*\]'

# grep exits 1 for "no match" (fine) and 2+ for a real error (unreadable file,
# bad pattern). Only the first is tolerated, so a broken scan cannot pass.
# .ts is scanned as well as .tsx: colour classes live in rule modules too
# (settings.rules.ts), and a guard that only sees .tsx is bypassable by
# moving one string into a .ts file.
scan() {
  local rc=0
  grep -rnoE --include='*.ts' --include='*.tsx' --exclude='*.test.*' "$1" src || rc=$?
  if [ "$rc" -gt 1 ]; then
    echo "::error::grep failed (exit $rc) while scanning src for $1" >&2
    exit "$rc"
  fi
}

hex_hits="$(scan "$HEX_RE")"
off_hits="$(scan "$OFF_PALETTE_RE")"
pixel_text_hits="$(scan "$PIXEL_TEXT_RE")"

count() {
  if [ -z "$1" ]; then echo 0; else printf '%s\n' "$1" | wc -l | tr -d ' '; fi
}

hex_count="$(count "$hex_hits")"
off_count="$(count "$off_hits")"
pixel_text_count="$(count "$pixel_text_hits")"

echo "raw hex colours:        $hex_count (baseline $HEX_BASELINE)"
echo "off-palette Tailwind:   $off_count (baseline $OFF_PALETTE_BASELINE)"
echo "raw pixel font sizes:   $pixel_text_count (baseline $PIXEL_TEXT_BASELINE)"

status=0
if [ "$hex_count" -gt "$HEX_BASELINE" ]; then
  echo "::error::raw hex colours rose from $HEX_BASELINE to $hex_count. Use a DESIGN.md token (CSS variable) instead:"
  printf '%s\n' "$hex_hits"
  status=1
fi
if [ "$off_count" -gt "$OFF_PALETTE_BASELINE" ]; then
  echo "::error::off-palette Tailwind colour classes rose from $OFF_PALETTE_BASELINE to $off_count. Use a DESIGN.md token instead:"
  printf '%s\n' "$off_hits"
  status=1
fi
if [ "$pixel_text_count" -gt "$PIXEL_TEXT_BASELINE" ]; then
  echo "::error::raw pixel font sizes rose from $PIXEL_TEXT_BASELINE to $pixel_text_count. Use the text scale instead:"
  printf '%s\n' "$pixel_text_hits"
  status=1
fi

if [ "$status" -eq 0 ]; then
  if [ "$hex_count" -lt "$HEX_BASELINE" ] || [ "$off_count" -lt "$OFF_PALETTE_BASELINE" ] || [ "$pixel_text_count" -lt "$PIXEL_TEXT_BASELINE" ]; then
    echo "Counts are below baseline: lower the baselines in scripts/check-design-tokens.sh to lock in the gain."
  fi
  echo "design tokens: ok"
fi
exit "$status"

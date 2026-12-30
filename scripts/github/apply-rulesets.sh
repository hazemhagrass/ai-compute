#!/usr/bin/env bash
# Create or update the main branch ruleset from scripts/github/rulesets/main.json.
#
# Usage:
#   scripts/github/apply-rulesets.sh --dry-run            print the payload, no API call
#   scripts/github/apply-rulesets.sh --apply              create or update the ruleset
#   scripts/github/apply-rulesets.sh --repo OWNER/REPO    override the target repo
#
# Exactly one of --dry-run or --apply is required. The ruleset is matched by
# name: an existing ruleset is updated (PUT), otherwise one is created (POST).
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PAYLOAD="${SCRIPT_DIR}/rulesets/main.json"
REPO="hazemhagrass/ai-compute"
MODE=""

usage() {
  cat <<USAGE >&2
usage: $(basename "$0") (--dry-run | --apply) [--repo OWNER/REPO]
USAGE
  exit 2
}

while [[ $# -gt 0 ]]; do
  case "$1" in
    --dry-run|--apply)
      if [[ -n "${MODE}" ]]; then
        echo "error: pass exactly one of --dry-run or --apply" >&2
        usage
      fi
      MODE="$1"
      shift
      ;;
    --repo)
      [[ $# -ge 2 ]] || usage
      REPO="$2"
      shift 2
      ;;
    -h|--help)
      usage
      ;;
    *)
      echo "error: unknown argument: $1" >&2
      usage
      ;;
  esac
done

if [[ -z "${MODE}" ]]; then
  echo "error: pass exactly one of --dry-run or --apply" >&2
  usage
fi

if [[ "${MODE}" == "--dry-run" ]]; then
  jq . "${PAYLOAD}"
  exit 0
fi

NAME="$(jq -r '.name' "${PAYLOAD}")"
EXISTING_ID="$(gh api "repos/${REPO}/rulesets" | jq -r --arg name "${NAME}" '.[] | select(.name == $name) | .id' | head -n 1)"

if [[ -n "${EXISTING_ID}" ]]; then
  echo "updating ruleset ${NAME} (id ${EXISTING_ID}) on ${REPO}"
  gh api --method PUT "repos/${REPO}/rulesets/${EXISTING_ID}" --input "${PAYLOAD}" >/dev/null
else
  echo "creating ruleset ${NAME} on ${REPO}"
  gh api --method POST "repos/${REPO}/rulesets" --input "${PAYLOAD}" >/dev/null
fi
echo "done"

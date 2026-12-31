#!/usr/bin/env bash
# Copies the script that runs an open list from the sibling neutrino checkout (specs/lists), where the
# only editable copy lives. Never edit this copy.
#
#   scripts/sync-list-engine.sh          copy
#   scripts/sync-list-engine.sh --check  fail if the copy differs
set -euo pipefail

here="$(cd "$(dirname "$0")/.." && pwd)"
source="${NEUTRINO_DIR:-$here/../neutrino}/specs/lists/engine.js"
engine="$here/core/src/main/resources/list-engine.js"

[ -f "$source" ] || { echo "no engine at $source (set NEUTRINO_DIR)" >&2; exit 1; }

if [ "${1:-}" = "--check" ]; then
  if cmp -s "$source" "$engine"; then
    echo "the list engine matches $source"
    exit 0
  fi
  echo "the list engine differs from $source: run scripts/sync-list-engine.sh" >&2
  exit 1
fi

mkdir -p "$(dirname "$engine")"
cp "$source" "$engine"
echo "copied the list engine from $source"

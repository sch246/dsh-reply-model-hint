#!/usr/bin/env bash
# Reverse only the exact Host patch owned by this installation after consumer review.
set -euo pipefail
: "${DSH_CHECKOUT:?set DSH_CHECKOUT}"
: "${DSH_HOME:?set DSH_HOME}"
: "${DSH_PROFILE:?set DSH_PROFILE}"
REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
MODE="${1:---check}"
if [ "$#" -gt 1 ] || { [ "$MODE" != --check ] && [ "$MODE" != --remove-unshared ]; }; then
  echo "usage: remove-host.sh [--check|--remove-unshared]" >&2
  exit 1
fi
node "$REPO_DIR/scripts/profile.mjs" inspect
PATCH="$REPO_DIR/packages/dsh-reply-model-hint/patches/deepseek-harness.patch"
PATCH_SHA="$(sha256sum "$PATCH" | awk '{print $1}')"
STATE_FILE="$(git -C "$DSH_CHECKOUT" rev-parse --git-path dsh-reply-model-hint.patch-state)"
if [[ "$STATE_FILE" != /* ]]; then STATE_FILE="$DSH_CHECKOUT/$STATE_FILE"; fi
if [ ! -f "$STATE_FILE" ]; then
  echo "remove-host: ownership receipt is missing" >&2
  exit 1
fi
RECORDED_SHA="$(sed -n 's/^patch_sha256=//p' "$STATE_FILE")"
RECORDED_OWNED="$(sed -n 's/^patch_applied_by_setup=//p' "$STATE_FILE")"
if [ "$RECORDED_SHA" != "$PATCH_SHA" ] || [ "$RECORDED_OWNED" != true ]; then
  echo "remove-host: receipt does not own this exact patch" >&2
  exit 1
fi
git -C "$DSH_CHECKOUT" apply --reverse --check "$PATCH"
if [ "$MODE" = --check ]; then
  echo "remove-host: exact reversal is available; inspect other consumers before --remove-unshared"
  exit 0
fi
node "$REPO_DIR/scripts/profile.mjs" remove --remove
git -C "$DSH_CHECKOUT" apply --reverse "$PATCH"
node "$REPO_DIR/scripts/build-host.mjs"
rm "$STATE_FILE"
echo "remove-host: removed the owned patch; no service restart was performed"

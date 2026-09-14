#!/usr/bin/env bash
# Install dsh-reply-model-hint: Host turn-stats patch + plugin build + profile link.
# Does NOT restart the web surface — the user restarts manually.
set -euo pipefail

REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
PROFILE="${DSH_PROFILE:?set DSH_PROFILE}"
CHECKOUT="${DSH_CHECKOUT:?set DSH_CHECKOUT}"
: "${DSH_HOME:?set DSH_HOME}"
MODE="${1:---check}"
if [ "$#" -gt 1 ] || { [ "$MODE" != --check ] && [ "$MODE" != --install ]; }; then
  echo "usage: setup.sh [--check|--install]" >&2; exit 1
fi
node "$REPO_DIR/scripts/profile.mjs" inspect
PACKAGE_DIR="$REPO_DIR/packages/dsh-reply-model-hint"
if ! git -C "$CHECKOUT" rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  echo "setup: $CHECKOUT is not a git checkout" >&2
  exit 1
fi

PATCH="$PACKAGE_DIR/patches/deepseek-harness.patch"
if [ ! -f "$PATCH" ]; then
  echo "setup: tracked harness patch is missing: $PATCH" >&2
  exit 1
fi

PATCH_SHA="$(sha256sum "$PATCH" | awk '{print $1}')"
STATE_FILE="$(git -C "$CHECKOUT" rev-parse --git-path dsh-reply-model-hint.patch-state)"
if [[ "$STATE_FILE" != /* ]]; then STATE_FILE="$CHECKOUT/$STATE_FILE"; fi
RECORDED_SHA=""
RECORDED_OWNED=""
if [ -f "$STATE_FILE" ]; then
  RECORDED_SHA="$(sed -n 's/^patch_sha256=//p' "$STATE_FILE")"
  RECORDED_OWNED="$(sed -n 's/^patch_applied_by_setup=//p' "$STATE_FILE")"
  if [ "$RECORDED_SHA" != "$PATCH_SHA" ]; then
    echo "setup: receipt belongs to another patch; reconcile ownership before installation" >&2
    exit 1
  fi
fi
PATCH_APPLIED_BY_SETUP=false

write_receipt() {
  local complete="$1"
  {
    echo "patch_sha256=$PATCH_SHA"
    echo "patch_applied_by_setup=$PATCH_APPLIED_BY_SETUP"
    echo "host_head=$(git -C "$CHECKOUT" rev-parse HEAD)"
    echo "source_target=c291e7961a515f6d7af9304e7fd1d257929aef26"
    echo "ownership_schema=exact-git-patch/1"
    echo "install_complete=$complete"
  } > "$STATE_FILE"
}

echo "checking tracked harness patch against $CHECKOUT..."
if git -C "$CHECKOUT" apply --check --reverse "$PATCH" 2>/dev/null; then
  if [ "$RECORDED_SHA" = "$PATCH_SHA" ] && [ "$RECORDED_OWNED" = "true" ]; then
    PATCH_APPLIED_BY_SETUP=true
    echo "harness patch already applied by an earlier run of this exact setup"
  else
    echo "harness patch already present; preserving ownership"
    PATCH_APPLIED_BY_SETUP=false
  fi
elif git -C "$CHECKOUT" apply --check "$PATCH"; then
  if [ "$MODE" = --check ]; then echo "setup: Host patch is applicable; no changes made"; exit 0; fi
  echo "applying harness patch..."
  git -C "$CHECKOUT" apply "$PATCH"
  PATCH_APPLIED_BY_SETUP=true
else
  echo "setup: neither the patch nor its exact reverse applies" >&2
  echo "setup: the target files overlap local changes or this DSH revision is unsupported" >&2
  exit 1
fi

git -C "$CHECKOUT" apply --check --reverse "$PATCH"
if [ "$MODE" = --check ]; then echo "setup: Host patch is present; no changes made"; exit 0; fi

write_receipt false

echo "rebuilding Host ui-chat declarations and bundle..."
node "$REPO_DIR/scripts/build-host.mjs"

echo "building dsh-reply-model-hint..."
DSH_CHECKOUT="$CHECKOUT" node "$REPO_DIR/scripts/build.mjs"

node "$REPO_DIR/scripts/profile.mjs" setup --install
write_receipt true

echo "setup complete; activation requires a separate authorized restart."

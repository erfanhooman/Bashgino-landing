#!/usr/bin/env bash
# ═══════════════════════════════════════════════════════════════════════════
# Bashgino landing — pull-based deploy trigger. Runs ON THE VPS from a systemd
# timer (deploy/systemd/bashgino-landing-watch.timer, every 2 minutes).
#
#   watch-tags.sh
#
# What it does:
#   1. reads the semver tags of erfanhooman/Bashgino-landing (git ls-remote —
#      public repo, no credential, no API rate limit)
#   2. if the newest tag is not the tag recorded in .current_landing_release
#      (and no pin is set), checks that tag out into a temp dir and runs ITS
#      deploy/scripts/deploy.sh <tag> — the repo's own script, shipped with the
#      tag, so a fix to the deploy script ships with the release that needs it
#   3. backs off for 30 minutes if a tag failed, so a broken tag can never spin
#
# Why pull instead of a GitHub Actions SSH deploy: no VPS credentials have to
# be stored in the landing repository — the VPS already holds the GHCR read
# login and the deploy script. The tag is the release switch either way.
# ═══════════════════════════════════════════════════════════════════════════
set -Eeuo pipefail

SELF_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
REPO_URL="${LANDING_REPO_URL:-https://github.com/erfanhooman/Bashgino-landing.git}"
CURRENT_FILE="$SELF_DIR/.current_landing_release"
PIN_FILE="$SELF_DIR/.landing_pin"
STATE_FILE="$SELF_DIR/.landing_watch_state"   # "<tag> <unix-ts>" of the last failed attempt
BACKOFF_SECONDS="${LANDING_WATCH_BACKOFF:-1800}"

log() { printf '[%s] landing-watch: %s\n' "$(date -u +%Y-%m-%dT%H:%M:%SZ)" "$*"; }

# Manual hold: `scripts/pin.sh <tag>` keeps the watcher away (rollback path).
if [[ -s "$PIN_FILE" ]]; then
    exit 0
fi

tags="$(git ls-remote --tags --refs "$REPO_URL" 2>/dev/null \
        | awk '{print $2}' | sed 's#^refs/tags/##' \
        | grep -E '^v[0-9]+\.[0-9]+\.[0-9]+([-+][0-9A-Za-z.-]+)?$' || true)"
[[ -n "$tags" ]] || { log "no tags found (network?)"; exit 0; }

LATEST="$(printf '%s\n' "$tags" | sort -V | tail -1)"
CURRENT="$(cat "$CURRENT_FILE" 2>/dev/null || true)"
[[ "$LATEST" == "$CURRENT" ]] && exit 0

now="$(date +%s)"
last_tag=""; last_ts=0
if [[ -f "$STATE_FILE" ]]; then read -r last_tag last_ts < "$STATE_FILE" || true; fi
if [[ "$last_tag" == "$LATEST" ]] && [[ "$last_ts" =~ ^[0-9]+$ ]] \
   && (( now - last_ts < BACKOFF_SECONDS )); then
    log "tag $LATEST failed $(( now - last_ts ))s ago — backing off"
    exit 0
fi

# The tag is pushed before the release workflow finishes building; wait for the
# image rather than burning the backoff on "not published yet".
APP_DIR="${APP_DIR:-/opt/bashgino/deploy}"
GHCR_OWNER="$(sed -n 's/^GHCR_OWNER=//p' "$APP_DIR/.env.prod" 2>/dev/null | tr -d '"' | tail -1)"
GHCR_OWNER="${GHCR_OWNER:-erfanhooman}"
if ! docker manifest inspect "ghcr.io/${GHCR_OWNER}/bashgino-site:${LATEST}" >/dev/null 2>&1; then
    log "tag $LATEST has no published image yet — retrying next tick"
    exit 0
fi

log "new tag $LATEST (live: ${CURRENT:-none}) — checking it out"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
if ! git clone -q --depth 1 --branch "$LATEST" "$REPO_URL" "$tmp"; then
    log "could not clone $LATEST — will retry next tick"
    exit 0
fi

# Ship the tag's deploy/ tree next to the state files (never touches them).
cp -a "$tmp/deploy/." "$SELF_DIR/"
chmod +x "$SELF_DIR"/scripts/*.sh

if "$SELF_DIR/scripts/deploy.sh" "$LATEST"; then
    rm -f "$STATE_FILE"
    log "deployed $LATEST"
    exit 0
fi

printf '%s %s\n' "$LATEST" "$now" > "$STATE_FILE"
log "deploy of $LATEST FAILED — next attempt in ${BACKOFF_SECONDS}s (scripts/pin.sh to hold)"
exit 1

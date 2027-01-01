#!/usr/bin/env bash
# Hold or release the landing tag watcher.
#
#   ./scripts/pin.sh v1.0.0     # roll back (or pin) and stop auto-deploy
#   ./scripts/pin.sh off        # remove the pin — the watcher deploys the newest tag
#
# A pin keeps deploy/scripts/watch-tags.sh away, so a manual rollback with
# `./scripts/deploy.sh <older tag>` is not undone by the next timer tick.
set -Eeuo pipefail

SELF_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
PIN_FILE="$SELF_DIR/.landing_pin"
CURRENT_FILE="$SELF_DIR/.current_landing_release"

log() { printf '[%s] landing-pin: %s\n' "$(date -u +%Y-%m-%dT%H:%M:%SZ)" "$*"; }

case "${1:-}" in
    off|release|unpin)
        rm -f "$PIN_FILE"
        log "pin removed — the watcher will follow the newest tag again"
        ;;
    ""|*[!v0-9A-Za-z.+-]*)
        echo "usage: $0 <tag> | off" >&2
        exit 2
        ;;
    *)
        printf '%s\n' "$1" > "$PIN_FILE"
        log "pinned to $1 — the watcher will not deploy until the pin is removed"
        if [[ "$(cat "$CURRENT_FILE" 2>/dev/null || true)" != "$1" ]]; then
            log "the live tag is $(cat "$CURRENT_FILE" 2>/dev/null || echo none); run ./scripts/deploy.sh $1 to deploy it"
        fi
        ;;
esac

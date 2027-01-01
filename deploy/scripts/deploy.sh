#!/usr/bin/env bash
# ═══════════════════════════════════════════════════════════════════════════
# Bashgino landing — production deploy. Runs ON THE VPS.
# Image: ghcr.io/<owner>/bashgino-site:<tag> (published by this repo's release.yml)
#
#   ./scripts/deploy.sh v1.2.0
#
# Invoked by .github/workflows/release.yml over SSH, or redeploy.yml by hand.
# The landing container lives in the `bashgino` compose stack
# (/opt/bashgino/deploy), but its image belongs to THIS repo. The script
# therefore touches exactly one service — `landing` — and never pulls,
# recreates or restarts an app container, database or certificate.
#
# Order matters:
#   1. verify the image exists in GHCR       (fail before touching anything)
#   2. pull it                                (old container still serving)
#   3. record the active tag in .env.landing  (how the stack resolves it)
#   4. recreate ONLY the landing container
#   5. reload nginx so it re-resolves the landing container's address
#   6. health gate https://<landing host>/; on failure restore the previous tag
# ═══════════════════════════════════════════════════════════════════════════
# Environment knobs:
#   SKIP_PULL=1        never contact the registry; require the image on disk
#   HEALTH_RETRIES=30  health gate attempts (default 30 × 5s)
#   HEALTH_INSECURE=1  accept an untrusted (self-signed/staging) certificate
set -Eeuo pipefail

SELF_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
APP_DIR="${APP_DIR:-/opt/bashgino/deploy}"
COMPOSE_FILE="${COMPOSE_FILE:-docker-compose.prod.yml}"
ENV_FILE="${ENV_FILE:-.env.prod}"
LANDING_ENV_FILE="${LANDING_ENV_FILE:-.env.landing}"
HEALTH_RETRIES="${HEALTH_RETRIES:-30}"
HEALTH_INTERVAL="${HEALTH_INTERVAL:-5}"
# The same lock the app deploy uses: a landing release and an app release must
# never interleave on the same stack.
LOCK_FILE="${LOCK_FILE:-/tmp/bashgino-deploy.lock}"

log()  { printf '[%s] %s\n' "$(date -u +%Y-%m-%dT%H:%M:%SZ)" "$*"; }
die()  { log "ERROR: $*" >&2; exit 1; }

VERSION="${1:-}"
[[ -n "$VERSION" ]] || die "usage: $0 <version-tag>   (e.g. v1.2.0)"
[[ "$VERSION" =~ ^v[0-9]+\.[0-9]+\.[0-9]+([-+][0-9A-Za-z.-]+)?$ ]] \
    || die "'$VERSION' is not a semantic version tag (expected v1.2.3)"

cd "$APP_DIR" || die "APP_DIR '$APP_DIR' does not exist"
[[ -f "$COMPOSE_FILE" ]] || die "$COMPOSE_FILE not found in $APP_DIR"
[[ -f "$ENV_FILE" ]]     || die "$ENV_FILE not found in $APP_DIR (chmod 600, never committed)"

# One deploy at a time.
exec 9>"$LOCK_FILE"
if command -v flock >/dev/null 2>&1; then
    flock -n 9 || die "another deploy is already running (lock: $LOCK_FILE)"
fi

env_get() { sed -n "s/^$1=//p" "$ENV_FILE" | tr -d '"' | tail -1; }

GHCR_OWNER="$(env_get GHCR_OWNER)"; GHCR_OWNER="${GHCR_OWNER:-erfanhooman}"
LANDING_HOST="$(env_get SERVER_NAME_LANDING)"
[[ -n "$LANDING_HOST" ]] || die "SERVER_NAME_LANDING is empty in $ENV_FILE"
HEALTH_INSECURE="${HEALTH_INSECURE:-$(env_get HEALTH_INSECURE)}"; HEALTH_INSECURE="${HEALTH_INSECURE:-0}"
IMAGE="ghcr.io/${GHCR_OWNER}/bashgino-site:${VERSION}"

# The health gate must measure the stack, not the VPS resolver — pin the public
# host once and fall back to system DNS only if the lookup itself fails.
HEALTH_RESOLVE=()
if HEALTH_IP="$(timeout 20 getent ahostsv4 "$LANDING_HOST" 2>/dev/null | awk 'NR==1{print $1}')" \
   && [[ -n "$HEALTH_IP" ]]; then
    HEALTH_RESOLVE=(--resolve "${LANDING_HOST}:443:${HEALTH_IP}")
    log "health gate pins ${LANDING_HOST}:443 to ${HEALTH_IP}"
else
    log "WARN: cannot resolve ${LANDING_HOST}; health gate falls back to system DNS"
fi

health_curl() {
    if [[ "$HEALTH_INSECURE" == "1" ]]; then
        curl -fsS -k -o /dev/null --max-time 8 \
            ${HEALTH_RESOLVE[@]+"${HEALTH_RESOLVE[@]}"} "https://${LANDING_HOST}/"
    else
        curl -fsS -o /dev/null --max-time 8 \
            ${HEALTH_RESOLVE[@]+"${HEALTH_RESOLVE[@]}"} "https://${LANDING_HOST}/"
    fi
}

# .env.landing is the single source of the landing image tag: the app's compose
# file interpolates LANDING_IMAGE_TAG from it too, so an app release keeps the
# landing container as it is instead of rebuilding it from the app's tag.
# IMAGE_TAG is still required to *parse* the stack file (api/frontend/scheduler
# interpolate it); it is the app's current release and is never changed here.
IMAGE_TAG="${IMAGE_TAG:-$(cat "$APP_DIR/.current_release" 2>/dev/null || true)}"
export IMAGE_TAG="${IMAGE_TAG:-v0.0.0}"

compose() {
    docker compose -f "$COMPOSE_FILE" --env-file "$ENV_FILE" --env-file "$LANDING_ENV_FILE" "$@"
}

set_landing_tag() {
    local tmp
    tmp="$(mktemp "${LANDING_ENV_FILE}.XXXXXX")"
    {
        echo "# Managed by the Bashgino-landing deploy pipeline — do not edit by hand."
        echo "LANDING_IMAGE_TAG=$1"
    } > "$tmp"
    chmod 600 "$tmp"
    mv -f "$tmp" "$LANDING_ENV_FILE"
}

wrap_release() { printf '%s\n' "$1" > "$SELF_DIR/.current_landing_release"; }

PREVIOUS="$(cat "$SELF_DIR/.current_landing_release" 2>/dev/null || true)"
log "landing release ${VERSION} starting (previous: ${PREVIOUS:-none})"

# ── 1. the release must already exist ──────────────────────────────────────
if [[ "${SKIP_PULL:-0}" == "1" ]]; then
    docker image inspect "$IMAGE" >/dev/null 2>&1 \
        || die "image $IMAGE is not on this host and SKIP_PULL=1 — pull it once, or unset SKIP_PULL"
    log "using local image: $IMAGE"
else
    docker manifest inspect "$IMAGE" >/dev/null 2>&1 \
        || die "image not found: $IMAGE — has the landing release workflow finished?"
    log "found image: $IMAGE"
fi

# ── 2. pull while the old version is still serving ─────────────────────────
if [[ "${SKIP_PULL:-0}" == "1" ]]; then
    log "SKIP_PULL=1 — skipping the pull step"
else
    for attempt in 1 2 3; do
        if docker pull -q "$IMAGE" >/dev/null; then
            break
        fi
        log "pull failed (attempt ${attempt}/3) — retrying in 5s"
        sleep 5
        [[ "$attempt" -eq 3 ]] && die "could not pull $IMAGE"
    done
    log "pulled $IMAGE"
fi

# ── 3. activate the tag, then swap only the landing container ──────────────
set_landing_tag "$VERSION"
log "recreating the landing container at ${VERSION}"
compose up -d --no-deps landing

# ── 4. nginx holds resolved upstream IPs from boot ─────────────────────────
compose exec -T nginx nginx -s reload || log "WARN: nginx reload failed"

# ── 5. health gate ─────────────────────────────────────────────────────────
health_gate() {
    local i state
    for i in $(seq 1 "$HEALTH_RETRIES"); do
        state="$(docker inspect -f '{{if .State.Health}}{{.State.Health.Status}}{{else}}none{{end}}' \
            bashgino-landing 2>/dev/null || echo missing)"
        if [[ "$state" == "healthy" ]] && health_curl; then
            log "health gate passed (landing=${state}, https://${LANDING_HOST}/)"
            return 0
        fi
        log "waiting for health: landing=${state} (${i}/${HEALTH_RETRIES})"
        sleep "$HEALTH_INTERVAL"
    done
    return 1
}

if health_gate; then
    wrap_release "$VERSION"
    printf '%s %s\n' "$(date -u +%Y-%m-%dT%H:%M:%SZ)" "$VERSION" >> "$SELF_DIR/.landing_release_log"
    log "landing release ${VERSION} is live"
    exit 0
fi

# ── failure: put the previous landing tag back ─────────────────────────────
log "HEALTH GATE FAILED for ${VERSION}"
compose logs --tail=40 landing >&2 || true

if [[ -z "$PREVIOUS" ]]; then
    die "no previous landing release recorded (.current_landing_release empty) — manual intervention required"
fi

log "rolling back the landing to ${PREVIOUS}"
set_landing_tag "$PREVIOUS"
docker pull -q "ghcr.io/${GHCR_OWNER}/bashgino-site:${PREVIOUS}" >/dev/null 2>&1 || true
compose up -d --no-deps landing
compose exec -T nginx nginx -s reload || true

for i in $(seq 1 "$HEALTH_RETRIES"); do
    if health_curl; then
        wrap_release "$PREVIOUS"
        printf '%s rollback:%s->%s\n' "$(date -u +%Y-%m-%dT%H:%M:%SZ)" "$VERSION" "$PREVIOUS" \
            >> "$SELF_DIR/.landing_release_log"
        die "landing deploy failed; previous release ${PREVIOUS} restored"
    fi
    sleep "$HEALTH_INTERVAL"
done

die "LANDING ROLLBACK ALSO UNHEALTHY — the landing is down, intervene immediately"

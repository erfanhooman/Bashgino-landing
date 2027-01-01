#!/usr/bin/env bash
# ═══════════════════════════════════════════════════════════════════════════
# Bashgino landing — cut a release. One command: tag main, push the tag.
#
#   ./scripts/release.sh v1.1.0 ["release note"]
#
# A semver tag on main IS the release switch:
#   1. .github/workflows/release.yml (GitHub) validates the tag, runs CI and
#      pushes ghcr.io/erfanhooman/bashgino-site:vX.Y.Z
#   2. the VPS tag watcher (/opt/bashgino/deploy/landing/scripts/watch-tags.sh,
#      systemd timer every 2 minutes) waits for that image, checks the tag out
#      and runs deploy/scripts/deploy.sh — recreates ONLY the landing container,
#      reloads nginx, health-gates https://bashgino.ir/ and rolls back on failure
#
# Rollback on the VPS:
#   cd /opt/bashgino/deploy/landing
#   ./scripts/deploy.sh v1.0.0 && ./scripts/pin.sh v1.0.0   # hold the watcher
#   ./scripts/pin.sh off                                     # resume auto-deploy
# ═══════════════════════════════════════════════════════════════════════════
set -Eeuo pipefail

REMOTE="${REMOTE:-origin}"
VERSION="${1:-}"
MESSAGE="${2:-Landing ${VERSION#v}}"

usage() { echo "usage: $0 v<major>.<minor>.<patch> [message]" >&2; exit 2; }

[[ -n "$VERSION" ]] || usage
[[ "$VERSION" =~ ^v[0-9]+\.[0-9]+\.[0-9]+([-+][0-9A-Za-z.-]+)?$ ]] \
    || { echo "ERROR: '$VERSION' is not a semantic version tag (expected v1.2.3)" >&2; usage; }

cd "$(git rev-parse --show-toplevel)"

branch="$(git rev-parse --abbrev-ref HEAD)"
[[ "$branch" == "main" ]] \
    || { echo "ERROR: releases are cut from main (you are on '$branch')" >&2; exit 1; }
[[ -z "$(git status --porcelain)" ]] \
    || { echo "ERROR: working tree is dirty — commit or stash first" >&2; exit 1; }

git fetch --tags --quiet "$REMOTE" main
[[ "$(git rev-parse HEAD)" == "$(git rev-parse "$REMOTE/main")" ]] \
    || { echo "ERROR: local main is not $REMOTE/main — push or pull first" >&2; exit 1; }

if git rev-parse -q --verify "refs/tags/$VERSION" >/dev/null; then
    echo "ERROR: tag $VERSION already exists — tags are immutable, cut a new version" >&2
    exit 1
fi

git tag -a "$VERSION" -m "$MESSAGE"
git push "$REMOTE" "$VERSION"

slug="$(git remote get-url "$REMOTE" | sed -E 's#.+github\.com[:/]##; s#\.git$##')"
echo "tag $VERSION pushed — GitHub builds the image, the VPS watcher deploys it within ~2 minutes:"
echo "  https://github.com/${slug}/actions/workflows/release.yml"
echo "  live check:  curl -fsS -o /dev/null -w '%{http_code}\\n' https://bashgino.ir/"

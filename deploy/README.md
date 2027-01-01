# Deploying the landing

The landing is published as `ghcr.io/erfanhooman/bashgino-site:<tag>` and runs
as the `landing` service inside the `bashgino` compose stack on the VPS
(`/opt/bashgino/deploy`). This repo owns the image and the tag; the app repo owns
the stack file, nginx and the certificate.

## How a release reaches production

```
git tag -a v1.0.0 -m "Landing 1.0.0" && git push origin v1.0.0
        │
        ▼  GitHub Actions (release.yml)
   verify-tag → validate (ci.yml) → build & push
   ghcr.io/erfanhooman/bashgino-site:v1.0.0
        │
        ▼  VPS systemd timer, every 2 minutes
   /opt/bashgino/deploy/landing/scripts/watch-tags.sh
     • git ls-remote the tags of this repo
     • newest semver tag != .current_landing_release → clone that tag
     • copy its deploy/ tree here, run its scripts/deploy.sh <tag>
         pull → .env.landing → compose up -d --no-deps landing
         → nginx reload → health gate https://bashgino.ir/ → rollback on failure
     • writes .current_landing_release; a failed tag is retried after 30 min
```

There are **no secrets in this repository**: the VPS already holds the GHCR read
login (as the `deploy` user) and runs the deploy itself. GitHub only has to build
and publish the image.

| file on the VPS | written by | meaning |
| --- | --- | --- |
| `/opt/bashgino/deploy/landing/` | checkout of the released tag | deploy scripts, systemd units, state |
| `/opt/bashgino/deploy/landing/.current_landing_release` | `scripts/deploy.sh` | the tag that is live now |
| `/opt/bashgino/deploy/landing/.landing_release_log` | `scripts/deploy.sh` | one line per deploy / rollback |
| `/opt/bashgino/deploy/landing/.landing_pin` | `scripts/pin.sh` | optional hold — keeps the watcher away |
| `/opt/bashgino/deploy/landing/.landing_watch_state` | `scripts/watch-tags.sh` | failed-tag backoff |
| `/opt/bashgino/deploy/.env.landing` | `scripts/deploy.sh` | `LANDING_IMAGE_TAG=<tag>` — read by compose |
| `/opt/bashgino/deploy/.env.prod` | the operator (never by CI) | the rest of the stack's settings |

## The deploy script

`scripts/deploy.sh <tag>` (run on the VPS by the watcher, or by hand):

1. the image `ghcr.io/<owner>/bashgino-site:<tag>` must exist in GHCR and pull;
2. write `/opt/bashgino/deploy/.env.landing` (`LANDING_IMAGE_TAG=<tag>`, mode 600);
3. `docker compose up -d --no-deps landing` — **only** the landing container;
4. `nginx -s reload` (nginx caches the upstream address);
5. health gate on `https://$SERVER_NAME_LANDING/`; on failure the previous tag
   goes back into `.env.landing` and the previous container is restored.

## One-time setup on the VPS

```bash
sudo mkdir -p /opt/bashgino/deploy/landing
sudo chown deploy:deploy /opt/bashgino/deploy/landing
# ship this repo's deploy/ tree there as the deploy user (git clone or scp), then:
sudo cp /opt/bashgino/deploy/landing/systemd/bashgino-landing-watch.{service,timer} /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable --now bashgino-landing-watch.timer
systemctl list-timers bashgino-landing-watch.timer

# seed the live tag so the app's compose file resolves before the first release
# (mode 600, owner deploy):
echo LANDING_IMAGE_TAG=v1.4.0 | sudo -u deploy tee /opt/bashgino/deploy/.env.landing >/dev/null
sudo chmod 600 /opt/bashgino/deploy/.env.landing
```

The timer runs as the `deploy` user (docker group, write access to
`/opt/bashgino/deploy`). Follow it with
`journalctl -u bashgino-landing-watch.service -n 50`.

## Rollback and holds

```bash
cd /opt/bashgino/deploy/landing
./scripts/deploy.sh v1.0.0     # promote / roll back to a published tag
./scripts/pin.sh v1.0.0        # hold the watcher on this tag
./scripts/pin.sh off           # release the hold — the watcher follows the newest tag
```

`deploy.sh` restores the previous tag by itself when the health gate fails; the
pin only exists so a deliberate manual rollback is not undone two minutes later.

## GitHub setup (this repo)

Nothing is required: the release workflow uses the automatic `GITHUB_TOKEN`
(`packages: write`) and the public build-variable defaults. Repository variables
`NEXT_PUBLIC_APP_URL` / `NEXT_PUBLIC_MARKETING_URL` only override the defaults
(`https://app.bashgino.ir` / `https://bashgino.ir`).

The image is published as its own package, `bashgino-site`, because a workflow's
token can only push to packages that belong to its own repository.

## How the app stack reads it

The app repo's `deploy/docker-compose.prod.yml` declares:

```yaml
landing:
  image: ghcr.io/${GHCR_OWNER:-erfanhooman}/bashgino-site:${LANDING_IMAGE_TAG:?...}
```

and its `deploy.sh` passes `--env-file .env.landing` alongside `.env.prod`.
Because the app release never changes `.env.landing`, compose sees an unchanged
service definition and leaves the landing container alone.

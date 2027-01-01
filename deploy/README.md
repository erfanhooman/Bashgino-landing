# Deploying the landing

The landing is published as `ghcr.io/erfanhooman/bashgino-landing:<tag>` and runs
as the `landing` service inside the `bashgino` compose stack on the VPS
(`/opt/bashgino/deploy`). This repo owns the image and the tag; the app repo owns
the stack file, nginx and the certificate.

| file on the VPS | written by | meaning |
| --- | --- | --- |
| `/opt/bashgino/deploy/landing/` | this repo's release workflow | deploy script + its release state |
| `/opt/bashgino/deploy/landing/.current_landing_release` | `scripts/deploy.sh` | the tag that is live now |
| `/opt/bashgino/deploy/landing/.landing_release_log` | `scripts/deploy.sh` | one line per deploy / rollback |
| `/opt/bashgino/deploy/.env.landing` | `scripts/deploy.sh` | `LANDING_IMAGE_TAG=<tag>` — read by compose |
| `/opt/bashgino/deploy/.env.prod` | the operator (never by CI) | the rest of the stack's settings |

## Release

```bash
git checkout main && git pull
git tag -a v1.0.0 -m "Landing 1.0.0"
git push origin v1.0.0
```

`release.yml` verifies the tag is semver on `main`, runs `ci.yml`, builds and
pushes the image, then SSHes in and runs `scripts/deploy.sh v1.0.0`:

1. the image must exist in GHCR (checked before anything is touched);
2. pull it;
3. write `.env.landing` (`LANDING_IMAGE_TAG=v1.0.0`, mode 600);
4. `docker compose up -d --no-deps landing` — **only** the landing container;
5. `nginx -s reload` (nginx caches the upstream address);
6. health gate on `https://$SERVER_NAME_LANDING/`; on failure the previous tag
   goes back into `.env.landing` and the previous container is restored.

`redeploy.yml` is the manual path (rollback / re-promote a published tag):
Actions → **Deploy a published landing version** → enter the tag.

## One-time setup on GitHub (this repo)

In **Settings → Secrets and variables → Actions**:

- Environment `production` (create it, used by the `deploy` job):
  - secrets `VPS_HOST`, `VPS_USER`, `VPS_SSH_KEY`, `VPS_KNOWN_HOSTS` — the same
    values the app repo uses;
- Variables (**optional overrides** — the workflow already defaults to the
  production hosts, so a repo with only the four secrets works):
  - `NEXT_PUBLIC_APP_URL` (default `https://app.bashgino.ir`) — baked into the bundle
  - `NEXT_PUBLIC_MARKETING_URL` (default `https://bashgino.ir`) — canonical/OG
  - `VPS_PORT` (default 22)

The image is pushed with the workflow's `GITHUB_TOKEN`. If the
`bashgino-landing` package was first created by another repository, grant this
repo write access: **GitHub → Packages → `bashgino-landing` → Settings → Manage
Actions access → Add repository → `Bashgino-landing` → Write**.

## One-time setup on the VPS

The landing deploys over SSH as the same `deploy` user the app uses; it needs
nothing beyond what that user already has (docker, write access to
`/opt/bashgino/deploy`, the shared GHCR read login). `.env.landing` is created
by the first landing deploy (or seeded by hand with `LANDING_IMAGE_TAG=v1.4.0`
so the app's compose file resolves the tag before the first landing release).

## How the app stack reads it

The app repo's `deploy/docker-compose.prod.yml` declares:

```yaml
landing:
  image: ghcr.io/${GHCR_OWNER:-erfanhooman}/bashgino-landing:${LANDING_IMAGE_TAG:?...}
```

and its `deploy.sh` passes `--env-file .env.landing` alongside `.env.prod`.
Because the app release never changes `.env.landing`, compose sees an unchanged
service definition and leaves the landing container alone.

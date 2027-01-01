# Bashgino — landing page (marketing site)

The public marketing page of Bashgino (`bashgino.ir`). It is a **static Next
export** (`output: "export"`) served by nginx, and it is its own project with
its own repository, CI and release pipeline:

| | this repo | the app (Bashgino) |
| --- | --- | --- |
| repo | `erfanhooman/Bashgino-landing` | `erfanhooman/Bashgino` |
| local port | `3100` | `3000` |
| production host | `bashgino.ir` / `www.bashgino.ir` | `app.bashgino.ir` |
| runtime | static files (`out/`, nginx) | Node.js (Next server) |
| session | none | API cookies |
| talks to the API | never | yes |

Everything a visitor can click here must hand them to the app host. That is the
only coupling between the two projects.

## Run it

```bash
npm install
cp .env.example .env.local     # once
npm run dev                    # http://localhost:3100
npm run build                  # static export → out/
npm start                      # serve the export on :3100 (no static server needed)
```

`npm run build` prints the route table and writes `out/` — that directory is the
entire deployable artifact.

## Environment

| Variable | Meaning |
| --- | --- |
| `NEXT_PUBLIC_APP_URL` | Origin of the real app. All CTAs are built from it (`appUrl("/login")`, `appUrl("/register")`). Unset → CTAs are replaced by a configuration hint instead of dead buttons. The release workflow defaults it to `https://app.bashgino.ir`. |
| `NEXT_PUBLIC_MARKETING_URL` | Public origin of this page. Used for canonical/OG metadata. The release workflow defaults it to `https://bashgino.ir`. |

Both are **build-time** values: Next inlines `NEXT_PUBLIC_*` into the bundle, so
changing a host requires a rebuild. They arrive as Docker build args (see
`Dockerfile`) and come from the repository variables of the same name in
GitHub Actions.

## Deploy

Production is a container in the `bashgino` compose stack on the VPS
(`/opt/bashgino/deploy`), built from this repo and published to GHCR as
`ghcr.io/erfanhooman/bashgino-site:<tag>`.

Releases are fully automatic and tag-driven:

```bash
git checkout main && git pull
./scripts/release.sh v1.0.0        # tags main and pushes the tag
# (or: git tag -a v1.0.0 -m "Landing 1.0.0" && git push origin v1.0.0)
```

```
release.yml  verify the tag is semver on main
  → validate   ci.yml (lint + build)
  → build      image → ghcr.io/erfanhooman/bashgino-site:v1.0.0

VPS (systemd timer, every 2 minutes — deploy/systemd/bashgino-landing-watch.timer)
  → watch-tags.sh sees the new tag, checks it out, runs its deploy/scripts/deploy.sh
      pull → recreate ONLY the `landing` container → reload nginx
      → health gate https://bashgino.ir/ → automatic rollback on failure
      → the live tag is written to /opt/bashgino/deploy/.env.landing
```

Why the VPS pulls instead of a GitHub Actions SSH deploy: the landing repo then
needs **no secrets at all** — the VPS already holds the GHCR read login and runs
the deploy script itself. Tags are still the release switch, and the tag's own
`deploy/` tree is what gets executed.

- **Rollback:** `cd /opt/bashgino/deploy/landing && ./scripts/deploy.sh v1.0.0`
  then `./scripts/pin.sh <that tag>` so the timer does not re-advance; release
  the hold with `./scripts/pin.sh off`.
- The page is served through the app stack's nginx; this repo never touches app
  containers, databases or certificates. The app's own release pipeline no
  longer builds or deploys the landing.
- The active landing tag lives on the VPS at `/opt/bashgino/deploy/.env.landing`
  (`LANDING_IMAGE_TAG`), which the app's compose file reads too — that is how the
  landing container keeps its image across app deploys.
- One-time setup: `deploy/README.md`.

## The page

`src/app/page.tsx` is the marketing page. Sections, in order: nav → hero with
the dashboard window → proof strip → tagline reveal → problem → four benefits →
three product showcases (builder, roster, progress) → how it works → pricing →
FAQ → final CTA → footer. `/privacy` and `/terms` are real routes; `not-found`
is branded.

Product visuals are **hand-built UI mockups** (`src/components/mockups.tsx`),
not screenshots: same tokens, radii and density as the app, so they stay crisp at
any DPI and carry controlled sample data. Replacing one with a captured
screenshot is a single component swap — keep the frame/ratio.

Keep these rules when editing:

1. **Links**: use `appUrl(path)` from `src/lib/links.ts`. Never a relative
   `/login` (this project does not serve it) and never a hardcoded domain.
2. **Colour**: semantic tokens only (`bg-bg`, `text-ink`, `bg-primary`,
   `text-brand`, `border-line`, …). No Tailwind palette colours, no raw hex in
   components, no background gradients.
3. **Type**: Vazirmatn, weights 400–800 only (never 900), page copy on the
   Tailwind scale. The mockups use 9–16px type on purpose — they are scaled
   product UI, not page copy.
4. **No app code**: this repo imports nothing from the app repo. Copy an asset
   into `public/` if it is needed here.
5. **Static only**: no API routes, no server actions, no cookies. The landing
   never authenticates anyone.
6. **Motion**: CSS + IntersectionObserver only (`Reveal`, `Tagline`). Every
   movement respects `prefers-reduced-motion`; never a scroll listener.
7. **States**: every CTA degrades gracefully when `NEXT_PUBLIC_APP_URL` is unset
   (rendered disabled, never a dead link). Nav has an active focus ring and the
   FAQ is a native `<details>` accordion.
8. **Indexing**: production builds (with `NEXT_PUBLIC_MARKETING_URL`) are
   indexable and reference `/og.png`; preview builds without it are `noindex`.

## Structure

```
.
├── src/app/layout.tsx      # html lang/dir, metadata, fonts, viewport
├── src/app/page.tsx        # the page
├── src/app/globals.css     # design tokens + .btn-*/.card/.chip primitives
├── src/lib/links.ts        # appUrl() / APP_URL / MARKETING_URL
├── public/                 # favicon, robots.txt, icons, og.png
├── Dockerfile              # build → nginx static image
├── nginx.conf              # static server config used by the image
├── deploy/                 # VPS-side deploy script, tag watcher, systemd units
└── .github/workflows/      # ci.yml · release.yml
```

## Android download

The «دانلود نسخه اندروید» section (`src/components/DownloadAndroid.tsx`) links to
`/download/android` — a same-origin path that `nginx.conf` answers with a 302 to:

    https://github.com/erfanhooman/Bashgino-app/releases/latest/download/bashgino-android.apk

The app repo's release workflow (`.github/workflows/android-release.yml`) uploads
`bashgino-android.apk` — a stable alias of the versioned APK — on every tag, so the
button always serves the newest release without touching this repo, and the visitor
never sees a GitHub page. The redirect lives in nginx only (`npm run dev` has no
server), so preview it through the Docker image (`docker build -t landing . && docker run -p 3100:80 landing`).

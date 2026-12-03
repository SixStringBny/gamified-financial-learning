# CoinQuest Administrator Guide

CoinQuest is a static, local-first web app. There is no application server, database, or runtime secret to operate. The "administrator" role is the person who builds, publishes, and maintains the site and its GitHub Actions pipeline.

This guide covers the deployed app at `https://sixstringbny.github.io/gamified-financial-learning/`. For the learner experience, see the [user guide](user-guide.md). For architectural rationale, see the [ADR index](adr/index.md).

## Responsibilities and Architecture

Your responsibilities are limited to:

- Keeping the static build healthy and published.
- Keeping the GitHub Actions workflows and Pages configuration working.
- Reviewing changes to the content bank, progression rules, and local storage schema.
- Communicating the prototype-only security model.

Architecture in one line: a React single-page app is built by Vite into `dist/`, served as static files by GitHub Pages, and keeps all learner data in the browser's `localStorage`. A service worker precaches the build for offline use and offers updates through a banner.

There is no backend to patch, no database to back up, and no server-side session store. See [ADR-0001](adr/0001-local-first-browser-storage.md) and [ADR-0003](adr/0003-static-hosting-hash-router.md).

## Prerequisites

- **Node.js 22 or newer** (`node --version`); CI pins Node 22.
- **npm 10 or newer** (`npm --version`).
- **Git** and access to the `SixStringBny/gamified-financial-learning` repository.
- **GitHub Pages** enabled for the repository with **GitHub Actions** as the source.
- For browser tests locally: Playwright Chromium (`npx playwright install chromium`).
- No environment variables, API keys, or external services are required.

## Installation

### Local development

```bash
git clone https://github.com/SixStringBny/gamified-financial-learning.git
cd gamified-financial-learning
npm ci
npm run dev
```

Open the URL Vite prints (normally `http://localhost:5173`). The first launch seeds the demo account.

### Production build

```bash
npm ci
npm run test:run
npm run build
npm run preview -- --host 127.0.0.1 --port 4173
```

`npm run build` runs `tsc --noEmit` and then `vite build`, producing `dist/`. `npm run preview` serves that build locally. The Playwright configuration expects the preview server at `http://127.0.0.1:4173`.

### Publish to GitHub Pages

1. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
2. Push to `main`, or run the **Deploy to GitHub Pages** workflow manually from the Actions tab.
3. The workflow installs dependencies with `npm ci`, runs `npm run test:run`, builds `dist/`, uploads the Pages artifact, and deploys it.
4. Confirm the deployment URL in the workflow run and open the live site.

Pull requests trigger the **CI** workflow instead: unit tests and build in one job, Playwright smoke tests in another.

## Configuration

There are no runtime environment variables and no `.env` file. Configuration is compiled into the build or stored per browser.

| Setting | Location | Purpose | Default |
|---|---|---|---|
| Vite base path | `vite.config.ts` (`base: './'`) | Keeps asset URLs relative to the Pages subpath. | `./` |
| PWA registration | `vite.config.ts` (`registerType: 'prompt'`) | Offers updates instead of forcing a reload. | `prompt` |
| Manifest metadata | `vite.config.ts` (`manifest`) | App name, colours, icons, standalone display. | CoinQuest, `#6d28d9`, `#f5f3fa` |
| Precache patterns | `vite.config.ts` (`workbox.globPatterns`) | Files included in the offline cache. | JS, CSS, HTML, SVG, PNG, fonts, webmanifest |
| Questions, budgets, badges, XP | `src/data/content.ts` | Content bank and progression tuning. | See file |
| Demo seed | `src/lib/demo.ts` | Starting state for the demo account. | Level 3, 300 XP |
| Sound, theme and motion preference | `localStorage` key `coinquest:v1:prefs` | Per-browser preferences. `theme` is `system`, `light` or `dark`; `reduceMotion` is a boolean. `loadPrefs()` merges missing fields with defaults. | `{ "sound": true, "theme": "system", "reduceMotion": false }` |
| Account data | `localStorage` key `coinquest:v1:data` | `{ version: 1, accounts: Account[] }`. | Seeded demo account |
| Session | `localStorage` key `coinquest:v1:session` | Current account id. | None |

Change content or tuning in `src/data/content.ts`, then rebuild. Preserve stable IDs (`gk-*`, `qtc-*`, badge IDs, budget level numbers 11–16) or saved progress will not match. See [ADR-0005](adr/0005-centralized-typed-content.md).

### Theme and motion preferences

- The effective theme is applied before React mounts by the inline bootstrap in `index.html`, which reads `coinquest:v1:prefs` and sets `data-theme` on `<html>`. This prevents a flash of the wrong theme on a hard reload.
- `data-theme="system"` follows `prefers-color-scheme` through CSS. `data-theme="light"` and `data-theme="dark"` are explicit choices.
- `AppProvider` keeps `<meta name="theme-color">` in step with the effective canvas colour (`#f5f3fa` light, `#0f0c16` dark), including live OS changes while System is selected.
- `data-motion="reduce"` and `prefers-reduced-motion: reduce` both suppress non-essential motion; either one is enough and the app toggle does not cancel an OS preference.
- Preferences are global to the browser profile, not per account. They survive sign-out and sign-in, and the 0.1.0 shape `{ "sound": true }` still loads with defaults.
- Never remove the legacy fallbacks in `loadPrefs()`; older local data must keep loading without migration.

### Fonts

- Inter Variable and Bricolage Grotesque Variable are installed from Fontsource and bundled by Vite; the build emits two latin `woff2` files of roughly 48 KiB and 41 KiB.
- There are no remote font requests. If you change the font packages, update the README font table, the `--font-sans` / `--font-display` tokens, and the acknowledgements in the same change.
- Bricolage Grotesque is display-only at 20px and above. Do not use it for body copy, controls or money.

### Screenshots and the visual showcase

- Run the production preview first, then capture review images:
  ```bash
  npm run build
  npm run preview -- --host 127.0.0.1 --port 4173
  npm run screenshots
  ```
- `scripts/screenshots.mjs` calls the quiz, budget and settings modules. Captures use Chromium, a fixed demo account and Playwright reduced motion so static images show final values and no mid-animation frames.
- Review every regenerated image for stale copy, the wrong theme or clipped layout before committing.
- The visual tour in `docs/showcase/` is generated from `showcase.config.yaml` with the showcase workflow. If the workflow or its tooling is unavailable, record the blocker instead of hand-editing a fake tour. Regenerate the screens, GIF and WebM together after any visible UI change.

There is no configuration for a server, database, SMTP, OAuth, or analytics because none exist.

## Identity, Secrets, and TLS

- **Server identity:** not applicable. There is no server-side authentication or authorization.
- **Learner identity:** local-only accounts in `localStorage`. Passwords are hashed with PBKDF2-SHA-256 (120,000 iterations, per-account salt), but this is not a security boundary. Anyone with browser-profile access can read or alter the data. Keep the prototype warning visible. See [ADR-0002](adr/0002-pbkdf2-local-password-hashing.md).
- **Account creation:** happens entirely in the browser. GitHub Pages is static hosting and never receives usernames, passwords, hashes or progress. A live-deployment check should show only same-origin GET requests during signup, a salt and 44-character base64 hash in `localStorage`, no plaintext password and no cookies. GitHub Pages does not set a site-specific Content-Security-Policy.
- **Secrets:** none are required at runtime. Do not commit tokens, `.env` files, or credentials. The deploy workflow uses GitHub's OIDC `id-token: write` permission for Pages; it does not store a long-lived deployment secret.
- **TLS:** provided by GitHub Pages over HTTPS for `*.github.io`. No custom domain or certificate is configured in this repository. If you add one, manage the certificate and DNS in GitHub Pages settings.

## Storage and Backups

- All learner data lives in the browser's `localStorage`. There is no server-side store and therefore no server backup.
- The app provides no export or import. A learner's only copy is their browser profile.
- Deleting an account or clearing site data removes the record permanently. This is documented to learners in the [user guide](user-guide.md#privacy-and-data-handling).
- If you change the storage schema, bump the version in `src/lib/storage.ts` and add a migration. Today, any payload whose version is not `1` is treated as empty.
- To preserve data during maintenance, avoid instructing learners to clear site data. A browser-profile backup is outside the app's control and is not supported by the project.

## Health Checks and Monitoring

There is no health endpoint or uptime monitor configured.

Use these checks after a deployment:

```bash
npm run test:run
npm run build
npm run preview -- --host 127.0.0.1 --port 4173
```

Then:

1. Open `https://sixstringbny.github.io/gamified-financial-learning/` and confirm the login screen renders.
2. Select **Try the demo** and confirm Home shows the next-action hero, XP panel, seven-day streak strip, named badges and game cards.
3. Open **Play**, enter one game, and confirm the quiz or budget screen loads.
4. Reload and confirm the session persists and the theme applies without a flash.
5. Switch theme, toggle **Reduce motion**, and confirm both survive a reload.
6. Open DevTools → Application → Service Workers and confirm the service worker is registered; check **Manifest** for the installable app metadata.
7. In the Actions tab, confirm **Deploy to GitHub Pages** succeeded and the deployed commit matches `main`.
8. Check the browser console for errors after a game run.

A 404 on a deep link should not occur because the app uses `HashRouter`; routes appear after `/#/`. A blank page usually points to a base-path or failed-asset problem.

## Upgrades and Rollback

### Upgrade

1. Merge the change to `main`.
2. The **Deploy to GitHub Pages** workflow runs tests, builds, and deploys.
3. Wait for the workflow to succeed, then verify the live site with the checks above.
4. Installed clients receive the update through the in-app **A new version of CoinQuest is ready.** banner. The app does not force a reload.

For dependency upgrades, run `npm ci`, `npm run test:run`, `npm run test:e2e`, and `npm run build` locally before merging. Commit the updated `package-lock.json`.

### Rollback

1. Revert the offending commit on `main`:
   ```bash
   git revert <commit-sha>
   git push origin main
   ```
2. Let the deploy workflow publish the reverted build.
3. Verify the live site and re-run the health checks.
4. If a service worker is serving a stale build, confirm the update banner appears after the new deployment. Learners can also reload while online to fetch the new worker.

GitHub Pages does not provide a one-click rollback to an older artifact in this setup, so a revert-and-redeploy is the supported path.

## Troubleshooting

| Symptom | Likely cause | Fix |
|---|---|---|
| Deploy workflow fails at `npm ci` | `package-lock.json` is out of sync or missing. | Run `npm install` locally, commit the lockfile, and push. |
| Deploy fails with a Pages permission error | Pages source is not **GitHub Actions**, or workflow permissions were changed. | Set **Settings → Pages → Source** to **GitHub Actions**; keep `pages: write` and `id-token: write`. |
| Live site is blank or assets 404 | `base` was changed from `./`, or the build was served from a different path. | Restore `base: './'` in `vite.config.ts` and redeploy. |
| Deep link returns 404 | A `BrowserRouter`-style path was opened instead of `/#/...`. | Use the hash URL; do not switch routers without a rewrite-capable host. |
| Installed app shows an old version | The new service worker is waiting, or the banner was dismissed. | Reload online; confirm the update banner and select **Refresh**. |
| `npm run test:e2e` cannot connect | Preview server missing or on another port. | Let Playwright start it, or run `npm run preview -- --host 127.0.0.1 --port 4173` first. |
| Browser is slow or tests time out | Chromium not installed. | `npx playwright install --with-deps chromium`. |
| Learner reports lost progress | Private window, cleared site data, or a different browser profile. | Explain that data is local only; there is no server recovery. |
| Screenshots show mid-animation values | The capture context did not emulate reduced motion. | Keep `reducedMotion: 'reduce'` in the screenshot contexts and recapture. |
| Theme or motion setting reverts | Browser site data was cleared, or the learner used a different browser profile. | Re-select the choice in **Settings → Appearance**; preferences are not synced between browsers. |
| Wrong theme flashes on reload | `index.html` pre-paint bootstrap is missing or the prefs key changed. | Restore the bootstrap and keep the key `coinquest:v1:prefs`; verify with a hard reload in dark mode. |

## Security and Privacy Checklist

- [ ] No secrets, tokens, or private URLs are committed.
- [ ] The prototype-only warning remains on signup and in Settings.
- [ ] Password hashing still uses PBKDF2-SHA-256 with a per-account salt.
- [ ] No analytics, third-party scripts, or external network calls were added.
- [ ] A signup smoke check still shows only same-origin GET requests, a salted hash in `localStorage`, no plaintext password and no cookies.
- [ ] `localStorage` keys remain namespaced and versioned.
- [ ] The service worker does not cache third-party origins.
- [ ] GitHub Actions permissions follow least privilege (`contents: read`, plus Pages write/OIDC only in the deploy job).
- [ ] Dependency updates are reviewed and the lockfile is committed.
- [ ] The live site is served over HTTPS by GitHub Pages.
- [ ] Privacy claims in the README, user guide, and app copy still match the code.

## Recovery and Support

- **Lost learner password:** there is no recovery. The learner can create a new local account or delete the old one from a signed-in session.
- **Lost learner data:** there is no server backup. If site data was cleared, it cannot be restored by the project.
- **Corrupt stored data:** `loadData()` falls back to an empty account list when the payload is invalid; the demo account is recreated on the next launch. Warn the learner that existing data may be lost.
- **Compromised repository or workflow:** rotate GitHub credentials, review recent workflow runs and commits, disable Pages if necessary, and redeploy from a known-good commit.
- **Support route:** open an issue at <https://github.com/SixStringBny/gamified-financial-learning/issues>. There is no dedicated security contact or service-level agreement in this repository.

# Deploying to GitHub and Hostinger

## Settings at a glance

| Setting | Value |
| --- | --- |
| Hosting plan | Any Hostinger web or cloud hosting plan. No VPS needed |
| Framework preset | Vite |
| Branch | `main` |
| Node.js version | 24.x (used only for the build) |
| Package manager | npm |
| Build command | `npm run build` |
| Output directory | `dist` |
| Entry file / start command | None: the site is static |
| Environment variables | None |

## 1. Push to GitHub

The repository and its `origin` remote already exist, so `git init` is not needed.

```sh
git add -A
git status
git commit -m "Migrate from Remix to React 19 and Vite"
git push origin main
```

`git status` should list no `.env` file, `node_modules` or `dist`.
`package-lock.json` must be committed: it makes Hostinger install the same versions you tested.

For a new, separate repository, create it empty on GitHub and point `origin` at it before pushing:

```sh
git remote set-url origin https://github.com/<user>/<new-repo>.git
```

## 2. Connect GitHub to Hostinger

1. In hPanel open **Websites**, then **Add website** on your plan.
2. Choose **I need a new site**, then **Web app**.
3. Pick the domain and select **Next**.
4. Under **Deploy your web app** choose **Import your Git repository**.
5. Select **Connect with GitHub** and authorize Hostinger (first time only).
6. Select this repository, then **Next**.
7. In **Build settings** enter the values from the table above. If the Vite preset
   does not show a field, leave it at the preset's default.
8. Select **Continue**, then **Deploy**.

If an existing Hostinger deployment still builds the Remix version, change its output
directory from `build/client` to `dist`.

If the domain already hosts a website, back up its `public_html` first.

Use this **Web app** flow, not **Advanced → Git**. Hostinger documents the latter
for PHP and HTML sites; its guide describes copying repository files, with no build step.

## 3. Automatic deployment

Importing from GitHub turns this on: every push to the selected branch triggers a new
build and deploy. The site's dashboard has an **Auto-deployment** control to turn it off
and a button to redeploy by hand.

Hostinger connects through a GitHub App, so an empty **Webhooks** page on GitHub is normal.

## 4. Environment variables

None are needed today. If you add one:

- prefix it with `VITE_` and read it with `import.meta.env.VITE_NAME`;
- set it in Hostinger's build settings, then redeploy, because it is applied at build time;
- never use it for a secret: `VITE_` values end up in the public JavaScript.

## 5. Routing and `.htaccess`

`public/.htaccess` is copied into `dist/`. It sends unknown URLs to `index.html` so
client-side routes survive a refresh, returns real 404s for missing assets, and sets
compression, caching and basic security headers.

Hostinger also generates its own `.htaccess` for web apps and regenerates it on redeploy.
Its guide does not say how that interacts with one from the build, so check this after the
first deploy:

- `https://your-domain/` loads the portfolio.
- `https://your-domain/some-missing-page` shows the site's own "Page not found" page,
  not a Hostinger or LiteSpeed 404.

If the second check fails, the fallback rule is missing. Ask Hostinger support to enable
SPA fallback to `index.html`, or use the manual upload below.

Also turn on SSL for the domain and force HTTPS in hPanel.

## Manual upload (fallback)

1. Run `npm ci`, then `npm run build`.
2. Zip the **contents** of `dist/`, including the hidden `.htaccess`.
3. In hPanel's File Manager, back up and empty `public_html`, upload the zip and extract it there.

This works on any plan but has to be repeated for every change.

## Limitations

- **Unknown URLs return HTTP 200**, with the "Page not found" page drawn in the browser.
  This is normal for a static single-page app.
- **Content is rendered in the browser**, as it was in the Remix version (`ssr: false`).
  Link previews see only the title and description in `index.html`.
- **The copy-email button needs HTTPS** (or localhost): browsers block the clipboard otherwise.
- **About 18 MB of images in `public/` are unused** (mostly `p1.svg` to `p4.svg`). Visitors
  never download them, but every deploy uploads them.
- **Held-back packages:** Tailwind CSS 3 (version 4 changes default styles), tsparticles 3
  (version 4 changes its options; npm prints a deprecation notice) and `three-globe` 2.31.2
  (newer versions are more than twice the size).

## Sources

- [Deploy a Node.js website in Hostinger](https://www.hostinger.com/support/how-to-deploy-a-nodejs-website-in-hostinger/)
- [Deploy a Git repository in Hostinger](https://www.hostinger.com/support/1583302-how-to-deploy-a-git-repository-in-hostinger/)

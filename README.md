# BuildWithout website

The public website for BuildWithout, a community and project-management platform for people building
their own homes. It is a static site hosted on GitHub Pages. The app itself lives elsewhere; this
site only links to it.

Built with Angular and Tailwind CSS. Every page is written out as plain HTML at build time.

## Run it

You need Node.js 22.12 or newer (the deploy workflow uses 24).

```bash
npm install
npm start        # http://localhost:4200
npm run build    # output in dist/browser
```

## Settings

Everything that depends on an address or account is in [site.config.json](site.config.json).

| Setting | What it does |
| --- | --- |
| `siteUrl` | Address of this website. Used for `CNAME`, the sitemap, canonical links and share previews. |
| `appUrl` | Where the "Open the app" and "Get started" buttons go. |
| `appLive` | Set to `false` to send those buttons to the contact page instead. |
| `web3formsAccessKey` | Key for the contact and updates forms. While it is empty, both forms are switched off. |

A Web3Forms access key is meant to be visible in the browser. Never add any other key, password or
private data to this repository.

## Where things are

| Path | Contents |
| --- | --- |
| `src/app/pages/` | One file per page, with its text |
| `src/app/ui/` | Shared parts: header, footer, FAQ, cards, icons |
| `src/app/app.routes.ts` | Page addresses, titles and descriptions |
| `src/styles.css` | Colours, fonts and shared styles |
| `public/` | Logo, images and fonts |
| `scripts/postbuild.mjs` | Writes `CNAME`, `404.html`, `sitemap.xml` and `robots.txt` |

To add a page, create it in `src/app/pages/` and add it to `src/app/app.routes.ts`. It joins the
sitemap automatically.

## Publish it

Pushing to `main` runs [the deploy workflow](.github/workflows/deploy.yml). First-time setup:

1. In the repository, open **Settings > Pages** and set the source to **GitHub Actions**.
2. At the DNS provider, add a `CNAME` record for `build` pointing to `<github-account>.github.io`.
3. Back in **Settings > Pages**, enter `build.societalpro.com` as the custom domain, then turn on
   **Enforce HTTPS** once it is available.

See [project-overview.md](project-overview.md) for the brand and wording, and [TODO.md](TODO.md) for
what comes next.

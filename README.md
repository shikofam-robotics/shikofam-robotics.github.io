# shikofam-robotics.github.io

The website of **ShikoFam Robotics**: a family of five building an open-source robot fleet to clean up the toys and socks.
The landing page is the project plan, including the full shopping list.

Live at **https://shikofam-robotics.dev**.

## Editing the plan

The site is in English (`/`) and Russian (`/ru/`). Both pages render the same template,
[`src/components/Landing.astro`](src/components/Landing.astro); every piece of text is written as
`l('English', 'Русский')`, so a change to one language sits right next to the other.

- Plan data (shopping list, prices, budget, print order, roadmap): [`src/data/plan.ts`](src/data/plan.ts).
  Mark rough prices with `estimate: true` and they get an "≈".
- All other page copy: [`src/i18n/ui.ts`](src/i18n/ui.ts).
- The logo lives in [`src/components/Logo.astro`](src/components/Logo.astro); keep `public/favicon.svg`
  and `design/og*.svg` in sync with it.

Bump `site.updated` and the `<lastmod>` in `public/sitemap.xml` when you change the plan.

The downloadable plan, `public/sock-fleet-plan.pdf`, is an 11-page LinkedIn-style carousel (4:5 pages)
rendered from [`design/carousel.html`](design/carousel.html):

```sh
google-chrome --headless=new --no-pdf-header-footer --virtual-time-budget=6000 \
  --print-to-pdf=public/sock-fleet-plan.pdf "file://$PWD/design/carousel.html"
```

The "Download the plan" buttons appear automatically when that file exists.

The social preview images (`public/og.png`, `public/og-ru.png`) and `public/logo.png` are rendered from SVG:

```sh
rsvg-convert -w 1200 -h 630 design/og.svg -o public/og.png
rsvg-convert -w 1200 -h 630 design/og-ru.svg -o public/og-ru.png
rsvg-convert -w 512 -h 512 public/favicon.svg -o public/logo.png
```

## Setup

```sh
nix develop          # enter the dev shell (or `direnv allow` once, with nix-direnv)
npm install          # install JS deps
```

| Command           | Action                                  |
| ----------------- | --------------------------------------- |
| `npm run dev`     | Start dev server at `localhost:4321`    |
| `npm run build`   | Build the static site to `./dist/`      |
| `npm run preview` | Preview the built site locally          |

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site inside the flake's
dev shell and publishes `dist/` to GitHub Pages.

One-time setup:

1. Repo **Settings → Pages → Source: GitHub Actions**.
2. Org **Settings → Pages → Add a domain**: verify `shikofam-robotics.dev` with the TXT record.
3. DNS at the registrar: A records `185.199.108.153`, `185.199.109.153`, `185.199.110.153`,
   `185.199.111.153` and AAAA records `2606:50c0:8000::153` … `2606:50c0:8003::153`.
4. Repo **Settings → Pages → Custom domain**: `shikofam-robotics.dev`, then **Enforce HTTPS**.

Canonical URLs, Open Graph tags, `robots.txt` and `sitemap.xml` already point at the custom domain.

## Licence

- Code (templates, styles, configuration, workflows): [MIT](LICENSE).
- Text and diagrams: [CC BY 4.0](LICENSE-CONTENT). Credit "ShikoFam Robotics — shikofam-robotics.dev" with a link.
- The ShikoFam Robotics name, logos, robot designs and photos of people are not covered by either licence.

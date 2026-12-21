# shikofam-robotics.github.io

The website of **ShikoFam Robotics**: a family building an open-source robot fleet to help Mom with the mess.
The landing page is the project plan, including the full shopping list.

Live at **https://shikofam-robotics.dev**.

## Editing the plan

Everything that changes over time (shopping list, prices, budget, print order, roadmap) lives in
[`src/data/plan.ts`](src/data/plan.ts). Mark rough prices with `estimate: true` and they get an "≈".
Bump `site.updated` and the `<lastmod>` in `public/sitemap.xml` when you change the plan.

To offer the slide deck as a download, export it as PDF and save it as `public/sock-fleet-plan.pdf`.
The "Download the plan" buttons appear automatically on the next build.

The social preview image is `public/og.png`, rendered from `design/og.svg`:

```sh
rsvg-convert -w 1200 -h 630 design/og.svg -o public/og.png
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

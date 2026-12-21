# shikofam-robotics.github.io

Astro website. The dev environment (Node.js) is managed by a Nix flake.

## Setup

```sh
nix develop          # enter the dev shell (or `direnv allow` once, with nix-direnv)
npm install          # install JS deps
```

## Commands (inside the dev shell)

| Command           | Action                                  |
| ----------------- | --------------------------------------- |
| `npm run dev`     | Start dev server at `localhost:4321`    |
| `npm run build`   | Build the static site to `./dist/`      |
| `npm run preview` | Preview the built site locally          |

## Updating the toolchain

```sh
nix flake update     # bump nixpkgs (and Node.js with it)
```

## Deployment

Every push to `main` triggers `.github/workflows/deploy.yml`. The workflow installs Nix,
builds the site inside the flake's dev shell, and publishes `dist/` to GitHub Pages at
https://shikofam-robotics.github.io/. You can also start it manually from the Actions tab.

Requires **Settings → Pages → Source: GitHub Actions**.

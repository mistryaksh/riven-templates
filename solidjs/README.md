# SolidJS starter for Riven Deploy

A minimal [SolidJS](https://www.solidjs.com) single-page app built with [Vite](https://vite.dev), ready to deploy on [Riven Deploy](https://rivendeploy.com) as a **Static Site**.

[![Deploy on Riven](https://rivendeploy.com/assets/button.svg)](https://app.rivendeploy.com/new?repo=https://github.com/riven-deploy/riven-templates&rootDir=solidjs)

After deploying you get a page that says **Deployed on Riven Deploy**.

## Run locally

Requires Node.js 24.

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

To preview the production build:

```bash
npm run build
npm run preview
```

## Deploy on Riven

Click the button above, or create a new **Static Site** in Riven, connect your fork of this repo and set **Root Directory** to `solidjs`. Riven detects the rest:

| Setting | Value |
| --- | --- |
| Service type | Static Site |
| Root Directory | `solidjs` |
| Build command | `npm run build` |
| Output directory | `dist` |

Static sites have no start command. Riven builds the site once and serves the output directory.

Riven builds with Node.js 24 by default. To use Node.js 22 instead, add a [`riven.json`](https://rivendeploy.com/docs/riven-json) with `{ "nodeVersion": 22 }` to this folder.

## Environment variables

None required. Variables you add in Riven that start with `VITE_` are available in your code at build time as `import.meta.env.VITE_*`.

## Files

| File | What it does |
| --- | --- |
| `index.html` | HTML entry |
| `src/App.jsx` | The page |
| `src/index.jsx` | Mounts the app |
| `src/style.css` | Styles |
| `public/riven-logo.svg` | Logo |
| `vite.config.js` | Vite config |

## Learn more

- [Riven Deploy docs](https://rivendeploy.com/docs)
- [SolidJS docs](https://docs.solidjs.com)
- [Vite docs](https://vite.dev/guide/)
- [All Riven templates](https://github.com/riven-deploy/riven-templates)

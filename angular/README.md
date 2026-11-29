# Angular starter for Riven Deploy

A minimal [Angular](https://angular.dev) single-page app (standalone components, no SSR), ready to deploy on [Riven Deploy](https://rivendeploy.com) as a **Static Site**.

[![Deploy on Riven](https://rivendeploy.com/assets/button.svg)](https://app.rivendeploy.com/new?repo=https://github.com/riven-deploy/riven-templates&rootDir=angular)

After deploying you get a page that says **Deployed on Riven Deploy**.

## Run locally

Requires Node.js 24.

```bash
npm install
npm start
```

Then open http://localhost:4200.

To preview the production build:

```bash
npm run build
npx serve -s dist/angular/browser
```

## Deploy on Riven

Click the button above, or create a new **Static Site** in Riven, connect your fork of this repo and set **Root Directory** to `angular`. Riven detects the rest:

| Setting | Value |
| --- | --- |
| Service type | Static Site |
| Root Directory | `angular` |
| Build command | `npm run build` |
| Output directory | `dist/angular/browser` Riven reads this from `angular.json`. |

Static sites have no start command. Riven builds the site once and serves the output directory.

Riven builds with Node.js 24 by default. To use Node.js 22 instead, add a [`riven.json`](https://rivendeploy.com/docs/riven-json) with `{ "nodeVersion": 22 }` to this folder.

## Environment variables

None required.

## Files

| File | What it does |
| --- | --- |
| `src/index.html` | HTML entry |
| `src/app/app.ts` | The page |
| `src/main.ts` | Bootstraps the app |
| `src/styles.css` | Styles |
| `public/riven-logo.svg` | Logo |
| `angular.json` | Angular workspace config |

## Learn more

- [Riven Deploy docs](https://rivendeploy.com/docs)
- [Angular docs](https://angular.dev/overview)
- [All Riven templates](https://github.com/riven-deploy/riven-templates)

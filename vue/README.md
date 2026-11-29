# Vue (Vue CLI) starter for Riven Deploy

A minimal [Vue](https://vuejs.org) single-page app built with [Vue CLI](https://cli.vuejs.org) (webpack, no Vite), ready to deploy on [Riven Deploy](https://rivendeploy.com) as a **Static Site**.

[![Deploy on Riven](https://rivendeploy.com/assets/button.svg)](https://app.rivendeploy.com/new?repo=https://github.com/riven-deploy/riven-templates&rootDir=vue)

After deploying you get a page that says **Deployed on Riven Deploy**.

## Run locally

Requires Node.js 24.

```bash
npm install
npm run serve
```

Then open http://localhost:8080.

To preview the production build:

```bash
npm run build
npx serve -s dist
```

## Deploy on Riven

Click the button above, or create a new **Static Site** in Riven, connect your fork of this repo and set **Root Directory** to `vue`. Riven detects the rest:

| Setting | Value |
| --- | --- |
| Service type | Static Site |
| Root Directory | `vue` |
| Build command | `npm run build` |
| Output directory | `dist` |

Static sites have no start command. Riven builds the site once and serves the output directory.

Riven builds with Node.js 24 by default. To use Node.js 22 instead, add a [`riven.json`](https://rivendeploy.com/docs/riven-json) with `{ "nodeVersion": 22 }` to this folder.

> Vue CLI is in maintenance mode. For new Vue projects, the [`vite-vue`](../vite-vue) template is the recommended starting point.

## Environment variables

None required. Variables you add in Riven that start with `VUE_APP_` are available in your code at build time as `process.env.VUE_APP_*`.

## Files

| File | What it does |
| --- | --- |
| `public/index.html` | HTML template |
| `src/App.vue` | The page |
| `src/main.js` | Mounts the app |
| `src/style.css` | Styles |
| `public/riven-logo.svg` | Logo |
| `vue.config.js` | Vue CLI config |

## Learn more

- [Riven Deploy docs](https://rivendeploy.com/docs)
- [Vue CLI docs](https://cli.vuejs.org/guide/)
- [Vue docs](https://vuejs.org/guide/)
- [All Riven templates](https://github.com/riven-deploy/riven-templates)

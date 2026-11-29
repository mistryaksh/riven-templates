# Nuxt starter for Riven Deploy

A minimal [Nuxt](https://nuxt.com) app with server rendering, ready to deploy on [Riven Deploy](https://rivendeploy.com) as a **Web Service**.

[![Deploy on Riven](https://rivendeploy.com/assets/button.svg)](https://app.rivendeploy.com/new?repo=https://github.com/riven-deploy/riven-templates&rootDir=nuxt)

After deploying you get a page that says **Deployed on Riven Deploy** at `/` and a health check at `/health` that returns `{"status":"ok"}`.

## Run locally

Requires Node.js 24.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

To run it the way Riven does, on the port from `PORT`:

```bash
npm run build
PORT=4000 npm start
```

## Deploy on Riven

Click the button above, or create a new **Web Service** in Riven, connect your fork of this repo and set **Root Directory** to `nuxt`. Riven detects the rest:

| Setting | Value |
| --- | --- |
| Service type | Web Service |
| Root Directory | `nuxt` |
| Build command | `npm run build` |
| Start command | `node .output/server/index.mjs` |
| Health check path | `/health` (optional) |

Riven builds with Node.js 24 by default. To use Node.js 22 instead, add a [`riven.json`](https://rivendeploy.com/docs/riven-json) with `{ "nodeVersion": 22 }` to this folder.

## Environment variables

None required. `PORT` is set by Riven automatically.

## Files

| File | What it does |
| --- | --- |
| `app/app.vue` | The page |
| `server/routes/health.ts` | `GET /health` |
| `app/assets/style.css` | Styles |
| `public/riven-logo.svg` | Logo |
| `nuxt.config.ts` | Nuxt config |

## Learn more

- [Riven Deploy docs](https://rivendeploy.com/docs)
- [Nuxt docs](https://nuxt.com/docs)
- [All Riven templates](https://github.com/riven-deploy/riven-templates)

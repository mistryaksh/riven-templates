# Next.js starter for Riven Deploy

A minimal [Next.js](https://nextjs.org) app (App Router), ready to deploy on [Riven Deploy](https://rivendeploy.com) as a **Web Service**.

[![Deploy on Riven](https://rivendeploy.com/assets/button.svg)](https://app.rivendeploy.com/new?repo=https://github.com/riven-deploy/riven-templates&rootDir=nextjs)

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

Click the button above, or create a new **Web Service** in Riven, connect your fork of this repo and set **Root Directory** to `nextjs`. Riven detects the rest:

| Setting | Value |
| --- | --- |
| Service type | Web Service |
| Root Directory | `nextjs` |
| Build command | `npm run build` |
| Start command | `node server.js` Next.js standalone output, set in `next.config.ts`. |
| Health check path | `/health` (optional) |

Riven builds with Node.js 24 by default. To use Node.js 22 instead, add a [`riven.json`](https://rivendeploy.com/docs/riven-json) with `{ "nodeVersion": 22 }` to this folder.

## Environment variables

None required. `PORT` is set by Riven automatically. Variables that start with `NEXT_PUBLIC_` are available in the browser and are inlined at build time.

## Files

| File | What it does |
| --- | --- |
| `app/page.tsx` | The page |
| `app/layout.tsx` | Root layout |
| `app/health/route.ts` | `GET /health` |
| `app/globals.css` | Styles |
| `public/riven-logo.svg` | Logo |
| `next.config.ts` | Next.js config (`output: "standalone"`) |

## Learn more

- [Riven Deploy docs](https://rivendeploy.com/docs)
- [Next.js docs](https://nextjs.org/docs)
- [All Riven templates](https://github.com/riven-deploy/riven-templates)

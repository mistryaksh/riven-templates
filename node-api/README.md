# Node.js API starter for Riven Deploy

A minimal Node.js server using only the built-in [`node:http`](https://nodejs.org/api/http.html) module, written in TypeScript, ready to deploy on [Riven Deploy](https://rivendeploy.com) as a **Web Service**.

[![Deploy on Riven](https://rivendeploy.com/assets/button.svg)](https://app.rivendeploy.com/new?repo=https://github.com/riven-deploy/riven-templates&rootDir=node-api)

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

Click the button above, or create a new **Web Service** in Riven, connect your fork of this repo and set **Root Directory** to `node-api`. Riven detects the rest:

| Setting | Value |
| --- | --- |
| Service type | Web Service |
| Root Directory | `node-api` |
| Build command | `npm run build` Compiles `src/` to `dist/` with TypeScript. |
| Start command | `node dist/index.js` |
| Health check path | `/health` (optional) |

Riven builds with Node.js 24 by default. To use Node.js 22 instead, add a [`riven.json`](https://rivendeploy.com/docs/riven-json) with `{ "nodeVersion": 22 }` to this folder.

## Environment variables

None required. `PORT` is set by Riven automatically.

## Files

| File | What it does |
| --- | --- |
| `src/index.ts` | Server, routes and `GET /health` |
| `src/page.ts` | The HTML page |
| `tsconfig.json` | TypeScript config |

## Learn more

- [Riven Deploy docs](https://rivendeploy.com/docs)
- [Node.js HTTP docs](https://nodejs.org/api/http.html)
- [All Riven templates](https://github.com/riven-deploy/riven-templates)

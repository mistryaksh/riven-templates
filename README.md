# Riven Deploy templates

Official starter templates for [Riven Deploy](https://rivendeploy.com). Each folder is a minimal app for one supported framework that deploys with zero configuration and shows a **Deployed on Riven Deploy** page.

## Static Sites

Built once, then served as static files.

| Framework | Folder | Deploy | Run locally |
| --- | --- | --- | --- |
| Vite + React | [`vite-react`](./vite-react) | [![Deploy on Riven](https://rivendeploy.com/assets/button.svg)](https://app.rivendeploy.com/new?repo=https://github.com/riven-deploy/riven-templates&rootDir=vite-react) | `npm install && npm run dev` |
| Vite + Vue | [`vite-vue`](./vite-vue) | [![Deploy on Riven](https://rivendeploy.com/assets/button.svg)](https://app.rivendeploy.com/new?repo=https://github.com/riven-deploy/riven-templates&rootDir=vite-vue) | `npm install && npm run dev` |
| Vue (Vue CLI) | [`vue`](./vue) | [![Deploy on Riven](https://rivendeploy.com/assets/button.svg)](https://app.rivendeploy.com/new?repo=https://github.com/riven-deploy/riven-templates&rootDir=vue) | `npm install && npm run serve` |
| Svelte | [`svelte`](./svelte) | [![Deploy on Riven](https://rivendeploy.com/assets/button.svg)](https://app.rivendeploy.com/new?repo=https://github.com/riven-deploy/riven-templates&rootDir=svelte) | `npm install && npm run dev` |
| SolidJS | [`solidjs`](./solidjs) | [![Deploy on Riven](https://rivendeploy.com/assets/button.svg)](https://app.rivendeploy.com/new?repo=https://github.com/riven-deploy/riven-templates&rootDir=solidjs) | `npm install && npm run dev` |
| Angular | [`angular`](./angular) | [![Deploy on Riven](https://rivendeploy.com/assets/button.svg)](https://app.rivendeploy.com/new?repo=https://github.com/riven-deploy/riven-templates&rootDir=angular) | `npm install && npm start` |
| Static HTML | [`static-html`](./static-html) | [![Deploy on Riven](https://rivendeploy.com/assets/button.svg)](https://app.rivendeploy.com/new?repo=https://github.com/riven-deploy/riven-templates&rootDir=static-html) | `npx serve .` |

## Web Services

Long-running servers. Every one reads the `PORT` environment variable, listens on `0.0.0.0` and has a `GET /health` route.

| Framework | Folder | Deploy | Run locally |
| --- | --- | --- | --- |
| Next.js | [`nextjs`](./nextjs) | [![Deploy on Riven](https://rivendeploy.com/assets/button.svg)](https://app.rivendeploy.com/new?repo=https://github.com/riven-deploy/riven-templates&rootDir=nextjs) | `npm install && npm run dev` |
| Nuxt | [`nuxt`](./nuxt) | [![Deploy on Riven](https://rivendeploy.com/assets/button.svg)](https://app.rivendeploy.com/new?repo=https://github.com/riven-deploy/riven-templates&rootDir=nuxt) | `npm install && npm run dev` |
| Express | [`express`](./express) | [![Deploy on Riven](https://rivendeploy.com/assets/button.svg)](https://app.rivendeploy.com/new?repo=https://github.com/riven-deploy/riven-templates&rootDir=express) | `npm install && npm run dev` |
| Fastify | [`fastify`](./fastify) | [![Deploy on Riven](https://rivendeploy.com/assets/button.svg)](https://app.rivendeploy.com/new?repo=https://github.com/riven-deploy/riven-templates&rootDir=fastify) | `npm install && npm run dev` |
| Koa | [`koa`](./koa) | [![Deploy on Riven](https://rivendeploy.com/assets/button.svg)](https://app.rivendeploy.com/new?repo=https://github.com/riven-deploy/riven-templates&rootDir=koa) | `npm install && npm run dev` |
| Flask | [`flask`](./flask) | [![Deploy on Riven](https://rivendeploy.com/assets/button.svg)](https://app.rivendeploy.com/new?repo=https://github.com/riven-deploy/riven-templates&rootDir=flask) | `pip install -r requirements.txt && python app.py` |
| FastAPI | [`fastapi`](./fastapi) | [![Deploy on Riven](https://rivendeploy.com/assets/button.svg)](https://app.rivendeploy.com/new?repo=https://github.com/riven-deploy/riven-templates&rootDir=fastapi) | `pip install -r requirements.txt && python main.py` |

## Dockerfile

For any stack Riven doesn't auto-detect, bring your own `Dockerfile`. This example is a small Go server.

| Framework | Folder | Deploy | Run locally |
| --- | --- | --- | --- |
| Dockerfile (Go) | [`dockerfile`](./dockerfile) | [![Deploy on Riven](https://rivendeploy.com/assets/button.svg)](https://app.rivendeploy.com/new?repo=https://github.com/riven-deploy/riven-templates&rootDir=dockerfile) | `go run .` |

## How to deploy

1. Fork this repo (or click a **Deploy on Riven** button above).
2. In Riven, create a new **Static Site** or **Web Service** and connect your fork.
3. Set **Root Directory** to the framework folder, for example `fastapi`.
4. Deploy. Build and start commands are detected automatically.

Each template's README lists the exact build and start commands, the port and any environment variables.

Node.js templates use Node.js 24. Python templates need Python 3.11 or newer.

## Learn more

- [Riven Deploy docs](https://rivendeploy.com/docs)
- [Supported frameworks](https://rivendeploy.com/docs/supported-frameworks)
- [Pricing](https://rivendeploy.com/pricing)

## License

[MIT](./LICENSE)

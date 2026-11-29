# Dockerfile (Go) starter for Riven Deploy

A minimal [Go](https://go.dev) web server with its own `Dockerfile`. Use this as a starting point for any stack Riven doesn't auto-detect: Riven builds and runs your Dockerfile as it is, ready to deploy on [Riven Deploy](https://rivendeploy.com) as a **Web Service**.

[![Deploy on Riven](https://rivendeploy.com/assets/button.svg)](https://app.rivendeploy.com/new?repo=https://github.com/riven-deploy/riven-templates&rootDir=dockerfile)

After deploying you get a page that says **Deployed on Riven Deploy** at `/` and a health check at `/health` that returns `{"status":"ok"}`.

## Run locally

Requires Go 1.27 or newer, or just Docker.

```bash
go run .
```

Then open http://localhost:8080.

Or build and run the Docker image, as Riven does:

```bash
docker build -t riven-go .
docker run --rm -e PORT=8080 -p 8080:8080 riven-go
```

## Deploy on Riven

Click the button above, or create a new **Web Service** in Riven, connect your fork of this repo and set **Root Directory** to `dockerfile`. Riven detects the rest:

| Setting | Value |
| --- | --- |
| Service type | Web Service |
| Root Directory | `dockerfile` |
| Build | Your `Dockerfile` |
| Port | `8080`, passed to the app as `PORT` |

## Environment variables

None required. `PORT` is set by Riven automatically (8080 by default). Your app must listen on it.

## Files

| File | What it does |
| --- | --- |
| `main.go` | Server, routes and `GET /health` |
| `index.html` | The HTML page (embedded into the binary) |
| `go.mod` | Go module |
| `Dockerfile` | Multi-stage build to a small image |
| `.dockerignore` | Files kept out of the build |

## Learn more

- [Riven Deploy docs](https://rivendeploy.com/docs)
- [Using your own Dockerfile](https://rivendeploy.com/docs/supported-frameworks#custom)
- [Go docs](https://go.dev/doc/)
- [All Riven templates](https://github.com/riven-deploy/riven-templates)

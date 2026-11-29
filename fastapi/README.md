# FastAPI starter for Riven Deploy

A minimal [FastAPI](https://fastapi.tiangolo.com) app served by Gunicorn with Uvicorn workers, ready to deploy on [Riven Deploy](https://rivendeploy.com) as a **Web Service**.

[![Deploy on Riven](https://rivendeploy.com/assets/button.svg)](https://app.rivendeploy.com/new?repo=https://github.com/riven-deploy/riven-templates&rootDir=fastapi)

After deploying you get a page that says **Deployed on Riven Deploy** at `/` and a health check at `/health` that returns `{"status":"ok"}`.

## Run locally

Requires Python 3.11 or newer.

```bash
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python main.py
```

Then open http://localhost:8000.

To run it the way Riven does, on the port from `PORT`:

```bash
PORT=4000 python main.py
```

## Deploy on Riven

Click the button above, or create a new **Web Service** in Riven, connect your fork of this repo and set **Root Directory** to `fastapi`. Riven detects the rest:

| Setting | Value |
| --- | --- |
| Service type | Web Service |
| Root Directory | `fastapi` |
| Build command | none |
| Start command | `gunicorn main:app --worker-class uvicorn.workers.UvicornWorker` Riven adds the bind address, port and worker count. |
| Health check path | `/health` (optional) |

## Environment variables

`PORT` is set by Riven automatically. You don't need to add it.

## Files

| File | What it does |
| --- | --- |
| `main.py` | App, routes and `GET /health` |
| `page.py` | The HTML page |
| `requirements.txt` | Python dependencies |

## Learn more

- [Riven Deploy docs](https://rivendeploy.com/docs)
- [FastAPI docs](https://fastapi.tiangolo.com/)
- [All Riven templates](https://github.com/riven-deploy/riven-templates)

# Flask starter for Riven Deploy

A minimal [Flask](https://flask.palletsprojects.com) app served by Gunicorn, ready to deploy on [Riven Deploy](https://rivendeploy.com) as a **Web Service**.

[![Deploy on Riven](https://rivendeploy.com/assets/button.svg)](https://app.rivendeploy.com/new?repo=https://github.com/riven-deploy/riven-templates&rootDir=flask)

After deploying you get a page that says **Deployed on Riven Deploy** at `/` and a health check at `/health` that returns `{"status":"ok"}`.

## Run locally

Requires Python 3.11 or newer.

```bash
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python app.py
```

Then open http://localhost:8000.

To run it the way Riven does, on the port from `PORT`:

```bash
PORT=4000 gunicorn --bind 0.0.0.0:$PORT app:app
```

## Deploy on Riven

Click the button above, or create a new **Web Service** in Riven, connect your fork of this repo and set **Root Directory** to `flask`. Riven detects the rest:

| Setting | Value |
| --- | --- |
| Service type | Web Service |
| Root Directory | `flask` |
| Build command | none |
| Start command | `gunicorn --bind 0.0.0.0:8000 --workers 2 app:app` |
| Health check path | `/health` (optional) |

## Environment variables

`PORT` is set by Riven automatically. You don't need to add it.

## Files

| File | What it does |
| --- | --- |
| `app.py` | App, routes and `GET /health` |
| `templates/index.html` | The HTML page |
| `requirements.txt` | Python dependencies |

## Learn more

- [Riven Deploy docs](https://rivendeploy.com/docs)
- [Flask docs](https://flask.palletsprojects.com/)
- [All Riven templates](https://github.com/riven-deploy/riven-templates)

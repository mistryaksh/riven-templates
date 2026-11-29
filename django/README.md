# Django starter for Riven Deploy

A minimal [Django](https://www.djangoproject.com) app served by Gunicorn, ready to deploy on [Riven Deploy](https://rivendeploy.com) as a **Web Service**.

[![Deploy on Riven](https://rivendeploy.com/assets/button.svg)](https://app.rivendeploy.com/new?repo=https://github.com/riven-deploy/riven-templates&rootDir=django)

After deploying you get a page that says **Deployed on Riven Deploy** at `/` and a health check at `/health` that returns `{"status":"ok"}`.

## Run locally

Requires Python 3.13 or newer.

```bash
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python manage.py runserver
```

Then open http://localhost:8000.

To run it the way Riven does, on the port from `PORT`:

```bash
PORT=4000 gunicorn --bind 0.0.0.0:$PORT config.wsgi:application
```

## Deploy on Riven

Click the button above, or create a new **Web Service** in Riven, connect your fork of this repo and set **Root Directory** to `django`. Riven detects the rest:

| Setting | Value |
| --- | --- |
| Service type | Web Service |
| Root Directory | `django` |
| Build command | none |
| Start command | `gunicorn config.wsgi:application` Riven adds the bind address and port. |
| Health check path | `/health` (optional) |

## Environment variables

| Name | Required | Description |
| --- | --- | --- |
| `SECRET_KEY` | Yes, in production | Django secret key. Generate a long random string. |
| `DEBUG` | No | `true` to turn on debug mode. Defaults to `false`. |
| `ALLOWED_HOSTS` | No | Comma-separated hostnames. Defaults to `*`. |

`PORT` is set by Riven automatically. You don't need to add it.

## Files

| File | What it does |
| --- | --- |
| `config/settings.py` | Settings (read from environment variables) |
| `config/urls.py` | Routes, including `GET /health` |
| `config/views.py` | The page and health check |
| `config/wsgi.py` | WSGI entry point |
| `templates/index.html` | The HTML page |
| `manage.py` | Django CLI |
| `requirements.txt` | Python dependencies |

## Learn more

- [Riven Deploy docs](https://rivendeploy.com/docs)
- [Django docs](https://docs.djangoproject.com/)
- [All Riven templates](https://github.com/riven-deploy/riven-templates)

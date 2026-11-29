"""Minimal Django settings. Everything that changes between environments comes from env vars."""
import os
import secrets
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent


def env(name: str, default: str) -> str:
    # Treat an empty value the same as a missing one.
    return os.environ.get(name) or default


# Set SECRET_KEY in production. Without it a random key is generated on every start.
SECRET_KEY = env("SECRET_KEY", secrets.token_urlsafe(50))
DEBUG = env("DEBUG", "false").lower() in ("1", "true", "yes")
ALLOWED_HOSTS = [h.strip() for h in env("ALLOWED_HOSTS", "*").split(",") if h.strip()]

# No database, admin or auth: this starter only renders a page and a health check.
INSTALLED_APPS: list[str] = []
DATABASES: dict = {}

MIDDLEWARE = [
    "django.middleware.security.SecurityMiddleware",
    "django.middleware.common.CommonMiddleware",
]

ROOT_URLCONF = "config.urls"
WSGI_APPLICATION = "config.wsgi.application"

TEMPLATES = [
    {
        "BACKEND": "django.template.backends.django.DjangoTemplates",
        "DIRS": [BASE_DIR / "templates"],
        "APP_DIRS": False,
        "OPTIONS": {},
    }
]

USE_TZ = True

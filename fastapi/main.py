import os

from fastapi import FastAPI
from fastapi.responses import HTMLResponse

from page import PAGE

app = FastAPI(title="Riven FastAPI starter")


@app.get("/", response_class=HTMLResponse)
def index() -> str:
    return PAGE


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


if __name__ == "__main__":
    # Local development server. In production Riven runs gunicorn with Uvicorn workers.
    import uvicorn

    uvicorn.run("main:app", host="0.0.0.0", port=int(os.environ.get("PORT", 8000)))

import os

from flask import Flask, render_template

app = Flask(__name__)


@app.get("/")
def index():
    return render_template("index.html")


@app.get("/health")
def health():
    return {"status": "ok"}


if __name__ == "__main__":
    # Local development server. In production Riven runs gunicorn.
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT", 8000)))

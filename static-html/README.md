# Static HTML starter for Riven Deploy

A plain HTML and CSS site with no build step, ready to deploy on [Riven Deploy](https://rivendeploy.com) as a **Static Site**.

[![Deploy on Riven](https://rivendeploy.com/assets/button.svg)](https://app.rivendeploy.com/new?repo=https://github.com/riven-deploy/riven-templates&rootDir=static-html)

After deploying you get a page that says **Deployed on Riven Deploy**.

## Run locally

Any static file server works. For example:

```bash
npx serve .
```

Or open `index.html` directly in your browser.

## Deploy on Riven

Click the button above, or create a new **Static Site** in Riven, connect your fork of this repo and set **Root Directory** to `static-html`. Riven detects the rest:

| Setting | Value |
| --- | --- |
| Service type | Static Site |
| Root Directory | `static-html` |
| Build command | none (no build step) |
| Output directory | `.` |

Riven serves the files as they are. Pages work without the `.html` extension (`/about` serves `about.html`), and `404.html` is shown for missing pages.

## Environment variables

None.

## Files

```
index.html      Home page
404.html        Not found page
style.css       Styles
riven-logo.svg  Logo
```

## Learn more

- [Riven Deploy docs](https://rivendeploy.com/docs)
- [Supported frameworks](https://rivendeploy.com/docs/supported-frameworks)
- [All Riven templates](https://github.com/riven-deploy/riven-templates)

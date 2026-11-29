// The HTML page served at "/".
export const page = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Node.js API on Riven Deploy</title>
    <style>
      :root {
        color-scheme: dark;
        --bg: #09090b;
        --card: #18181b;
        --border: #27272a;
        --text: #e4e4e7;
        --heading: #fafafa;
        --muted: #a1a1aa;
        --accent: #ff5f0d;
      }

      * {
        box-sizing: border-box;
        margin: 0;
      }

      body {
        min-height: 100vh;
        display: grid;
        place-items: center;
        padding: 24px 16px;
        background: var(--bg);
        color: var(--text);
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
        -webkit-font-smoothing: antialiased;
      }

      .card {
        width: 100%;
        max-width: 460px;
        padding: 40px 32px;
        background: var(--card);
        border: 1px solid var(--border);
        border-radius: 16px;
        text-align: center;
      }

      .logo {
        display: block;
        width: 56px;
        height: 56px;
        margin: 0 auto 24px;
      }

      .eyebrow {
        font-size: 12px;
        font-weight: 600;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--accent);
      }

      h1 {
        margin-top: 10px;
        font-size: 30px;
        font-weight: 700;
        letter-spacing: -0.02em;
        color: var(--heading);
      }

      .lead {
        margin-top: 12px;
        font-size: 15px;
        line-height: 1.6;
        color: var(--muted);
      }

      code {
        padding: 2px 6px;
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 13px;
        color: var(--text);
        background: var(--bg);
        border: 1px solid var(--border);
        border-radius: 6px;
      }

      .links {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 12px;
        margin-top: 28px;
      }

      .links a {
        padding: 10px 18px;
        font-size: 14px;
        font-weight: 500;
        color: var(--text);
        text-decoration: none;
        border: 1px solid var(--border);
        border-radius: 8px;
        transition: border-color 0.15s ease;
      }

      .links a:hover {
        border-color: var(--accent);
      }

      .links a.primary {
        color: var(--bg);
        background: var(--accent);
        border-color: var(--accent);
      }

      .footer {
        margin-top: 28px;
        font-size: 12px;
        color: #71717a;
      }
    </style>
  </head>
  <body>
    <main class="card">
      <svg class="logo" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" role="img" aria-label="Riven Deploy logo"><g fill="none" stroke="#ff5f0d" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"><path d="M70 60 L150 105 L95 128 L150 151 L70 196"/><path d="M165 196 H205"/></g></svg>
      <p class="eyebrow">Deployed on Riven Deploy</p>
      <h1>Node.js API</h1>
      <p class="lead">
        Edit <code>src/index.ts</code>, push to GitHub, and Riven redeploys it.
        Health check: <code>GET /health</code>
      </p>
      <nav class="links">
        <a class="primary" href="https://rivendeploy.com">Riven Deploy</a>
        <a href="https://rivendeploy.com/docs">Docs</a>
      </nav>
    </main>
  </body>
</html>
`;

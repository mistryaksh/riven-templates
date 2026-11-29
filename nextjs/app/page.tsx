export default function Home() {
  return (
    <main className="card">
      <img className="logo" src="/riven-logo.svg" alt="Riven Deploy logo" />
      <p className="eyebrow">Deployed on Riven Deploy</p>
      <h1>Next.js</h1>
      <p className="lead">
        Edit <code>app/page.tsx</code>, push to GitHub, and Riven redeploys it.
        Health check: <code>GET /health</code>
      </p>
      <nav className="links">
        <a className="primary" href="https://rivendeploy.com">
          Riven Deploy
        </a>
        <a href="https://rivendeploy.com/docs">Docs</a>
      </nav>
    </main>
  );
}

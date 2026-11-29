export default function App() {
  return (
    <main className="card">
      <img className="logo" src="/riven-logo.svg" alt="Riven Deploy logo" />
      <p className="eyebrow">Deployed on Riven Deploy</p>
      <h1>Vite + React</h1>
      <p className="lead">
        Edit <code>src/App.jsx</code>, push to GitHub, and Riven redeploys it.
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

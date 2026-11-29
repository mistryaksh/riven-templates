import { Component } from "@angular/core";

@Component({
  selector: "app-root",
  template: `
    <main class="card">
      <img class="logo" src="/riven-logo.svg" alt="Riven Deploy logo" />
      <p class="eyebrow">Deployed on Riven Deploy</p>
      <h1>Angular</h1>
      <p class="lead">
        Edit <code>src/app/app.ts</code>, push to GitHub, and Riven redeploys it.
      </p>
      <nav class="links">
        <a class="primary" href="https://rivendeploy.com">Riven Deploy</a>
        <a href="https://rivendeploy.com/docs">Docs</a>
      </nav>
    </main>
  `,
})
export class App {}

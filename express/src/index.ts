import express from "express";
import { page } from "./page.ts";

const port = Number(process.env.PORT) || 3000;
const app = express();

app.get("/", (_req, res) => {
  res.type("html").send(page);
});

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

const server = app.listen(port, "0.0.0.0", () => {
  console.log(`Express server listening on http://0.0.0.0:${port}`);
});

process.on("SIGTERM", () => server.close(() => process.exit(0)));

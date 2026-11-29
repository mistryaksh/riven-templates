import Koa from "koa";
import Router from "@koa/router";
import { page } from "./page.ts";

const port = Number(process.env.PORT) || 3000;
const app = new Koa();
const router = new Router();

router.get("/", (ctx) => {
  ctx.type = "html";
  ctx.body = page;
});

router.get("/health", (ctx) => {
  ctx.body = { status: "ok" };
});

app.use(router.routes());
app.use(router.allowedMethods());

const server = app.listen(port, "0.0.0.0", () => {
  console.log(`Koa server listening on http://0.0.0.0:${port}`);
});

process.on("SIGTERM", () => server.close(() => process.exit(0)));

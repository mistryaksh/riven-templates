import Fastify from "fastify";
import { page } from "./page.ts";

const port = Number(process.env.PORT) || 3000;
const app = Fastify({ logger: true });

app.get("/", async (_request, reply) => {
  return reply.type("text/html").send(page);
});

app.get("/health", async () => {
  return { status: "ok" };
});

await app.listen({ port, host: "0.0.0.0" });

process.on("SIGTERM", async () => {
  await app.close();
  process.exit(0);
});

import { createServer, type ServerResponse } from "node:http";
import { page } from "./page.ts";

const port = Number(process.env.PORT) || 3000;

function send(res: ServerResponse, status: number, type: string, body: string) {
  res.writeHead(status, { "Content-Type": type });
  res.end(body);
}

const server = createServer((req, res) => {
  const { pathname } = new URL(req.url ?? "/", "http://localhost");
  const isRead = req.method === "GET" || req.method === "HEAD";

  if (isRead && pathname === "/") {
    send(res, 200, "text/html; charset=utf-8", page);
  } else if (isRead && pathname === "/health") {
    send(res, 200, "application/json", JSON.stringify({ status: "ok" }));
  } else {
    send(res, 404, "application/json", JSON.stringify({ error: "Not found" }));
  }
});

server.listen(port, "0.0.0.0", () => {
  console.log(`Node.js server listening on http://0.0.0.0:${port}`);
});

process.on("SIGTERM", () => server.close(() => process.exit(0)));

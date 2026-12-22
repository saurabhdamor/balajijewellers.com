import http from "node:http";
import worker from "./dist/server/index.js";

const port = Number(process.env.PORT || 3000);

http
  .createServer(async (req, res) => {
    try {
      const proto = req.headers["x-forwarded-proto"] || "https";
      const host = req.headers.host || "localhost";
      const response = await worker.fetch(
        new Request(`${proto}://${host}${req.url || "/"}`, {
          method: req.method,
          headers: req.headers,
        }),
      );
      res.writeHead(response.status, Object.fromEntries(response.headers));
      res.end(Buffer.from(await response.arrayBuffer()));
    } catch {
      res.writeHead(500).end("Internal Server Error");
    }
  })
  .listen(port, "0.0.0.0", () => {
    console.log(`Server listening on port ${port}`);
  });

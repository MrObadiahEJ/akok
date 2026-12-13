#!/usr/bin/env node
/**
 * Minimal static server for `out/`, used by `npm run preview` and by the
 * end-to-end tests. It mirrors GitHub Pages closely enough for link checks:
 * directory URLs serve `index.html`, unknown paths serve `404.html`.
 *
 * Usage: node scripts/serve-export.mjs [port] [--out <dir>]
 */
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";

const args = process.argv.slice(2).filter((arg) => !arg.startsWith("--"));
const port = Number(process.env.PORT ?? args[0] ?? 4173);
const root = path.resolve(process.env.EXPORT_DIR ?? "out");

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8",
  ".woff2": "font/woff2",
};

async function readTarget(urlPath) {
  let pathname = decodeURIComponent(urlPath.split("?")[0]);
  let file = path.join(root, pathname);
  try {
    if ((await stat(file)).isDirectory()) file = path.join(file, "index.html");
  } catch {
    if (!path.extname(file)) file = path.join(file, "index.html");
  }
  return readFile(file);
}

const server = createServer(async (request, response) => {
  try {
    const body = await readTarget(request.url ?? "/");
    response.writeHead(200, {
      "content-type": types[path.extname(request.url ?? "")] ?? "text/html; charset=utf-8",
    });
    response.end(body);
  } catch {
    try {
      const body = await readFile(path.join(root, "404.html"));
      response.writeHead(404, { "content-type": "text/html; charset=utf-8" });
      response.end(body);
    } catch {
      response.writeHead(404, { "content-type": "text/plain" });
      response.end("not found");
    }
  }
});

server.listen(port, () => {
  console.log(`preview: http://localhost:${port}`);
});

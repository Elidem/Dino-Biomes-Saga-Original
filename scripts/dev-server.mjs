import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { extname, join, resolve, sep } from "node:path";
import { createServer } from "node:http";

const args = process.argv.slice(2);
const rootArg = args[0] && Number.isNaN(Number(args[0])) ? args[0] : ".";
const portArg = args.find((arg) => !Number.isNaN(Number(arg)));
const root = resolve(rootArg);
const initialPort = Number(portArg || process.env.PORT || 3000);
const host = "127.0.0.1";

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon"
};

function safePath(urlPath) {
  const cleanPath = decodeURIComponent(urlPath.split("?")[0]).replace(/^\/+/, "");
  const requested = resolve(root, cleanPath || "index.html");
  if (requested !== root && !requested.startsWith(root + sep)) return null;
  return requested;
}

async function findFile(urlPath) {
  const requested = safePath(urlPath);
  if (!requested) return null;

  try {
    const fileStat = await stat(requested);
    if (fileStat.isDirectory()) return join(requested, "index.html");
    return requested;
  } catch {
    return join(root, "index.html");
  }
}

function listen(port) {
  const server = createServer(async (request, response) => {
    const filePath = await findFile(request.url || "/");
    if (!filePath) {
      response.writeHead(403);
      response.end("Forbidden");
      return;
    }

    try {
      const fileStat = await stat(filePath);
      response.writeHead(200, {
        "Content-Type": mimeTypes[extname(filePath)] || "application/octet-stream",
        "Content-Length": fileStat.size,
        "Cache-Control": "no-store"
      });
      createReadStream(filePath).pipe(response);
    } catch {
      response.writeHead(404);
      response.end("Not found");
    }
  });

  server.on("error", (error) => {
    if (error.code === "EADDRINUSE") {
      listen(port + 1);
      return;
    }
    throw error;
  });

  server.listen(port, host, () => {
    console.log(`Dino Biomes Saga running at http://${host}:${port}/`);
  });
}

listen(initialPort);

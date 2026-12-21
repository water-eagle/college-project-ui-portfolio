import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(fileURLToPath(new URL("..", import.meta.url)), "dist");
const prefix = "/college-project-ui-portfolio";
const port = Number(process.env.PORT ?? 4173);

const mime = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".json": "application/json; charset=utf-8",
  ".woff2": "font/woff2",
};

function safePath(urlPath) {
  const decoded = decodeURIComponent(urlPath.split("?")[0] ?? "/");
  const relative = decoded.startsWith(prefix)
    ? decoded.slice(prefix.length) || "/"
    : decoded;
  const resolved = normalize(join(root, relative === "/" ? "index.html" : relative));
  if (!resolved.startsWith(root)) return null;
  return resolved;
}

const server = createServer(async (req, res) => {
  const urlPath = req.url ?? "/";

  if (urlPath === "/" || urlPath === "") {
    res.writeHead(302, { Location: `${prefix}/` });
    res.end();
    return;
  }

  if (!urlPath.startsWith(prefix)) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Not found. Open /college-project-ui-portfolio/");
    return;
  }

  const filePath = safePath(urlPath);
  if (!filePath) {
    res.writeHead(400);
    res.end("Bad request");
    return;
  }

  try {
    const info = await stat(filePath);
    const target = info.isDirectory() ? join(filePath, "index.html") : filePath;
    const body = await readFile(target);
    res.writeHead(200, {
      "Content-Type": mime[extname(target)] ?? "application/octet-stream",
    });
    res.end(body);
  } catch {
    try {
      const fallback = await readFile(join(root, "index.html"));
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(fallback);
    } catch {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Build output not found. Run npm run build first.");
    }
  }
});

server.listen(port, "127.0.0.1", () => {
  console.log(`Serving GitHub Pages path at http://127.0.0.1:${port}${prefix}/`);
});

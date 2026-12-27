#!/usr/bin/env node
/**
 * Local preview server for the static export.
 *
 * This is not a production server and is not part of the static site. It exists
 * so `pnpm build && pnpm preview` behaves like a real static host:
 * trailing-slash directories, 404.html fallback, gzip, and long-lived caching
 * for immutable assets. Binds to 0.0.0.0 so it is reachable from the Windows
 * host when running inside WSL2.
 *
 * Usage: pnpm preview   (PORT=4173 HOST=0.0.0.0 by default)
 */
import { markdownCanonicalLink, representation } from "../public-routes.ts";
import { createServer } from "node:http";
import { createReadStream, existsSync, statSync } from "node:fs";
import { networkInterfaces } from "node:os";
import { extname, join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { createGzip } from "node:zlib";

const root = resolve(fileURLToPath(new URL("../out", import.meta.url)));
const host = process.env.HOST || "0.0.0.0";
const port = Number(process.env.PORT || 4173);

if (!existsSync(root)) {
  console.error("No out/ directory. Run `pnpm build` first.");
  process.exit(1);
}

const contentTypes = {
  ".md": "text/markdown; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".map": "application/json",
};

const compressible = /^(text\/|application\/(json|xml|javascript)|image\/svg\+xml)/;

function insideRoot(file) {
  const relative = resolve(file).replace(root, "");
  return relative === "" || relative.startsWith(sep);
}

function resolveRequest(pathname) {
  const decoded = decodeURIComponent(pathname);
  let file = resolve(root, `.${decoded}`);

  if (!insideRoot(file)) return { status: 404, file: join(root, "404.html") };

  let isDirectory = false;
  try {
    isDirectory = statSync(file).isDirectory();
  } catch {
    isDirectory = false;
  }

  if (isDirectory || decoded.endsWith("/")) {
    const indexFile = join(file, "index.html");
    if (existsSync(indexFile)) return { status: 200, file: indexFile };
  }

  if (!existsSync(file) && !extname(file) && existsSync(`${file}.html`)) {
    return { status: 200, file: `${file}.html` };
  }

  if (!existsSync(file)) return { status: 404, file: join(root, "404.html") };

  return { status: 200, file };
}

function cacheControl(file) {
  const relative = file.slice(root.length);
  if (relative.startsWith(`${sep}_next${sep}static${sep}`)) {
    return "public, max-age=31536000, immutable";
  }
  if (file.endsWith(".woff2") || file.endsWith(".png") || file.endsWith(".svg")) {
    return "public, max-age=86400";
  }
  return "no-cache";
}

const server = createServer((req, res) => {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { Allow: "GET, HEAD" }).end();
    return;
  }

  let variant, result;
  try {
    variant = representation(new Request(new URL(req.url, "http://localhost"), {
      headers: { Accept: req.headers.accept ?? "" },
    }));
    result = resolveRequest(variant.path);
  } catch {
    res.writeHead(400).end("Bad request");
    return;
  }

  const { status, file } = result;
  const type = contentTypes[extname(file)] || "application/octet-stream";
  const headers = {
    "Content-Type": type,
    "Cache-Control": cacheControl(file),
    "X-Content-Type-Options": "nosniff",
  };

  const canonical = status === 200 && markdownCanonicalLink(variant.path);
  if (canonical) headers["Link"] = canonical;
  const wantsGzip = /\bgzip\b/.test(req.headers["accept-encoding"] || "");
  const canGzip = compressible.test(type) && wantsGzip;

  const vary = [];
  if (variant.vary) vary.push("Accept");
  if (compressible.test(type)) vary.push("Accept-Encoding");
  if (vary.length) headers["Vary"] = vary.join(", ");
  if (canGzip) headers["Content-Encoding"] = "gzip";

  res.writeHead(status, headers);
  if (req.method === "HEAD") {
    res.end();
    return;
  }

  const stream = createReadStream(file);
  if (canGzip) {
    stream.pipe(createGzip()).pipe(res);
  } else {
    stream.pipe(res);
  }
  stream.on("error", () => {
    if (!res.headersSent) res.writeHead(500);
    res.end("Failed to read file");
  });
});

server.listen(port, host, () => {
  console.log(`Static preview (out/) on http://localhost:${port}`);
  for (const addresses of Object.values(networkInterfaces())) {
    for (const address of addresses || []) {
      if (address.family === "IPv4" && !address.internal) {
        console.log(`  Network: http://${address.address}:${port}`);
      }
    }
  }
  console.log("Windows: use localhost or the WSL network address above.");
});

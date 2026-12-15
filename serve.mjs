import http from "node:http";
import fs from "node:fs";
import path from "node:path";
export const server = http
  .createServer((req, res) => {
    let name = new URL(req.url, "http://localhost").pathname;
    if (!path.extname(name) || name === "/demo" || name === "/" || name.startsWith("/projects/"))
      name = "/index.html";
    let file = "dist/browser" + name;
    if (!fs.existsSync(file) || !fs.statSync(file).isFile()) {
      res.writeHead(404);
      res.end();
      return;
    }
    res.setHeader(
      "Content-Type",
      {
        ".jpg": "image/jpeg",
        ".jpeg": "image/jpeg",
        ".mp4": "video/mp4",
        ".png": "image/png",
        ".vcf": "text/vcard",
        ".html": "text/html",
        ".js": "text/javascript",
        ".css": "text/css",
        ".webp": "image/webp",
        ".svg": "image/svg+xml",
        ".pdf": "application/pdf",
        ".woff2": "font/woff2",
      }[path.extname(file)] || "application/octet-stream",
    );
    fs.createReadStream(file).pipe(res);
  })
  .listen(Number(process.env.PORT) || 4237, "127.0.0.1");

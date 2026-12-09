import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(process.argv[2] ?? 'apps/web/dist/web/browser');
const port = Number(process.argv[3] ?? 4200);
const basePath = '/picas-fijas';
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.webmanifest': 'application/manifest+json; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.wav': 'audio/wav' };

function safePath(urlPath) {
  const pathname = decodeURIComponent(new URL(urlPath, 'http://localhost').pathname);
  const relative = pathname === basePath || pathname === `${basePath}/` ? 'index.html' : pathname.startsWith(`${basePath}/`) ? pathname.slice(basePath.length + 1) : pathname.replace(/^\//, '');
  const candidate = path.resolve(root, relative || 'index.html');
  return candidate.startsWith(`${root}${path.sep}`) || candidate === root ? candidate : null;
}

const server = http.createServer((request, response) => {
  const candidate = safePath(request.url ?? '/');
  if (!candidate) { response.writeHead(400); response.end('Bad path'); return; }
  let file = candidate;
  if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) file = path.join(root, 'index.html');
  const extension = path.extname(file);
  response.setHeader('Content-Type', types[extension] ?? 'application/octet-stream');
  response.setHeader('Cache-Control', 'no-store');
  fs.createReadStream(file).on('error', () => { response.writeHead(404); response.end('Not found'); }).pipe(response);
});
server.listen(port, '127.0.0.1', () => console.log(`Static site served at http://127.0.0.1:${port}${basePath}/ from ${root}`));
process.on('SIGTERM', () => server.close(() => process.exit(0)));

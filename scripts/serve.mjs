// Small static server for the exported folder. Usage: node scripts/serve.mjs 3108
import { createServer } from 'node:http';
import { createReadStream, existsSync, statSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { createGzip } from 'node:zlib';
import { fileURLToPath } from 'node:url';

const dir = fileURLToPath(new URL('../out', import.meta.url));
const port = Number(process.argv[2]) || 3108;
const mime = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.xml': 'application/xml', '.txt': 'text/plain', '.woff2': 'font/woff2', '.json': 'application/json', '.png': 'image/png' };
const text = new Set(['.html', '.css', '.js', '.svg', '.xml', '.txt', '.json']);

function locate(url) {
  let p = normalize(join(dir, decodeURIComponent(url.split('?')[0])));
  if (!p.startsWith(dir)) return null;
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, 'index.html');
  return existsSync(p) && statSync(p).isFile() ? p : null;
}

createServer((req, res) => {
  const hit = locate(req.url);
  const file = hit || join(dir, '404.html');
  const ext = extname(file);
  const head = { 'Content-Type': mime[ext] || 'application/octet-stream' };
  if (ext !== '.html') head['Cache-Control'] = 'public, max-age=31536000, immutable';
  const zip = text.has(ext) && /gzip/.test(req.headers['accept-encoding'] || '');
  if (zip) head['Content-Encoding'] = 'gzip';
  res.writeHead(hit ? 200 : 404, head);
  const stream = createReadStream(file);
  (zip ? stream.pipe(createGzip()) : stream).pipe(res);
}).listen(port, () => console.log(`out/ on http://localhost:${port}`));

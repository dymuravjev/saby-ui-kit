import http from 'node:http';
import { readFile, realpath, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = await realpath(fileURLToPath(new URL('../', import.meta.url)));
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json',
  '.md': 'text/plain', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.mp4': 'video/mp4' };
const port = Number(process.env.PORT || 4173);
http.createServer(async (req, res) => {
  try {
    const route = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    if (route.includes('\\') || route.includes(':') || route.split('/').some(part => part.startsWith('.'))) throw new Error();
    const target = await realpath(path.join(root, route.endsWith('/') ? route + 'index.html' : route));
    const relative = path.relative(root, target);
    if (relative.startsWith('..') || path.isAbsolute(relative) || relative.split(path.sep).some(part => part.startsWith('.')) ||
        !(await stat(target)).isFile()) throw new Error();
    const type = types[path.extname(target)] || 'application/octet-stream';
    const data = await readFile(target);
    res.writeHead(200, { 'Content-Type': type + (/^(text\/|application\/json)/.test(type) ? '; charset=utf-8' : '') });
    res.end(data);
  } catch {
    res.writeHead(404);
    res.end();
  }
}).listen(port, '127.0.0.1', () => console.log('Каталог: http://127.0.0.1:' + port + '/'));

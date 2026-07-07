import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';

const ROOT = new URL('.', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const PORT = 8971;
const TYPES = {
  '.html':'text/html; charset=utf-8', '.js':'text/javascript',
  '.csv':'text/csv; charset=utf-8', '.tflite':'application/octet-stream',
  '.wasm':'application/wasm', '.json':'application/json',
};

createServer(async (req, res) => {
  try {
    let p = decodeURIComponent(req.url.split('?')[0]);
    if (p === '/' || p === '') p = '/index.html';
    const file = normalize(join(ROOT, p));
    if (!file.startsWith(normalize(ROOT))) { res.writeHead(403).end(); return; }
    const buf = await readFile(file);
    res.writeHead(200, {
      'Content-Type': TYPES[extname(file)] || 'application/octet-stream',
    });
    res.end(buf);
  } catch {
    res.writeHead(404, {'Content-Type':'text/plain'}).end('Not found');
  }
}).listen(PORT, () => console.log(`plant-lens on http://localhost:${PORT}`));

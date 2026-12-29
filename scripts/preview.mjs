import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const types = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mp4': 'video/mp4',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
};
const base = '/CASA-Legal/';

function getRange(header, size) {
  const match = /^bytes=(\d*)-(\d*)$/.exec(header);
  if (!match || (!match[1] && !match[2])) return null;
  const start = match[1] ? Number(match[1]) : Math.max(0, size - Number(match[2]));
  const end = match[1] && match[2] ? Math.min(Number(match[2]), size - 1) : size - 1;
  return start <= end ? { start, end } : null;
}

export function createPreview(root = new URL('../', import.meta.url)) {
  return createServer(async (request, response) => {
    const path = new URL(request.url, 'http://localhost').pathname;
    if (path === '/' || path === '/CASA-Legal') {
      response.writeHead(308, { Location: base }).end();
      return;
    }
    if (!['GET', 'HEAD'].includes(request.method)) {
      response.writeHead(405, { Allow: 'GET, HEAD' }).end();
      return;
    }

    const relative = path.startsWith(base) ? path.slice(base.length) || 'index.html' : '';
    const isPublic = /^[\w-]+\.html$|^assets\/(?:[\w-]+\/)*[\w-]+\.[\w]+$/.test(relative);
    let file = new URL(isPublic ? relative : '404.html', root);
    let info = isPublic ? await stat(file).catch(() => null) : null;
    let status = 200;
    if (!info?.isFile()) {
      status = 404;
      file = new URL('404.html', root);
      info = await stat(file);
    }

    const headers = {
      'Content-Type': types[extname(file.pathname)] ?? 'application/octet-stream',
      'Content-Length': info.size,
      'Accept-Ranges': 'bytes',
      'Cache-Control': 'no-cache',
    };
    let range;
    if (status === 200 && request.headers.range) {
      range = getRange(request.headers.range, info.size);
      if (!range) {
        response.writeHead(416, { 'Content-Range': `bytes */${info.size}` }).end();
        return;
      }
      status = 206;
      headers['Content-Range'] = `bytes ${range.start}-${range.end}/${info.size}`;
      headers['Content-Length'] = range.end - range.start + 1;
    }

    response.writeHead(status, headers);
    if (request.method === 'HEAD') {
      response.end();
    } else {
      const stream = createReadStream(file, range);
      stream.on('error', () => response.destroy());
      response.on('close', () => stream.destroy());
      stream.pipe(response);
    }
  });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT || 3000);
  createPreview().listen(port, '0.0.0.0', () => console.log(`CASA preview: http://localhost:${port}${base}`));
}

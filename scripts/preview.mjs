import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, resolve, sep } from 'node:path';
import { buildDirectory as root, folvora } from './build-target.mjs';
import { redirectTarget, routes } from '../src/routes.mjs';
import { domainById } from '../src/content/domains.mjs';
import { config } from '../src/config.mjs';
const headerPreview = folvora && !config.production ? await import('../mockups/folvora/header-preview.mjs') : null;
const port = Number(process.env.PORT || (folvora ? 4174 : 4173));
const directListingPaths = new Set([...domainById.keys()].flatMap(id =>
  Object.values(routes[id]).map(path => path.slice(0, -1))));
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.xml': 'application/xml',
  '.json': 'application/json',
  '.txt': 'text/plain',
  '.woff2': 'font/woff2',
};
const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    const path = decodeURIComponent(url.pathname);
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      req.resume();
      res.writeHead(405, { Allow: 'GET, HEAD' }).end();
      return;
    }
    if (path === '/') {
      res.writeHead(302, { Location: '/en/' }).end();
      return;
    }
    const destination = redirectTarget(path);
    if (destination) {
      const target = new URL(destination, url);
      target.search = url.search;
      res.writeHead(301, { Location: target.pathname + target.search + target.hash }).end();
      return;
    }
    if (path.split('/').some((s) => s.startsWith('.')) || /^\/(?:domains|fr\/domaines)\/[^/]+\.[^/]+\/index\.html$/i.test(path))
      throw new Error('unavailable');
    const headerImage = headerPreview?.headerImageFile(path);
    let file = headerImage || resolve(root, '.' + path);
    if (!headerImage && !file.startsWith(root + sep)) throw new Error('unavailable');
    if ((await stat(file)).isDirectory()) {
      if (!path.endsWith('/') && !directListingPaths.has(path)) {
        res.writeHead(301, { Location: path + '/' + url.search }).end();
        return;
      }
      file = join(file, 'index.html');
    }
    const type = types[extname(file).toLowerCase()];
    if (!type) throw new Error('unavailable');
    let data = await readFile(file);
    const locale = /^\/(en|fr)\/$/.exec(path)?.[1];
    if (headerPreview && locale && (url.searchParams.has('header') || url.searchParams.has('outline'))) {
      data = Buffer.from(await headerPreview.compareHomepage(data.toString('utf8'), locale, url.searchParams));
    }
    res.writeHead(200, {
      'Content-Type': type,
      'Content-Length': data.length,
      'Cache-Control': 'no-cache',
    });
    res.end(req.method === 'HEAD' ? undefined : data);
  } catch {
    const body = await readFile(join(root, '404.html')).catch(() => Buffer.from('Page not found'));
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(req.method === 'HEAD' ? undefined : body);
  }
});
server.listen(port, '127.0.0.1', () =>
  console.log(`High Intent preview at http://127.0.0.1:${port}/en/`),
);

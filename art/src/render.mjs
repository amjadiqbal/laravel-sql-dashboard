// Renders the chart-recorder art (ART-STANDARD v2) with the installed Chrome:
//   art/hero.png            recorder.html?view=hero at 2x (2560x960)
//   art/social-preview.png  recorder.html?view=card at 1x (1280x640)
//   art/icon.png            icon.svg at 512x512 (transparent outside the mark)
// Usage, from the repo root: PLAYWRIGHT_CORE=/path/to/playwright-core node art/src/render.mjs
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || 'playwright-core');
const art = fileURLToPath(new URL('..', import.meta.url));
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };

// Serve art/ over http so fonts, data and rough.js load the same way every time (never file://).
const server = createServer(async (req, res) => {
  const path = normalize(join(art, decodeURIComponent(new URL(req.url, 'http://x').pathname)));
  if (!path.startsWith(art)) { res.writeHead(403).end(); return; }
  let body;
  try { body = await readFile(path); } catch { res.writeHead(404).end(); return; }
  res.writeHead(200, { 'content-type': types[extname(path)] || 'application/octet-stream' }).end(body);
}).listen(0, '127.0.0.1');
await new Promise((r) => server.once('listening', r));
const base = `http://127.0.0.1:${server.address().port}/src/`;

const b = await chromium.launch({ channel: 'chrome', headless: true });
try {
  for (const o of [{ file: 'hero.png', view: 'hero', w: 1280, h: 480, scale: 2 }, { file: 'social-preview.png', view: 'card', w: 1280, h: 640, scale: 1 }]) {
    const p = await b.newPage({ viewport: { width: o.w, height: o.h }, deviceScaleFactor: o.scale });
    const errors = []; p.on('pageerror', (e) => errors.push(e.message));
    await p.goto(`${base}recorder.html?view=${o.view}`);
    await p.waitForFunction(() => document.body.dataset.ready === '1', null, { timeout: 15000 }).catch(() => {});
    if (errors.length) throw new Error(errors.join('; '));
    await p.screenshot({ path: join(art, o.file) });
    await p.close();
    console.log(`art/${o.file}  ${o.w * o.scale}x${o.h * o.scale}`);
  }
  const p = await b.newPage({ viewport: { width: 512, height: 512 } });
  await p.setContent(`<html><body style="margin:0;background:transparent">${await readFile(join(art, 'icon.svg'), 'utf8')}</body></html>`);
  await p.locator('svg').screenshot({ path: join(art, 'icon.png'), omitBackground: true });
  console.log('art/icon.png  512x512');
} finally {
  await b.close();
  server.close();
}

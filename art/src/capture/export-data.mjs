// Exports the real data the chart-recorder cover draws, read from the package's own rendered pages (demo data):
//   revenue.json   every point of the "Revenue per day" chart (status paid, since -30 days), from each point's <title>
//   failed.json    the rows of the saved query "Failed jobs per day"
//   check.json     the "Failed jobs above 0" check line from the Checks page
// Usage: PLAYWRIGHT_CORE=... APP_URL=... node export-data.mjs <data dir>
import { createRequire } from 'module';
import { writeFileSync } from 'node:fs';
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || 'playwright-core');
const out = process.argv[2]; const base = process.env.APP_URL || 'http://127.0.0.1:8853';
const b = await chromium.launch({ channel: 'chrome', headless: true });
const p = await b.newPage();
await p.goto(base + '/dev-login');
await p.goto(base + '/sql-dashboard/queries/1');
const revenue = await p.evaluate(() => [...document.querySelectorAll('svg.chart circle title')].map((t) => {
  const [day, rest] = t.textContent.split(' · ');
  return { day, revenue: Number(rest.replace('revenue: ', '').replace(/,/g, '')) };
}));
const stats = await p.evaluate(() => document.querySelector('.stats')?.textContent.trim());
const queryName = await p.evaluate(() => document.querySelector('h1')?.textContent.trim());
await p.goto(base + '/sql-dashboard');
await p.getByRole('link', { name: 'Failed jobs per day', exact: true }).click(); await p.waitForLoadState('networkidle');
const failed = await p.evaluate(() => [...document.querySelectorAll('table tbody tr')].map((r) => {
  const c = [...r.querySelectorAll('td')].map((td) => td.textContent.trim()); return { day: c[0], failed: Number(c[1]) };
}));
await p.goto(base + '/sql-dashboard/checks');
const check = await p.evaluate(() => document.querySelector('.list .item')?.innerText.trim());
await b.close();
writeFileSync(`${out}/revenue.json`, JSON.stringify({ query: queryName, stats, points: revenue }, null, 1));
writeFileSync(`${out}/failed.json`, JSON.stringify(failed, null, 1));
writeFileSync(`${out}/check.json`, JSON.stringify({ check }, null, 1));
console.log(queryName, '|', stats, '|', revenue.length, 'points', revenue[0], revenue.at(-1), '|', JSON.stringify(failed), '|', check);

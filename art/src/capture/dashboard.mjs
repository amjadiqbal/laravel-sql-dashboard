// Captures art/screenshot.png: the "Sales overview" dashboard of the demo app, dark mode, first screen.
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || 'playwright-core');
const base = process.env.APP_URL || 'http://127.0.0.1:8847';
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const page = await (await browser.newContext({ viewport: { width: 1400, height: 945 }, colorScheme: 'dark' })).newPage();
await page.goto(base + '/dev-login');
await page.goto(base + '/sql-dashboard/dashboards/1');
await page.screenshot({ path: process.argv[2] });
await browser.close();

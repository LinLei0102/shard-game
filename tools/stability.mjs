import { chromium } from 'playwright-core';
const EXE = 'C:/Users/Administrator/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe';
const browser = await chromium.launch({ headless: true, executablePath: EXE });
const page = await (await browser.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
page.on('crash', () => console.log('CRASH event'));
page.on('pageerror', e => console.log('ERR', e.message));
await page.goto('http://127.0.0.1:8123/shard-game/', { waitUntil: 'load' });
await page.waitForTimeout(500);
await page.getByRole('button', { name: /Start New Simulator/i }).first().click();
await page.waitForTimeout(200);
await page.locator('.confirm-row__confirm').first().click();
for (let i = 0; i < 8; i++) {
  await page.waitForTimeout(1500);
  try { console.log(i, (await page.evaluate(() => document.body.innerText.replace(/\s+/g, ' ').slice(0, 80)))); } catch (e) { console.log('eval fail', e.message); break; }
}
await browser.close();

import { chromium } from 'playwright-core';
import fs from 'node:fs';
const EXE = 'C:/Users/Administrator/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe';
const browser = await chromium.launch({ headless: true, executablePath: EXE });
const page = await (await browser.newContext({ viewport: { width: 1440, height: 1200 } })).newPage();
await page.goto('http://127.0.0.1:8123/shard-game/', { waitUntil: 'load' });
await page.waitForTimeout(1500);
const getTexts = () => page.evaluate(() => {
  const out = [];
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let n; while ((n = w.nextNode())) { const t = n.nodeValue.replace(/\s+/g, ' ').trim(); if (t) out.push(t); }
  return out;
});
console.log('BEFORE:', (await getTexts()).join(' | '));
// click all '+' / collapse toggles
const plus = page.locator('button', { hasText: /^\+$/ });
console.log('plus count', await plus.count());
while (await plus.count()) { await plus.first().click(); await page.waitForTimeout(300); }
await page.waitForTimeout(500);
console.log('\nAFTER:', (await getTexts()).join(' | '));
const html = await page.evaluate(() => document.body.innerHTML);
fs.writeFileSync('recon/home-full.html', html);
await page.screenshot({ path: 'recon/home-full.png', fullPage: true });
await browser.close();

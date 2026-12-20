import { chromium } from 'playwright-core';
import fs from 'node:fs';
const EXE = 'C:/Users/Administrator/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe';
const OUT = 'recon';
const browser = await chromium.launch({ headless: true, executablePath: EXE });
const page = await (await browser.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
page.setDefaultTimeout(4000);
const logs = [];
page.on('pageerror', e => logs.push('PAGEERROR ' + e.message));
page.on('crash', () => logs.push('CRASH'));
await page.goto('http://127.0.0.1:8123/shard-game/', { waitUntil: 'load' });
await page.waitForTimeout(600);
await page.getByRole('button', { name: /Start New Simulator/i }).first().click();
await page.waitForTimeout(200);
await page.locator('.confirm-row__confirm').first().click();
await page.waitForTimeout(1800);
const getTexts = () => page.evaluate(() => {
  const out = [];
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let n; while ((n = w.nextNode())) { const t = n.nodeValue.replace(/\s+/g, ' ').trim(); if (t) out.push(t); }
  return out;
});
const dump = async (tag) => {
  await page.waitForTimeout(350);
  const texts = await getTexts();
  fs.writeFileSync(`${OUT}/sim3-${tag}.json`, JSON.stringify(texts, null, 2));
  await page.screenshot({ path: `${OUT}/sim3-${tag}.png` });
  console.log(`\n### ${tag} (${texts.length})`);
  console.log(texts.join(' | '));
};
await dump('00-start');

// quick kick taps
for (let i = 0; i < 3; i++) { await page.keyboard.press('k'); await page.waitForTimeout(250); }
await dump('01-after-kicks');

// long hold k
await page.keyboard.down('k'); await page.waitForTimeout(1500); await page.keyboard.up('k');
await page.waitForTimeout(300);
await dump('02-after-hold-k');

// repeat kicks to fill shard
for (let i = 0; i < 30; i++) {
  await page.keyboard.down('k'); await page.waitForTimeout(180); await page.keyboard.up('k'); await page.waitForTimeout(120);
  if (i % 5 === 4) { const t = await getTexts(); console.log('  loop', i, t.join(' ').slice(0, 160)); }
}
await dump('03-after-many-kicks');
console.log('LOGS', logs.slice(0,8));
await browser.close();

import { chromium } from 'playwright-core';
import fs from 'node:fs';
const EXE = 'C:/Users/Administrator/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe';
const now = Date.now();
const state = {
  shard_currency: JSON.stringify({shard: 12345, sparkle: 12, bonk: 3}),
  shard_simulator: JSON.stringify({ active: null, finished: [
    {size:5000,startedAt:now-1000*60*35,finishedAt:now-1000*60*5,finalCurrencies:{shard:6000,sparkle:2,bonk:1}},
    {size:50000,startedAt:now-1000*60*3600,finishedAt:now-1000*60*1000,finalCurrencies:{shard:70000,sparkle:30,bonk:12}},
  ] }),
  "shard_ui-visibility": JSON.stringify(["currency-bar"]),
};
const browser = await chromium.launch({ headless: true, executablePath: EXE });
const ctx = await browser.newContext({ viewport: { width: 1280, height: 1600 } });
await ctx.addInitScript((data) => { for (const [k,v] of Object.entries(data)) localStorage.setItem(k, v); }, state);
const page = await ctx.newPage();
page.setDefaultTimeout(4000);
const logs = []; page.on('pageerror', e => logs.push(e.message));
await page.goto('http://127.0.0.1:8123/shard-game/', { waitUntil: 'load' });
await page.waitForTimeout(900);
const getTexts = () => page.evaluate(() => {
  const out = []; const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
  while ((n = w.nextNode())) { const t = n.nodeValue.replace(/\s+/g, ' ').trim(); if (t) out.push(t); }
  return out;
});
console.log('=== home1 ==='); console.log((await getTexts()).join(' | '));
await page.screenshot({ path: 'recon/home-rich1.png' });
await page.locator('.home-panel__toggle-row').click();
await page.waitForTimeout(400);
console.log('\n=== home2 expanded ==='); console.log((await getTexts()).join(' | '));
await page.screenshot({ path: 'recon/home-rich2.png', fullPage: true });
// confirm on clear all local data (in dev stuff)
try {
  const btn = page.locator('button', { hasText: 'Clear all local data' });
  if (await btn.count()) { await btn.click(); await page.waitForTimeout(200); console.log('\n=== confirm state ==='); console.log((await getTexts()).join(' | ')); }
} catch(e) { console.log('confirm err', e.message); }
console.log('LOGS', logs);
await browser.close();

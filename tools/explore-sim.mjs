import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';

const BASE = 'http://127.0.0.1:8123/shard-game/';
const OUT = path.resolve('recon');
const EXE = 'C:/Users/Administrator/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe';

const browser = await chromium.launch({ headless: true, executablePath: EXE });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
const logs = [];
page.on('console', (m) => logs.push(`[${m.type()}] ${m.text()}`));
page.on('pageerror', (e) => logs.push(`[pageerror] ${e.message}`));

await page.goto(BASE, { waitUntil: 'load' });
await page.waitForTimeout(1500);
await page.getByRole('button', { name: /Start New Simulator/i }).first().click();
await page.waitForTimeout(500);
await page.locator('.confirm-row__confirm').first().click();
await page.waitForTimeout(5000);
console.log('URL', page.url());
await page.screenshot({ path: path.join(OUT, 'sim-start.png') });

const dump = async (tag) => {
  const info = await page.evaluate(() => {
    const texts = [];
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = w.nextNode())) { const t = n.nodeValue.replace(/\s+/g, ' ').trim(); if (t) texts.push(t); }
    const buttons = [...document.querySelectorAll('button,[role=button],a')].map((b) => (b.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 60)).filter(Boolean);
    const ls = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); ls[k] = (localStorage.getItem(k) || '').slice(0, 300); }
    return { texts, buttons, ls };
  });
  fs.writeFileSync(path.join(OUT, `sim-${tag}.json`), JSON.stringify(info, null, 2));
  console.log(`\n### ${tag} texts=${info.texts.length}`);
  console.log(info.texts.join(' | ').slice(0, 3000));
  console.log('BUTTONS:', info.buttons.join(' ; '));
  console.log('LS:', Object.keys(info.ls), JSON.stringify(info.ls).slice(0, 500));
};
await dump('start');

// list top-level clickable elements by class
const classes = await page.evaluate(() => {
  const out = [];
  document.querySelectorAll('#root *').forEach((el) => {
    if (el.children.length === 0 && el.textContent.trim()) out.push(`${el.tagName}.${(el.className||'').toString().replace(/\s+/g,'.')}: ${el.textContent.trim().slice(0,50)}`);
  });
  return out;
});
console.log('\nLEAVES:', classes.slice(0, 80).join('\n'));
console.log('\nLOGS:', logs.slice(0, 20).join('\n'));
await browser.close();

import { chromium } from 'playwright-core';
import fs from 'node:fs';
const EXE = 'C:/Users/Administrator/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe';
const OUT = 'recon';
const browser = await chromium.launch({ headless: true, executablePath: EXE });
const page = await (await browser.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
const logs = [];
page.on('console', m => { if (m.type() === 'error') logs.push(m.text()); });
page.on('pageerror', e => logs.push('PAGEERROR ' + e.message));
await page.goto('http://127.0.0.1:8123/shard-game/', { waitUntil: 'load' });
await page.waitForTimeout(800);
await page.getByRole('button', { name: /Start New Simulator/i }).first().click();
await page.waitForTimeout(200);
await page.locator('.confirm-row__confirm').first().click();
await page.waitForTimeout(2500);

const getTexts = () => page.evaluate(() => {
  const out = [];
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let n; while ((n = w.nextNode())) { const t = n.nodeValue.replace(/\s+/g, ' ').trim(); if (t) out.push(t); }
  return out;
});
const dump = async (tag) => {
  await page.waitForTimeout(400);
  const texts = await getTexts();
  fs.writeFileSync(`${OUT}/sim2-${tag}.json`, JSON.stringify(texts, null, 2));
  await page.screenshot({ path: `${OUT}/sim2-${tag}.png` });
  console.log(`\n### ${tag} (${texts.length})`);
  console.log(texts.join(' | '));
};
await dump('initial');

// entity buttons
for (const name of ['Ship', 'Outpost', 'Shard']) {
  await page.locator('button', { hasText: name }).first().click().catch(e => console.log('click fail', name, e.message));
  await dump('panel-' + name.toLowerCase());
}
// upgrades
await page.locator('button', { hasText: 'Üpgrades' }).click();
await dump('upgrades-open');
console.log('modal buttons:', await page.evaluate(() => [...document.querySelectorAll('.modal-inner button, .modal-inner [role=button], .modal-inner .upgrade-tab')].map(b => b.tagName + '.' + b.className + ' :: ' + b.innerText.replace(/\s+/g,' ').slice(0,40)).join('\n')));
console.log('modal html head:', (await page.evaluate(() => document.querySelector('.modal-inner')?.outerHTML || 'NONE')).slice(0, 3000));
// close modal
await page.keyboard.press('Escape');
await page.waitForTimeout(300);
// data
await page.locator('button', { hasText: 'Ðata' }).click();
await dump('data-open');
console.log('data modal html:', (await page.evaluate(() => document.querySelector('.modal-inner')?.outerHTML || 'NONE')).slice(0, 5000));
console.log('LOGS:', logs.slice(0, 10));
await browser.close();

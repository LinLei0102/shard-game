import { chromium } from 'playwright-core';
import fs from 'node:fs';
const EXE = 'C:/Users/Administrator/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe';
const now = Date.now();
const state = {
  shard_currency: JSON.stringify({shard: 0, sparkle: 5, bonk: 2}),
  shard_stats: JSON.stringify({boostKicks:1,manualKicks:2,autoKicks:3,manualCollections:4,autoCollections:5,totalShardsCollected:6,totalShardValue:7,upgradesPurchased:8,upgradePurchaseValue:9,shardEarned:4500,sparkleEarned:5,bonkEarned:2,explodedShardValue:0}),
  shard_simulator: JSON.stringify({active:{size:5000,startedAt:now-1000*60*12},finished:[]}),
  "shard_ui-visibility": JSON.stringify(["power-bar","collect-button","entity-button-shard","currency-bar","entity-button-ship","entity-button-outpost"]),
  "shard_onboarding": JSON.stringify(["show-power-bar","first-manual-kick","first-outpost-visit","show-currency-bar","first-collect-button-click"]),
  "shard_onboarding-stats": JSON.stringify({didClickKick:true,didManualCollection:true,didShardEntityButtonClick:true,didShipEntityButtonClick:true,didFirstOutpostVisit:true}),
};
const browser = await chromium.launch({ headless: true, executablePath: EXE });
const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
await ctx.addInitScript((data) => { for (const [k,v] of Object.entries(data)) localStorage.setItem(k, v); }, state);
const page = await ctx.newPage(); page.setDefaultTimeout(5000);
const logs=[]; page.on('pageerror', e => logs.push(e.message));
await page.goto('http://127.0.0.1:8123/shard-game/simulator/index.html', { waitUntil: 'load' });
await page.waitForTimeout(1800);
const getTexts = () => page.evaluate(() => { const out=[]; const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT); let n; while((n=w.nextNode())){const t=n.nodeValue.replace(/\s+/g,' ').trim(); if(t) out.push(t);} return out; });
await page.locator('button', { hasText: 'Ðata' }).click();
await page.waitForTimeout(400);
// click +1,000 button
await page.locator('.modal-content button', { hasText: '+1,000' }).click();
await page.waitForTimeout(1200);
const t = await getTexts();
fs.writeFileSync('recon/complete.json', JSON.stringify(t,null,2));
await page.screenshot({ path: 'recon/complete.png' });
console.log('=== after add currency ==='); console.log(t.join(' | '));
console.log('MODALS:', await page.evaluate(() => [...document.querySelectorAll('.modal-content .modal-title-row h2, .modal-content h3')].map(h=>h.innerText)));
console.log('LS simulator:', await page.evaluate(() => localStorage.getItem('shard_simulator')));
console.log('LOGS', logs);
await browser.close();

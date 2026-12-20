import { chromium } from 'playwright-core';
import fs from 'node:fs';
const EXE = 'C:/Users/Administrator/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe';
const now = Date.now();
const state = {
  shard_currency: JSON.stringify({shard: 5000, sparkle: 1, bonk: 1}),
  shard_stats: JSON.stringify({boostKicks:0,manualKicks:0,autoKicks:0,manualCollections:0,autoCollections:0,totalShardsCollected:0,totalShardValue:0,upgradesPurchased:0,upgradePurchaseValue:0,shardEarned:100,sparkleEarned:0,bonkEarned:0,explodedShardValue:0}),
  shard_simulator: JSON.stringify({active:{size:5000,startedAt:now-1000},finished:[]}),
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
await page.waitForTimeout(2000);
const getTexts = () => page.evaluate(() => { const out=[]; const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT); let n; while((n=w.nextNode())){const t=n.nodeValue.replace(/\s+/g,' ').trim(); if(t) out.push(t);} return out; });
const dump = async (tag) => { await page.waitForTimeout(450); const t = await getTexts(); fs.writeFileSync(`recon/low-${tag}.json`, JSON.stringify(t,null,2)); await page.screenshot({ path: `recon/low-${tag}.png` }); console.log(`\n### ${tag} (${t.length})`); console.log(t.join(' | ')); };
await dump('main');
await page.locator('button', { hasText: 'Üpgrades' }).click();
await dump('upg-shard');
await page.locator('.modal-content button.entity-button--automation').click();
await dump('upg-auto');
await page.locator('.modal-content button.entity-button--ship').click();
await dump('upg-ship');
await page.locator('.modal-content button.entity-button--outpost').click();
await dump('upg-outpost');
console.log('\nUPG SHIP HTML:', (await page.evaluate(() => { const el=document.querySelector('.modal-content .tab-panel'); return el?el.innerHTML:''; })).slice(0,3000));
console.log('LOGS', logs);
await browser.close();

import { chromium } from 'playwright-core';
import fs from 'node:fs';
const EXE = 'C:/Users/Administrator/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe';
const BASE = 'http://127.0.0.1:8123/shard-game';
const OUT = 'recon/dom';
const now = Date.now();
const state = {
  shard_currency: JSON.stringify({shard: 4800, sparkle: 5, bonk: 2}),
  shard_stats: JSON.stringify({boostKicks:1,manualKicks:2,autoKicks:3,manualCollections:4,autoCollections:5,totalShardsCollected:6,totalShardValue:7,upgradesPurchased:8,upgradePurchaseValue:9,shardEarned:4800,sparkleEarned:5,bonkEarned:2,explodedShardValue:0}),
  shard_simulator: JSON.stringify({active:{size:5000,startedAt:now-1000*60*12, finishedAt: null},finished:[]}),
  "shard_ui-visibility": JSON.stringify(["power-bar","collect-button","entity-button-shard","currency-bar","entity-button-ship","entity-button-outpost"]),
  "shard_onboarding": JSON.stringify(["show-power-bar","first-manual-kick","first-outpost-visit","show-currency-bar","first-collect-button-click"]),
  "shard_onboarding-stats": JSON.stringify({didClickKick:true,didManualCollection:true,didShardEntityButtonClick:true,didShipEntityButtonClick:true,didFirstOutpostVisit:true}),
  shard_settings: JSON.stringify({showResetButton:true,selectedEntityPanel:"Shard",selectedShardIndex:0,selectedShipIndex:0,selectedOutpostIndex:0}),
  shard_upgrades: JSON.stringify({ globals: { autoKick:{unlocked:1,active:0}, autoCollect:{unlocked:1,active:0} }, growthPlatforms:[{shardWidth:{unlocked:1,active:0},shardHeight:{unlocked:1,active:0},shardGrowthRate:{unlocked:1,active:0},shardDensity:{unlocked:1,active:0}}], ships:[{grabberSpeed:{unlocked:1,active:0},shipTopSpeed:{unlocked:1,active:0},shipAcceleration:{unlocked:1,active:0},grabberCount:{unlocked:1,active:0}}], outposts:[{}] }),
};
const browser = await chromium.launch({ headless: true, executablePath: EXE });
const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
await ctx.addInitScript((data) => { for (const [k,v] of Object.entries(data)) localStorage.setItem(k, v); }, state);
const page = await ctx.newPage(); page.setDefaultTimeout(5000);
const logs=[]; page.on('pageerror', e => logs.push(e.message));
await page.goto(`${BASE}/simulator/`, { waitUntil: 'load' }); await page.waitForTimeout(1800);
// data modal
await page.locator('button', { hasText: 'Ðata' }).click(); await page.waitForTimeout(400);
await page.locator('.modal-content button', { hasText: 'Delete current simulator' }).click(); await page.waitForTimeout(300);
fs.writeFileSync(`${OUT}/sim-delete-confirm.html`, await page.locator('.modal-content').evaluate(e => e.outerHTML));
// cancel; add currency to complete
await page.locator('.modal-content .confirm-row__cancel').last().click().catch(()=>{});
await page.waitForTimeout(200);
await page.locator('.modal-content button', { hasText: '+1,000' }).click(); await page.waitForTimeout(1600);
fs.writeFileSync(`${OUT}/sim-complete.html`, await page.evaluate(() => document.getElementById('root').outerHTML));
fs.writeFileSync(`${OUT}/sim-complete-body.html`, await page.evaluate(() => document.body.innerHTML.replace(/<canvas[\s\S]*?<\/canvas>/,'')));
console.log('body text:', await page.evaluate(() => document.body.innerText.slice(0,2000)));
console.log('LOGS', logs);
await browser.close();

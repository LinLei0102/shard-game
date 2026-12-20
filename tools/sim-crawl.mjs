import { chromium } from 'playwright-core';
import fs from 'node:fs';
const EXE = 'C:/Users/Administrator/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe';
const OUT = 'recon';
const now = Date.now();
const mkGP = () => ({ shardWidth:{unlocked:10,active:10}, shardHeight:{unlocked:10,active:10}, shardGrowthRate:{unlocked:10,active:10}, shardDensity:{unlocked:10,active:10} });
const mkShip = () => ({ grabberSpeed:{unlocked:6,active:6}, shipTopSpeed:{unlocked:7,active:7}, shipAcceleration:{unlocked:7,active:7}, grabberCount:{unlocked:2,active:2} });
const state = {
  shard_currency: JSON.stringify({shard: 9876543.21, sparkle: 4321, bonk: 876}),
  shard_upgrades: JSON.stringify({ globals: { autoKick:{unlocked:1,active:0}, autoCollect:{unlocked:1,active:0} }, growthPlatforms:[mkGP(),mkGP(),mkGP(),mkGP()], ships:[mkShip(),mkShip(),mkShip(),mkShip(),mkShip()], outposts:[{},{},{}] }),
  shard_calibration: JSON.stringify({ ShardWidth:Array(11).fill(100), ShardHeight:Array(11).fill(100), ShardDensity:Array(11).fill(100) }),
  shard_stats: JSON.stringify({boostKicks:12,manualKicks:345,autoKicks:67,manualCollections:89,autoCollections:120,totalShardsCollected:56,totalShardValue:12345.67,upgradesPurchased:99,upgradePurchaseValue:543210,shardEarned:3456.78,sparkleEarned:4321,bonkEarned:876,explodedShardValue:12.5}),
  shard_session: JSON.stringify({timestamp: now}),
  shard_onboarding: JSON.stringify(["show-power-bar","first-manual-kick","first-outpost-visit","show-currency-bar","first-collect-button-click"]),
  "shard_onboarding-stats": JSON.stringify({didClickKick:true,didManualCollection:true,didShardEntityButtonClick:true,didShipEntityButtonClick:true,didFirstOutpostVisit:true}),
  "shard_ui-visibility": JSON.stringify(["power-bar","collect-button","entity-button-shard","currency-bar","entity-button-ship","entity-button-outpost"]),
  "shard_persistent-popups": JSON.stringify([]),
  shard_simulator: JSON.stringify({ active:{size:5000, startedAt: now-20000}, finished:[{size:50000,startedAt:now-9000000,finishedAt:now-8000000,finalCurrencies:{shard:120000,sparkle:33,bonk:44}}] }),
  shard_rates: JSON.stringify({}),
  shard_settings: JSON.stringify({showResetButton:true,selectedEntityPanel:"Shard",selectedShardIndex:0,selectedShipIndex:0,selectedOutpostIndex:0}),
};
const browser = await chromium.launch({ headless: true, executablePath: EXE });
const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
await ctx.addInitScript((data) => { for (const [k,v] of Object.entries(data)) localStorage.setItem(k, v); }, state);
const page = await ctx.newPage();
page.setDefaultTimeout(4000);
const logs = [];
page.on('pageerror', e => logs.push('PAGEERROR ' + e.message));
page.on('crashed', () => logs.push('CRASHED'));
await page.goto('http://127.0.0.1:8123/shard-game/simulator/index.html', { waitUntil: 'load' });
await page.waitForTimeout(2200);
const getTexts = () => page.evaluate(() => {
  const out = [];
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let n; while ((n = w.nextNode())) { const t = n.nodeValue.replace(/\s+/g, ' ').trim(); if (t) out.push(t); }
  return out;
});
const dump = async (tag, show = true) => {
  await page.waitForTimeout(450);
  const texts = await getTexts();
  fs.writeFileSync(`${OUT}/crawl-${tag}.json`, JSON.stringify(texts, null, 2));
  if (process.env.SHOT !== '0') await page.screenshot({ path: `${OUT}/crawl-${tag}.png` });
  if (show) { console.log(`\n### ${tag} (${texts.length})`); console.log(texts.join(' | ')); }
};
const clickModal = async (sel) => { await page.locator('.modal-content ' + sel).first().click(); };

// --- upgrades modal
await page.locator('button', { hasText: 'Üpgrades' }).click();
await dump('upg-shard1');
await clickModal('.upgrade-button'); // instance 2? clicks first upgrade-button (Shard 2) - no, first is 'Shard 1' active; pick others
// choose instance tabs by text
await page.locator('.modal-content button', { hasText: /^Shard 3$/ }).click();
await dump('upg-shard3');
// automation tab
await clickModal('.entity-button--automation');
await dump('upg-automation');
await clickModal('.entity-button--ship');
await dump('upg-ship1');
await clickModal('.entity-button--outpost');
await dump('upg-outpost1');
// close modal
await page.locator('.modal-content .modal-close-button').click();
await page.waitForTimeout(300);

// --- data modal
await page.locator('button', { hasText: 'Ðata' }).click();
await dump('data');
console.log('\nDATA HTML:', (await page.evaluate(() => document.querySelector('.modal-content')?.innerHTML || 'NONE')).slice(0, 6000));
// close
await page.locator('.modal-content .modal-close-button').click();
await page.waitForTimeout(300);

// --- entity buttons
await page.locator('button.entity-button--shard').click();
await dump('entity-shard');
await page.locator('button.entity-button--shard').click();
await dump('entity-shard2');
await page.locator('button.entity-button--ship').click();
await dump('entity-ship');
await page.locator('button.entity-button--outpost').click();
await dump('entity-outpost');
console.log('LOGS:', logs);
await browser.close();

import { chromium } from 'playwright-core';
import fs from 'node:fs';
const EXE = 'C:/Users/Administrator/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe';
const BASE = 'http://127.0.0.1:8123/shard-game';
const OUT = 'recon/dom';
fs.mkdirSync(OUT, { recursive: true });
const now = Date.now();
const mkGP = () => ({ shardWidth:{unlocked:10,active:10}, shardHeight:{unlocked:10,active:10}, shardGrowthRate:{unlocked:10,active:10}, shardDensity:{unlocked:10,active:10} });
const mkShip = () => ({ grabberSpeed:{unlocked:6,active:6}, shipTopSpeed:{unlocked:7,active:7}, shipAcceleration:{unlocked:7,active:7}, grabberCount:{unlocked:2,active:2} });
const rich = {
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
async function newPage(state) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  await ctx.addInitScript((data) => { for (const [k,v] of Object.entries(data)) localStorage.setItem(k, v); }, state);
  const page = await ctx.newPage(); page.setDefaultTimeout(4000);
  page.on('pageerror', e => console.log('PAGEERROR', e.message));
  return { ctx, page };
}
const save = (name, html) => { fs.writeFileSync(`${OUT}/${name}.html`, html); console.log(name, html.length); };

// home
{
  const { ctx, page } = await newPage(rich);
  await page.goto(`${BASE}/`, { waitUntil: 'load' }); await page.waitForTimeout(800);
  await page.locator('.roadmap-toggle, button:has-text("Roadmap"), summary:has-text("Roadmap")').first().click().catch(async()=>{ await page.getByText('Roadmap',{exact:true}).click(); });
  await page.waitForTimeout(300);
  save('home', await page.locator('#home-root').evaluate(e => e.outerHTML));
  await page.getByText('Start New Simulator', { exact: true }).click().catch(()=>{});
  await page.waitForTimeout(200);
  save('home-confirm', await page.locator('#home-root').evaluate(e => e.outerHTML));
  await ctx.close();
}
// simulator rich
{
  const { ctx, page } = await newPage(rich);
  await page.goto(`${BASE}/simulator/`, { waitUntil: 'load' }); await page.waitForTimeout(2200);
  save('sim-main', await page.evaluate(() => document.getElementById('root').outerHTML));
  await page.locator('button', { hasText: 'Üpgrades' }).click(); await page.waitForTimeout(500);
  save('sim-upg-shard', await page.locator('.modal-content').evaluate(e => e.outerHTML));
  await page.locator('.modal-content button.entity-button--ship').click(); await page.waitForTimeout(350);
  save('sim-upg-ship', await page.locator('.modal-content').evaluate(e => e.outerHTML));
  await page.locator('.modal-content button.entity-button--outpost').click(); await page.waitForTimeout(350);
  save('sim-upg-outpost', await page.locator('.modal-content').evaluate(e => e.outerHTML));
  await page.locator('.modal-content button.entity-button--automation').click(); await page.waitForTimeout(350);
  save('sim-upg-auto', await page.locator('.modal-content').evaluate(e => e.outerHTML));
  await page.locator('.modal-content .modal-close-button').click(); await page.waitForTimeout(300);
  await page.locator('button', { hasText: 'Ðata' }).click(); await page.waitForTimeout(500);
  save('sim-data', await page.locator('.modal-content').evaluate(e => e.outerHTML));
  await page.locator('.modal-content .modal-close-button').click(); await page.waitForTimeout(300);
  await page.locator('button.entity-button--shard').click(); await page.waitForTimeout(1500);
  save('sim-entity-shard', await page.locator('#root').evaluate(e => e.outerHTML));
  await page.locator('button.entity-button--ship').click(); await page.waitForTimeout(1500);
  save('sim-entity-ship', await page.locator('#root').evaluate(e => e.outerHTML));
  await page.locator('button.entity-button--outpost').click(); await page.waitForTimeout(1500);
  save('sim-entity-outpost', await page.locator('#root').evaluate(e => e.outerHTML));
  await ctx.close();
}
// shape
{
  const { ctx, page } = await newPage(rich);
  await page.goto(`${BASE}/shape-sandbox/`, { waitUntil: 'load' }); await page.waitForTimeout(1200);
  save('shape', await page.evaluate(() => document.body.outerHTML));
  await ctx.close();
}
// moon
{
  const { ctx, page } = await newPage(rich);
  await page.goto(`${BASE}/moon-sandbox/`, { waitUntil: 'load' }); await page.waitForTimeout(1200);
  save('moon', await page.evaluate(() => document.body.outerHTML));
  await ctx.close();
}
// storybook
{
  const { ctx, page } = await newPage(rich);
  await page.goto(`${BASE}/storybook/`, { waitUntil: 'load' }); await page.waitForTimeout(800);
  save('storybook', await page.locator('body').evaluate(e => e.outerHTML));
  await ctx.close();
}
await browser.close();

import { chromium } from 'playwright-core';
const EXE = 'C:/Users/Administrator/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe';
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
  shard_simulator: JSON.stringify({ active:{size:5000, startedAt: now-20000}, finished:[] }),
  shard_rates: JSON.stringify({}),
  shard_settings: JSON.stringify({showResetButton:true,selectedEntityPanel:"Shard",selectedShardIndex:0,selectedShipIndex:0,selectedOutpostIndex:0}),
};
const browser = await chromium.launch({ headless: true, executablePath: EXE });
const ctx = await browser.newContext({ viewport:{width:1280,height:800} });
await ctx.addInitScript((data)=>{for(const[k,v]of Object.entries(data))localStorage.setItem(k,v)},state);
const p2 = await ctx.newPage(); p2.setDefaultTimeout(5000);
p2.on('pageerror',e=>console.log('PAGEERROR',e.message));
await p2.goto('http://127.0.0.1:8123/shard-game/simulator/',{waitUntil:'load'}); await p2.waitForTimeout(1800);
await p2.locator('button',{hasText:'Üpgrades'}).click(); await p2.waitForTimeout(500);
console.log('tabs:', JSON.stringify(await p2.evaluate(() => [...document.querySelectorAll('.instance-select-row__btn-wrap button, .upgrade-button')].slice(0,8).map(b => [...b.childNodes].filter(n=>n.nodeType===3).map(n=>n.nodeValue)))));
await p2.locator('.modal-content button.entity-button--ship').click(); await p2.waitForTimeout(300);
console.log('ship Lvl btns:', JSON.stringify(await p2.evaluate(() => [...document.querySelectorAll('.upgrade-button')].slice(0,3).map(b => [...b.childNodes].filter(n=>n.nodeType===3).map(n=>n.nodeValue)))));
await p2.locator('.modal-content .modal-close-button').click(); await p2.waitForTimeout(200);
await p2.locator('button',{hasText:'Ðata'}).click(); await p2.waitForTimeout(500);
console.log('fields:', JSON.stringify(await p2.evaluate(() => [...document.querySelectorAll('.modal-content .modal-field')].map(f=>[f.textContent.trim().slice(0,30), f.querySelector('span.text--label')?.textContent]))));
console.log('reset btn:', JSON.stringify(await p2.evaluate(() => { const f=[...document.querySelectorAll('.modal-content .modal-field')].find(f=>f.textContent.includes('Reset Button')); const b=f?.querySelector('button'); return b? [...b.childNodes].filter(n=>n.nodeType===3).map(n=>n.nodeValue):null; })));
await browser.close();

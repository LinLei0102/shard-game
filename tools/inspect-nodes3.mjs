import { chromium } from 'playwright-core';
const EXE = 'C:/Users/Administrator/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe';
const BASE='http://127.0.0.1:8123/shard-game'; const now=Date.now();
const state = {
  shard_currency: JSON.stringify({shard: 4800, sparkle: 5, bonk: 2}),
  shard_stats: JSON.stringify({boostKicks:1,manualKicks:2,autoKicks:3,manualCollections:4,autoCollections:5,totalShardsCollected:6,totalShardValue:7,upgradesPurchased:8,upgradePurchaseValue:9,shardEarned:4800,sparkleEarned:5,bonkEarned:2,explodedShardValue:0}),
  shard_simulator: JSON.stringify({active:{size:5000,startedAt:now-1000*60*12},finished:[{size:50000,startedAt:now-9000000,finishedAt:now-8000000,finalCurrencies:{shard:120000,sparkle:33,bonk:44}}]}),
  "shard_ui-visibility": JSON.stringify(["power-bar","collect-button","entity-button-shard","currency-bar","entity-button-ship","entity-button-outpost"]),
  "shard_onboarding": JSON.stringify(["show-power-bar","first-manual-kick","first-outpost-visit","show-currency-bar","first-collect-button-click"]),
  "shard_onboarding-stats": JSON.stringify({didClickKick:true,didManualCollection:true,didShardEntityButtonClick:true,didShipEntityButtonClick:true,didFirstOutpostVisit:true}),
  "shard_persistent-popups": JSON.stringify([]),
  shard_settings: JSON.stringify({showResetButton:true,selectedEntityPanel:"Shard",selectedShardIndex:0,selectedShipIndex:0,selectedOutpostIndex:0}),
  shard_rates: JSON.stringify({}),
};
const browser = await chromium.launch({ headless:true, executablePath:EXE });
const dump = async (page,label) => {
  const rows = await page.evaluate(() => { const out=[]; const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT); let n; while(n=w.nextNode()){const t=n.nodeValue; if(t.trim()) out.push([n.parentElement.tagName.toLowerCase()+'.'+String(n.parentElement.className).split(' ')[0], JSON.stringify(t)]);} return out; });
  console.log('\n===',label); console.log(rows.map(r=>r.join(' ')).join('\n'));
};
{
  const ctx=await browser.newContext(); await ctx.addInitScript((d)=>{for(const[k,v]of Object.entries(d))localStorage.setItem(k,v)},state);
  const p=await ctx.newPage(); p.setDefaultTimeout(5000);
  await p.goto(`${BASE}/`,{waitUntil:'load'}); await p.waitForTimeout(700); await dump(p,'HOME rich');
  await ctx.close();
}
{
  const ctx=await browser.newContext(); await ctx.addInitScript((d)=>{for(const[k,v]of Object.entries(d))localStorage.setItem(k,v)},state);
  const p=await ctx.newPage(); p.setDefaultTimeout(5000);
  await p.goto(`${BASE}/simulator/`,{waitUntil:'load'}); await p.waitForTimeout(1600);
  await p.locator('button',{hasText:'Ðata'}).click(); await p.waitForTimeout(400);
  await p.locator('.modal-content button',{hasText:'+1,000'}).click(); await p.waitForTimeout(1500);
  const rows = await p.evaluate(() => { const m=[...document.querySelectorAll('.modal-content')].pop(); const out=[]; const w=document.createTreeWalker(m,NodeFilter.SHOW_TEXT); let n; while(n=w.nextNode()){const t=n.nodeValue; if(t.trim()) out.push([n.parentElement.tagName.toLowerCase()+'.'+String(n.parentElement.className).split(' ')[0], JSON.stringify(t)]);} return out; });
  console.log('\n=== COMPLETE modal'); console.log(rows.map(r=>r.join(' ')).join('\n'));
  await ctx.close();
}
await browser.close();

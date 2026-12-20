// 共用测试存档（残局）：富余货币 + 全部升级解锁 + 已完成一次模拟器
const now = Date.now();
const mkGP = () => ({ shardWidth:{unlocked:10,active:10}, shardHeight:{unlocked:10,active:10}, shardGrowthRate:{unlocked:10,active:10}, shardDensity:{unlocked:10,active:10} });
const mkShip = () => ({ grabberSpeed:{unlocked:6,active:6}, shipTopSpeed:{unlocked:7,active:7}, shipAcceleration:{unlocked:7,active:7}, grabberCount:{unlocked:2,active:2} });
export function richState(overrides = {}) {
  return {
    shard_currency: JSON.stringify({shard: 9876543.21, sparkle: 4321, bonk: 876}),
    shard_upgrades: JSON.stringify({ globals: { autoKick:{unlocked:1,active:0}, autoCollect:{unlocked:1,active:0} }, growthPlatforms:[mkGP(),mkGP(),mkGP(),mkGP()], ships:[mkShip(),mkShip(),mkShip(),mkShip(),mkShip()], outposts:[{},{},{}] }),
    shard_calibration: JSON.stringify({ ShardWidth:Array(11).fill(100), ShardHeight:Array(11).fill(100), ShardDensity:Array(11).fill(100) }),
    shard_stats: JSON.stringify({boostKicks:12,manualKicks:345,autoKicks:67,manualCollections:89,autoCollections:120,totalShardsCollected:56,totalShardValue:12345.67,upgradesPurchased:99,upgradePurchaseValue:543210,shardEarned:3456.78,sparkleEarned:4321,bonkEarned:876,explodedShardValue:12.5}),
    shard_session: JSON.stringify({timestamp: now - 5000}),
    shard_onboarding: JSON.stringify(["show-power-bar","first-manual-kick","first-outpost-visit","show-currency-bar","first-collect-button-click"]),
    "shard_onboarding-stats": JSON.stringify({didClickKick:true,didManualCollection:true,didShardEntityButtonClick:true,didShipEntityButtonClick:true,didFirstOutpostVisit:true}),
    "shard_ui-visibility": JSON.stringify(["power-bar","collect-button","entity-button-shard","currency-bar","entity-button-ship","entity-button-outpost"]),
    "shard_persistent-popups": JSON.stringify([]),
    shard_simulator: JSON.stringify({ active:{size:5000, startedAt: now-20000}, finished:[{size:50000,startedAt:now-9000000,finishedAt:now-8000000,finalCurrencies:{shard:120000,sparkle:33,bonk:44}}] }),
    shard_rates: JSON.stringify({}),
    shard_settings: JSON.stringify({showResetButton:true,selectedEntityPanel:"Shard",selectedShardIndex:0,selectedShipIndex:0,selectedOutpostIndex:0}),
    ...overrides,
  };
}
export const EXE = 'C:/Users/Administrator/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe';

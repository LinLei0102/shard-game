// 生成残局存档 JSON 与导入页（zh-site/save/index.html）
import fs from 'node:fs';
import path from 'node:path';
import { richState } from './state.mjs';

const ROOT = process.cwd();
const fixedStart = new Date(2026, 11, 20, 11, 13, 20).getTime();
const fixedEnd = new Date(2026, 11, 20, 13, 0, 0).getTime();
const activeStart = new Date(2026, 11, 20, 13, 40, 0).getTime();

const raw = richState({
  shard_simulator: JSON.stringify({
    active: { size: 5000, startedAt: activeStart },
    finished: [
      { size: 50000, startedAt: fixedStart, finishedAt: fixedEnd, finalCurrencies: { shard: 120000, sparkle: 33, bonk: 44 } },
      { size: 5000, startedAt: fixedStart - 3600 * 1000, finishedAt: fixedStart - 3600 * 1000 + 12 * 60 * 1000, finalCurrencies: { shard: 5000, sparkle: 5, bonk: 2 } },
    ],
  }),
  shard_session: JSON.stringify({ timestamp: activeStart }),
});

const meta = {
  format: 'weird-shards-save-v1',
  game: 'Weird Shards / 怪奇碎晶',
  source: 'https://chriskingwebdev.gitlab.io/shard-game/',
  createdAt: '2026-12-20T13:40:00+08:00',
  description: '残局测试存档：货币 §9,876,543.21 / ¤4,321 / ß876；全部升级满级（4 个生长平台、5 艘飞船、3 个前哨站）；自动踢击与自动收集已解锁；已完成 2 次模拟器（§5,000 与 §50,000）；当前模拟器进行中（目标 §5,000，已积累 §3,457）。',
  note: '导入页会把进行中的模拟器开始时间改为导入时刻前 20 秒、会话时间戳改为当前时间，避免计时异常。',
};
const save = { ...meta, localStorage: raw };
const json = JSON.stringify(save, null, 2) + '\n';
fs.mkdirSync(path.join(ROOT, 'save'), { recursive: true });
fs.mkdirSync(path.join(ROOT, 'zh-site', 'save'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'save', 'endgame-simulator.json'), json, 'utf8');
fs.writeFileSync(path.join(ROOT, 'zh-site', 'save', 'endgame-simulator.json'), json, 'utf8');

const embedded = JSON.stringify(raw).replace(/</g, '\\u003c');
const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>导入残局存档 · 怪奇碎晶</title>
  <style>
    :root { color-scheme: dark; }
    body { margin: 0; min-height: 100vh; display: flex; align-items: center; justify-content: center; background: #0a0a0f; color: #ddd; font-family: "Science Gothic", "Microsoft YaHei", "PingFang SC", sans-serif; }
    .card { width: min(560px, calc(100vw - 32px)); background: #141419; border: 1px solid #2c2c34; border-radius: 10px; padding: 26px 28px; box-sizing: border-box; }
    h1 { margin: 0 0 6px; font-size: 24px; color: #fff; }
    .sub { color: #8b8b95; font-size: 13px; margin-bottom: 18px; }
    ul { margin: 0 0 18px; padding-left: 20px; line-height: 1.8; font-size: 14px; }
    .note { font-size: 12px; color: #8b8b95; line-height: 1.6; margin-bottom: 18px; }
    .row { display: flex; gap: 10px; flex-wrap: wrap; }
    button, a.btn { flex: 1 1 180px; padding: 11px 14px; border-radius: 6px; border: 1px solid #3a3a44; background: #202027; color: #eee; font: inherit; font-size: 14px; cursor: pointer; text-align: center; text-decoration: none; }
    button.primary { background: #1f6f43; border-color: #3fbf75; color: #fff; }
    button:hover, a.btn:hover { filter: brightness(1.15); }
    #status { margin-top: 14px; font-size: 13px; color: #9bd6b3; min-height: 20px; }
  </style>
</head>
<body>
  <div class="card">
    <h1>导入残局存档</h1>
    <div class="sub">怪奇碎晶 · 汉化版测试存档</div>
    <ul>
      <li>货币：§9,876,543.21 / ¤4,321 / ß876</li>
      <li>升级：全部满级（4 个生长平台、5 艘飞船、3 个前哨站）</li>
      <li>进度：已完成 §5,000、§50,000 两次模拟器；当前正在 §5,000 模拟器中</li>
      <li>已解锁：自动踢击、自动收集，新手引导已完成</li>
    </ul>
    <div class="note">导入只会覆盖本游戏（<code>shard_*</code>）的本地存档键，不会改动界面语言设置；随后会跳转到模拟器页面。</div>
    <div class="row">
      <button class="primary" id="import">导入存档并进入模拟器</button>
      <a class="btn" href="/shard-game/">返回主页</a>
    </div>
    <div id="status"></div>
  </div>
  <script>
    var SAVE = ${embedded};
    document.getElementById('import').addEventListener('click', function () {
      try {
        var now = Date.now();
        var data = Object.assign({}, SAVE);
        try {
          var sim = JSON.parse(data.shard_simulator || '{}');
          if (sim.active) {
            sim.active.startedAt = now - 20000;
            if (typeof sim.active.size !== 'number') sim.active.size = 5000;
          }
          data.shard_simulator = JSON.stringify(sim);
          data.shard_session = JSON.stringify({ timestamp: now - 5000 });
        } catch (e) {}
        Object.keys(data).forEach(function (k) {
          if (k.indexOf('shard_') === 0) localStorage.setItem(k, data[k]);
        });
        document.getElementById('status').textContent = '导入成功，正在进入模拟器…';
        window.location.href = '/shard-game/simulator/';
      } catch (e) {
        document.getElementById('status').textContent = '导入失败：' + e.message;
      }
    });
  </script>
</body>
</html>
`;
fs.writeFileSync(path.join(ROOT, 'zh-site', 'save', 'index.html'), html, 'utf8');
console.log('wrote save/endgame-simulator.json, zh-site/save/endgame-simulator.json, zh-site/save/index.html');

import { chromium } from 'playwright-core';
import fs from 'node:fs';
import { richState, EXE } from './state.mjs';

const BASE = 'http://127.0.0.1:8124/shard-game';
const OUT = 'verify';
fs.mkdirSync(OUT, { recursive: true });

const ALLOW = [
  /chriskingwebdev@gmail\.com/g,
  /Discord/g,
  /Science Gothic/g,
  /Space Mono/g,
  /\bXL\b/g,
  /m\/s²?/g,
  /\bLanguage\b/g,
  /\bEnglish\b/g,
  /\[[A-Z0-9]+\]/g,
];

function residualOf(text) {
  let s = text;
  for (const re of ALLOW) s = s.replace(re, ' ');
  const hits = s.match(/[A-Za-z]{2,}/g);
  return hits ? hits : [];
}

const report = { startedAt: new Date().toISOString(), scenarios: [], checks: [], totalResidual: 0, externalRequests: [], pageErrors: [], consoleErrors: [] };
function check(name, ok, detail = '') {
  report.checks.push({ name, ok: !!ok, detail: String(detail).slice(0, 400) });
  if (!ok) console.log('FAIL CHECK:', name, detail);
}
function addResiduals(scenario, items, allowedNames = []) {
  const bad = [];
  for (const item of items) {
    if (allowedNames.some((n) => item.text.includes(n))) continue;
    const hits = residualOf(item.text);
    if (hits.length) bad.push({ ...item, hits });
  }
  if (bad.length) {
    report.totalResidual += bad.length;
    console.log(`RESIDUAL in ${scenario}:`, JSON.stringify(bad.slice(0, 10), null, 0));
  }
  return bad;
}

async function collect(page) {
  return await page.evaluate(() => {
    const out = [];
    const skip = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TITLE', 'TEXTAREA']);
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode(n) {
        const p = n.parentElement;
        if (!p || skip.has(p.tagName)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      },
    });
    let n;
    while ((n = w.nextNode())) {
      const raw = n.nodeValue;
      const t = raw.replace(/\s+/g, ' ').trim();
      if (!t) continue;
      const pe = n.parentElement;
      out.push({
        kind: 'text',
        text: t,
        cls: pe ? (typeof pe.className === 'string' ? pe.className : pe.tagName) : '',
        ignored: !!(pe && pe.closest && pe.closest('[data-zh-ignore]')),
      });
    }
    for (const el of document.querySelectorAll('[aria-label], [title], [alt]')) {
      for (const attr of ['aria-label', 'title', 'alt']) {
        const v = el.getAttribute(attr);
        if (v && v.trim()) out.push({ kind: 'attr:' + attr, text: v.replace(/\s+/g, ' ').trim(), cls: el.tagName + (el.className && typeof el.className === 'string' ? '.' + el.className.split(' ')[0] : ''), ignored: !!(el.closest && el.closest('[data-zh-ignore]')) });
      }
    }
    return out;
  });
}

async function snap(page, scenario, { screenshot = null, fullPage = false, allow = [], skipResidual = false } = {}) {
  await page.waitForTimeout(250);
  const items = await collect(page);
  const residual = skipResidual ? [] : addResiduals(scenario, items, allow);
  if (screenshot) {
    await page.screenshot({ path: `${OUT}/${screenshot}.png`, fullPage });
  }
  // 视觉文本（innerText）：相邻文本节点在视觉上连续，用于断言「碎晶 1」「隐藏重置按钮」这类拼接结果
  const line = await page.evaluate(() => document.body.innerText.replace(/\s+/g, ' ').trim());
  report.scenarios.push({ name: scenario, screenshot, itemCount: items.length, residualCount: residual.length, residual: residual.slice(0, 20), sample: line.slice(0, 2000) });
  console.log(`[${scenario}] items=${items.length} residual=${residual.length}${screenshot ? ' shot=' + screenshot : ''}`);
  return { items, residual, line };
}

const browser = await chromium.launch({ headless: true, executablePath: EXE });

async function newContext(state) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  if (state) {
    await ctx.addInitScript((data) => {
      for (const [k, v] of Object.entries(data)) if (v !== null && v !== undefined) localStorage.setItem(k, v);
    }, state);
  }
  const page = await ctx.newPage();
  page.setDefaultTimeout(6000);
  page.on('pageerror', (e) => report.pageErrors.push(e.message));
  page.on('console', (m) => {
    if (m.type() === 'error') {
      const t = m.text();
      if (!/favicon\.ico/.test(t)) report.consoleErrors.push(t.slice(0, 300));
    }
  });
  page.on('request', (r) => {
    const u = r.url();
    if (/^https?:\/\//.test(u) && !u.startsWith('http://127.0.0.1:8124/')) report.externalRequests.push(u);
  });
  return { ctx, page };
}
const openUpg = (page) => page.locator('.currency-display__nav button').nth(0).click();
const openData = (page) => page.locator('.currency-display__nav button').nth(1).click();
const closeModal = (page) => page.locator('.modal-content .modal-close-button').last().click();
const scrollModalBottom = (page) => page.evaluate(() => {
  const modals = document.querySelectorAll('.modal-content');
  const m = modals[modals.length - 1];
  const inner = m && m.querySelector('.modal-inner');
  if (inner) inner.scrollTop = inner.scrollHeight;
});

// ============ 1. 首页（富存档、路线图、确认态） ============
{
  const { ctx, page } = await newContext(richState());
  try {
    await page.goto(`${BASE}/`, { waitUntil: 'load' });
    await page.waitForTimeout(800);
    const a = await snap(page, '首页-默认（含已完成模拟器）', { screenshot: '01-home', fullPage: true });
    check('首页标题为「怪奇碎晶」', (await page.locator('h1.title').first().innerText()).trim() === '怪奇碎晶', await page.locator('h1.title').first().innerText());
    check('首页中文标题', (await page.title()) === '怪奇碎晶', await page.title());
    const row = await page.locator('.completed-simulators__row').first().innerText();
    check('已完成模拟器日期/用时已中文化', /用时\s*\d+分\s*\d+秒/.test(row), row);
    check('首页继续按钮为「继续模拟器 §5,000」', a.line.includes('继续模拟器') && a.line.includes('§5,000'), a.line.slice(0, 120));

    await page.locator('.home-panel__toggle-row').click();
    await page.waitForTimeout(300);
    await snap(page, '首页-路线图展开', { screenshot: '02-home-roadmap', fullPage: true });

    await page.locator('.simulator-panel__list .button').first().click();
    await page.waitForTimeout(300);
    const c = await snap(page, '首页-开始新模拟器确认态', { screenshot: '03-home-confirm', fullPage: true });
    check('确认提示已翻译', c.line.includes('这将清除当前模拟器'), c.line.slice(0, 200));
  } catch (e) {
    check('首页场景无异常', false, e.message);
  } finally {
    await ctx.close();
  }
}

// ============ 2. 模拟器主界面 / 升级弹窗 / 数据弹窗 / 实体面板 / 自动按钮 ============
{
  const { ctx, page } = await newContext(richState());
  try {
    await page.goto(`${BASE}/simulator/`, { waitUntil: 'load' });
    await page.waitForTimeout(2200);
    const main = await snap(page, '模拟器-主界面', { screenshot: '04-sim-main' });
    check('模拟器标题', (await page.title()) === '怪奇碎晶 · 模拟器', await page.title());
    check('主界面含中文按钮', ['踢击', '收集', '升级', '数据', '重置', '碎晶', '飞船', '前哨站'].every((w) => main.line.includes(w)), main.line.slice(0, 200));

    // 自动踢击按钮动态切换（React 更新文本节点）
    await page.locator('.kick-panel .action-panel__auto-button').click();
    await page.waitForTimeout(500);
    const auto = await snap(page, '模拟器-自动踢击开启态', { screenshot: '05-sim-auto-on' });
    check('AUTO-KICK / ENABLED 动态翻译', auto.line.includes('自动踢击') && auto.line.includes('已启用'), auto.line.slice(0, 200));
    // 升级弹窗各页签
    await openUpg(page);
    await page.waitForTimeout(500);
    const u1 = await snap(page, '升级弹窗-碎晶', { screenshot: '06-upg-shard' });
    check('升级弹窗基础标签', ['升级', '自动化', '碎晶 1', '生长速率', '碎晶最低价值', '校准'].every((w) => u1.line.includes(w)), u1.line.slice(0, 200));
    await page.locator('.modal-content button.entity-button--ship').click();
    await page.waitForTimeout(400);
    const u2 = await snap(page, '升级弹窗-飞船', { screenshot: '07-upg-ship' });
    check('飞船升级标签', ['抓取器速度', '飞船最高速度', '飞船加速度', '抓取器数量', '最高速度', '加速度'].every((w) => u2.line.includes(w)), u2.line.slice(0, 240));
    await page.locator('.modal-content button.entity-button--outpost').click();
    await page.waitForTimeout(400);
    const u3 = await snap(page, '升级弹窗-前哨站', { screenshot: '08-upg-outpost' });
    check('前哨站升级标签', u3.line.includes('交付 / 分钟') && u3.line.includes('前哨站 1'), u3.line.slice(0, 240));
    await page.locator('.modal-content button.entity-button--automation').click();
    await page.waitForTimeout(400);
    const u4 = await snap(page, '升级弹窗-自动化', { screenshot: '09-upg-auto' });
    check('自动化标签', u4.line.includes('自动收集') && u4.line.includes('自动踢击') && u4.line.includes('关闭'), u4.line.slice(0, 240));
    await closeModal(page);
    await page.waitForTimeout(300);

    // 数据弹窗
    await openData(page);
    await page.waitForTimeout(500);
    const d1 = await snap(page, '数据弹窗-顶部', { screenshot: '10-data-top' });
    await scrollModalBottom(page);
    await page.waitForTimeout(250);
    const d2 = await snap(page, '数据弹窗-底部', { screenshot: '11-data-bottom' });
    check('数据弹窗统计标签', ['模拟器设置', '删除当前模拟器', '模拟器统计', '污染值', '用户统计', '强化踢击', '累计收集碎晶', '获得星芒'].every((w) => d1.line.includes(w)), d1.line.slice(0, 240));
    check('设置区语言切换入口存在', (await page.locator('.zh-lang-field .zh-lang-btn').count()) === 2, await page.locator('.zh-lang-field .zh-lang-btn').count());
    check('语言入口位于 Settings 区块后', await page.evaluate(() => {
      const f = document.querySelector('.zh-lang-field');
      return !!(f && f.previousElementSibling && /设置|Settings/.test(f.previousElementSibling.textContent));
    }), '');
    check('底部设置文本', ['界面语言 / Language', '简体中文', 'English', '货币', '显示高度场', '显示飞行路径'].every((w) => d2.line.includes(w)), d2.line.slice(-240));
    check('隐藏重置按钮拼接无空格', d2.line.includes('隐藏重置按钮'), d2.line.match(/.{0,10}重置按钮.{0,10}/)?.[0] || '');
    await closeModal(page);
    await page.waitForTimeout(350);

    // 实体详情面板
    await page.locator('.entity-button--shard').first().click();
    await page.waitForTimeout(1400);
    const e1 = await snap(page, '实体面板-碎晶', { screenshot: '12-entity-shard' });
    check('碎晶面板标签', ['生长平台 1', '体积', '不透明度', '校准', '价值', '星芒', '爆鸣', '杂质', '受污染', '碰撞次数', '已爆炸'].every((w) => e1.line.includes(w)), e1.line.slice(0, 300));
    check('3D 标注已翻译', ['状态', '实例'].every((w) => e1.line.includes(w)), e1.line.slice(-160));
    await page.locator('.entity-button--ship').first().click();
    await page.waitForTimeout(1400);
    const e2 = await snap(page, '实体面板-飞船', { screenshot: '13-entity-ship' });
    check('飞船面板标签', e2.line.includes('飞船 1') && e2.line.includes('跟随中'), e2.line.slice(0, 200));
    await page.locator('.entity-button--outpost').first().click();
    await page.waitForTimeout(1400);
    const e3 = await snap(page, '实体面板-前哨站', { screenshot: '14-entity-outpost' });
    check('前哨站面板标签', e3.line.includes('前哨站 1'), e3.line.slice(0, 200));
  } catch (e) {
    check('模拟器场景无异常', false, e.message);
  } finally {
    await ctx.close();
  }
}

// ============ 3. 完成弹窗 ============
{
  const now = Date.now();
  const st = richState({
    shard_currency: JSON.stringify({ shard: 4800, sparkle: 5, bonk: 2 }),
    shard_stats: JSON.stringify({ boostKicks: 1, manualKicks: 2, autoKicks: 3, manualCollections: 4, autoCollections: 5, totalShardsCollected: 6, totalShardValue: 7, upgradesPurchased: 8, upgradePurchaseValue: 9, shardEarned: 4800, sparkleEarned: 5, bonkEarned: 2, explodedShardValue: 0 }),
    shard_simulator: JSON.stringify({ active: { size: 5000, startedAt: now - 1000 * 60 * 12 }, finished: [] }),
  });
  const { ctx, page } = await newContext(st);
  try {
    await page.goto(`${BASE}/simulator/`, { waitUntil: 'load' });
    await page.waitForTimeout(1800);
    await openData(page);
    await page.waitForTimeout(450);
    await page.locator('.modal-content button').filter({ hasText: '+1,000' }).click();
    await page.waitForTimeout(1800);
    const comp = await snap(page, '模拟器-完成弹窗', { screenshot: '15-sim-complete' });
    check('完成弹窗标题/目标/用时', ['模拟器完成', '目标达成', '用时', '返回主页', '星芒', '爆鸣'].every((w) => comp.line.includes(w)), comp.line.slice(-400));
    check('完成弹窗时长中文化', /\d+分\s*\d+秒/.test(comp.line), comp.line.match(/\d+分\s*\d+秒/)?.[0] || '');
  } catch (e) {
    check('完成弹窗场景无异常', false, e.message);
  } finally {
    await ctx.close();
  }
}

// ============ 4. 新手提示（真实按键触发） ============
{
  const { ctx, page } = await newContext(null);
  try {
    await page.goto(`${BASE}/`, { waitUntil: 'load' });
    await page.waitForTimeout(700);
    await page.locator('.simulator-panel__list .button').first().click();
    await page.waitForTimeout(300);
    await page.locator('.confirm-row__confirm').first().click();
    await page.waitForURL('**/simulator/**', { timeout: 5000 });
    await page.waitForTimeout(1800);
    const s0 = await snap(page, '新手-开局');
    check('新手开局无残留英文', s0.residual.length === 0, JSON.stringify(s0.residual.slice(0, 3)));
    await page.keyboard.press('k');
    await page.waitForTimeout(700);
    const s1 = await snap(page, '新手-首次踢击提示', { screenshot: '16-onboarding-kick' });
    check('长按踢击提示已翻译', s1.line.includes('长按 [KICK] 可以更用力地踢击，同时校准生长平台。'), s1.line.slice(0, 400));
    await page.keyboard.down('k');
    await page.waitForTimeout(1500);
    await page.keyboard.up('k');
    await page.waitForTimeout(500);
    const s2 = await snap(page, '新手-长按踢击后', { screenshot: '17-onboarding-hold' });
    check('长按后提示仍在且无残留', s2.residual.length === 0, JSON.stringify(s2.residual.slice(0, 3)));
  } catch (e) {
    check('新手提示场景无异常', false, e.message);
  } finally {
    await ctx.close();
  }
}

// ============ 5. 形态沙盒 ============
{
  const { ctx, page } = await newContext(richState());
  try {
    await page.goto(`${BASE}/shape-sandbox/`, { waitUntil: 'load' });
    await page.waitForTimeout(1400);
    await snap(page, '形态沙盒-默认', { screenshot: '18-shape-collapsed', fullPage: true });
    await page.locator('#properties-panel .toggle-btn').click();
    await page.waitForTimeout(500);
    const sh = await snap(page, '形态沙盒-展开属性', { screenshot: '19-shape-expanded', fullPage: true });
    check('形态沙盒标题', (await page.title()) === '怪奇碎晶 · 形态沙盒', await page.title());
    check('形态沙盒属性标签', ['碎晶属性', '核心宽度', '核心高度', '分枝数量', '细枝递归', '最大复杂度', '波纹振幅（1 - 校准）', '通道模糊', '刷新', '主页'].every((w) => sh.line.includes(w)), sh.line.slice(0, 260));
    check('形态沙盒统计行已翻译', sh.line.includes('核心体积：') && sh.line.includes('核心复杂度：') && sh.line.includes('相交数：'), sh.line.slice(-260));
  } catch (e) {
    check('形态沙盒场景无异常', false, e.message);
  } finally {
    await ctx.close();
  }
}

// ============ 6. 月球沙盒 ============
{
  const { ctx, page } = await newContext(richState());
  try {
    await page.goto(`${BASE}/moon-sandbox/`, { waitUntil: 'load' });
    await page.waitForTimeout(1400);
    const m0 = await snap(page, '月球沙盒-默认', { screenshot: '20-moon-collapsed', fullPage: true });
    check('月球沙盒种子信息', m0.line.includes('种子：1（按 G 生成）') && m0.line.includes('在新标签页中打开该种子'), m0.line.slice(0, 160));
    await page.locator('#properties-panel .toggle-btn').click();
    await page.waitForTimeout(500);
    const m1 = await snap(page, '月球沙盒-展开属性', { screenshot: '21-moon-expanded', fullPage: true });
    check('月球沙盒标题', (await page.title()) === '怪奇碎晶 · 月球沙盒', await page.title());
    check('月球沙盒属性标签', ['月球属性', '调试叠加层', '陡峭度', '复杂度', '倍频数', '持续度', '间隙度', '陨石坑数量', '陨石坑深度', '岩石数量', '高程位移', '暗度', '低阈值', '高阈值', '平滑度', '高程深度', '高程高度'].every((w) => m1.line.includes(w)), m1.line.slice(0, 260));
  } catch (e) {
    check('月球沙盒场景无异常', false, e.message);
  } finally {
    await ctx.close();
  }
}

// ============ 7. 组件库 ============
{
  const { ctx, page } = await newContext(richState());
  try {
    await page.goto(`${BASE}/storybook/`, { waitUntil: 'load' });
    await page.waitForTimeout(900);
    const sb = await snap(page, '组件库-默认', { screenshot: '22-storybook', fullPage: true });
    check('组件库标题', (await page.title()) === '怪奇碎晶 · 组件库', await page.title());
    check('组件库标签', ['组件库', '标题', '默认（Science Gothic）', '次要（Space Mono）', '按钮（XL）', '等级选择 / 开关', '确认 / 升级', '按我试试', '打开模态框'].every((w) => sb.line.includes(w)), sb.line.slice(0, 260));
    await page.locator('button', { hasText: '打开模态框' }).click();
    await page.waitForTimeout(400);
    const sbm = await snap(page, '组件库-模态框', { screenshot: '23-storybook-modal' });
    check('组件库模态框已翻译', sbm.line.includes('示例模态框') && sbm.line.includes('这里是模态框内容。'), sbm.line.slice(0, 300));
  } catch (e) {
    check('组件库场景无异常', false, e.message);
  } finally {
    await ctx.close();
  }
}

// ============ 8. 中英切换可逆 + 持久化 + 存档键不被改动 ============
{
  const { ctx, page } = await newContext(richState());
  try {
    await page.goto(`${BASE}/simulator/`, { waitUntil: 'load' });
    await page.waitForTimeout(2200);
    const keysBefore = await page.evaluate(() => Object.fromEntries(Object.keys(localStorage).filter((k) => k.startsWith('shard_') && k !== 'shard_ui_language').sort().map((k) => [k, localStorage.getItem(k)])));

    await openData(page);
    await page.waitForTimeout(500);
    await scrollModalBottom(page);
    await page.screenshot({ path: `${OUT}/24-switch-zh-before.png` });
    await page.locator('.zh-lang-btn[data-zh-lang="en"]').click();
    await page.waitForTimeout(500);
    const enData = await collect(page);
    const enDataLine = (await page.locator('.modal-content').last().innerText()).replace(/\s+/g, ' ').trim();
    check('点击 English 后 html lang=en', (await page.evaluate(() => document.documentElement.lang)) === 'en', await page.evaluate(() => document.documentElement.lang));
    check('点击 English 后标题还原', (await page.title()) === 'Simulator', await page.title());
    check('点击 English 后存档语言键持久化', (await page.evaluate(() => localStorage.getItem('shard_ui_language'))) === 'en', '');
    check('English 模式核心文案还原', ['Ðata', 'Simulator Settings', 'Delete current simulator', 'Shards on Moon', 'Hide Reset Button', 'Show Heightfield'].every((w) => enDataLine.includes(w)), enDataLine.slice(0, 400));
    check('English 模式中文正文已清空（仅保留语言入口）', !/碎晶|模拟器|数据弹窗|删除当前|隐藏重置/.test(enDataLine.replace(/界面语言 \/ Language/g, '')), enDataLine.match(/[\u4e00-\u9fa5]{2,}/g)?.slice(0, 5)?.join(',') || '');
    await page.screenshot({ path: `${OUT}/25-switch-en-data.png` });
    await closeModal(page);
    await page.waitForTimeout(400);
    const enHud = await snap(page, '英文模式-模拟器 HUD', { screenshot: '26-switch-en-hud', skipResidual: true });
    check('English HUD 还原', enHud.line.includes('KICK') && enHud.line.includes('COLLECT') && enHud.line.includes('Üpgrades') && enHud.line.includes('Ræset') && enHud.line.includes('Enable Auto-Kick'), enHud.line.slice(0, 200));

    // 在 English 模式下重新打开数据弹窗，入口仍在，可切回中文
    await openData(page);
    await page.waitForTimeout(500);
    await scrollModalBottom(page);
    check('English 模式设置面板入口仍存在', (await page.locator('.zh-lang-field .zh-lang-btn').count()) === 2, await page.locator('.zh-lang-field .zh-lang-btn').count());
    await page.locator('.zh-lang-btn[data-zh-lang="zh-CN"]').click();
    await page.waitForTimeout(500);
    const zhData = await collect(page);
    const zhDataLine = zhData.filter((i) => i.kind === 'text' && !i.ignored).map((i) => i.text).join(' | ');
    const zhModalText = await page.locator('.modal-content').last().innerText();
    check('切回中文后核心文案恢复', ['升级', '数据', '模拟器设置', '隐藏重置按钮', '删除当前模拟器', '月球碎晶数', '显示高度场', '重置'].every((w) => zhDataLine.includes(w) || zhModalText.includes(w)), zhDataLine.slice(0, 400));
    check('切回中文后 html lang=zh-CN', (await page.evaluate(() => document.documentElement.lang)) === 'zh-CN', '');
    await page.screenshot({ path: `${OUT}/27-switch-zh-back.png` });
    await closeModal(page);
    await page.waitForTimeout(400);

    const keysAfter = await page.evaluate(() => Object.fromEntries(Object.keys(localStorage).filter((k) => k.startsWith('shard_') && k !== 'shard_ui_language').sort().map((k) => [k, localStorage.getItem(k)])));
    check('切换语言不修改任何游戏存档键', JSON.stringify(keysBefore) === JSON.stringify(keysAfter), `before=${Object.keys(keysBefore).length} after=${Object.keys(keysAfter).length}`);

    // 重载后语言与译文保持
    await page.reload({ waitUntil: 'load' });
    await page.waitForTimeout(2000);
    const zhReload = await collect(page);
    check('重载后中文保持', zhReload.some((i) => i.text === '升级') && zhReload.some((i) => i.text === '收集'), zhReload.map((i) => i.text).slice(0, 30).join(' | '));
  } catch (e) {
    check('切换语言场景无异常', false, e.message);
  } finally {
    await ctx.close();
  }
}

// ============ 9. 预存 en 语言时首屏英文（含首页） ============
{
  const { ctx, page } = await newContext(richState({ shard_ui_language: 'en' }));
  try {
    await page.goto(`${BASE}/`, { waitUntil: 'load' });
    await page.waitForTimeout(900);
    const items = await collect(page);
    const line = items.filter((i) => i.kind === 'text').map((i) => i.text).join(' | ');
    check('预存 en 时首页保持英文', line.startsWith('Shards | Simulator | Grow Shards and Collect Money.') && (await page.title()) === 'Shards', line.slice(0, 100));
    check('预存 en 时 html lang=en', (await page.evaluate(() => document.documentElement.lang)) === 'en', '');
  } catch (e) {
    check('预存英文场景无异常', false, e.message);
  } finally {
    await ctx.close();
  }
}

await browser.close();
report.finishedAt = new Date().toISOString();
report.failed = report.checks.filter((c) => !c.ok).length;
fs.writeFileSync(`${OUT}/report.json`, JSON.stringify(report, null, 2));
console.log(`\n===== CHECKS: ${report.checks.length}, FAILED: ${report.failed}, RESIDUAL: ${report.totalResidual}, PAGEERRORS: ${report.pageErrors.length}, CONSOLEERR: ${report.consoleErrors.length}, EXTERNAL: ${report.externalRequests.length}`);
if (report.failed) console.log(report.checks.filter((c) => !c.ok));
if (report.pageErrors.length) console.log('PAGEERRORS', report.pageErrors.slice(0, 5));
if (report.consoleErrors.length) console.log('CONSOLEERR', report.consoleErrors.slice(0, 5));
if (report.externalRequests.length) console.log('EXTERNAL', [...new Set(report.externalRequests)].slice(0, 8));

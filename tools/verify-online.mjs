// 线上 GitHub Pages 冒烟验证（无需本地服务）
import { chromium } from 'playwright-core';
import { richState, EXE } from './state.mjs';

const BASE = 'https://linlei0102.github.io/shard-game';
const browser = await chromium.launch({ headless: true, executablePath: EXE });
const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
await ctx.addInitScript((d) => { for (const [k, v] of Object.entries(d)) localStorage.setItem(k, v); }, richState());
const page = await ctx.newPage();
page.setDefaultTimeout(9000);
const errors = [], bad = [], external = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('response', (r) => { if (r.status() >= 400) bad.push(r.status() + ' ' + r.url()); });
page.on('request', (r) => { const u = r.url(); if (/^https?:/.test(u) && !u.startsWith('https://linlei0102.github.io/')) external.push(u); });

const txt = () => page.evaluate(() => document.body.innerText.replace(/\s+/g, ' ').trim());
const results = [];
const check = (name, ok, detail = '') => { results.push({ name, ok: !!ok }); console.log((ok ? 'PASS ' : 'FAIL ') + name + (ok ? '' : ' :: ' + String(detail).slice(0, 200))); };

await page.goto(`${BASE}/`, { waitUntil: 'load' }); await page.waitForTimeout(1000);
check('首页标题', (await page.title()) === '怪奇碎晶' && (await page.locator('h1.title').first().innerText()).trim() === '怪奇碎晶', await page.title());
const home = await txt();
check('首页中文文案', ['培育碎晶，收集财富', '继续模拟器', '已完成的模拟器', '形态沙盒', '月球沙盒'].every((w) => home.includes(w)), home.slice(0, 160));

await page.locator('.simulator-panel__list .button').first().click(); await page.waitForTimeout(300);
await page.locator('.confirm-row__confirm').first().click();
await page.waitForURL('**/shard-game/simulator/**', { timeout: 9000 }); await page.waitForTimeout(2200);
check('模拟器 URL', page.url().startsWith(`${BASE}/simulator/`), page.url());
const sim = await txt();
check('模拟器 HUD 中文', ['踢击', '收集', '升级', '数据', '重置', '碎晶', '飞船', '前哨站'].every((w) => sim.includes(w)), sim.slice(0, 160));

await page.locator('.currency-display__nav button').nth(1).click(); await page.waitForTimeout(500);
await page.evaluate(() => { const m = document.querySelector('.modal-content'); const i = m && m.querySelector('.modal-inner'); if (i) i.scrollTop = i.scrollHeight; });
await page.waitForTimeout(250);
check('数据弹窗 + 语言入口', (await page.locator('.modal-content').last().innerText()).includes('模拟器设置') && (await page.locator('.zh-lang-btn').count()) === 2, '');
await page.locator('.zh-lang-btn[data-zh-lang="en"]').click(); await page.waitForTimeout(400);
check('切换 English', (await page.evaluate(() => document.documentElement.lang)) === 'en' && (await page.title()) === 'Simulator', await page.title());
await page.locator('.zh-lang-btn[data-zh-lang="zh-CN"]').click(); await page.waitForTimeout(400);
check('切回中文', (await page.evaluate(() => document.documentElement.lang)) === 'zh-CN' && (await page.locator('.modal-content').last().innerText()).includes('模拟器设置'), await page.title());
await page.locator('.modal-content .modal-close-button').last().click(); await page.waitForTimeout(300);

for (const [p, title] of [['shape-sandbox/', '怪奇碎晶 · 形态沙盒'], ['moon-sandbox/', '怪奇碎晶 · 月球沙盒'], ['storybook/', '怪奇碎晶 · 组件库']]) {
  await page.goto(`${BASE}/${p}`, { waitUntil: 'load' }); await page.waitForTimeout(1200);
  check('页面 ' + p, (await page.title()) === title, await page.title());
}

// 存档导入页（独立上下文，无预置存档）
const ctx2 = await browser.newContext({ viewport: { width: 1280, height: 800 } });
const p2 = await ctx2.newPage(); p2.setDefaultTimeout(9000);
p2.on('pageerror', (e) => errors.push(e.message));
p2.on('response', (r) => { if (r.status() >= 400) bad.push(r.status() + ' ' + r.url()); });
await p2.goto(`${BASE}/save/`, { waitUntil: 'load' }); await p2.waitForTimeout(400);
await p2.locator('#import').click();
await p2.waitForURL('**/shard-game/simulator/**', { timeout: 9000 }); await p2.waitForTimeout(2200);
const sim2 = await p2.evaluate(() => document.body.innerText.replace(/\s+/g, ' ').trim());
check('线上存档导入', sim2.includes('§9876543') && sim2.includes('升级') && (await p2.title()) === '怪奇碎晶 · 模拟器', sim2.slice(0, 120));
await ctx2.close();

check('无页面异常', errors.length === 0, errors.slice(0, 3).join(' | '));
check('无 4xx/5xx 资源', bad.length === 0, bad.slice(0, 5).join(' | '));
check('无外部网络请求', external.length === 0, [...new Set(external)].slice(0, 5).join(' | '));
await browser.close();
const failed = results.filter((r) => !r.ok).length;
console.log(`\nONLINE CHECKS: ${results.length}, FAILED: ${failed}`);
process.exit(failed ? 1 : 0);

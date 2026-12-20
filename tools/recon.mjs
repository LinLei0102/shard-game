import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';

const BASE = 'http://127.0.0.1:8123/shard-game/';
const OUT = path.resolve('recon');
fs.mkdirSync(OUT, { recursive: true });

const pages = [
  ['home', ''],
  ['simulator', 'simulator/index.html'],
  ['shape-sandbox', 'shape-sandbox/index.html'],
  ['moon-sandbox', 'moon-sandbox/index.html'],
  ['storybook', 'storybook/index.html'],
];

const browser = await chromium.launch({ headless: true, executablePath: 'C:/Users/Administrator/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe' });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
for (const [name, rel] of pages) {
  const page = await ctx.newPage();
  const logs = [];
  page.on('console', (m) => logs.push(`[${m.type()}] ${m.text()}`));
  page.on('pageerror', (e) => logs.push(`[pageerror] ${e.message}`));
  page.on('requestfailed', (r) => logs.push(`[reqfail] ${r.url()} ${r.failure()?.errorText}`));
  try {
    await page.goto(BASE + rel, { waitUntil: 'load', timeout: 30000 });
  } catch (e) { logs.push('[goto] ' + e.message); }
  await page.waitForTimeout(3500);
  await page.screenshot({ path: path.join(OUT, `${name}.png`) });
  const info = await page.evaluate(() => {
    const texts = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = walker.nextNode())) {
      const t = n.nodeValue.replace(/\s+/g, ' ').trim();
      if (t) texts.push(t);
    }
    const buttons = [...document.querySelectorAll('button,[role=button],a')].map((b) => ({
      tag: b.tagName, text: (b.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 80), id: b.id, cls: (b.className || '').toString().slice(0, 60),
    }));
    const ls = {};
    for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); ls[k] = (localStorage.getItem(k) || '').slice(0, 200); }
    const ss = {};
    for (let i = 0; i < sessionStorage.length; i++) { const k = sessionStorage.key(i); ss[k] = (sessionStorage.getItem(k) || '').slice(0, 200); }
    return { url: location.href, title: document.title, lang: document.documentElement.lang, texts, buttons, ls, ss, html: document.body.innerHTML.slice(0, 3000) };
  });
  fs.writeFileSync(path.join(OUT, `${name}.json`), JSON.stringify({ info, logs }, null, 2));
  console.log(`\n=== ${name} | title=${info.title} | texts=${info.texts.length}`);
  console.log('texts:', info.texts.slice(0, 60).join(' | '));
  console.log('buttons:', info.buttons.map((b) => b.text || `<${b.tag}>`).join(' ; ').slice(0, 500));
  console.log('localStorage keys:', Object.keys(info.ls), 'session:', Object.keys(info.ss));
  console.log('logs:', logs.slice(0, 12).join('\n  '));
  await page.close();
}
await browser.close();

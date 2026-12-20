import { chromium } from 'playwright-core';
const EXE = 'C:/Users/Administrator/AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe';
const browser = await chromium.launch({ headless: true, executablePath: EXE });
const dump = async (page,label) => {
  const rows = await page.evaluate(() => {
    const out=[]; const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT); let n;
    while(n=w.nextNode()){ const t=n.nodeValue; if(t.trim()) out.push([n.parentElement.tagName.toLowerCase()+'.'+String(n.parentElement.className).split(' ')[0], JSON.stringify(t)]); }
    return out;
  });
  console.log('\n===',label); console.log(rows.map(r=>r.join(' ')).join('\n'));
};
// home
{
  const ctx = await browser.newContext(); const p=await ctx.newPage(); p.setDefaultTimeout(4000);
  await p.goto('http://127.0.0.1:8123/shard-game/',{waitUntil:'load'}); await p.waitForTimeout(600);
  await p.getByText('Roadmap',{exact:true}).click().catch(()=>{}); await p.waitForTimeout(200);
  await dump(p,'HOME');
  await ctx.close();
}
// storybook
{
  const ctx = await browser.newContext(); const p=await ctx.newPage(); p.setDefaultTimeout(4000);
  await p.goto('http://127.0.0.1:8123/shard-game/storybook/',{waitUntil:'load'}); await p.waitForTimeout(600);
  await p.getByRole('button',{name:'Open Modal'}).click(); await p.waitForTimeout(300);
  await dump(p,'STORYBOOK');
  await ctx.close();
}
await browser.close();

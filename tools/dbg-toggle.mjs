import { chromium } from 'playwright-core';
import { richState, EXE } from './state.mjs';
const BASE='http://127.0.0.1:8124/shard-game';
const browser=await chromium.launch({headless:true,executablePath:EXE});
const ctx=await browser.newContext({viewport:{width:1280,height:800}});
await ctx.addInitScript((data)=>{for(const[k,v]of Object.entries(data))localStorage.setItem(k,v)}, richState());
const p=await ctx.newPage(); p.setDefaultTimeout(5000);
p.on('pageerror',e=>console.log('PAGEERR',e.message));
await p.goto(BASE+'/simulator/',{waitUntil:'load'}); await p.waitForTimeout(2000);
const openData=()=>p.locator('.currency-display__nav button').nth(1).click();
const closeModal=()=>p.locator('.modal-content .modal-close-button').last().click();
const scrollBottom=()=>p.evaluate(()=>{const m=[...document.querySelectorAll('.modal-content')].pop();const i=m&&m.querySelector('.modal-inner');if(i)i.scrollTop=i.scrollHeight;});
await openData(); await p.waitForTimeout(500); await scrollBottom();
await p.locator('.zh-lang-btn[data-zh-lang="en"]').click(); await p.waitForTimeout(500);
await closeModal(); await p.waitForTimeout(300);
await openData(); await p.waitForTimeout(500); await scrollBottom();
await p.locator('.zh-lang-btn[data-zh-lang="zh-CN"]').click(); await p.waitForTimeout(500);
const data=await p.evaluate(()=>({
  lang:document.documentElement.lang, ls:localStorage.getItem('shard_ui_language'),
  resetBtn: (()=>{const f=[...document.querySelectorAll('.modal-content .modal-field')].find(f=>/重置按钮/.test(f.textContent)); const b=f&&f.querySelector('button'); return b?[...b.childNodes].filter(n=>n.nodeType===3).map(n=>n.nodeValue):null;})(),
  txt: document.querySelector('.modal-content').innerText,
}));
console.log(JSON.stringify(data,null,2).slice(0,2200));
for (const tok of ['升级','数据','模拟器设置','隐藏重置按钮','删除当前模拟器','月球碎晶数','显示高度场','重置']) console.log(tok, data.txt.includes(tok));
await closeModal(); await p.waitForTimeout(400);
console.log('lang after close', await p.evaluate(()=>[document.documentElement.lang, localStorage.getItem('shard_ui_language')]));
await p.reload({waitUntil:'load'}); await p.waitForTimeout(2200);
console.log('after reload title', await p.title(), 'lang', await p.evaluate(()=>document.documentElement.lang));
console.log('after reload body', (await p.evaluate(()=>document.body.innerText.replace(/\s+/g,' ').trim())).slice(0,300));
await browser.close();

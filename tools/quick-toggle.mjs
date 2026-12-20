import { chromium } from 'playwright-core';
import { richState, EXE } from './state.mjs';
const BASE='http://127.0.0.1:8124/shard-game';
const browser=await chromium.launch({headless:true,executablePath:EXE});
const ctx=await browser.newContext({viewport:{width:1280,height:800}});
await ctx.addInitScript((data)=>{for(const[k,v]of Object.entries(data))localStorage.setItem(k,v)}, richState());
const p=await ctx.newPage(); p.setDefaultTimeout(5000);
p.on('pageerror',e=>console.log('PAGEERROR',e.message));
await p.goto(BASE+'/simulator/',{waitUntil:'load'}); await p.waitForTimeout(2000);
const txt=async()=>p.evaluate(()=>document.body.innerText.replace(/\s+/g,' ').trim());
console.log('ZH main:',(await txt()).slice(0,250));
await p.locator('button',{hasText:'数据'}).click(); await p.waitForTimeout(500);
await p.evaluate(()=>{const inner=document.querySelector('.modal-content .modal-inner'); inner.scrollTop=inner.scrollHeight;});
await p.screenshot({path:'verify/quick-data-bottom2.png'});
await p.locator('.zh-lang-btn[data-zh-lang="en"]').click(); await p.waitForTimeout(500);
console.log('EN after click, html lang:',await p.evaluate(()=>document.documentElement.lang),'title:',await p.title());
console.log('EN data:',(await txt()).slice(0,900));
await p.screenshot({path:'verify/quick-data-en.png'});
console.log('ls lang:',await p.evaluate(()=>localStorage.getItem('shard_ui_language')));
// switch back
await p.locator('.zh-lang-btn[data-zh-lang="zh-CN"]').click(); await p.waitForTimeout(500);
console.log('ZH back:',(await txt()).slice(0,500));
console.log('ls lang:',await p.evaluate(()=>localStorage.getItem('shard_ui_language')));
// close modal, verify HUD
await p.locator('.modal-content .modal-close-button').click(); await p.waitForTimeout(300);
console.log('ZH hud:',(await txt()).slice(0,200));
await p.screenshot({path:'verify/quick-sim2.png'});
await browser.close();

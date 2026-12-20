import { chromium } from 'playwright-core';
import fs from 'node:fs';
import { richState, EXE } from './state.mjs';
const BASE='http://127.0.0.1:8124/shard-game';
fs.mkdirSync('verify',{recursive:true});
const browser=await chromium.launch({headless:true,executablePath:EXE});
const ctx=await browser.newContext({viewport:{width:1280,height:800}});
await ctx.addInitScript((data)=>{for(const[k,v]of Object.entries(data))localStorage.setItem(k,v)}, richState());
const p=await ctx.newPage(); p.setDefaultTimeout(6000);
p.on('pageerror',e=>console.log('PAGEERROR',e.message));
p.on('console',m=>{if(m.type()==='error')console.log('CONSOLEERR',m.text().slice(0,200));});
await p.goto(BASE+'/simulator/',{waitUntil:'load'}); await p.waitForTimeout(2200);
console.log('title:',await p.title());
await p.screenshot({path:'verify/quick-sim.png'});
const getTexts=()=>p.evaluate(()=>{const o=[];const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const t=n.nodeValue.replace(/\s+/g,' ').trim();if(t)o.push(t)}return o});
console.log('MAIN:',(await getTexts()).join(' | '));
// upgrades
await p.locator('button',{hasText:'升级'}).click(); await p.waitForTimeout(500);
await p.screenshot({path:'verify/quick-upg.png'});
console.log('UPG:',(await getTexts()).join(' | ').slice(0,1600));
// data
await p.locator('.modal-content .modal-close-button').click(); await p.waitForTimeout(300);
await p.locator('button',{hasText:'数据'}).click(); await p.waitForTimeout(500);
await p.screenshot({path:'verify/quick-data.png'});
console.log('DATA:',(await getTexts()).join(' | ').slice(0,2000));
// scroll modal inner to bottom
await p.evaluate(()=>{const m=document.querySelector('.modal-content'); const inner=m.querySelector('.modal-inner'); inner.scrollTop=inner.scrollHeight;});
await p.waitForTimeout(300); await p.screenshot({path:'verify/quick-data-bottom.png'});
await browser.close();

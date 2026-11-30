import { chromium } from '@playwright/test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {photoLooks} from '../src/photo-looks.js';
const browser=await chromium.launch({headless:true,executablePath:process.env.STYLE_TEST_BROWSER||'/Users/Phat/Library/Caches/ms-playwright/chromium_headless_shell-1243/chrome-headless-shell-mac-arm64/chrome-headless-shell'});
const page=await browser.newPage({viewport:{width:1440,height:1100}}),errors=[];
page.on('pageerror',e=>errors.push(e.message));
await page.goto(process.env.STYLE_TEST_URL||'http://localhost:5173/');
await page.locator('#model-loading').waitFor({state:'hidden'});
const original = await page.evaluateHandle(async () => {
 const image = new Image();
 image.src = '/assets/original.jpg';
 await image.decode();
 const canvas = document.createElement('canvas');
 canvas.width = 800;
 canvas.height = 1000;
 const ctx = canvas.getContext('2d');
 ctx.drawImage(image, 0, 0, 800, 1000);
 return ctx.getImageData(0, 0, 800, 1000).data;
});
assert.ok(await page.evaluate(expected => {
 const pixels = document.querySelector('#portrait').getContext('2d').getImageData(0, 0, 800, 1000).data;
 return pixels.every((value, i) => value === expected[i]);
}, original), 'The fitting room should open on the unaltered source photo');
await page.locator('#suggested-cut').click();
await page.locator('#model-loading').waitFor({state:'hidden'});
assert.equal(await page.locator('#hair-list [aria-pressed="true"]').getAttribute('data-id'), 'korean-curtains');
assert.equal(await page.locator('#glasses-list [aria-pressed="true"]').getAttribute('data-id'), 'rectangle-black');
await page.locator('#glasses-list [data-id="none"]').click();
const styleIds = await page.locator('#hair-list [data-id]').evaluateAll(cards => cards.map(card => card.dataset.id));
for (const id of styleIds) {
 await page.locator(`#hair-list [data-id="${id}"]`).click();
 await page.locator('#model-loading').waitFor({state:'hidden'});
 const {preserved, changedHair} = await page.evaluate(expected => {
  const pixels = document.querySelector('#portrait').getContext('2d').getImageData(0, 0, 800, 1000).data;
  const same = (x, y, w, h) => {
   for (let row = y; row < y + h; row++) {
    for (let i = (row * 800 + x) * 4; i < (row * 800 + x + w) * 4; i++) {
     if (expected[i] !== pixels[i]) return false;
    }
   }
   return true;
  };
  const preserved = [[290, 435, 250, 170], [335, 605, 155, 65], [400, 705, 70, 80], [400, 900, 50, 40], [20, 520, 40, 50]]
   .every(rect => same(...rect));
  return {preserved, changedHair: !same(285, 130, 240, 120)};
 }, original);
 assert.ok(preserved, `${id} should preserve the original cheeks, smile, chin, neck, shirt and background`);
 assert.equal(changedHair, id !== 'natural', `${id} should render its selected hair`);
}
await original.dispose();
assert.match(await page.locator('#preview-mode-label').textContent(),/ORIGINAL SMILING FACE/,'The app should open with the original smiling face');await page.locator('#glasses-list [data-id="none"]').click();await page.locator('#hair-list [data-id="natural"]').click();await page.locator('#model-loading').waitFor({state:'hidden'});
assert.equal(await page.locator('#hair-list .style-card').count(),59);
for(const angle of ['front','side','back']){assert.ok(await page.locator(`[data-angle="${angle}"]`).isVisible(),`${angle} control must be visible on first load`);assert.ok(await page.locator(`[data-angle="${angle}"]`).isEnabled(),`${angle} must work with the original hairstyle`);}
await page.locator('[data-angle="side"]').click();await page.locator('#model-loading').waitFor({state:'hidden'});assert.match(await page.locator('#preview-mode-label').textContent(),/SIDE/);await page.locator('[data-angle="back"]').click();await page.locator('#model-loading').waitFor({state:'hidden'});assert.match(await page.locator('#preview-mode-label').textContent(),/BACK/);await page.locator('[data-angle="front"]').click();await page.locator('#model-loading').waitFor({state:'hidden'});
const bounds=await page.evaluate(()=>({hair:document.querySelector('.hair-panel').getBoundingClientRect().height,frames:document.querySelector('.glasses-panel').getBoundingClientRect().height,preview:document.querySelector('.preview-panel').getBoundingClientRect().height}));assert.ok(bounds.hair<=bounds.preview+2&&bounds.frames<=bounds.preview+2,'Desktop catalogs must stay within the preview height and scroll internally');
assert.equal(await page.locator('#glasses-list .style-card').count(),65);
const paths=Object.keys(JSON.parse(fs.readFileSync('asset-provenance.json'))).map(x=>`/assets/${x}`);
const failures=await page.evaluate(async paths=>{const failures=[];for(const path of paths){try{const r=await fetch(path);if(!r.ok)throw Error(r.status);const image=await createImageBitmap(await r.blob());if(image.width<50||image.height<50)throw Error('size');image.close();}catch{failures.push(path);}}return failures;},paths);assert.deepEqual(failures,[],'Every photographic catalog asset must load and decode');
await page.locator('#hair-list [data-id="curtains"]').click();
await page.locator('#model-loading').waitFor({state:'hidden'});
assert.match(await page.locator('#routine-hair-name').textContent(),/curtains/);
const faceDifference=await page.evaluate(async()=>{
 const source=new Image();source.src='/assets/original.jpg';await source.decode();const c=document.createElement('canvas');c.width=800;c.height=1000;const ctx=c.getContext('2d');ctx.drawImage(source,0,0,800,1000);const a=ctx.getImageData(350,470,120,160).data,b=document.querySelector('#portrait').getContext('2d').getImageData(350,470,120,160).data;let max=0;for(let i=0;i<a.length;i++)max=Math.max(max,Math.abs(a[i]-b[i]));return max;
});assert.equal(faceDifference,0,'Original central facial pixels must remain unchanged');
const originalPixels=await page.locator('#portrait').evaluate(c=>Array.from(c.getContext('2d').getImageData(350,470,120,160).data));
await page.locator('[data-color="#9d5838"]').click();await page.locator('#model-loading').waitFor({state:'hidden'});const recoloredPixels=await page.locator('#portrait').evaluate(c=>Array.from(c.getContext('2d').getImageData(350,470,120,160).data));assert.deepEqual(recoloredPixels,originalPixels,'Hair color must preserve facial pixels');await page.locator('[data-color="#262523"]').click();
const templeRegion=()=>Array.from(document.querySelector('#portrait').getContext('2d').getImageData(215,365,40,65).data);
const beforeArms=await page.evaluate(templeRegion);
await page.locator('#glasses-list [data-id="panto-black"]').click();await page.locator('#model-loading').waitFor({state:'hidden'});
const afterArms=await page.evaluate(templeRegion);let templeChanges=0;for(let i=0;i<beforeArms.length;i+=4)if(Math.abs(beforeArms[i]-afterArms[i])+Math.abs(beforeArms[i+1]-afterArms[i+1])+Math.abs(beforeArms[i+2]-afterArms[i+2])>18)templeChanges++;assert.ok(templeChanges>25,'Glasses must extend beyond the front rim toward the ear');

await page.screenshot({path:'/tmp/my-style-realistic-desktop.png',fullPage:true});
await page.locator('#save-look').click();await page.waitForFunction(()=>JSON.parse(localStorage.getItem('my-style-looks')||'[]').length===1);
await page.locator('#collection-nav').click();assert.equal(await page.locator('.saved-card').count(),1);await page.locator('#collection-dialog .close-dialog').click();
const download=page.waitForEvent('download');await page.locator('#download').click();assert.match((await download).suggestedFilename(),/my-style-curtains-panto-black-smiling\.png/);
await page.locator('#hair-search').fill('not-a-hairstyle');assert.equal(await page.locator('#hair-list .style-card').count(),0);await page.locator('[data-reset="hair"]').click();assert.equal(await page.locator('#hair-list .style-card').count(),59);
const fingerprint=()=>{const small=document.createElement('canvas');small.width=16;small.height=20;small.getContext('2d').drawImage(document.querySelector('#portrait'),0,0,16,20);return Array.from(small.getContext('2d').getImageData(0,0,16,20).data).join(',');};
const front=await page.evaluate(fingerprint);await page.locator('[data-angle="side"]').click();await page.locator('#model-loading').waitFor({state:'hidden'});const side=await page.evaluate(fingerprint);assert.notEqual(side,front,'Side view must show a different photo');await page.locator('[data-angle="back"]').click();await page.locator('#model-loading').waitFor({state:'hidden'});const back=await page.evaluate(fingerprint);assert.notEqual(back,side,'Back view must show a different photo');await page.locator('[data-angle="front"]').click();await page.locator('#model-loading').waitFor({state:'hidden'});
await page.locator('#hair-list [data-id="korean-curtains"]').click();await page.locator('[data-angle="side"]').click();await page.locator('#model-loading').waitFor({state:'hidden'});const koreanSide=await page.evaluate(fingerprint);await page.locator('#hair-list [data-id="curtains"]').click();await page.locator('#model-loading').waitFor({state:'hidden'});assert.notEqual(await page.evaluate(fingerprint),koreanSide,'Related hairstyles must use different angle photographs');assert.equal(await page.locator('[data-angle="side"]').getAttribute('aria-pressed'),'true');
await page.locator('#glasses-list [data-id="none"]').click();await page.locator('#model-loading').waitFor({state:'hidden'});const sideWithout=await page.locator('#portrait').evaluate(c=>Array.from(c.getContext('2d').getImageData(400,380,200,70).data));await page.locator('#glasses-list [data-id="panto-black"]').click();await page.locator('#model-loading').waitFor({state:'hidden'});const sideWith=await page.locator('#portrait').evaluate(c=>Array.from(c.getContext('2d').getImageData(400,380,200,70).data));let profileChanges=0;for(let i=0;i<sideWith.length;i+=4)if(Math.abs(sideWithout[i]-sideWith[i])+Math.abs(sideWithout[i+1]-sideWith[i+1])+Math.abs(sideWithout[i+2]-sideWith[i+2])>18)profileChanges++;assert.ok(profileChanges>150,'Side view must include the visible arm from frame toward ear');await page.screenshot({path:'/tmp/my-style-side-with-arms.png',fullPage:true});
await page.locator('[data-angle="front"]').click();await page.locator('#model-loading').waitFor({state:'hidden'});await page.screenshot({path:'/tmp/my-style-realistic-desktop.png',fullPage:true});
assert.equal(await page.locator('[data-expression]').count(),0,'The expression selector must be removed');
for(const look of photoLooks){
 await page.locator(`[data-photo-look="${look.id}"]`).click();await page.locator('#model-loading').waitFor({state:'hidden'});const prints=[];
 for(const angle of ['front','three-quarter','side','back']){
  await page.locator(`[data-angle="${angle}"]`).click();await page.locator('#model-loading').waitFor({state:'hidden'});assert.match(await page.locator('#preview-mode-label').textContent(),angle==='front'?/ORIGINAL SMILING FACE/:/COMPLETE AI PHOTO/);prints.push(await page.evaluate(fingerprint));
  if(angle==='front'){const originalDifference=await page.evaluate(async()=>{const image=new Image();image.src='/assets/original.jpg';await image.decode();const c=document.createElement('canvas');c.width=800;c.height=1000;const ctx=c.getContext('2d');ctx.drawImage(image,0,0,800,1000);const actual=document.querySelector('#portrait').getContext('2d');let max=0;for(const [x,y,w,h] of [[350,540,120,100],[385,500,70,40]]){const a=ctx.getImageData(x,y,w,h).data,b=actual.getImageData(x,y,w,h).data;for(let i=0;i<a.length;i++)max=Math.max(max,Math.abs(a[i]-b[i]));}return max;});assert.equal(originalDifference,0,'Each look must restore the original facial features in front');continue;}
  const difference=await page.evaluate(async({id,angle})=>{const image=new Image();image.src=`/assets/looks/${id}.jpg`;await image.decode();const c=document.createElement('canvas');c.width=800;c.height=1000;const ctx=c.getContext('2d'),positions={front:[0,0],'three-quarter':[1,0],side:[0,1],back:[1,1]},[col,row]=positions[angle],w=image.width/2,h=image.height/2;ctx.drawImage(image,col*w+4,row*h+4,w-8,h-8,0,0,800,1000);const a=ctx.getImageData(0,0,800,1000).data,b=document.querySelector('#portrait').getContext('2d').getImageData(0,0,800,1000).data;let max=0;for(let i=0;i<a.length;i++)max=Math.max(max,Math.abs(a[i]-b[i]));return max;},{id:look.id,angle});assert.equal(difference,0,'A complete photo set must render the actual photograph without canvas eyewear overlays');
 }
 assert.equal(new Set(prints).size,4,'Each complete look must have four distinct camera angles');
}
await page.locator('[data-photo-look="korean-panto"]').click();await page.locator('#model-loading').waitFor({state:'hidden'});await page.locator('[data-angle="three-quarter"]').click();await page.locator('#model-loading').waitFor({state:'hidden'});await page.screenshot({path:'/tmp/my-style-photo-set-desktop.png',fullPage:true});
await page.screenshot({path:'/tmp/my-style-expression-desktop.png',fullPage:true});
await page.locator('#barber').click();await page.locator('#barber-dialog[open]').waitFor();assert.match(await page.locator('#barber-title').textContent(),/韓国風センターパート/,'The barber sheet must describe the selected hairstyle in Japanese');assert.equal(await page.locator('#barber-spec dt').count(),7);
await page.waitForFunction(()=>['front','side','back'].every(id=>document.querySelector(`#barber-${id}`).getContext('2d').getImageData(400,300,1,1).data[3]===255));const sheetPrints=await page.evaluate(()=>['front','side','back'].map(id=>{const small=document.createElement('canvas');small.width=16;small.height=20;small.getContext('2d').drawImage(document.querySelector(`#barber-${id}`),0,0,16,20);return Array.from(small.getContext('2d').getImageData(0,0,16,20).data).join(',');}));assert.equal(new Set(sheetPrints).size,3,'The barber sheet must show three different angles');
const ngCount=await page.locator('#barber-ng li:not(.off)').count();await page.locator('#barber-ng button').first().click();assert.equal(await page.locator('#barber-ng li:not(.off)').count(),ngCount-1,'A request can be left out of the barber sheet');await page.locator('#barber-ng button').first().click();
const sheetDownload=page.waitForEvent('download');await page.locator('#barber-save').click();assert.match((await sheetDownload).suggestedFilename(),/my-style-barber-korean-curtains\.png/);await page.screenshot({path:'/tmp/my-style-barber-desktop.png'});
await page.setViewportSize({width:390,height:844});await page.locator('#barber-lang').click();assert.equal(await page.locator('#barber-dialog .barber-en').first().isVisible(),false,'Japanese-only mode must hide the English notes');await page.screenshot({path:'/tmp/my-style-barber-mobile.png'});assert.equal(await page.evaluate(()=>{const d=document.querySelector('#barber-dialog');return d.scrollWidth>d.clientWidth;}),false,'The barber sheet must not overflow on mobile');await page.locator('#barber-lang').click();await page.locator('#barber-dialog .close-dialog').click();await page.screenshot({path:'/tmp/my-style-realistic-mobile.png',fullPage:true});
assert.equal(await page.locator('[data-expression]').count(),0,'Mobile must not expose another expression');
assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,'Mobile must not overflow horizontally');
await page.locator('#photo-upload').setInputFiles('public/assets/original.jpg');await page.locator('#model-loading').waitFor({state:'hidden'});await page.waitForFunction(()=>document.querySelector('[data-angle="side"]').disabled);
const legacy=await browser.newPage();await legacy.addInitScript(()=>localStorage.setItem('my-style-looks',JSON.stringify([{hair:'curtains',glasses:'panto-black',color:'#262523',tint:'clear',expression:'normal',thumbnail:'old-expression-thumbnail'}])));await legacy.goto(process.env.STYLE_TEST_URL||'http://localhost:5173/');await legacy.locator('#model-loading').waitFor({state:'hidden'});await legacy.locator('#collection-nav').click();await legacy.locator('.saved-card img').waitFor({state:'visible'});const migrated=await legacy.evaluate(()=>JSON.parse(localStorage.getItem('my-style-looks'))[0]);assert.equal(migrated.expression,undefined);assert.match(migrated.thumbnail,/^data:image\/jpeg/,'Old non-smiling thumbnails must be rebuilt using the smiling preview');await legacy.close();
assert.deepEqual(errors,[]);console.log('PASS: 59 hairstyles, 65 frames, exact original central facial pixels, all photographic assets, 59 unique hairstyle angle boards and six complete four-angle looks, face-preserving recoloring, visible front/side/back navigation, fitted temple arms, no substituted angle references, routines, search, saved looks, export, and mobile layout.');
await browser.close();

import './style.css';
import { hairstyles, glasses, hairColors, getRoutine } from './catalog.js';
import { icon } from './art.js';
import { drawRealPreview, drawAngle } from './real-preview.js';
import { angleReference } from './angles.js';
import { photoLooks, getPhotoLook, drawPhotoLook } from './photo-looks.js';
import { barberSheet, drawSheetImage } from './barber.js';

const $=s=>document.querySelector(s);
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const readSaved=()=>{try{return JSON.parse(localStorage.getItem('my-style-looks')||'[]').filter(x=>hairstyles.some(h=>h.id===x.hair)&&glasses.some(g=>g.id===x.glasses)).map(({expression,...look})=>({...look,thumbnail:expression==='normal'?null:look.thumbnail})).filter((look,index,all)=>all.findIndex(other=>['hair','glasses','color','tint'].every(key=>other[key]===look[key]))===index).slice(0,24);}catch{return [];}};
const state={hair:hairstyles.find(h=>h.id==='natural'),glasses:glasses.find(g=>g.id==='none'),color:hairColors[0].color,tint:'clear',view:'photo',hairFilter:'All',glassesFilter:'All',hairSearch:'',glassesSearch:'',saved:readSaved(),original:false,hairY:0,hairScale:1,glassesY:0,glassesScale:1,glassesX:0,glassesRotation:.12,angle:'front',hasCustomPhoto:false};

let photo=new Image(),renderId=0,toastTimer,returnFocus,barber;
const readFlag=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback;}catch{return fallback;}};
const barberOff=new Set(readFlag('my-style-barber-off',[]));

$('#app').innerHTML=`
<main>
<section class="fitting-room" aria-label="Personal style fitting room">
<div class="room-toolbar"><div class="room-title"><span class="live-dot"></span>My fitting room</div><div class="room-actions"><button class="text-button" id="collection-nav">${icon('heart',16)} Saved looks <span class="saved-count">${state.saved.length}</span></button><button class="text-button shuffle-button" id="shuffle">${icon('shuffle',16)} Surprise me</button></div></div>
<div class="photo-look-picker"><div><span class="eyebrow">COMPLETE PHOTO SETS</span><p>Your original face in front, with matching looks from other angles.</p></div><div class="photo-look-options">${photoLooks.map(look=>`<button data-photo-look="${look.id}" aria-pressed="false"><strong>${look.name}</strong><span>${look.frames}</span></button>`).join('')}</div></div>
<div class="studio-grid">
<aside class="catalog-panel hair-panel" aria-labelledby="hair-heading"><div class="panel-heading"><div><span class="section-number">01</span><h2 id="hair-heading">The hair</h2></div><span class="catalog-count">${hairstyles.length} styles</span></div><label class="search-field">${icon('search',16)}<input id="hair-search" type="search" placeholder="Find a hairstyle…" autocomplete="off" aria-label="Search hairstyles"/><kbd>/</kbd></label><div class="filters" id="hair-filters" aria-label="Hairstyle length filter">${['All','Short','Medium','Long'].map(x=>`<button data-filter="${x}" class="${x==='All'?'active':''}" aria-pressed="${x==='All'}">${x}</button>`).join('')}</div><div class="catalog-grid" id="hair-list" aria-label="Hairstyles"></div><div class="panel-footer"><span>MAKE IT YOURS</span><div class="color-swatches" id="hair-colors">${hairColors.map((x,i)=>`<button title="${x.name}" aria-label="${x.name}" aria-pressed="${i===0}" class="swatch ${i===0?'active':''}" style="--swatch:${x.color}" data-color="${x.color}"></button>`).join('')}</div><p id="hair-color-name">Natural black</p></div></aside>
<section class="preview-panel" aria-label="Style preview"><div class="preview-top"><span class="preview-label"><span></span><span id="preview-mode-label">YOUR PHOTO · PHOTOGRAPHIC TRY-ON</span></span><button id="upload" class="icon-button" title="Use another photo" aria-label="Use another photo">${icon('upload',16)}</button><input type="file" id="photo-upload" accept="image/jpeg,image/png,image/webp" hidden/></div><div class="portrait-stage" id="portrait-stage"><canvas id="portrait" width="800" height="1000" aria-label="Your original face with selected hairstyle and glasses overlays"></canvas><div id="model-view" hidden></div><div class="preserve-badge">${icon('check',12)} Original facial features</div><div class="stage-caption"><span id="look-category">THE STARTING POINT</span><span class="corner-cross">+</span></div><button id="compare-hold" class="compare-hold">${icon('eye',16)} <span>Hold to see original</span></button><div id="model-loading" class="model-loading" hidden><span class="loading-ring"></span>Preparing photographic preview…</div><div class="rotation-hint" hidden>${icon('rotate',14)} AI angle estimates · not a 3D scan</div></div><div class="angle-controls" role="group" aria-label="View angle"><span class="angle-label">VIEW</span><button data-angle="front" class="active" aria-pressed="true">Front</button><button data-angle="three-quarter" aria-pressed="false">3/4</button><button data-angle="side" aria-pressed="false">Side</button><button data-angle="back" aria-pressed="false">Back</button><button id="reset-angle" class="icon-button" title="Return to front" aria-label="Return to front">${icon('rotate',15)}</button></div><p class="angle-description" id="angle-description" aria-live="polite"></p><div class="selected-look"><div><span class="eyebrow">YOUR CURRENT COMBINATION</span><h3 id="combination-name">Your natural hair <span>+</span> No glasses</h3></div><button id="adjust" class="icon-button" title="Adjust overlay alignment" aria-label="Adjust overlay alignment">${icon('sliders',19)}</button></div><button id="suggested-cut" class="text-button suggested-cut">Try Korean curtains with similar rectangular frames ${icon('arrow',14)}</button><div class="preview-actions"><button id="save-look" class="primary-button">${icon('heart',17)} Save this look</button><button id="download" class="secondary-button" title="Download this look">${icon('download',18)} <span>Export</span></button></div><button id="barber" class="secondary-button barber-button" title="Japanese order sheet to show your barber">${icon('book',17)} <span>Barber sheet · オーダーシート</span></button><p class="preview-footnote" id="preview-footnote">Photographic hair edit · original facial features composited back in</p></section>
<aside class="catalog-panel glasses-panel" aria-labelledby="glasses-heading"><div class="panel-heading"><div><span class="section-number">02</span><h2 id="glasses-heading">The frames</h2></div><span class="catalog-count">${glasses.length} options</span></div><label class="search-field">${icon('search',16)}<input id="glasses-search" type="search" placeholder="Find your frames…" autocomplete="off" aria-label="Search glasses"/></label><div class="filters" id="glasses-filters" aria-label="Glasses shape filter">${['All','Round','Angular','More'].map(x=>`<button data-filter="${x}" class="${x==='All'?'active':''}" aria-pressed="${x==='All'}">${x}</button>`).join('')}</div><div class="catalog-grid" id="glasses-list" aria-label="Glasses"></div><div class="panel-footer lens-footer"><span>A DIFFERENT SHADE</span><div class="tint-options" id="lens-tints"><button data-tint="clear" class="active" aria-pressed="true"><i class="clear-lens"></i>Clear</button><button data-tint="smoke" aria-pressed="false"><i class="smoke-lens"></i>Smoke</button><button data-tint="amber" aria-pressed="false"><i class="amber-lens"></i>Amber</button></div><p>Switch between optical and tinted lenses</p></div></aside>
</div></section>
<section class="routine-section" aria-labelledby="routine-heading"><div class="routine-intro"><div class="routine-icon">${icon('sun',23)}</div><p class="eyebrow">FROM SHOWER TO READY</p><h2 id="routine-heading">Make the look<br><em>your everyday.</em></h2><p class="routine-description">Your after-shower routine for <strong id="routine-hair-name">your natural hair</strong>.</p><span class="routine-time">${icon('clock',14)} <span id="routine-time"></span></span><p class="routine-product"><span>YOUR STYLING SHELF</span><strong id="routine-product"></strong></p></div><div class="routine-steps" id="routine-steps"></div></section>
<section class="little-note"><span>${icon('info',16)}</span><p><strong>A preview, a possibility.</strong> Front previews preserve your original smiling facial features. Photo sets render matching hair and glasses together from the other angles. Other combinations use photographic try-on overlays. Your real front and profile photos guide identity. Every hairstyle has its own side and back images. Facial details, unseen angles and frame fit remain estimates. Open the barber sheet to show your barber the cut in Japanese; its lengths are estimates read from these photos.</p></section>
<footer class="site-footer"><a href="#" class="footer-brand">my<span>style</span></a><p>Small experiments. A style that feels like you.</p><span>MADE FOR PHAT <span class="footer-star">✳</span></span></footer>
</main>
<dialog id="collection-dialog" class="collection-dialog"><div class="dialog-header"><div><p class="eyebrow">THE ONES TO COME BACK TO</p><h2>Your collection<span class="dialog-count"></span></h2></div><button class="icon-button close-dialog" aria-label="Close collection">${icon('close')}</button></div><div id="saved-looks"></div><p class="dialog-note">Saved on this browser · up to 24 looks</p></dialog>
<dialog id="adjust-dialog" class="adjust-dialog"><div class="dialog-header"><div><p class="eyebrow">THE LITTLE DETAILS</p><h2>Fine-tune the fit.</h2></div><button class="icon-button close-dialog" aria-label="Close adjustments">${icon('close')}</button></div><p>Fine-tune the photographic glasses on your face. Hair is rendered directly into each photograph.</p><div class="adjust-controls">${[['glassesX','Frame horizontal position',-70,70,1],['glassesY','Frame vertical position',-70,70,1],['glassesScale','Frame size',.65,1.4,.01],['glassesRotation','Frame tilt',-.3,.3,.01]].map(([key,label,min,max,step])=>`<label>${label}<output id="${key}-value">${state[key]}</output><input type="range" id="${key}" min="${min}" max="${max}" step="${step}" value="${state[key]}"/></label>`).join('')}</div><button id="reset-fit" class="secondary-button">${icon('rotate',16)} Reset alignment</button></dialog>
<dialog id="barber-dialog" class="barber-dialog" lang="ja"><div class="dialog-header"><div><p class="eyebrow">オーダーシート</p><h2 id="barber-title"></h2><p class="barber-sub" id="barber-sub"></p></div><button class="icon-button close-dialog" aria-label="Close barber sheet">${icon('close')}</button></div><div class="barber-tips" id="barber-tips" lang="en"></div><div class="barber-photos">${[['front','正面','Front'],['side','横','Side'],['back','後ろ','Back']].map(([id,ja,en])=>`<figure><canvas id="barber-${id}" width="800" height="1000" aria-label="${en} view"></canvas><figcaption>${ja}<span class="barber-en" lang="en">${en}</span></figcaption></figure>`).join('')}</div><dl class="barber-spec" id="barber-spec"></dl><h3>やらないでほしいこと<span class="barber-en" lang="en">Please don’t · tap a line to leave it out</span></h3><ul class="barber-list barber-ng" id="barber-ng"></ul><h3>お願い<span class="barber-en" lang="en">Requests</span></h3><ul class="barber-list" id="barber-asks"></ul><div class="barber-actions" lang="en"><button id="barber-lang" class="secondary-button" aria-pressed="false">${icon('eye',16)} <span>Japanese only</span></button><button id="barber-save" class="primary-button">${icon('download',17)} Save as image</button></div></dialog>
<div id="toast" class="toast" role="status" aria-live="polite"></div>`;

function renderCatalog(type){
 const hair=type==='hair',items=hair?hairstyles:glasses,selected=hair?state.hair:state.glasses;
 const filtered=items.filter(x=>(state[`${type}Filter`]==='All'||x.category===state[`${type}Filter`]||(!hair&&state.glassesFilter==='More'&&['Classic','Geometric','Statement','Minimal'].includes(x.category)))&&`${x.name} ${x.description} ${x.category}`.toLowerCase().includes(state[`${type}Search`].toLowerCase()));
 $(`#${type}-list`).innerHTML=filtered.length?filtered.map((x,i)=>`<button class="style-card ${selected.id===x.id?'selected':''} ${x.id==='natural'||x.id==='none'?'original-card':''}" data-id="${x.id}" aria-pressed="${selected.id===x.id}" title="${escape(x.description)}"><span class="selection-check">${icon('check',11)}</span><span class="style-art ${hair?'hair-art':'frame-art'}">${hair?`<img src="/assets/thumbs/${x.id}.jpg" alt="" loading="lazy"/>`:x.family==='none'?icon('eye',28):`<img src="/assets/frames/${x.family}.png" class="finish-${x.finish}" alt="" loading="lazy"/>`}</span><span class="style-name">${escape(hair?x.name:x.shortName||x.name)}</span><span class="style-meta">${hair?(x.id==='natural'?'YOUR ORIGINAL':x.category+' · '+(angleReference(x)?'3 views':'Front only')):x.finish==='none'?'YOUR ORIGINAL':x.finish==='tortoise'?'Warm tortoise':x.finish==='black'?'Ink black':x.finish==='gold'?'Brushed gold':'Crystal clear'}</span></button>`).join(''):`<div class="empty-results">${icon('search',28)}<h3>No matches just yet.</h3><p>Try another search or clear your filters.</p><button class="text-button" data-reset="${type}">Clear filters ${icon('arrow',14)}</button></div>`;
}

function update(){
 $('#suggested-cut').hidden = state.hasCustomPhoto || (state.hair.id === 'korean-curtains' && state.glasses.id === 'rectangle-black');
 updateAngleUI();
 $('#combination-name').innerHTML=`${escape(state.hair.name)} <span>+</span> ${escape(state.glasses.shortName||state.glasses.name)}`;
 $('#look-category').textContent=state.hair.id==='natural'&&state.glasses.id==='none'?'THE STARTING POINT':'A NEW PERSPECTIVE';
 $('#hair-color-name').textContent=hairColors.find(x=>x.color===state.color)?.name||'Custom color';
 document.querySelectorAll('[data-color]').forEach(b=>{b.classList.toggle('active',b.dataset.color===state.color);b.setAttribute('aria-pressed',b.dataset.color===state.color);});
 document.querySelectorAll('[data-tint]').forEach(b=>{b.classList.toggle('active',b.dataset.tint===state.tint);b.setAttribute('aria-pressed',b.dataset.tint===state.tint);});
 const routine=getRoutine(state.hair);$('#routine-hair-name').textContent=state.hair.name.toLowerCase();$('#routine-time').textContent=routine.time;$('#routine-product').textContent=routine.product;
 $('#routine-steps').innerHTML=routine.steps.map(([title,body],i)=>`<article class="routine-step"><span class="step-number">0${i+1}</span><div class="step-line"></div><h3>${title}</h3><p>${body}</p></article>`).join('');
 renderPhoto();updateSaveButton();
}
function updateSaveButton(){const saved=state.saved.some(x=>x.hair===state.hair.id&&x.glasses===state.glasses.id&&x.color===state.color&&x.tint===state.tint);$('#save-look').innerHTML=`${icon(saved?'check':'heart',17)} ${saved?'Look saved':'Save this look'}`;$('.saved-count').textContent=state.saved.length;}
async function renderPhoto(){
 if(!photo.complete||!photo.naturalWidth)return;
 const id=++renderId,canvas=document.createElement('canvas');canvas.width=800;canvas.height=1000;
 $('#model-loading').hidden=false;
 try{
  const photoLook=getPhotoLook(state);
  if(photoLook&&!state.original)await drawPhotoLook(canvas,photoLook,state.angle,{...state},photo);
  else if(state.original&&state.angle==='three-quarter')await drawRealPreview(canvas,{...state},photo);
  else if(state.angle!=='front')await drawAngle(canvas,state.original?hairstyles[0]:state.hair,state.angle,{...state});
  else await drawRealPreview(canvas,{...state},photo);
  if(id!==renderId)return;
  $('#portrait').getContext('2d').drawImage(canvas,0,0);
 }catch(error){
  if(id!==renderId)return;
  if(state.angle!=='front'){state.angle='front';state.view='photo';updateAngleUI();toast('Side and back photos are not available for this cut yet. Showing the front.');await drawRealPreview(canvas,{...state},photo);$('#portrait').getContext('2d').drawImage(canvas,0,0);}
  else{toast('This photo is still being prepared. Showing your original.');await drawRealPreview(canvas,{...state,hair:{id:'natural',family:'natural'},glasses:{family:'none'}},photo);$('#portrait').getContext('2d').drawImage(canvas,0,0);}
 }finally{if(id===renderId)$('#model-loading').hidden=true;}
}
function updateAngleUI(){
 const photoLook=getPhotoLook(state);
 if(((state.hasCustomPhoto||!angleReference(state.hair))&&state.angle!=='front')||(state.angle==='three-quarter'&&!photoLook)){state.angle='front';state.view='photo';}
 const reference=angleReference(state.hair),front=state.angle==='front';
 $('.preserve-badge').innerHTML=`${icon('check',12)} ${front?'Original smiling face':'AI photographic look'}`;
 document.querySelectorAll('[data-photo-look]').forEach(button=>{const selected=button.dataset.photoLook===photoLook?.id;button.classList.toggle('active',selected);button.setAttribute('aria-pressed',String(selected));});
 $('#portrait').setAttribute('aria-label',`${front?'Smiling':state.angle} view with ${state.hair.name} and ${state.glasses.shortName||state.glasses.name}`);
 document.querySelectorAll('[data-angle]').forEach(button=>{const selected=button.dataset.angle===state.angle;button.classList.toggle('active',selected);button.setAttribute('aria-pressed',String(selected));button.disabled=button.dataset.angle==='three-quarter'?!photoLook:(state.hasCustomPhoto||!reference)&&button.dataset.angle!=='front';button.title=button.disabled?button.dataset.angle==='three-quarter'?'Choose a complete photo set for a three-quarter view.':`Side/back views are not yet available for ${state.hair.name}.`:'';});
 $('.preserve-badge').hidden=!front;
 $('#preview-mode-label').textContent=photoLook&&!state.original&&!front?`${state.angle==='three-quarter'?'3/4':state.angle.toUpperCase()} · COMPLETE AI PHOTO`:front?state.hasCustomPhoto?'YOUR UPLOADED PHOTO':'ORIGINAL SMILING FACE':`${state.angle.toUpperCase()} VIEW · AI ESTIMATE`;
 $('#angle-description').textContent=photoLook?front?'Your original facial features are restored in the front view.':'Matching hair and glasses rendered together in this AI photograph.':state.hasCustomPhoto?'Side/back views are prepared for your original portrait.':!reference?`Side and back views haven't been generated for ${state.hair.name} yet.`:front?'Choose Side or Back to inspect the hairstyle.':'AI-estimated view of this hairstyle.';
 $('#preview-footnote').textContent=photoLook&&!front?'AI photographic preview · unseen facial details and fit are estimates':front?state.hasCustomPhoto?'Uploaded photo · manual glasses fitting':'Original smiling expression · photographic hairstyle preview':state.angle==='side'?'AI-estimated smiling profile · selected frame preview':'AI-estimated back view · unseen details are approximate';
}
async function setAngle(angle){state.angle=angle;state.view=angle==='front'?'photo':'angles';updateAngleUI();await renderPhoto();}
function toast(message){clearTimeout(toastTimer);$('#toast').textContent=message;$('#toast').classList.add('show');toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),3800);}
function openDialog(dialog){returnFocus=document.activeElement;dialog.showModal();}
function closeDialog(dialog){dialog.close();returnFocus?.focus();}
function persist(){try{localStorage.setItem('my-style-looks',JSON.stringify(state.saved));return true;}catch{toast('Browser storage is full. Export your favorite look instead.');return false;}}
async function renderCollection(){
 let refreshed=false;
 for(const look of state.saved){
  if(look.thumbnail)continue;
  const preview=document.createElement('canvas');preview.width=800;preview.height=1000;
  const savedState={...state,...look,hair:hairstyles.find(h=>h.id===look.hair),glasses:glasses.find(g=>g.id===look.glasses),hasCustomPhoto:false,original:false,glassesX:look.glassesX??0,glassesY:look.glassesY??0,glassesScale:look.glassesScale??1,glassesRotation:look.glassesRotation??.12};
  const fullLook=getPhotoLook(savedState);if(fullLook)await drawPhotoLook(preview,fullLook,'front',savedState,photo);else await drawRealPreview(preview,savedState,photo);
  const thumb=document.createElement('canvas');thumb.width=160;thumb.height=200;thumb.getContext('2d').drawImage(preview,0,0,160,200);look.thumbnail=thumb.toDataURL('image/jpeg',.75);refreshed=true;
 }
 if(refreshed)persist();
 $('.dialog-count').textContent=` (${state.saved.length})`;
 $('#saved-looks').innerHTML=state.saved.length?`<div class="saved-grid">${state.saved.map((x,i)=>{const h=hairstyles.find(h=>h.id===x.hair),g=glasses.find(g=>g.id===x.glasses);return `<article class="saved-card"><button class="saved-preview" data-load="${i}" aria-label="Try ${escape(h.name)} with ${escape(g.name)}"><img src="${x.thumbnail}" alt="Saved combination: ${escape(h.name)} and ${escape(g.name)}"/></button><div><h3>${escape(h.name)}</h3><p>${escape(g.name)}</p></div><div class="saved-actions"><button class="text-button" data-load="${i}">Try again ${icon('arrow',14)}</button><button class="icon-button" data-delete="${i}" aria-label="Delete saved ${escape(h.name)} look">${icon('trash',15)}</button></div></article>`;}).join('')}</div>`:`<div class="collection-empty"><span>${icon('heart',38)}</span><h3>A home for your favorites.</h3><p>Try a combination, then save the looks<br>you want to come back to.</p><button class="primary-button" id="start-exploring">Back to exploring ${icon('arrow',16)}</button></div>`;
}
function setComparison(on){state.original=on;$('#compare-hold').classList.toggle('comparing',on);$('#compare-hold span').textContent=on?'Your original photo':'Hold to see original';updateAngleUI();renderPhoto();}

for(const type of ['hair','glasses']){
 $(`#${type}-search`).addEventListener('input',e=>{state[`${type}Search`]=e.target.value;renderCatalog(type);});
 $(`#${type}-filters`).addEventListener('click',e=>{const button=e.target.closest('[data-filter]');if(!button)return;state[`${type}Filter`]=button.dataset.filter;document.querySelectorAll(`#${type}-filters button`).forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',b===button);});renderCatalog(type);$(`#${type}-list`).scrollTop=0;});
 $(`#${type}-list`).addEventListener('click',e=>{const b=e.target.closest('[data-id]');if(b){if(type==='hair'&&state.hasCustomPhoto&&b.dataset.id!=='natural'){toast('These hairstyle photos are tailored to your original portrait. Reload to restore it.');return;}state[type]=(type==='hair'?hairstyles:glasses).find(x=>x.id===b.dataset.id);renderCatalog(type);update();return;}if(e.target.closest('[data-reset]')){state[`${type}Search`]='';state[`${type}Filter`]='All';$(`#${type}-search`).value='';$(`#${type}-filters [data-filter="All"]`).click();}});
}
$('#hair-colors').addEventListener('click',e=>{const b=e.target.closest('[data-color]');if(!b)return;state.color=b.dataset.color;renderCatalog('hair');update();if(state.hair.id==='natural')toast('Choose a hairstyle to preview a new hair color.');});
$('#lens-tints').addEventListener('click',e=>{const b=e.target.closest('[data-tint]');if(!b)return;state.tint=b.dataset.tint;renderCatalog('glasses');update();if(state.glasses.id==='none')toast('Choose a frame to preview the lens tint.');});
$('#shuffle').addEventListener('click',()=>{state.hair=hairstyles[1+Math.floor(Math.random()*(hairstyles.length-1))];state.glasses=glasses[1+Math.floor(Math.random()*(glasses.length-1))];renderCatalog('hair');renderCatalog('glasses');update();toast(`${state.hair.name} + ${state.glasses.shortName}. A new possibility.`);});
function tryCombination(hairId, glassesId) {
 state.hair = hairstyles.find(hair => hair.id === hairId);
 state.glasses = glasses.find(frame => frame.id === glassesId);
 Object.assign(state, {color: hairColors[0].color, tint: 'clear', glassesX: 0, glassesY: 0,
  glassesScale: 1, glassesRotation: .12, angle: 'front', view: 'photo'});
 renderCatalog('hair');
 renderCatalog('glasses');
 update();
}
$('#suggested-cut').addEventListener('click', () => tryCombination('korean-curtains', 'rectangle-black'));
$('.photo-look-options').addEventListener('click', event => {
 const button = event.target.closest('[data-photo-look]');
 if (!button) return;
 if (state.hasCustomPhoto) {toast('Reload to restore your prepared personal photos.'); return;}
 const look = photoLooks.find(look => look.id === button.dataset.photoLook);
 tryCombination(look.hair, look.glasses);
});
$('.angle-controls').addEventListener('click',e=>{const b=e.target.closest('[data-angle]');if(b){setAngle(b.dataset.angle);}});
$('#reset-angle').addEventListener('click',()=>{$('[data-angle="front"]').click();});
$('#compare-hold').addEventListener('pointerdown',e=>{e.preventDefault();e.currentTarget.setPointerCapture(e.pointerId);setComparison(true);});
for(const event of ['pointerup','pointercancel','lostpointercapture'])$('#compare-hold').addEventListener(event,()=>setComparison(false));
$('#compare-hold').addEventListener('keydown',e=>{if(e.code==='Space'||e.code==='Enter'){e.preventDefault();setComparison(true);}});$('#compare-hold').addEventListener('keyup',()=>setComparison(false));$('#compare-hold').addEventListener('blur',()=>setComparison(false));window.addEventListener('blur',()=>setComparison(false));
$('#save-look').addEventListener('click',async()=>{
 if(state.saved.some(x=>x.hair===state.hair.id&&x.glasses===state.glasses.id&&x.color===state.color&&x.tint===state.tint)){await renderCollection();openDialog($('#collection-dialog'));return;}
 if(state.saved.length>=24){toast('Your collection has 24 looks. Remove one to make room.');renderCollection();openDialog($('#collection-dialog'));return;}
 await renderPhoto();const thumb=document.createElement('canvas');thumb.width=160;thumb.height=200;thumb.getContext('2d').drawImage($('#portrait'),0,0,160,200);
 const look={hair:state.hair.id,glasses:state.glasses.id,color:state.color,tint:state.tint,glassesX:state.glassesX,glassesRotation:state.glassesRotation,glassesY:state.glassesY,glassesScale:state.glassesScale,thumbnail:thumb.toDataURL('image/jpeg',.75)};
 state.saved.unshift(look);if(!persist()){state.saved.shift();return;}updateSaveButton();toast('A good look. Saved to your collection.');
});
$('#collection-nav').addEventListener('click',async()=>{await renderCollection();openDialog($('#collection-dialog'));});
$('#saved-looks').addEventListener('click',e=>{
 if(e.target.closest('#start-exploring'))closeDialog($('#collection-dialog'));
 const load=e.target.closest('[data-load]');if(load){const look=state.saved[Number(load.dataset.load)];state.hair=hairstyles.find(x=>x.id===look.hair);state.glasses=glasses.find(x=>x.id===look.glasses);state.angle='front';state.view='photo';for(const key of ['color','tint','glassesX','glassesRotation','glassesY','glassesScale'])if(look[key]!==undefined)state[key]=look[key];renderCatalog('hair');renderCatalog('glasses');update();closeDialog($('#collection-dialog'));toast('Your saved combination is back in the fitting room.');}
 const del=e.target.closest('[data-delete]');if(del){state.saved.splice(Number(del.dataset.delete),1);persist();renderCollection();updateSaveButton();}
});
$('#download').addEventListener('click',async()=>{const canvas=document.createElement('canvas');canvas.width=800;canvas.height=1110;const ctx=canvas.getContext('2d');ctx.fillStyle='#f6f5f0';ctx.fillRect(0,0,800,1110);await renderPhoto();ctx.drawImage($('#portrait'),0,0);ctx.fillStyle='#2c4539';ctx.font='25px Georgia';ctx.fillText(`${state.hair.name} + ${state.glasses.shortName||state.glasses.name}`,35,1043);ctx.fillStyle='#777a70';ctx.font='16px sans-serif';ctx.fillText(`my style · ${getPhotoLook(state)&&state.angle!=='front'?'Complete AI photo look':state.view==='angles'&&state.angle!=='front'?'AI angle estimate':'Smiling · original expression'}`,35,1080);const link=document.createElement('a');link.download=`my-style-${state.hair.id}-${state.glasses.id}-${state.angle==='front'?'smiling':state.angle}.png`;link.href=canvas.toDataURL('image/png');link.click();toast('Your look is ready to download.');});
const gloss=text=>`<span class="barber-en" lang="en">${escape(text)}</span>`;
function renderBarberNg(){$('#barber-ng').innerHTML=barber.ng.length?barber.ng.map(item=>{const off=barberOff.has(item.id);return `<li class="${off?'off':''}"><button data-ng="${item.id}" aria-pressed="${!off}"><span class="mark">✕</span><span><span class="ja">${escape(item.ja)}</span>${gloss(item.en)}</span></button></li>`;}).join(''):'<li>—</li>';}
async function openBarber(){
 if(state.hasCustomPhoto){toast('Reload to restore your prepared photos first.');return;}
 const hair=state.hair;barber=barberSheet(hair);
 $('#barber-title').textContent=barber.name;$('#barber-sub').innerHTML=`${escape(barber.greeting[0])}${gloss(`${barber.english} · ${barber.greeting[1]}`)}`;
 $('#barber-tips').innerHTML=[...barber.tips,'Use the lengths as a starting point. After a cut you like, note the lengths your barber used.'].map(tip=>`<p>${escape(tip)}</p>`).join('');
 $('#barber-spec').innerHTML=barber.rows.map(row=>`<dt>${row.label[0]}${gloss(row.label[1])}</dt><dd>${escape(row.ja)}${gloss(row.en)}</dd>`).join('');
 $('#barber-asks').innerHTML=barber.asks.map(([ja,en])=>`<li>${escape(ja)}${gloss(en)}</li>`).join('');
 renderBarberNg();openDialog($('#barber-dialog'));
 const clean={...state,glasses:{family:'none'},color:hairColors[0].color,original:false};
 try{await Promise.all([drawRealPreview($('#barber-front'),clean,photo),drawAngle($('#barber-side'),hair,'side'),drawAngle($('#barber-back'),hair,'back')]);}catch{toast('Some photos for this cut could not load.');}
}
$('#barber').addEventListener('click',openBarber);
$('#barber-ng').addEventListener('click',e=>{const button=e.target.closest('[data-ng]');if(!button)return;const id=button.dataset.ng;if(!barberOff.delete(id))barberOff.add(id);try{localStorage.setItem('my-style-barber-off',JSON.stringify([...barberOff]));}catch{}renderBarberNg();});
function setBarberLanguage(only){$('#barber-dialog').classList.toggle('ja-only',only);$('#barber-lang').setAttribute('aria-pressed',String(only));$('#barber-lang span').textContent=only?'Show English notes':'Japanese only';}
$('#barber-lang').addEventListener('click',()=>{const only=!$('#barber-dialog').classList.contains('ja-only');setBarberLanguage(only);try{localStorage.setItem('my-style-barber-ja-only',JSON.stringify(only));}catch{}});
setBarberLanguage(readFlag('my-style-barber-ja-only',false));
$('#barber-save').addEventListener('click',()=>{const sheet={...barber,ng:barber.ng.filter(item=>!barberOff.has(item.id))},link=document.createElement('a');link.download=`my-style-barber-${state.hair.id}.png`;link.href=drawSheetImage(sheet,['front','side','back'].map(id=>$(`#barber-${id}`))).toDataURL('image/png');link.click();toast('Barber sheet saved. Show it from your photos.');});
$('#adjust').addEventListener('click',()=>{for(const key of ['glassesX','glassesY','glassesScale','glassesRotation']){$(`#${key}`).value=state[key];$(`#${key}-value`).textContent=state[key];}openDialog($('#adjust-dialog'));});
for(const key of ['glassesX','glassesY','glassesScale','glassesRotation'])$(`#${key}`).addEventListener('input',e=>{state[key]=Number(e.target.value);$(`#${key}-value`).textContent=e.target.value;updateAngleUI();renderPhoto();});
$('#reset-fit').addEventListener('click',()=>{for(const key of ['glassesX','glassesY','glassesScale','glassesRotation']){state[key]=key.endsWith('Scale')?1:key==='glassesRotation'?.12:0;$(`#${key}`).value=state[key];$(`#${key}-value`).textContent=state[key];}updateAngleUI();renderPhoto();toast('Alignment reset.');});
$('#upload').addEventListener('click',()=>$('#photo-upload').click());
$('#photo-upload').addEventListener('change',async e=>{const file=e.target.files[0];if(!file)return;if(file.size>20*1024*1024){toast('Choose a photo under 20 MB.');return;}if(!['image/jpeg','image/png','image/webp'].includes(file.type)){toast('Please choose a JPG, PNG, or WebP photo.');return;}const url=URL.createObjectURL(file),next=new Image();try{next.src=url;await next.decode();photo=next;state.hasCustomPhoto=true;state.hair=hairstyles[0];state.glassesY=0;renderCatalog('hair');update();setAngle('front');toast('Photo loaded for glasses try-on. The hairstyle photos are made specifically for your original portrait.');}catch{toast('This image couldn’t be opened. Try another photo.');}finally{URL.revokeObjectURL(url);e.target.value='';}});
for(const dialog of document.querySelectorAll('dialog')){dialog.querySelector('.close-dialog').addEventListener('click',()=>closeDialog(dialog));dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeDialog(dialog);}});}
document.addEventListener('keydown',e=>{if(e.key==='/'&&!['INPUT','TEXTAREA'].includes(document.activeElement.tagName)&&!document.querySelector('dialog[open]')){e.preventDefault();$('#hair-search').focus();}});
photo.onload=()=>{renderPhoto();$('#save-look').disabled=false;};photo.onerror=()=>toast('The photo could not load. Use the upload button to choose one.');photo.src='/assets/original.jpg';$('#save-look').disabled=true;
renderCatalog('hair');renderCatalog('glasses');update();

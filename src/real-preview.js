import { angleReference, sidePose, angleCrop } from './angles.js';

const imageCache=new Map();
export function loadImage(src){
 if(imageCache.size>18)imageCache.delete(imageCache.keys().next().value);
 if(!imageCache.has(src))imageCache.set(src,new Promise((resolve,reject)=>{const image=new Image();image.onload=()=>resolve(image);image.onerror=()=>{imageCache.delete(src);reject(new Error(`Image unavailable: ${src}`));};image.src=src;}));
 return imageCache.get(src);
}
const photoCache=new Map(),frameCache=new Map();
function clearLensInterior(ctx,w,h,cx){
 const image=ctx.getImageData(0,0,w,h),data=image.data,seen=new Uint8Array(w*h),queue=new Int32Array(w*h);let start=Math.round(h*.53)*w+Math.round(w*cx);
 if(data[start*4+3]>30)return;
 let head=0,tail=1;queue[0]=start;seen[start]=1;const left=new Int32Array(h).fill(w),right=new Int32Array(h).fill(-1);
 while(head<tail){const k=queue[head++],x=k%w,y=Math.floor(k/w);left[y]=Math.min(left[y],x);right[y]=Math.max(right[y],x);for(const n of [k-1,k+1,k-w,k+w])if(n>=0&&n<w*h&&!seen[n]&&Math.abs(n%w-x)<=1&&data[n*4+3]<30){seen[n]=1;queue[tail++]=n;}}
 if(tail<w*h*.02||tail>w*h*.4)return;
 const points=[];for(let y=0;y<h;y++)if(right[y]>=0){points.push([left[y],y],[right[y],y]);}points.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
 const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]),lower=[],upper=[];
 for(const p of points){while(lower.length>=2&&cross(lower.at(-2),lower.at(-1),p)<=0)lower.pop();lower.push(p);}for(const p of points.toReversed()){while(upper.length>=2&&cross(upper.at(-2),upper.at(-1),p)<=0)upper.pop();upper.push(p);}const hull=lower.slice(0,-1).concat(upper.slice(0,-1));
 ctx.save();ctx.globalCompositeOperation='destination-out';ctx.fillStyle='#000';ctx.beginPath();hull.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fill();ctx.restore();return hull;
}
function makeCanvas(width=800,height=1000){const c=document.createElement('canvas');c.width=width;c.height=height;return c;}
function gradients(ctx){const pixels=ctx.getImageData(0,0,160,200).data,out=new Float32Array(160*200);for(let y=1;y<199;y++)for(let x=1;x<159;x++){const k=y*160+x,lum=i=>(pixels[i*4]+pixels[i*4+1]*2+pixels[i*4+2])/4;out[k]=Math.abs(lum(k+1)-lum(k-1))+Math.abs(lum(k+160)-lum(k-160));}return out;}
function alignToOriginal(original,edited){
 const a=makeCanvas(160,200),b=makeCanvas(160,200),ac=a.getContext('2d',{willReadFrequently:true}),bc=b.getContext('2d',{willReadFrequently:true});ac.drawImage(original,0,0,160,200);bc.drawImage(edited,0,0,160,200);
 const ga=gradients(ac),gb=gradients(bc),samples=[];for(let y=77;y<143;y+=2)for(let x=52;x<115;x+=2){const k=y*160+x;if(ga[k]>8)samples.push([x,y,ga[k]]);}
 let best={score:-Infinity,scale:1,dx:0,dy:0};
 for(let si=-5;si<=5;si++){const scale=1+si*.01;for(let dy=-5;dy<=5;dy++)for(let dx=-5;dx<=5;dx++){let dot=0,aa=0,bb=0;for(const[x,y,v]of samples){const bx=Math.round((x-80-dx)/scale+80),by=Math.round((y-100-dy)/scale+100),w=gb[by*160+bx]||0;dot+=v*w;aa+=v*v;bb+=w*w;}const score=dot/Math.sqrt(aa*bb||1)-Math.abs(si)*.0002;if(score>best.score)best={score,scale,dx:dx*5,dy:dy*5};}}
 return best;
}
function portraitPixels(image, alignment = {scale: 1, dx: 0, dy: 0}) {
 const canvas = makeCanvas();
 const ctx = canvas.getContext('2d', {willReadFrequently: true});
 ctx.translate(400 + alignment.dx, 500 + alignment.dy);
 ctx.scale(alignment.scale, alignment.scale);
 ctx.drawImage(image, -400, -500, 800, 1000);
 return ctx.getImageData(0, 0, 800, 1000);
}

function sampleTone(pixels, areas) {
 const values = [[], [], []];
 for (const [cx, cy] of areas) {
  for (let y = cy - 8; y <= cy + 8; y += 2) {
   for (let x = cx - 8; x <= cx + 8; x += 2) {
    const index = (y * 800 + x) * 4;
    values.forEach((channel, k) => channel.push(pixels[index + k]));
   }
  }
 }
 return values.map(channel => channel.sort((a, b) => a - b)[Math.floor(channel.length / 2)]);
}

async function composeHair(hair) {
 const original = await loadImage('/assets/original.jpg');
 const canvas = makeCanvas();
 const ctx = canvas.getContext('2d', {willReadFrequently: true});
 ctx.drawImage(original, 0, 0, 800, 1000);
 if (hair.id === 'natural') return {canvas};

 const [edited, originalMask, styleMask] = await Promise.all([
  loadImage(`/assets/real/${hair.id}.jpg`),
  loadImage('/assets/hair-masks/natural.png'),
  loadImage(`/assets/hair-masks/${hair.id}.png`),
 ]);
 const alignment = alignToOriginal(original, edited);
 const edit = portraitPixels(edited, alignment).data;
 const oldHair = portraitPixels(originalMask).data;
 const newHair = portraitPixels(styleMask, alignment).data;
 const output = ctx.getImageData(0, 0, 800, 1000);
 const pixels = output.data;
 const coverage = new Uint8Array(canvas.width * canvas.height);

 // Shirt shadows and cheek highlights anchor the faded edits to the original exposure.
 const shadows = [[250, 900], [530, 920]], highlights = [[327, 471], [521, 494]];
 const sourceDark = sampleTone(edit, shadows), sourceLight = sampleTone(edit, highlights);
 const targetDark = sampleTone(pixels, shadows), targetLight = sampleTone(pixels, highlights);
 const gain = targetDark.map((v, k) =>
  Math.max(0.65, Math.min(1.8, (targetLight[k] - v) / Math.max(1, sourceLight[k] - sourceDark[k])))
 );
 for (let p = 0; p < coverage.length; p++) {
  const i = p * 4;
  // Removing old hair can expose scalp or background outside the new silhouette.
  const blend = Math.max(oldHair[i], newHair[i]) / 255;
  if (!blend) continue;
  coverage[p] = newHair[i + 1];
  for (let k = 0; k < 3; k++) {
   const matched = (edit[i + k] - sourceDark[k]) * gain[k] + targetDark[k];
   pixels[i + k] += blend * (matched - pixels[i + k]);
  }
 }
 ctx.putImageData(output, 0, 0);
 return {canvas, coverage};
}

async function preservedPhoto(hair) {
 if (!photoCache.has(hair.id)) {
  if (photoCache.size >= 8) photoCache.delete(photoCache.keys().next().value);
  photoCache.set(hair.id, composeHair(hair));
 }
 const pending = photoCache.get(hair.id);
 try {
  return await pending;
 } catch (error) {
  if (photoCache.get(hair.id) === pending) photoCache.delete(hair.id);
  throw error;
 }
}

function recolorHair({canvas, coverage}, color, hair) {
 if (!coverage || color === '#262523' || hair.family === 'bald') return canvas;
 const result = makeCanvas();
 const ctx = result.getContext('2d', {willReadFrequently: true});
 ctx.drawImage(canvas, 0, 0);
 const image = ctx.getImageData(0, 0, result.width, result.height);
 const pixels = image.data;
 const target = [1, 3, 5].map(start => parseInt(color.slice(start, start + 2), 16));
 for (let p = 0; p < coverage.length; p++) {
  if (!coverage[p]) continue;
  const i = p * 4, strength = coverage[p] / 255;
  const light = (pixels[i] + pixels[i + 1] + pixels[i + 2]) / 3;
  for (let k = 0; k < 3; k++) {
   pixels[i + k] += strength * (target[k] * 0.75 + light * 0.65 - pixels[i + k]);
  }
 }
 ctx.putImageData(image, 0, 0);
 return result;
}
async function photoFrame(item){
 const key=`${item.family}-${item.finish}`;if(frameCache.has(key))return frameCache.get(key);
 if(frameCache.size>12)frameCache.delete(frameCache.keys().next().value);
 const pending=(async()=>{
  // Folded product arms cross the lenses and must not sit over the eyes.
  const image=await loadImage(`/assets/frames/${item.family}.png`),c=makeCanvas(image.naturalWidth,image.naturalHeight),ctx=c.getContext('2d',{willReadFrequently:true});ctx.drawImage(image,0,0);const holes=[clearLensInterior(ctx,c.width,c.height,.25),clearLensInterior(ctx,c.width,c.height,.75)];
  const data=ctx.getImageData(0,0,c.width,c.height),p=data.data;let minX=c.width,maxX=0,minY=c.height,maxY=0;
  for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++){const i=(y*c.width+x)*4;if(p[i+3]>48){minX=Math.min(minX,x);maxX=Math.max(maxX,x);minY=Math.min(minY,y);maxY=Math.max(maxY,y);}}
  if(maxX<=minX)throw Error('Empty frame');
  const native={panto:'black',rectangle:'black',round:'gold',wayfarer:'tortoise',browline:'black',aviator:'gold',geometric:'gold',rimless:'silver',oval:'black',square:'black',navigator:'gold',octagon:'silver','cat-eye':'black',butterfly:'tortoise','semi-rimless':'silver',sport:'black'};const colors={black:[30,29,27],tortoise:[104,66,32],gold:[176,144,80],clear:[174,175,166]},target=colors[item.finish];
  for(let y=minY;y<=maxY;y++)for(let x=minX;x<=maxX;x++){const i=(y*c.width+x)*4;if(p[i+3]<6||item.finish===native[item.family])continue;const lum=(p[i]+p[i+1]+p[i+2])/3,highlight=Math.max(0,lum-100)*.9;for(let k=0;k<3;k++)p[i+k]=Math.min(255,target[k]*(.5+lum/360)+highlight);if(item.finish==='tortoise'){const fleck=Math.sin(x*.05+y*.09)*Math.sin(x*.031-y*.05);if(fleck>.25){p[i]=Math.min(255,p[i]*1.6);p[i+1]=Math.min(255,p[i+1]*1.5);p[i+2]=Math.min(255,p[i+2]*1.3);}}if(item.finish==='clear')p[i+3]*=.45;}
  ctx.putImageData(data,0,0);const crop=makeCanvas(maxX-minX+1,maxY-minY+1);crop.getContext('2d').drawImage(c,minX,minY,crop.width,crop.height,0,0,crop.width,crop.height);const mask=makeCanvas(crop.width,crop.height),m=mask.getContext('2d');m.fillStyle='white';for(let side=0;side<holes.length;side++){const hull=holes[side];if(!hull){m.beginPath();m.roundRect(crop.width*(side===0?.055:.545),crop.height*.17,crop.width*.40,crop.height*.68,8);m.fill();continue;}m.beginPath();if(hull)hull.forEach(([x,y],i)=>i?m.lineTo(x-minX,y-minY):m.moveTo(x-minX,y-minY));m.closePath();m.fill();}crop.lensMask=mask;
  crop.hinges=[0,1].map(side=>{let weight=0,weightedY=0;const start=side===0?minX:maxX-Math.ceil(crop.width*.025),end=side===0?minX+Math.ceil(crop.width*.025):maxX;for(let y=minY;y<=maxY;y++)for(let x=start;x<=end;x++){const alpha=p[(y*c.width+x)*4+3];if(alpha>30){weight+=alpha;weightedY+=(y-minY)*alpha;}}return {x:side===0?0:crop.width,y:Math.max(crop.height*.12,Math.min(crop.height*.55,weight?weightedY/weight:crop.height*.25))};});return crop;
 })();frameCache.set(key,pending);try{return await pending;}catch(e){frameCache.delete(key);throw e;}
}
function templeWidth(item) {
 const metal=['round','oval','aviator','navigator','geometric','octagon','rimless','semi-rimless'].includes(item.family)||item.finish==='gold';
 return metal?2.8:5.2;
}
function paintTemple(ctx,points,item,width) {
 const [start,c1,c2,end]=points,palettes={black:['#171917','#50524a','#171917'],tortoise:['#37251b','#9d703e','#483020'],gold:['#79602f','#e0c48a','#91703b'],clear:['#939d9766','#e5e9ddb0','#68786d50']},palette=palettes[item.finish];
 const gradient=ctx.createLinearGradient(start[0],start[1]-3,end[0],end[1]+5);gradient.addColorStop(0,palette[0]);gradient.addColorStop(.44,palette[1]);gradient.addColorStop(.88,palette[2]);gradient.addColorStop(1,palette[2]);
 ctx.save();ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(...start);ctx.bezierCurveTo(...c1,...c2,...end);ctx.strokeStyle=gradient;ctx.lineWidth=width;ctx.shadowColor='#1a17192e';ctx.shadowBlur=2;ctx.shadowOffsetY=2;ctx.stroke();ctx.shadowColor='transparent';ctx.strokeStyle=item.finish==='gold'?'#fff0c477':'#f4f5e633';ctx.lineWidth=Math.max(.7,width*.16);ctx.translate(0,-width*.25);ctx.stroke();ctx.restore();
}
function frontTemples(ctx,frame,state,w,h) {
 const cx=425+state.glassesX,cy=413+state.glassesY,angle=state.glassesRotation;
 const transform=point=>{const x=(point.x/frame.width-.5)*w,y=(point.y/frame.height-.5)*h;return [cx+x*Math.cos(angle)-y*Math.sin(angle),cy+x*Math.sin(angle)+y*Math.cos(angle)];};
 frame.hinges.forEach((hinge,index)=>{const start=transform(hinge),side=index===0?-1:1,end=index===0?[224,407]:[624,452];paintTemple(ctx,[start,[start[0]+side*20,start[1]+2],[end[0]-side*6,end[1]-16],end],state.glasses,templeWidth(state.glasses)*state.glassesScale);});
}
async function profileEyewear(ctx,state,reference,image) {
 const frame=await photoFrame(state.glasses),pose=sidePose(reference.id,image.naturalWidth,image.naturalHeight),scale=state.glassesScale*pose.scale;
 const width=38*scale,height=Math.min(128,Math.max(78,320*frame.height/frame.width))*scale,cx=pose.lens[0]+state.glassesX,cy=pose.lens[1]+state.glassesY;
 const hinge=[cx-width*.43,cy-height*.33],ear=pose.ear;
 paintTemple(ctx,[hinge,[hinge[0]-70,hinge[1]-3],[ear[0]+40,ear[1]-7],ear],state.glasses,templeWidth(state.glasses)*scale);
 ctx.save();ctx.translate(cx,cy);ctx.rotate(state.glassesRotation-.12);ctx.transform(1,0,pose.slant,1,0,0);
 if(state.tint!=='clear'){const tint=makeCanvas(frame.width,frame.height),t=tint.getContext('2d');t.fillStyle=state.tint==='smoke'?'#283230':'#a16f30';t.fillRect(0,0,tint.width,tint.height);t.globalCompositeOperation='destination-in';t.drawImage(frame.lensMask,0,0);ctx.globalAlpha=.45;ctx.drawImage(tint,frame.width*.48,0,frame.width*.52,frame.height,-width/2,-height/2,width,height);ctx.globalAlpha=1;}
 ctx.shadowColor='#211c1628';ctx.shadowBlur=2;ctx.shadowOffsetX=-1;ctx.shadowOffsetY=2;ctx.drawImage(frame,frame.width*.48,0,frame.width*.52,frame.height,-width/2,-height/2,width,height);ctx.restore();
}

export async function drawRealPreview(canvas,state,photo){
 const c=makeCanvas(),ctx=c.getContext('2d');
 if(state.hasCustomPhoto){const ratio=Math.max(800/photo.width,1000/photo.height);ctx.drawImage(photo,(800-photo.width*ratio)/2,(1000-photo.height*ratio)/2,photo.width*ratio,photo.height*ratio);}else{const base=state.original?await preservedPhoto({id:'natural'}):await preservedPhoto(state.hair);ctx.drawImage(state.original?base.canvas:recolorHair(base,state.color,state.hair),0,0);}
 if(!state.original&&state.glasses.family!=='none'){
  const frame=await photoFrame(state.glasses),w=320*state.glassesScale,h=w*frame.height/frame.width;
  frontTemples(ctx,frame,state,w,h);
  ctx.save();ctx.translate(425+state.glassesX,413+state.glassesY);ctx.rotate(state.glassesRotation);if(state.tint!=='clear'){
   const tint=makeCanvas(frame.width,frame.height),t=tint.getContext('2d');t.fillStyle=state.tint==='smoke'?'#283230':'#a16f30';t.fillRect(0,0,tint.width,tint.height);t.globalCompositeOperation='destination-in';t.drawImage(frame.lensMask,0,0);ctx.save();ctx.globalAlpha=.52;ctx.drawImage(tint,-w/2,-h/2,w,h);ctx.restore();
  }
  ctx.shadowColor='rgba(22,18,10,.2)';ctx.shadowBlur=2;ctx.shadowOffsetY=3;ctx.drawImage(frame,-w/2,-h/2,w,h);ctx.restore();
 }
 canvas.getContext('2d').clearRect(0,0,800,1000);canvas.getContext('2d').drawImage(c,0,0);return canvas;
}
export async function drawAngle(canvas,hair,angle,state){
 const reference=angleReference(hair);if(!reference)throw new Error(`No angle photos for ${hair.id}`);const image=await loadImage(`/assets/real/${reference.id}-angles.jpg`),c=makeCanvas(),ctx=c.getContext('2d');
 const crop=angleCrop(image.naturalWidth,image.naturalHeight,angle);
 if(crop.displayX){ctx.save();ctx.filter='blur(20px)';const edge=crop.width*.1;ctx.drawImage(image,crop.x,crop.y,edge,crop.height,-20,-20,crop.displayX+40,1040);ctx.drawImage(image,crop.x+crop.width-edge,crop.y,edge,crop.height,800-crop.displayX-20,-20,crop.displayX+40,1040);ctx.restore();}
 ctx.drawImage(image,crop.x,crop.y,crop.width,crop.height,crop.displayX,0,crop.displayWidth,1000);
 if(angle==='side'&&state&&!state.original&&state.glasses.family!=='none')await profileEyewear(ctx,state,reference,image);
 canvas.getContext('2d').clearRect(0,0,800,1000);canvas.getContext('2d').drawImage(c,0,0);
}

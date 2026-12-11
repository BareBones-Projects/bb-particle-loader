// © 2026 BareBones Projects®. All rights reserved. Client logos, brand marks, and featured project deliverables remain the property of their respective owners.
'use strict';
function createParticles(mask, seed=7,duration=2800){
 const h=mask.length; if(!h||!mask[0].length||mask.some(r=>r.length!==mask[0].length||/[^01]/.test(r))) throw Error('Invalid mask');
 const particles=[]; for(let y=0;y<h;y++) for(let x=0;x<mask[y].length;x++) if(mask[y][x]==='1'){seed=(Math.imul(seed,1664525)+1013904223)>>>0;particles.push({x,y:y+h,start:-10-seed/4294967296*h,end:duration*(.45+.55*(h-1-y)/Math.max(1,h-1))})} return particles;
}
function particleY(p,t){const u=Math.max(0,Math.min(1,t/p.end));return Math.round(p.start+(p.y-p.start)*(1-(1-u)**3))}
const mounted=new WeakMap();
function mountPile(canvas,mask,{duration=2800,seed=7,onComplete,schedule=f=>requestAnimationFrame(f),reducedMotion=false}={}){
 if(mounted.has(canvas))return mounted.get(canvas);if(!Number.isFinite(duration)||duration<=0)throw Error('Invalid duration');
 const particles=createParticles(mask,seed,duration);canvas.width=mask[0].length;canvas.height=mask.length*2;const ctx=canvas.getContext('2d');let start,done=false;
 const handle={get completed(){return done}};mounted.set(canvas,handle);
 function frame(now){if(done)return;start??=now;const t=reducedMotion?duration:Math.min(duration,now-start);ctx.clearRect(0,0,canvas.width,canvas.height);ctx.fillStyle='#FFFFFF';for(const p of particles)ctx.fillRect(p.x,particleY(p,t),1,1);if(t<duration)schedule(frame);else{done=true;canvas.dataset.complete='true';onComplete?.()}}schedule(frame);return handle;
}
if(typeof module!=='undefined')module.exports={createParticles,particleY,mountPile};

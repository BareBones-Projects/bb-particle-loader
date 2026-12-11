// © 2026 BareBones Projects®. All rights reserved. Client logos, brand marks, and featured project deliverables remain the property of their respective owners.
const test=require('node:test'), a=require('node:assert/strict');
const {createParticles,particleY,mountPile}=require('../src/pile.js');
const mask=['101','010'];
test('custom mask exact geometry',()=>a.deepEqual(createParticles(mask).map(p=>[p.x,p.y]),[[0,2],[2,2],[1,3]]));
test('settles without overshoot',()=>{for(const p of createParticles(mask)) a.equal(particleY(p,9999),p.y)});
test('single mount and final frame',()=>{let q=[],n=0,pixels=[];const ctx={clearRect(){pixels=[]},fillRect(x,y){pixels.push([x,y])}},c={dataset:{},getContext:()=>ctx};const h=mountPile(c,mask,{schedule:f=>q.push(f),onComplete:()=>n++});a.equal(mountPile(c,mask),h);q.shift()(0);q.shift()(2800);a.equal(q.length,0);a.equal(n,1);a.equal(ctx.fillStyle,'#FFFFFF');a.deepEqual(pixels,[[0,2],[2,2],[1,3]]);});

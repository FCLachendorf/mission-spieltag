'use strict';
const assert=require('node:assert/strict'),{GoodsRound}=require('./goods-sort-engine.js');
const seeded=s=>()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296);
let min=Infinity,max=0;
for(let seed=1;seed<=1000;seed++){
 const r=new GoodsRound(seeded(seed)),start=r.snapshot();
 assert.equal(r.v,4);assert.equal(r.rows.length,15);
 assert.equal(r.rows.flat().filter(k=>k===null).length,3);
 assert(r.rows.every(row=>row.filter(k=>k===null).length<=1));
 assert(r.rows.every(row=>!row.every(k=>k===row[0])));
 assert.deepEqual([0,1,2,3,4,5].map(k=>r.rows.flat().filter(n=>n===k).length),[9,9,6,6,6,6]);
 assert.equal(r.targetMatches,14);
 const plan=r.plan();assert(plan);min=Math.min(min,plan.length);max=Math.max(max,plan.length);
 assert.equal(r.limit,plan.length+3);
 assert.equal(r.move(-1,0,1,0),null);assert.deepEqual(r.snapshot(),start);
 assert(r.move(...plan[0]));assert(r.undo());assert.deepEqual(r.snapshot(),start);
 for(const move of plan)assert(r.move(...move));
 assert(r.won&&!r.lost);assert.equal(r.matches,14);assert(GoodsRound.restore(r.snapshot()).won);assert(!r.undo());
}
let r=new GoodsRound(seeded(50));for(let i=0;i<5;i++)assert(r.move(...r.hint()));
const saved=r.snapshot(),restored=GoodsRound.restore(JSON.parse(JSON.stringify(saved)));
assert.deepEqual(restored.snapshot(),saved);for(const move of restored.plan())assert(restored.move(...move));assert(restored.won);
const bad=structuredClone(saved);bad.rows[0][0]=99;assert.equal(GoodsRound.restore(bad),null);assert.equal(GoodsRound.restore({}),null);
r=new GoodsRound(seeded(20));const first=r.hint();r.limit=1;assert(r.move(...first));assert(r.lost);assert.equal(r.move(...r.hint()),null);assert(GoodsRound.restore(r.snapshot()).lost);assert(r.undo());assert(!r.lost&&r.remaining===1);
const old={v:1,rows:Array.from({length:12},(_,i)=>i<10?Array.from({length:3},(_,j)=>(i*3+j)%5):[null,null,null]),cleared:Array(5).fill(0),moves:0,limit:60,history:[]};
const legacy=GoodsRound.restore(old);assert(legacy);assert.equal(legacy.v,1);assert.equal(legacy.rows.length,15);for(const move of legacy.plan())assert(legacy.move(...move));assert(legacy.won);assert.equal(legacy.matches,10);
const oldWon={...old,rows:Array.from({length:12},()=>[null,null,null]),cleared:Array(5).fill(2)};assert(GoodsRound.restore(oldWon).won);
for(const rng of [()=>0,()=>.999999]){r=new GoodsRound(rng);assert(r.plan());assert.equal(r.rows.flat().filter(k=>k===null).length,3);}
console.log('PASS: 1000 dense starts, three scattered vacancies, exact quantities, 14 matches, budgets, solutions ('+min+'–'+max+' moves), undo, failure, saves, legacy completion and fallback RNG.');

const v2={v:2,rows:Array.from({length:15},(_,i)=>i<14?Array.from({length:3},(_,j)=>(i*3+j)%4):[null,null,null]),cleared:[0,0,0,0,2],moves:0,limit:80,history:[]};
// A real v2 start includes five kinds, then returns all 14 completed groups.
v2.rows=Array.from({length:15},()=>[null,null,null]);v2.cleared=[3,3,3,3,2];assert(GoodsRound.restore(v2).won);
for(const seed of [0,5,50]){const r=new GoodsRound(seeded(seed));assert(r.rows.flat().includes(4));assert(r.rows.flat().includes(5));assert.equal(r.cleared.length,6);}
console.log('PASS: six item kinds including gloves and bibs; old v2 story completion preserved.');

const v3={v:3,rows:Array.from({length:15},()=>[null,null,null]),cleared:[4,4,3,3],moves:30,limit:33,history:[]};assert(GoodsRound.restore(v3).won);
console.log('PASS: completed v3 round remains complete.');

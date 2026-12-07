'use strict';
const assert=require('node:assert/strict'),{DepositRound,INTERVAL}=require('./deposit-engine.js');
function make(r,k,l){if(l===1){const i=r.board.indexOf(null);assert(r.spawn(k));return i;}const a=make(r,k,l-1),b=make(r,k,l-1);assert(r.move(a,b));return b;}
for(let k=0;k<2;k++)for(let level=1;level<=4;level++){const r=new DepositRound(),i=make(r,k,level);assert.equal(r.board[i].level,level);assert.equal(r.spawned[k],2**(level-1));assert(DepositRound.restore(r.snapshot()));}
const r=new DepositRound();r.spawn(0);r.spawn(1);const before=r.snapshot();assert(!r.move(0,1));assert(!r.store(0,0));assert.deepEqual(r.snapshot(),before);assert(r.move(0,5));assert(r.undo());assert.deepEqual(r.snapshot(),before);
const full=new DepositRound();for(let i=0;i<25;i++)assert(full.spawn(i%2));assert(!full.spawn(0));assert(full.move(0,2));assert(full.spawn(1));
const win=new DepositRound();for(let k=0;k<2;k++)for(let i=0;i<6;i++){const slot=make(win,k,4);const snap=win.snapshot();assert(!win.store(slot,1-k));assert.deepEqual(win.snapshot(),snap);assert(win.store(slot,k));assert(DepositRound.restore(win.snapshot()));}
assert(win.won);assert.deepEqual(win.spawned,[48,48]);assert(!win.spawn(0));assert(!win.undo());const corrupt=win.snapshot();corrupt.spawned[0]++;assert.equal(DepositRound.restore(corrupt),null);assert.equal(DepositRound.restore({}),null);
console.log('PASS: levels 1-4, separate types, mass conservation, full board, 12 deliveries, 96 spawns, save/restore, invalid moves and undo.');

const gen=new DepositRound();for(let i=0;i<3;i++){assert(!gen.boost(()=>.9));assert.equal(gen.board.filter(Boolean).length,0);}assert(gen.boost(()=>.9));assert.equal(gen.board.filter(Boolean).length,1);assert.equal(gen.charge,0);assert.equal(gen.nextKind,1);
const auto=new DepositRound();assert(!auto.advance(INTERVAL-1,()=>.1));assert(auto.advance(1,()=>.1));assert.equal(auto.spawned[0],1);assert(auto.undo());assert.equal(auto.charge,0);assert.equal(auto.board.filter(Boolean).length,0);
const blocked=new DepositRound();for(let i=0;i<25;i++)blocked.spawn(i%2);blocked.advance(4000);assert.equal(blocked.charge,1);assert.equal(blocked.board.filter(Boolean).length,25);assert(blocked.move(0,2));assert(blocked.advance(0));assert.equal(blocked.board.filter(Boolean).length,25);
const old={v:1,board:Array(25).fill(null),stored:[1,0],spawned:[32,0]};old.board[0]={kind:0,level:5};const migrated=DepositRound.restore(old);assert(migrated);assert.equal(migrated.stored[0],1);assert.equal(migrated.board[0].level,4);assert.deepEqual(migrated.spawned,[16,0]);assert(DepositRound.restore(migrated.snapshot()));
const oldWon={v:1,board:Array(25).fill(null),stored:[6,6],spawned:[96,96]};assert(DepositRound.restore(oldWon).won);
for(const value of [-1,2,NaN]){const bad=new DepositRound().snapshot();bad.charge=value;assert.equal(DepositRound.restore(bad),null);}
console.log('PASS: four-click boost, timed generation, undo without immediate respawn, full-board charge retention, level-5 migration and completed legacy saves.');

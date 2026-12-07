'use strict';
const assert=require('node:assert/strict'),{DepositRound}=require('./deposit-engine.js');
function make(r,k,l){if(l===1){const i=r.board.indexOf(null);assert(r.spawn(k));return i;}const a=make(r,k,l-1),b=make(r,k,l-1);assert(r.move(a,b));return b;}
for(let k=0;k<2;k++)for(let level=1;level<=5;level++){const r=new DepositRound(),i=make(r,k,level);assert.equal(r.board[i].level,level);assert.equal(r.spawned[k],2**(level-1));assert(DepositRound.restore(r.snapshot()));}
const r=new DepositRound();r.spawn(0);r.spawn(1);const before=r.snapshot();assert(!r.move(0,1));assert(!r.store(0,0));assert.deepEqual(r.snapshot(),before);assert(r.move(0,5));assert(r.undo());assert.deepEqual(r.snapshot(),before);
const full=new DepositRound();for(let i=0;i<25;i++)assert(full.spawn(i%2));assert(!full.spawn(0));assert(full.move(0,2));assert(full.spawn(1));
const win=new DepositRound();for(let k=0;k<2;k++)for(let i=0;i<6;i++){const slot=make(win,k,5);const snap=win.snapshot();assert(!win.store(slot,1-k));assert.deepEqual(win.snapshot(),snap);assert(win.store(slot,k));assert(DepositRound.restore(win.snapshot()));}
assert(win.won);assert.deepEqual(win.spawned,[96,96]);assert(!win.spawn(0));assert(!win.undo());const corrupt=win.snapshot();corrupt.spawned[0]++;assert.equal(DepositRound.restore(corrupt),null);assert.equal(DepositRound.restore({}),null);
console.log('PASS: levels 1-5, separate types, mass conservation, full board, 12 deliveries, 192 spawns, save/restore, invalid moves and undo.');

const assert=require('node:assert/strict'),{DepositRound,DURATION,INTERVAL}=require('./deposit-engine.js');
function play(seed,boostInterval){let n=seed;const random=()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296),r=new DepositRound();let nextAction=0,nextBoost=boostInterval,clicks=0,pending=0,moves=0;
 for(let clock=0;clock<DURATION&&!r.won&&!r.lost;clock+=16){r.advance(16,random);if(clock<nextAction||r.lost)continue;
  if(boostInterval&&clock>=nextBoost){pending=4;nextBoost=clock+boostInterval;}
  if(pending&&r.available.length&&r.board.includes(null)){r.boost(random);pending--;clicks++;nextAction=clock+120;continue;}
  let acted=false;const ready=r.board.findIndex(x=>x?.level===4);if(ready>=0)acted=r.store(ready,r.board[ready].kind);else for(let level=3;level>=1&&!acted;level--)for(let kind=0;kind<2&&!acted;kind++){const pair=r.board.map((x,i)=>x?.kind===kind&&x.level===level?i:-1).filter(i=>i>=0);if(pair.length>=2)acted=r.move(pair[0],pair[1]);}if(acted){moves++;nextAction=clock+650;}
 }
 return {won:r.won,seconds:(DURATION-r.timeLeft)/1000,clicks,moves,round:r};
}
const results=[];for(let seed=1;seed<=500;seed++){assert(!play(seed,0).won,'automatic supply alone must not finish');const r=play(seed,4000);assert(r.won,'four clicks about every four seconds must fit 90s: seed '+seed);assert.deepEqual(r.round.stored,[6,6]);assert.deepEqual(r.round.spawned,[48,48]);results.push(r);}
results.sort((a,b)=>a.seconds-b.seconds);console.log(JSON.stringify({runs:results.length,model:'one combine/delivery per 650ms; four serial 120ms taps about every four seconds',autoOnlyWins:0,min:results[0].seconds,median:results[250].seconds,p95:results[475].seconds,max:results[499].seconds,meanClicks:results.reduce((n,r)=>n+r.clicks,0)/results.length}));
assert.equal(DURATION,90000);assert.equal(INTERVAL,1900);assert(DURATION/INTERVAL*2<96,'even all level-2 auto spawns cannot supply both crates');
const timeout=new DepositRound();timeout.advance(DURATION);assert(timeout.lost&&!timeout.won);assert(!timeout.spawn(0)&&!timeout.boost()&&!timeout.move(0,1)&&!timeout.store(0,0));assert(DepositRound.restore(timeout.snapshot()).lost);
const l2=new DepositRound();assert(l2.spawn(0,2));assert.equal(l2.spawned[0],2);const old=l2.snapshot();old.v=3;old.timeLeft=36000;assert.equal(DepositRound.restore(old).timeLeft,66000);assert.deepEqual(DepositRound.restore(old).spawned,[2,0]);old.timeLeft=0;assert(DepositRound.restore(old).lost);old.timeLeft=60001;assert.equal(DepositRound.restore(old),null);
const v2=l2.snapshot();v2.v=2;delete v2.timeLeft;delete v2.nextLevel;assert.equal(DepositRound.restore(v2).timeLeft,DURATION);const current=l2.snapshot();current.timeLeft=73000;assert.equal(DepositRound.restore(current).timeLeft,73000);
console.log('PASS: acceleration required, six bottles each, conserved L2 mass, 90s loss, v3 +30s migration without reviving failed rounds, current remaining time preserved.');

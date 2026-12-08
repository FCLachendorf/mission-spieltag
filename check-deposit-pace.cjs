const assert=require('node:assert/strict'),{DepositRound,DURATION,INTERVAL}=require('./deposit-engine.js');
function play(seed,boostInterval,failures=0,speed=650,tapTime=120){let n=seed;const random=()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296),r=new DepositRound(failures);let nextAction=0,nextBoost=boostInterval,clicks=0,pending=0,moves=0;
 for(let clock=0;clock<r.duration&&!r.won&&!r.lost;clock+=16){r.advance(16,random);if(clock<nextAction||r.lost)continue;
  if(boostInterval&&clock>=nextBoost){pending=4;nextBoost=clock+boostInterval;}
  if(pending&&r.available.length&&r.board.includes(null)){r.boost(random);pending--;clicks++;nextAction=clock+tapTime;continue;}
  let acted=false;const ready=r.board.findIndex(x=>x?.level===4);if(ready>=0)acted=r.store(ready,r.board[ready].kind);else for(let level=3;level>=1&&!acted;level--)for(let kind=0;kind<2&&!acted;kind++){const pair=r.board.map((x,i)=>x?.kind===kind&&x.level===level?i:-1).filter(i=>i>=0);if(pair.length>=2)acted=r.move(pair[0],pair[1]);}if(acted){moves++;nextAction=clock+speed;}
 }
 return {won:r.won,seconds:(r.duration-r.timeLeft)/1000,clicks,moves,round:r};
}

for(const [failures,gap,speed,tap]of [[0,1500,300,80],[3,4000,650,120]]){
 const rows=Array.from({length:500},(_,i)=>play(i+1,gap,failures,speed,tap));for(let i=0;i<rows.length;i++){assert(rows[i].won,'mode '+failures+' seed '+(i+1));assert.deepEqual(rows[i].round.stored,[6,6]);assert.deepEqual(rows[i].round.spawned,[48,48]);assert(!play(i+1,0,failures,speed,tap).won,'automatic supply alone must not finish');}rows.sort((a,b)=>a.seconds-b.seconds);console.log(JSON.stringify({duration:60000+failures*10000,runs:rows.length,min:rows[0].seconds,median:rows[250].seconds,max:rows[499].seconds,model:{gap,speed,tap}}));
}
console.log('PASS: both a fast 60s first attempt and slower assisted 90s attempts can finish; six bottles each, no surplus, no automatic-only wins.');

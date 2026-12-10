const assert=require('assert'),setup=require('./check-world-update.cjs');
(async()=>{
 const b=setup({container:true,dribbleDone:true,trainingStations:[0,1,2]});await new Promise(r=>setImmediate(r));const t=b.sandbox.test;
 t.state.zone='training';t.state.room=false;t.state.items=t.objects.map((_,i)=>i);t.state.trainingStations=[0,1,2];t.state.dribbleDone=true;assert(t.openShot());
 let seed=127;const math=Object.create(Math);math.random=()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296);b.sandbox.Math=math;
 const paths=[];
 for(let n=0;n<24;n++){
  t.beginAim();const profile=t.shotRun.powerPath,points=[];let previous=t.powerTarget(0);
  for(let ms=0;ms<=1500;ms++){
   const x=t.powerTarget(ms);assert(x>=255&&x<=545,'tracking target left reachable range');assert(Math.abs(x-previous)<.75,'tracking target jumped or accelerated beyond previous maximum speed');previous=x;if(ms%250===0)points.push(Math.round(x));
  }
  assert.strictEqual(t.shotRun.powerPath,profile,'tracking path changed mid-shot');paths.push(points.join(','));
 }
 assert(new Set(paths).size>20,'training tracking path repeats between shots');
 t.beginAim();Object.assign(t.shotRun,{phase:'power',lockedX:400,lockedY:100,powerElapsed:0,powerInside:0});
 while(t.shotRun.phase==='power'){const ms=Math.min(16,1500-t.shotRun.powerElapsed);t.shotRun.trackPoint={x:t.powerTarget(t.shotRun.powerElapsed+ms/2),y:300};t.stepPower(ms/1000);}
 assert.equal(t.shotRun.phase,'flight');assert.equal(t.shotRun.quality,1,'following the varied target did not count');assert(t.shotRun.ball.goal,'perfect tracking and central aim failed');
 let previous=1;for(let i=0;i<=1000;i++){const value=t.trainingFogBlend(i/1000);assert(value>=0&&value<=1);assert(value<=previous&&previous-value<.003,'depth colour has a discontinuity');previous=value;}
 assert.equal(t.trainingFogBlend(-1),1);assert.equal(t.trainingFogBlend(2),0);
 t.beginRunner();assert(!b.nodes['shot-left'].hidden&&!b.nodes['shot-right'].hidden);const r=t.shotRun.run;r.distance=649;r.x=r.targetX=400;t.stepRunner(.02);assert.equal(t.shotRun.phase,'runner-retry');assert(b.nodes['shot-left'].hidden&&b.nodes['shot-right'].hidden,'inactive arrows shown during retry');assert.equal(b.nodes['shot-score'].textContent,'');
 t.shotRun.mode='final';for(const ms of [0,250,750,1500])assert.equal(t.powerTarget(ms),400+145*Math.sin(ms*.0034+.35*Math.sin(ms*.0041)),'final match timing changed');
 console.log('PASS: varied continuous reachable training target, successful tracking, unchanged final timing, smooth depth colour, and retry controls without inactive arrows.');
})().catch(error=>{console.error(error);process.exitCode=1;});

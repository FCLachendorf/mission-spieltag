const assert=require('assert');
const setup=require('./check-world-update.cjs');
(async()=>{
  const b=setup({items:[0,1,2,3,4,5],container:true});
  await new Promise(resolve=>setImmediate(resolve));
  const t=b.sandbox.test;
  for(const distance of [0,450,4500,7899,7900])assert.equal(t.runnerGoalLayout(distance),null,'goal visible too early at '+distance);
  let previous=0;
  for(let distance=7901;distance<=9000;distance++){
    const goal=t.runnerGoalLayout(distance);
    assert(goal.w>=previous&&goal.alpha>=0&&goal.alpha<=1);
    previous=goal.w;
  }
  const finish=t.runnerGoalLayout(9000);
  assert.deepEqual(JSON.parse(JSON.stringify(finish)),{x:280,y:40,w:240,h:160,alpha:1},'approach must end at the shooting goal position and size');
  t.shotRun.run={x:400,distance:0,next:0};
  b.imageCalls.length=0;t.drawRunner(b.nodes.world.getContext('2d'),t.shotLayout());
  assert(!b.imageCalls.some(call=>call.src.includes('goal_small')),'goal rendered at course start');
  t.shotRun.run.distance=8999;b.imageCalls.length=0;
  t.drawRunner(b.nodes.world.getContext('2d'),t.shotLayout());
  assert(b.imageCalls.some(call=>call.src.includes('goal_small')),'goal missing during final approach');
  t.shotRun.run.distance=1400;b.imageCalls.length=0;t.drawRunner(b.nodes.world.getContext('2d'),t.shotLayout());
  assert(b.imageCalls.some(call=>call.src.includes('hurdle_low.png')),'new football hurdle missing');
  assert(b.imageCalls.some(call=>call.src.includes('props/box.png')),'existing material cart not reused');
  assert.equal(t.files.training_banner,'minigames/training/banner_fcl.png');
  for(const event of t.RUN_EVENTS){assert(event.blocked.length>0&&event.blocked.length<3,'all running lanes blocked');assert(t.RUN_LANES.some(x=>t.runnerPass(event,x)),'no safe route past training equipment');}
  b.imageCalls.length=0;t.drawWorldVignette();assert(b.imageCalls.length>0,'world edge effect missing');
  for(const id of ['shoot','kitchen','repair','goods-sort','deposit-game','computer','album','uwe-dialog','settings']){
    b.nodes[id].open=true;b.imageCalls.length=0;t.drawWorldVignette();
    assert.equal(b.imageCalls.length,0,'world blur rendered while '+id+' is open');b.nodes[id].open=false;
  }
  console.log('PASS: late goal, unchanged final geometry, football hurdle, shared material cart, safe course and world-only focus effect.');
})().catch(error=>{console.error(error);process.exitCode=1;});

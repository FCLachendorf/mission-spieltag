const assert=require('assert');
const setup=require('./check-world-update.cjs');
(async()=>{
  const b=setup({items:[0,1,2,3,4,5],container:true});
  await new Promise(resolve=>setImmediate(resolve));
  const t=b.sandbox.test;
  for(const distance of [0,450,t.RUN_LENGTH/2,t.RUN_LENGTH-1100])assert.equal(t.runnerGoalLayout(distance),null,'goal visible too early at '+distance);
  let previous=0;
  for(let distance=t.RUN_LENGTH-1099;distance<=t.RUN_LENGTH;distance++){
    const goal=t.runnerGoalLayout(distance);
    assert(goal.w>=previous&&goal.alpha>=0&&goal.alpha<=1);
    previous=goal.w;
  }
  const finish=t.runnerGoalLayout(t.RUN_LENGTH);
  t.shotRun.phase='x';t.shotRun.mode='training';t.shotRun.lastTime=null;b.imageCalls.length=0;t.drawShot(1000);
  const renderedGoal=b.imageCalls.find(call=>call.src.includes('goal_small')&&call.args[0]===finish.x);
  assert(renderedGoal,'shooting goal missing');assert.deepEqual([finish.x,finish.y,finish.w,finish.h],renderedGoal.args,'approach must end at the shooting goal position and size');assert.equal(finish.alpha,1);
  assert(finish.w<240,'training goal not reduced');
  const aim=t.trainingTarget({x:400,y:126});assert(aim.x>finish.x&&aim.x<finish.x+finish.w&&aim.y>finish.y&&aim.y<finish.y+finish.h,'aim guide outside displayed goal');
  t.shotRun.run={x:400,distance:0,next:0};
  b.imageCalls.length=0;t.drawRunner(b.nodes.world.getContext('2d'),t.shotLayout());
  assert(!b.imageCalls.some(call=>call.src.includes('goal_small')),'goal rendered at course start');
  t.shotRun.run.distance=t.RUN_LENGTH-1;b.imageCalls.length=0;
  t.drawRunner(b.nodes.world.getContext('2d'),t.shotLayout());
  assert(b.imageCalls.some(call=>call.src.includes('goal_small')),'goal missing during final approach');
  t.shotRun.run.distance=1400;b.imageCalls.length=0;t.drawRunner(b.nodes.world.getContext('2d'),t.shotLayout());
  assert(b.imageCalls.some(call=>call.src.includes('hurdle_low.png')),'new football hurdle missing');
  assert(b.imageCalls.some(call=>call.src.includes('props/box.png')),'existing material cart not reused');
  assert.equal(t.files.training_banner,'minigames/training/banner_fcl.png');
  for(const event of t.RUN_EVENTS){assert(event.blocked.length>0&&event.blocked.length<3,'all running lanes blocked');assert(t.RUN_LANES.some(x=>t.runnerPass(event,x)),'no safe route past training equipment');}
  b.imageCalls.length=0;t.drawWorldVignette();assert(!b.nodes['world-focus'].hidden,'world edge effect missing');
  for(const id of ['shoot','kitchen','repair','goods-sort','deposit-game','computer','album','uwe-dialog','settings']){
    b.nodes[id].open=true;b.imageCalls.length=0;t.drawWorldVignette();
    assert.equal(b.imageCalls.length,0,'world blur rendered while '+id+' is open');b.nodes[id].open=false;
  }
  console.log('PASS: late smaller goal, matching shooting geometry and aim, football props, safe course and world-only focus effect.');
})().catch(error=>{console.error(error);process.exitCode=1;});

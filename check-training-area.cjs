const assert=require('assert'),setup=require('./check-world-update.cjs');
(async()=>{
 const b=setup({container:true,items:[0,1,2,3,4,5]});await new Promise(r=>setImmediate(r));const t=b.sandbox.test;Object.assign(t.state,{zone:'training',room:false,x:320,y:470,items:t.objects.map((_,i)=>i),trainingSupplies:[],trainingStations:[],trainingCarry:null});
 const draw=()=>{b.imageCalls.length=0;for(const actor of t.trainingAreaActors())actor.draw();return b.imageCalls;};
 assert(draw().some(call=>call.src.includes('bench_front')),'training seating missing');assert(!draw().some(call=>call.src.includes('props/ball.png')),'loose balls appeared before both deliveries');
 for(const i of [0,1]){t.state.trainingCarry=i;assert(t.perform({type:'train-drop'}),'delivery failed');assert.equal(t.state.trainingCarry,null);assert(t.state.trainingSupplies.includes(i));}
 let ready=draw();assert(!ready.some(call=>call.src.includes('ball_bag_empty')),'bag emptied before stations were built');assert(!ready.some(call=>call.src.includes('props/ball.png')),'loose balls appeared before stations were built');assert(ready.some(call=>call.src.includes('props/box.png')),'material cart missing');
 t.state.trainingStations=[0,1];assert(!draw().some(call=>call.src.includes('ball_bag_empty')),'bag emptied with only two stations');
 t.state.trainingStations=[0,1,2];draw();ready=draw();assert.equal(ready.filter(call=>call.src.includes('props/ball.png')).length,3);assert(ready.some(call=>call.src.includes('ball_bag_empty')),'built training did not empty the bag');
 assert(!t.outdoorBlocked(250,400,'training'),'training entrance blocked');assert(!t.outdoorBlocked(320,470,'training'),'material drop is unreachable');for(const ball of t.TRAINING_AREA.balls)assert(!t.outdoorBlocked(ball.x,ball.y,'training'),'decorative ball blocks the pitch');
 const bench=t.TRAINING_AREA.benchFeet;assert(t.outdoorBlocked(bench.x+bench.w/2,bench.y+bench.h/2,'training'),'bench has no ground collision');assert(!t.trainingAreaBlocked(280,464,'base'),'training collision leaked into another area');
 for(const station of t.TRAIN_STATIONS)assert(!t.outdoorBlocked(station.x,station.y,'training'),'training station blocked');
 t.save();const reload=setup(JSON.parse(b.saved['fcl-mission-spieltag-v2']));await new Promise(r=>setImmediate(r));assert.deepEqual(Array.from(reload.sandbox.test.state.trainingSupplies),[0,1],'deliveries lost after reload');
 // The unchanged quiet turf is cached; approaching the goal still selects the finite field end.
 const v=t.shotLayout(),c=b.nodes.world.getContext('2d');t.drawTrainingGround(c,v,0);b.imageCalls.length=0;t.drawTrainingGround(c,v,2600);assert.equal(b.imageCalls.length,1,'turf is still projected strip-by-strip each moving frame');assert(!b.imageCalls.some(call=>call.src.includes('training_backdrop')),'backdrop regenerated while running');
 b.imageCalls.length=0;t.drawTrainingGround(c,v,t.RUN_LENGTH);assert.equal(b.imageCalls.length,2,'finite goal-area backdrop missing');
 console.log('PASS: material deliveries change the scene and persist, bench collision is local, entrance/stations/balls stay walkable, and running turf uses one cached draw.');
})().catch(error=>{console.error(error);process.exitCode=1;});

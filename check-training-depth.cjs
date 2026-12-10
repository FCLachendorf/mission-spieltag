const assert=require('assert'),setup=require('./check-world-update.cjs');
(async()=>{
 const b=setup({items:[0,1,2,3,4,5],container:true});await new Promise(r=>setImmediate(r));const t=b.sandbox.test,v=t.shotLayout(),ctx=b.nodes.world.getContext('2d'),kinds=new Set();let max=0;
 assert.equal(t.RUN_LENGTH,6750);assert(t.RUN_EVENTS.every(e=>e.d<t.RUN_LENGTH));assert.equal(t.RUN_EVENTS.length,20);
 for(let distance=0;distance<=t.RUN_LENGTH;distance+=100){const actors=t.trainingScenery(v,distance);max=Math.max(max,actors.length);for(const actor of actors){assert(t.trainingBoundsVisible(v,actor.bounds),'offscreen actor submitted');kinds.add(actor.kind);}}
 assert(max<160,'side scenery no longer bounded');for(const kind of ['tree1','tree2','bush1','bush2','bush3','snow_mid','snow_big','fence','banner'])assert(kinds.has(kind),'missing scenery '+kind);
 const render=()=>t.trainingScenery(v,2600).forEach(a=>a.draw(ctx));render();const cache=t.trainingTintCache.size;render();assert.equal(t.trainingTintCache.size,cache,'tints allocated again each frame');assert(cache>0&&cache<80);
 b.nodes.shoot.open=true;t.shotRun.mode='training';t.shotRun.phase='x';assert.equal(t.ghostContext(),null,'shooting idle tips are still active');t.updateGhost(120000);assert(!b.nodes['shot-ghost']||b.nodes['shot-ghost'].hidden);
 b.nodes.shoot.open=false;b.nodes.repair.open=true;t.repairRun.kind='clean';assert.equal(t.ghostContext(),'clean','window hints were removed too');
 console.log('PASS: shortened course, dense visible-only scenery, bounded tint cache, and no training idle hints while repair hints remain.');
})().catch(error=>{console.error(error);process.exitCode=1;});

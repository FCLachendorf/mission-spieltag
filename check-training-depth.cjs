const assert=require('assert'),setup=require('./check-world-update.cjs');
(async()=>{
 const b=setup({items:[0,1,2,3,4,5],container:true});await new Promise(r=>setImmediate(r));const t=b.sandbox.test,v=t.shotLayout(),ctx=b.nodes.world.getContext('2d'),kinds=new Set();let max=0;
 assert.equal(t.RUN_LENGTH,6750);assert(t.RUN_EVENTS.every(e=>e.d<t.RUN_LENGTH));assert.equal(t.RUN_EVENTS.length,20);
 for(let distance=0;distance<=t.RUN_LENGTH;distance+=100){const actors=t.trainingScenery(v,distance);max=Math.max(max,actors.length);for(const actor of actors){assert(t.trainingBoundsVisible(v,actor.bounds),'offscreen actor submitted');kinds.add(actor.kind);}}
 assert(max<160,'side scenery no longer bounded');for(const kind of ['tree1','tree2','training_tree3','training_tree4','bush1','bush2','bush3','snow_mid','snow_big','banner'])assert(kinds.has(kind),'missing scenery '+kind);
 assert(!kinds.has('fence'),'fence still generated in the fence-free test');assert(!kinds.has('floodlight_off'),'floodlight still on training course');
 assert.equal(t.trainingFieldEnd(0),112);const backEdge=t.trainingFieldEnd(t.RUN_LENGTH),goalFoot=t.TRAINING_GOAL.y+t.TRAINING_GOAL.h;assert(backEdge>112&&backEdge<goalFoot,'pitch must end just behind the goal');
 let lastEdge=112;for(let d=t.RUN_LENGTH-650;d<=t.RUN_LENGTH;d+=10){const edge=t.trainingFieldEnd(d);assert(edge>=lastEdge,'pitch end jumped backwards during the approach');lastEdge=edge;}
 const render=()=>t.trainingScenery(v,2600).forEach(a=>a.draw(ctx));render();const cache=t.trainingTintCache.size;render();assert.equal(t.trainingTintCache.size,cache,'tints allocated again each frame');assert(cache>0&&cache<80);
 b.nodes.shoot.open=true;t.shotRun.mode='training';t.shotRun.phase='x';assert.equal(t.ghostContext(),null,'shooting idle tips are still active');t.updateGhost(120000);assert(!b.nodes['shot-ghost']||b.nodes['shot-ghost'].hidden);
 for(const total of [0,7,137,999,1002]){t.state.trainingTotalGoals=total;t.trainingScoreHUD();assert.equal([0,1,2].map(n=>b.nodes['training-digit-'+n].textContent).join(''),String(Math.min(999,total)).padStart(3,'0'));assert.equal(b.nodes['training-total'].textContent,String(total));assert.equal(t.state.trainingTotalGoals,total,'scoreboard changed the saved goal total');assert.equal(b.nodes['training-score-overflow'].hidden,total<=999);}
 const lines=[];ctx.moveTo=(...args)=>lines.push(['move',...args]);ctx.lineTo=(...args)=>lines.push(['line',...args]);t.shotRun.lastTime=null;t.drawShot(1000);assert(lines.some((line,i)=>line[0]==='move'&&line[2]===goalFoot&&lines[i+1]?.[0]==='line'&&lines[i+1][2]===goalFoot),'goal line no longer at the foot of the posts');
 b.imageCalls.length=0;t.drawShot(1016);assert(!b.imageCalls.some(call=>call.src.includes('training_backdrop')),'static shooting scenery repainted every frame');assert(t.shotRun.aimTime>0,'cached scenery froze the aim marker');
 b.nodes['shot-canvas'].getBoundingClientRect=()=>({left:0,top:0,width:1280,height:720});b.imageCalls.length=0;t.drawShot(1032);assert(b.imageCalls.some(call=>call.src.includes('training_backdrop')),'shooting scenery did not refresh after viewport resize');
 b.nodes.shoot.open=false;b.nodes.repair.open=true;t.repairRun.kind='clean';assert.equal(t.ghostContext(),'clean','window hints were removed too');
 console.log('PASS: finite field behind aligned goal line, new trees without floodlights, three digit scoreboard including overflow, bounded scenery/cache, and no duplicate training tips.');
})().catch(error=>{console.error(error);process.exitCode=1;});

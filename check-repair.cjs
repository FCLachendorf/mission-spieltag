const assert=require('node:assert/strict'),fs=require('node:fs'),setup=require('./check-world-update.cjs');
(async()=>{
 const b=setup({items:[0,1,2,3,4,5],windowCleaned:true,shovel:true});await new Promise(r=>setImmediate(r));const t=b.sandbox.test;
 assert(t.openRepair('snow','material'));assert(b.nodes.repair.classes.has('snow-repair'));
 const e=(id,x,y=195)=>({pointerId:id,clientX:x,clientY:y,isPrimary:true,button:0,preventDefault(){}});
 assert(!t.beginSnowSweep(0,e(1,600)),'must start at shovel');assert(t.beginSnowSweep(0,e(1,28)));assert(!t.beginSnowSweep(1,e(2,28)),'one shovel at a time');
 assert(!t.moveSnowSweep(e(2,816)));assert.equal(t.repairRun.snow[0],0);assert(t.moveSnowSweep(e(1,422)));assert.equal(t.repairRun.snow[0],.5);
 assert(!t.moveSnowSweep(e(1,200)));assert.equal(t.repairRun.snow[0],.5,'backtracking adds no work');assert(!t.moveSnowSweep(e(1,800,1000)));assert.equal(t.repairRun.snow[0],.5);
 b.nodes['snow-0'].events.pointercancel(e(1,422));assert.equal(t.repairRun.snowPointer,null);assert(!b.nodes['snow-0'].classes.has('snow-active'));
 assert(!t.beginSnowSweep(0,e(1,28)),'resume at the actual front');assert(t.beginSnowSweep(0,e(1,422)));assert(t.moveSnowSweep(e(1,816)));assert.equal(t.repairRun.snow[0],1);assert(b.nodes['snow-0'].disabled);t.stopSnowPointer();
 assert(t.beginSnowSweep(1,e(1,28)));b.events.blur();assert.equal(t.repairRun.snowPointer,null);assert(t.beginSnowSweep(1,e(1,28)));assert(t.moveSnowSweep(e(1,816)));t.stopSnowPointer();
 assert(!t.state.entrances.material);assert(t.beginSnowSweep(2,e(1,28)));assert(t.moveSnowSweep(e(1,816)));assert(t.state.entrances.material);assert(!t.state.entrances.meeting);assert(!b.nodes.repair.open);
 // Keyboard alternative remains usable without dragging.
 assert(t.openRepair('snow','meeting'));for(let row=0;row<3;row++)for(let n=0;n<3;n++)b.nodes['snow-'+row].onclick({detail:0});assert(t.state.entranceCleared);
 const n=setup({items:[0,1,2,3,4,5]});await new Promise(r=>setImmediate(r));const nt=n.sandbox.test;assert(nt.openRepair('nails'));assert(nt.selectNail(0));n.nodes['repair-stick'].getBoundingClientRect=()=>({left:0,top:0,width:128,height:128});n.nodes['repair-stick'].events.pointerdown(e(4,128,64));assert.equal(n.nodes['repair-knob'].style.transform,'translate(36px,0px)');n.nodes['repair-stick'].events.pointerup(e(4,128,64));assert.equal(n.nodes['repair-knob'].style.transform,'');
 const css=fs.readFileSync('repair-scene.css','utf8'),html=fs.readFileSync('index.html','utf8');assert(css.includes('#repair.window-repair #repair-stick'));assert(css.includes('background:var(--gui-base)'));assert(html.indexOf('repair-scene.css')>html.indexOf('gui.css'));
 console.log('PASS: sweep starts at shovel, one pointer, absolute forward progress, no backtrack credit, no work outside row, cancel/blur/resume, both doors, keyboard alternative and centered window joystick.');
})().catch(e=>{console.error(e);process.exitCode=1;});

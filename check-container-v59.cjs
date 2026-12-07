const assert=require('node:assert/strict'),fs=require('fs'),setup=require('./check-world-update.cjs');
(async()=>{const b=setup({container:true,items:[0,1,2,3,4,5]});await new Promise(r=>setImmediate(r));const t=b.sandbox.test,k=t.RED_KEY;
 assert(k.x>t.MEETING.bench.x&&k.x+k.w<t.MEETING.bench.x+t.MEETING.bench.w);assert(k.y>t.MEETING.bench.y&&k.y<t.MEETING.bench.y+50);
 t.state.room='meeting';t.state.x=730;t.state.y=186;assert(!t.blocked(t.state.x,t.state.y));t.camera();const p=t.project(k.x+k.w/2,k.y+k.h/2);assert.equal(t.hitAction({clientX:p.x,clientY:p.y})?.id,'red-key');assert(k.x>700,'key must be far from future computer');
 t.openSouvenir('key');assert.equal(b.nodes['souvenir-description'].textContent,'NESEL TOR RUN');b.nodes.souvenir.close();
 b.sandbox.matchMedia=()=>({matches:true});t.updateMotionStatus();assert(b.nodes['motion-status'].textContent.includes('reduziert'));t.state.room=false;b.imageCalls.length=0;t.render(10);assert(!b.imageCalls.some(x=>x.src.includes('snowflake_')));
 b.sandbox.matchMedia=()=>({matches:false});t.updateMotionStatus();assert(b.nodes['motion-status'].textContent.includes('normal'));b.imageCalls.length=0;t.render(20);assert(b.imageCalls.some(x=>x.src.includes('snowflake_')));
 console.log('PASS: reachable key on bench, explicit hit area away from computer, unchanged cipher, device motion status, reduced-motion snow off and normal snow on.');
})().catch(e=>{console.error(e);process.exitCode=1;});

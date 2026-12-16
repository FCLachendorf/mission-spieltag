const fs=require('fs'),assert=require('assert'),browser=require('./check-browser-harness.cjs');
const html=fs.readFileSync('index.html','utf8').replace(/src="game.js[^\"]*"/,'src="/check-game.js"');
const source=fs.readFileSync('game.js','utf8').replaceAll('requestAnimationFrame(frame)','0').replace(/\}\)\(\);\s*$/,'globalThis.preview={get ready(){return ready},get state(){return state},openKitchen,kitchenRun,kitchenUI,kitchenTarget,fitKitchenScene,drawKitchenScene,imgs};})();');
browser({html,source,tag:'kiosk97',tempRoot:process.env.MISSION_CHECK_OUTPUT||require('os').tmpdir(),check:async({cdp,run,screenshot})=>{
 await cdp('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:1});
 await cdp('Emulation.setDeviceMetricsOverride',{width:844,height:390,deviceScaleFactor:2,mobile:true});
 await run(`for(const d of document.querySelectorAll('dialog[open]'))d.close();Object.assign(preview.state,{room:false,zone:'stadium',kiosk:true,kioskServed:false,lineCarry:false,shovel:false,carrying:null,trainingCarry:null,decorCarry:null,tutorials:['kiosk'],uweSeen:['intro','materials','ready','container','training','training-ready','practice-done','heating','matchday']});if(!preview.openKitchen())throw Error('kiosk closed');preview.kitchenRun.round.customers=[{id:1,slot:0,character:'julio',items:['sausage','fries','beer'],delivered:[],patience:60,maxPatience:60},{id:2,slot:1,character:'timo',items:['sausage'],delivered:[],patience:60,maxPatience:60},{id:3,slot:2,character:'chrissi',items:['fries','beer'],delivered:[],patience:60,maxPatience:60}];preview.kitchenUI()`);
 const sizes=[],shots=[];
 for(const [w,h,dpr]of [[844,390,2],[956,440,3],[1600,736,1],[1920,1080,1]]){
  await cdp('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:dpr,mobile:w<1000});
  const b=await run(`(()=>{document.querySelector('.kitchen-controls').style.bottom=innerWidth<1000?'21px':'';preview.fitKitchenScene();preview.kitchenUI();const s=document.getElementById('kitchen-scene').getBoundingClientRect(),c=document.getElementById('kitchen-art'),d=document.getElementById('kitchen').getBoundingClientRect(),f=document.querySelector('.kitchen-controls').getBoundingClientRect(),targets=[...document.querySelectorAll('#kitchen-scene .kitchen-hotspot')].filter(n=>n.getClientRects().length).map(n=>{const r=n.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2,hit=document.elementFromPoint(x,y),blockedByFooter=r.x<f.right&&r.right>f.x;return{id:n.id,x,y,w:r.width,h:r.height,freeHeight:Math.min(r.bottom,blockedByFooter?f.top:r.bottom)-Math.max(0,r.top),hit:hit?.closest('button')?.id};});return{x:s.x,y:s.y,w:s.width,h:s.height,screenW:d.width,screenH:d.height,bottom:s.bottom,right:s.right,backingW:c.width,backingH:c.height,ratio:devicePixelRatio,repeat:getComputedStyle(document.getElementById('kitchen'),'::before').display,footer:f.top,header:document.querySelector('.kitchen-top').getBoundingClientRect().bottom,orders:[...document.querySelectorAll('.kitchen-customer:not([hidden])')].map(n=>n.getBoundingClientRect().top),targets}})()`);
  assert(Math.abs(b.w/b.h-16/9)<.001,'stretched scene');
  assert(b.x<=.1&&b.y<=.1&&b.right>=w-.1&&b.bottom>=h-.1,'background does not cover viewport');
  assert(Math.abs(b.bottom-h)<.1,'floor not anchored to bottom');
  assert(b.backingW>=b.w*Math.min(2,dpr)-1&&b.backingH>=b.h*Math.min(2,dpr)-1,'low-resolution intermediate raster');
  assert.equal(b.repeat,'none');for(const y of b.orders)assert(y>=b.header-.5,'header covers order');
  for(const t of b.targets){assert(t.w>=43.99&&t.h>=43.99,'small '+t.id);assert(t.freeHeight>=43.99,'footer covers '+t.id);assert(t.x>=0&&t.x<=w&&t.y>=0&&t.y<=h,'offscreen '+t.id);assert.equal(t.hit,t.id,'covered '+t.id);}
  sizes.push(b);if(w!==1920)shots.push(await screenshot('full-screen-'+w));
 }
 await cdp('Emulation.setDeviceMetricsOverride',{width:844,height:390,deviceScaleFactor:2,mobile:true});await run('preview.fitKitchenScene();preview.kitchenUI()');
 const sprite=await run(`(()=>{const canvas=document.getElementById('kitchen-art'),c=canvas.getContext('2d'),old=c.drawImage,oldDraw=[];c.drawImage=function(img,...args){if(img?.src?.includes('/fc/')&&img.naturalHeight===128)oldDraw.push({sourceW:img.naturalWidth,sourceH:img.naturalHeight,w:args[2],h:args[3],sx:c.getTransform().a,sy:c.getTransform().d});return old.call(this,img,...args);};preview.drawKitchenScene();c.drawImage=old;return oldDraw;})()`);
 assert.equal(sprite.length,3);for(const s of sprite){assert.equal(s.sourceW,64);assert(s.w*s.sx>=64&&s.h*s.sy>=128,'character shrunk before display');assert(Math.abs(s.w*s.sx/(s.h*s.sy)-.5)<.001);}
 await run(`preview.kitchenRun.round.emptyBottles=3;preview.kitchenUI()`);
 assert(await run('[0,1,2].every(i=>preview.kitchenRun.round.prepBlocked(i))'));
 const p=await run(`(()=>{const s=document.getElementById('kitchen-scene').getBoundingClientRect(),p=FCLKioskScene.plates[0];return{x:s.x+(p.x+p.w/2)/320*s.width,y:s.y+118/180*s.height};})()`);
 await cdp('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{...p,id:1}]});await cdp('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
 assert.equal(await run('preview.kitchenRun.round.hand'),'empty-beer');
 const q=await run(`(()=>{const r=document.getElementById('kitchen-hit-empty-crate-0').getBoundingClientRect();return{x:r.x+r.width/2,y:r.y+r.height/2};})()`);
 await cdp('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{...q,id:1}]});await cdp('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
 assert.equal(await run('preview.kitchenRun.round.emptyCrates[0]'),1);assert(!await run('preview.kitchenRun.round.prepBlocked(0)'));
 await run('document.getElementById("kitchen-hint").click()');shots.push(await screenshot('shared-tutorial'));
 return{sizes,sprite,screenshots:shots};
}}).then(r=>{assert.equal(r.errors.length,0,r.errors.join('\n'));console.log(JSON.stringify(r));}).catch(e=>{console.error(e);process.exitCode=1;});

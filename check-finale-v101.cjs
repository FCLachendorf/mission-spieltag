const fs=require('fs'),path=require('path'),os=require('os'),assert=require('assert'),browser=require('./check-browser-harness.cjs');
const model=require('./finale-model.js'),roster=require('./penalty-roster.js');
assert.equal(model.RETRY_PRICE,25);assert.equal(model.clock(62000),'1:02');assert.equal(model.clock(3723000),'1:02:03');assert(!model.run(null,true).timingComplete);assert(model.run(null).timingComplete);assert.equal(model.snapshot({result:'bad'}),null);
assert(roster.players.every(p=>p.sprite));assert.equal(roster.get('soren').sprite,'sören');assert.equal(roster.get('tobi').sprite,'tobias');
for(const p of roster.players)for(const d of ['front','back','left','right'])for(const pose of ['s','w']){const b=fs.readFileSync(`assets/characters/penalty/fc/${p.sprite}/${d}_${pose}.png`);assert.equal(b.readUInt32BE(16),64);assert.equal(b.readUInt32BE(20),128);}
const html=fs.readFileSync('index.html','utf8').replace('<head>','<head><script>requestAnimationFrame=()=>{};</script>').replace(/src="game.js[^\"]*"/,'src="/check-game.js"');
const source=fs.readFileSync('game.js','utf8').replace(/\}\)\(\);\s*$/,'globalThis.preview={get ready(){return ready},get state(){return state},imgs,openPenaltySetup,startPenaltyTest,openFinaleAtPoint,openShot,closeShot,cupRun,shotRun,cupShooter,cupKeeper,cupPick,cupAdvance,cupTick,drawCupKeeper,drawPenaltyKeeper,drawShot,render,resize,releaseTimedShot,matchdayActions,performMatchday,worldDestination,outdoorBlocked,save,coins,showFinaleCredits,trackRun,selectWorldCharacter,WORLD_CHARACTERS,MATCHDAY,containerReplay};})();');
const output=process.env.MISSION_CHECK_OUTPUT||os.tmpdir(),exportDir=fs.mkdtempSync(path.join(output,'finale101-export-'));
browser({html,source,tag:'finale101',tempRoot:output,check:async({cdp,run,screenshot,sleep})=>{
 const shots=[],layouts=[];await cdp('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:1});await cdp('Emulation.setDeviceMetricsOverride',{width:844,height:390,deviceScaleFactor:2,mobile:true});
 await run('for(const d of document.querySelectorAll("dialog[open]"))d.close();if(!preview.startPenaltyTest())throw Error("setup closed");FCLTutorial.close(document.getElementById("penalty-setup"));preview.resize();preview.render(performance.now())');
 assert.equal(await run('document.querySelectorAll(".character-choices button").length'),20);assert.equal(await run('document.querySelectorAll(".penalty-person .penalty-face").length'),20);
 await run('Promise.all([...document.querySelectorAll(".penalty-person .penalty-face")].map(i=>i.decode()))');
 for(const [w,h]of [[667,375],[844,390],[956,440],[1920,1080],[390,844]]){
  await cdp('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:w<1000?2:1,mobile:w<1000});
  const b=await run(`(()=>{const d=document.getElementById('penalty-setup');d.style.paddingBottom='21px';const n=document.getElementById('penalty-setup-forward').getBoundingClientRect(),l=document.getElementById('penalty-setup-list').getBoundingClientRect();return{w:innerWidth,h:innerHeight,bottom:n.bottom,x:n.x,right:n.right,listH:l.height,overflow:d.scrollWidth>d.clientWidth,background:getComputedStyle(d).backgroundColor,backdrop:getComputedStyle(d,'::backdrop').backgroundColor};})()`);
  assert(b.bottom<=h-21&&b.bottom>0&&b.x>=0&&b.right<=w);assert(b.listH>50);assert(!b.overflow);if(w>=667)assert(await run('[...document.querySelectorAll(".penalty-person")].every(n=>{const a=n.getBoundingClientRect(),b=n.querySelector(".penalty-values").getBoundingClientRect();return b.top>=a.top-.5&&b.bottom<=a.bottom+.5})'),'ratings overlap rows at '+w);assert.equal(b.background,'rgba(0, 0, 0, 0)');layouts.push(b);if(w===667||w===844||w===1920)shots.push(await screenshot('tactics-'+w));
 }
 await cdp('Emulation.setDeviceMetricsOverride',{width:844,height:390,deviceScaleFactor:2,mobile:true});
 async function tap(selector){const p=await run(`(()=>{const b=document.querySelector(${JSON.stringify(selector)});b.scrollIntoView({block:'nearest'});const r=b.getBoundingClientRect();return{x:r.x+r.width/2,y:r.y+r.height/2};})()`);await cdp('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{...p,id:1}]});await cdp('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});}
 async function finishUwe(){for(let i=0;i<6&&await run('document.getElementById("uwe-dialog").open');i++)await tap('#uwe-next');}
 for(const [i,id]of ['chrissi','samuel','soren','tobi','markus'].entries()){await tap(`[data-player="${id}"]`);assert.equal(await run('document.getElementById("penalty-setup-next").disabled'),i<4);}
 await tap('#penalty-setup-forward');await sleep(350);await tap('[data-player=pierre]');await tap('#penalty-setup-next');
 assert(!await run('document.getElementById("penalty-setup").open'));assert(!await run('document.getElementById("shoot").open'));assert(!await run('document.getElementById("finale-intro").open'));
 assert.equal(await run('preview.state.x'),214);assert.equal(await run('preview.state.y'),492);
 const target=await run('preview.worldDestination()');assert.deepEqual(target,{x:450,y:255});
 assert(await run('Array.from({length:101},(_,i)=>{const t=i/100;return !preview.outdoorBlocked(214+(450-214)*t,492+(255-492)*t,"stadium")}).every(Boolean)'),'route from bench to upper spot blocked');
 await run('preview.render(performance.now())');shots.push(await screenshot('walk-to-spot'));
 const firstMoney=await run('preview.coins()');await run('preview.state.x=450;preview.state.y=255;preview.performMatchday(preview.matchdayActions().find(a=>a.id==="final-shoot"))');
 assert(await run('document.getElementById("finale-intro").open'));assert(!await run('document.getElementById("shoot").open'));assert.equal(await run('preview.coins()'),firstMoney);assert.equal(await run('preview.state.cupAttempts'),1);
 await sleep(1600);shots.push(await screenshot('badge-intro'));await tap('#finale-intro-start');assert(await run('document.getElementById("shoot").open'));
 const keepers=await run(`(()=>{const c=document.createElement('canvas').getContext('2d'),out=[];c.drawImage=(img,...args)=>out.push({src:img.src,w:img.naturalWidth,h:img.naturalHeight,args});for(const id of ['pierre','markus','tus'])for(const cell of [null,0,2,4,7,12])preview.drawPenaltyKeeper(c,900,id,cell,1);return out;})()`);
 assert.equal(keepers.length,18);for(const k of keepers){if(k.src.includes('/tus/'))assert([64,96].includes(k.w));else assert([80,120].includes(k.w));}
 // Play complete, legal three-pair matches through the actual aim/flight/keeper handlers.
 async function finishMatch(win){
  for(let i=0;i<3;i++){
   await run(`preview.cupRun.match.keeperCell=8;preview.shotRun.lockedX=256;preview.shotRun.lockedY=119;preview.shotRun.powerInside=${win?1500:0};preview.releaseTimedShot();preview.drawShot(performance.now()+1700);preview.cupTick((preview.cupRun.resultAt||preview.cupRun.transitionAt));preview.cupRun.match.botPlan.onTarget=${win?'false':'true'};preview.cupRun.match.botPlan.cell=5;preview.cupPick({x:280,y:133});preview.cupTick(preview.cupRun.selectionUntil);preview.cupRun.defendStarted=performance.now()-1700;preview.cupTick(performance.now());`);
   await run('preview.cupTick((preview.cupRun.resultAt||preview.cupRun.transitionAt))');
  }
  await run('preview.cupTick(performance.now()+1000);if(preview.cupRun.ceremony)preview.cupTick(preview.cupRun.ceremony.until)');
 }
 await finishMatch(false);assert(await run('document.getElementById("uwe-dialog").open'));await finishUwe();assert(await run('document.getElementById("finale-result").open'));assert.equal(await run('document.getElementById("finale-result").dataset.won'),'false');assert(!await run('preview.state.cupWon'));assert(!await run('preview.containerReplay()'));
 const loss=await run('JSON.stringify(preview.state.lastFinale)');assert.equal(JSON.parse(loss).away,3);shots.push(await screenshot('loss-card'));
 await tap('#finale-result-exit');await finishUwe();await run('preview.state.x=214;preview.state.y=492;preview.openPenaltySetup();document.getElementById("penalty-setup-forward").click()');await sleep(600);await tap('#penalty-setup-next');
 assert.equal(await run('JSON.stringify(preview.state.lastFinale)'),loss);
 await run('preview.state.economyCredit-=preview.coins();preview.save()');assert.equal(await run('preview.coins()'),0);await run('preview.state.zone="training";if(!preview.openShot("training"))throw Error("training locked after loss");preview.closeShot();preview.state.zone="stadium"');assert(!await run('preview.openFinaleAtPoint()'));assert.equal(await run('preview.state.cupAttempts'),1);assert.equal(await run('preview.state.cupRetrySpent'),0);
 await run('preview.state.trainingEarnings+=30;preview.save();preview.openFinaleAtPoint()');assert.equal(await run('preview.coins()'),5);assert.equal(await run('preview.state.cupRetrySpent'),25);assert.equal(await run('preview.state.cupAttempts'),2);
 const originalBackup=await run('localStorage.getItem("fcl-mission-spieltag-v2-container-backup")');assert(originalBackup);
 // Reload during the intro must keep the paid entry, lineup and paused match.
 await cdp('Page.navigate',{url:await run('location.href')});await sleep(250);for(let i=0;i<180;i++){try{if(await run('!!globalThis.preview?.ready')){await run('if(FCLLaunchUI.busy())document.getElementById("launch-primary").click()');break;}}catch{}await sleep(100);}
 await run('for(const d of document.querySelectorAll("dialog[open]"))d.close();preview.openFinaleAtPoint()');assert.equal(await run('preview.coins()'),5);assert.equal(await run('preview.state.cupRetrySpent'),25);assert.equal(await run('preview.state.cupAttempts'),2);assert(await run('document.getElementById("finale-intro").open'));
 await tap('#finale-intro-start');await finishMatch(true);assert(await run('document.getElementById("uwe-dialog").open'));await finishUwe();assert(await run('preview.state.cupWon'));assert(await run('preview.containerReplay()'));assert.equal(await run('document.getElementById("finale-result").dataset.won'),'true');assert(!await run('document.getElementById("container-replays").hidden'));
 const win=await run('JSON.stringify(preview.state.lastFinale)');assert.equal(JSON.parse(win).attempt,2);assert.equal(JSON.parse(win).home,3);
 for(const [w,h]of [[844,390],[956,440],[1920,1080],[390,844]]){
  await cdp('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:w<1000?2:1,mobile:w<1000});
  const b=await run(`(()=>{const c=document.getElementById('finale-card'),r=c.getBoundingClientRect(),b=document.getElementById('finale-result-exit').getBoundingClientRect();return{w:innerWidth,h:innerHeight,cardW:c.width,cardH:c.height,x:r.x,y:r.y,right:r.right,bottom:r.bottom,buttonBottom:b.bottom,buttonH:b.height,hit:document.elementFromPoint(b.x+b.width/2,b.y+b.height/2)?.id};})()`);
  assert.equal(b.cardW,1080);assert.equal(b.cardH,1920);assert(b.x>=0&&b.y>=0&&b.right<=w+.1);assert(b.buttonBottom<=h+.1);assert.equal(b.hit,'finale-result-exit');shots.push(await screenshot('win-'+w));
 }
 await cdp('Browser.setDownloadBehavior',{behavior:'allow',downloadPath:exportDir,eventsEnabled:true});await tap('#finale-result-save');
 let exported;for(let i=0;i<100;i++){exported=fs.readdirSync(exportDir).find(n=>n.endsWith('.png'));if(exported)break;await sleep(50);}assert(exported,'no exported PNG');const png=fs.readFileSync(path.join(exportDir,exported));assert.equal(png.readUInt32BE(16),1080);assert.equal(png.readUInt32BE(20),1920);assert(png.length>10000);
 await tap('#finale-result-exit');await finishUwe();await run('preview.state.trainingEarnings+=15;preview.save();document.getElementById("menu").click();document.getElementById("finale-card-open").click()');assert.equal(await run('JSON.stringify(preview.state.lastFinale)'),win,'exported result changed during freeplay');
 await tap('#finale-result-exit');await cdp('Emulation.setDeviceMetricsOverride',{width:844,height:390,deviceScaleFactor:2,mobile:true});
 await cdp('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
 await run('preview.openPenaltySetup();document.querySelectorAll(".penalty-person[aria-pressed=false]").forEach(b=>b.click());document.getElementById("penalty-setup-forward").click()');await sleep(600);await run('document.getElementById("penalty-setup-next").click();preview.openFinaleAtPoint()');
 assert.equal(await run('preview.state.cupRetrySpent'),25);assert.equal(await run('preview.state.cupAttempts'),3);assert.equal(await run('preview.state.cupLineup.selected.length'),20);assert.equal(await run('document.getElementById("finale-intro").dataset.reduced'),'true');await run('FCLFinaleUI.finishIntro();preview.closeShot()');
 assert.equal(await run('localStorage.getItem("fcl-mission-spieltag-v2-container-backup")'),originalBackup);
 return{layouts,players:20,keepers:keepers.length,loss:JSON.parse(loss),win:JSON.parse(win),paidOnce:true,freeplay:true,export:{file:path.join(exportDir,exported),bytes:png.length},screenshots:shots};
}}).then(r=>{assert.equal(r.errors.length,0,r.errors.join('\n'));console.log(JSON.stringify(r));}).catch(e=>{console.error(e);process.exitCode=1;});

const fs=require('fs'),assert=require('assert'),browser=require('./check-browser-harness.cjs');
const roster=require('./penalty-roster.js'),{PenaltyMatch}=require('./matchday-engine.js');
const expected=[[6,7],[3,10],[8,7],[1,4],[9,8],[9,5],[7,6],[5,5],[8,9],[2,6],[1,7],[8,10],[8,7],[7,6],[10,10],[6,8],[8,9],[5,3],[5,6],[2,10]];
assert.deepEqual(roster.players.map(p=>[p.safety,p.power]),expected);
assert.equal(roster.get('pierre').keeping,7.8);assert.equal(roster.get('markus').height,1.67);
const lineup={selected:['chrissi','markus','pierre','jamie','samuel'],keeper:'markus'};
assert(roster.valid(lineup));assert(!roster.valid({...lineup,selected:lineup.selected.slice(0,4)}));
assert(!roster.valid({...lineup,keeper:'julio'}));assert(!roster.valid({...lineup,keeper:'nobody'}));
assert.deepEqual(roster.selection({selected:['markus','markus','nobody'],keeper:'nobody'}).selected,['markus']);
assert.equal(new Set(roster.order(lineup)).size,20);assert.deepEqual(roster.order(lineup).slice(0,5),lineup.selected);
for(let i=0;i<60;i++)assert.equal(roster.shooter(lineup,i).id,roster.order(lineup)[i%20]);
assert(roster.shotTuning('samuel').aimRate<roster.shotTuning('julio').aimRate);
assert(roster.shotTuning('samuel').controlHalfWidth>roster.shotTuning('julio').controlHalfWidth);
assert(roster.keeperTuning('pierre').reactionMs>roster.keeperTuning('markus').reactionMs);
const weak=roster.shotTuning('timo'),strong=roster.shotTuning('samuel'),target=roster.point(6);
const shoot=tuning=>{const m=new PenaltyMatch('classic',()=>.5);m.keeperCell=7;return m.shoot(6,true,{target,reach:30+Math.max(0,tuning.flightMs-180)*.07});};
assert(shoot(weak).saved);assert(shoot(strong).goal);
const noAutoGoal=new PenaltyMatch('classic',()=>.5);assert(!noAutoGoal.shoot(6,false).goal);
assert(!PenaltyMatch.saves(null,7,{target:roster.point(7),reach:100}));
const defend=id=>{const m=new PenaltyMatch('classic',()=>.5);m.shoot(0,false);m.botPlan={cell:6,onTarget:true};return m.defend(7,{target:roster.point(6),reach:roster.keeperTuning(id).reach});};
assert(!defend('markus').saved);assert(defend('pierre').saved);
// Match ending remains paired in sudden death, with saved progress in both roles.
let seed=4;const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
let match=new PenaltyMatch('classic',random);
for(let i=0;i<12;i++){match.shoot(null,false);match=PenaltyMatch.restore(match.snapshot(),random);assert.equal(match.phase,'defend');match.botPlan.onTarget=false;match.defend(null);assert.equal(match.result,null);match=PenaltyMatch.restore(match.snapshot(),random);assert.equal(match.phase,'shoot');}
match.keeperCell=14;match.shoot(0,true);assert.equal(match.result,null);match.botPlan.onTarget=false;match.defend(null);assert.equal(match.result,'home');
const html=fs.readFileSync('index.html','utf8').replace('<head>','<head><script>requestAnimationFrame=()=>{};</script>').replace(/src="game.js[^\"]*"/,'src="/check-game.js"');
const source=fs.readFileSync('game.js','utf8').replace(/\}\)\(\);\s*$/,'globalThis.preview={get ready(){return ready},get state(){return state},imgs,openPenaltySetup,startPenaltyTest,openShot,closeShot,cupRun,shotRun,cupShooter,cupKeeper,cupPick,cupAdvance,cupTick,drawCupKeeper,drawShot,aimMarkers,shotHUD,releaseTimedShot,matchdayActions,worldDestination,outdoorBlocked,save};})();');
browser({html,source,tag:'penalty100',tempRoot:process.env.MISSION_CHECK_OUTPUT||require('os').tmpdir(),check:async({cdp,run,screenshot,sleep})=>{
 const shots=[],layouts=[];await cdp('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:1});
 await cdp('Emulation.setDeviceMetricsOverride',{width:844,height:390,deviceScaleFactor:2,mobile:true});
 await run('for(const d of document.querySelectorAll("dialog[open]"))d.close();if(!preview.startPenaltyTest())throw Error("setup closed");');
 assert.equal(await run('document.querySelectorAll(".penalty-person").length'),20);
 assert(await run('document.getElementById("penalty-setup-next").disabled'));
 assert(await run('!preview.outdoorBlocked(214,492,"stadium")'));
 const backup=await run('localStorage.getItem("fcl-mission-spieltag-v2-container-backup")');assert(backup);
 async function tap(selector){const p=await run(`(()=>{const n=document.querySelector(${JSON.stringify(selector)});n.scrollIntoView({block:'nearest'});const r=n.getBoundingClientRect();return{x:r.x+r.width/2,y:r.y+r.height/2};})()`);await cdp('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{...p,id:1}]});await cdp('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});}
 for(const [i,id]of lineup.selected.entries()){await tap(`[data-player="${id}"]`);assert.equal(await run('document.getElementById("penalty-setup-next").disabled'),i<4);}
 assert.equal(await run('document.querySelector("[data-player=samuel] .penalty-number").textContent'),'5');
 await tap('[data-player=markus]');assert(await run('document.getElementById("penalty-setup-next").disabled'));
 assert.equal(await run('document.querySelector("[data-player=pierre] .penalty-number").textContent'),'2');
 await tap('[data-player=markus]');
 // A real finger swipe must scroll the list without toggling a player.
 const beforeSwipe=await run('JSON.stringify(preview.state.penaltySelection)');
 await run('document.getElementById("penalty-setup-list").scrollTop=0');
 await cdp('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:430,y:260,id:1}]});
 for(let y=240;y>=90;y-=25){await cdp('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:430,y,id:1}]});await sleep(20);}
 await cdp('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await sleep(150);
 assert(await run('document.getElementById("penalty-setup-list").scrollTop>60'),'finger swipe did not scroll');
 assert.equal(await run('JSON.stringify(preview.state.penaltySelection)'),beforeSwipe,'scroll gesture selected a player');
 for(const [w,h,dpr]of [[844,390,2],[956,440,3],[1920,1080,1],[390,844,2]]){
  await cdp('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:dpr,mobile:w<1000});
  const layout=await run(`(()=>{const d=document.getElementById('penalty-setup');d.style.paddingBottom='21px';const l=document.getElementById('penalty-setup-list'),b=document.getElementById('penalty-setup-next'),r=b.getBoundingClientRect(),a=l.getBoundingClientRect(),p=l.firstElementChild.getBoundingClientRect();return{w:innerWidth,h:innerHeight,x:r.x,y:r.y,right:r.right,bottom:r.bottom,buttonW:r.width,buttonH:r.height,listTop:a.top,listBottom:a.bottom,rowH:p.height,scroll:l.scrollHeight>l.clientHeight,overflow:d.scrollWidth>d.clientWidth,hit:document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)?.id};})()`);
  assert(layout.scroll);assert(!layout.overflow);assert(layout.rowH>=44&&layout.buttonH>=44&&layout.buttonW>=44);assert(layout.listBottom<=layout.y&&layout.listTop>0);assert(layout.x>=0&&layout.right<=w&&layout.bottom<=h);assert.equal(layout.hit,'penalty-setup-next');assert(layout.bottom<=h-21);layouts.push(layout);
  if(w!==956){await run('document.getElementById("penalty-setup-list").scrollTop=0');shots.push(await screenshot('shooters-'+w));}
 }
 await cdp('Emulation.setDeviceMetricsOverride',{width:844,height:390,deviceScaleFactor:2,mobile:true});
 await run('document.getElementById("penalty-setup-list").scrollTop=0;document.querySelector("[data-player=chrissi]").focus()');
 await cdp('Input.dispatchKeyEvent',{type:'keyDown',key:'Enter',code:'Enter',windowsVirtualKeyCode:13,text:'\r'});await cdp('Input.dispatchKeyEvent',{type:'keyUp',key:'Enter',code:'Enter',windowsVirtualKeyCode:13});
 assert(!await run('preview.state.penaltySelection.selected.includes("chrissi")'),'keyboard toggled twice');
 await tap('[data-player=chrissi]');await tap('#penalty-setup-next');assert.equal(await run('document.getElementById("penalty-setup").dataset.step'),'keepers');
 assert(await run('document.getElementById("penalty-setup-next").disabled'));
 await tap('[data-player=markus]');assert(!await run('document.getElementById("penalty-setup-next").disabled'));
 shots.push(await screenshot('keeper-markus'));await tap('#penalty-setup-back');assert.equal(await run('document.querySelector("[data-player=markus] .penalty-number").textContent'),'4');
 await tap('#penalty-setup-next');assert.equal(await run('document.querySelector("[data-player=markus]").getAttribute("aria-pressed")'),'true');
 const selected=await run('JSON.stringify(preview.state.penaltySelection)');await tap('#penalty-setup-next');
 assert(!await run('document.getElementById("penalty-setup").open'));assert(await run('document.getElementById("shoot").open'));
 assert.equal(await run('JSON.stringify(preview.state.cupLineup)'),selected);assert.equal(await run('preview.cupKeeper().id'),'markus');
 await run('document.getElementById("cup-start").click()');assert.equal(await run('preview.cupShooter().id'),'pierre');
 assert(await run('document.getElementById("shot-stage").textContent.includes("Pierre")'));
 // The chosen shooter persists through flight; the power value sets the actual duration.
 await run('preview.shotRun.lockedX=256;preview.shotRun.lockedY=119;preview.shotRun.powerInside=1500;preview.cupRun.match.keeperCell=14;preview.releaseTimedShot();preview.drawShot(performance.now()+1)');
 assert.equal(await run('preview.shotRun.ball.shooterId'),'pierre');assert.equal(await run('preview.shotRun.ball.duration'),545);assert(await run('preview.shotRun.ball.goal'));
 await run('preview.drawShot(performance.now()+1000);preview.cupAdvance();preview.drawShot(performance.now())');
 assert.equal(await run('preview.shotRun.phase'),'keeper-ready');assert.equal(await run('preview.shotRun.cupShooterId'),'pierre');assert.equal(await run('document.getElementById("shot-stage").textContent'),'MARKUS IM TOR');
 const keeperArt=await run(`(()=>{const c=document.createElement('canvas').getContext('2d'),old=c.drawImage,calls=[];c.drawImage=(img,...args)=>calls.push({src:img.src,args});preview.drawCupKeeper(c,900);return calls;})()`);
 assert(keeperArt.some(a=>a.src.includes('markus_idle_')));assert(!keeperArt.some(a=>a.src.includes('pierre_idle_')));
 await run('preview.cupAdvance();preview.cupRun.defendStarted=performance.now()-600');assert(!await run('preview.cupPick({x:400,y:177})'),'late Markus input accepted');
 await run('preview.cupRun.defendStarted=performance.now()-1100;preview.cupTick(performance.now());preview.closeShot();preview.openPenaltySetup()');
 assert(!await run('document.getElementById("penalty-setup").open'),'mid-match lineup editable');assert(await run('document.getElementById("shoot").open'));
 assert.equal(await run('localStorage.getItem("fcl-mission-spieltag-v2-container-backup")'),backup);
 const saved=await run('JSON.stringify({lineup:preview.state.cupLineup,match:preview.state.cupData})');
 await run('location.reload()');for(let i=0;i<120;i++){try{if(await run('!!preview?.ready'))break;}catch{}await sleep(100);}
 assert.equal(await run('JSON.stringify({lineup:preview.state.cupLineup,match:preview.state.cupData})'),saved);
 await run('for(const d of document.querySelectorAll("dialog[open]"))d.close();preview.openPenaltySetup();preview.drawShot(performance.now())');
 assert.equal(await run('preview.cupKeeper().id'),'markus');shots.push(await screenshot('resumed-final'));
 // An ended match can be prepared again; cancelling saves only the draft.
 await run('preview.closeShot();preview.cupRun.match.home=[false,false,false,false,false];preview.cupRun.match.away=[true,true,true,false,false];preview.state.cupData=preview.cupRun.match.snapshot();preview.save();preview.openPenaltySetup()');
 assert(await run('document.getElementById("penalty-setup").open'));
 const oldMatch=await run('JSON.stringify(preview.state.cupData)'),oldLineup=await run('JSON.stringify(preview.state.cupLineup)');
 await run('document.querySelectorAll(".penalty-person[aria-pressed=false]").forEach(b=>b.click())');
 assert.equal(await run('preview.state.penaltySelection.selected.length'),20);
 assert.equal(await run('document.querySelectorAll(".penalty-number:not(:empty)").length'),20);
 await cdp('Input.dispatchKeyEvent',{type:'keyDown',key:'Escape',code:'Escape',windowsVirtualKeyCode:27});await cdp('Input.dispatchKeyEvent',{type:'keyUp',key:'Escape',code:'Escape',windowsVirtualKeyCode:27});
 assert(!await run('document.getElementById("penalty-setup").open'));
 assert.equal(await run('JSON.stringify(preview.state.cupData)'),oldMatch);assert.equal(await run('JSON.stringify(preview.state.cupLineup)'),oldLineup);
 await run('preview.openPenaltySetup();document.getElementById("penalty-setup-next").click();document.querySelector("[data-player=pierre]").click();document.getElementById("penalty-setup-next").click();document.getElementById("cup-start").click()');
 assert.equal(await run('preview.state.cupLineup.selected.length'),20);assert.equal(await run('preview.cupKeeper().id'),'pierre');assert.equal(await run('preview.cupRun.match.home.length'),0);
 const faces=await run('Promise.all([...document.querySelectorAll("#penalty-setup-list img")].map(i=>i.decode())).then(()=>true)');assert(faces);
 return{roster:20,layouts,keeperArt,savedLineup:JSON.parse(selected),backupUnchanged:true,screenshots:shots};
}}).then(r=>{assert.equal(r.errors.length,0,r.errors.join('\n'));console.log(JSON.stringify(r));}).catch(e=>{console.error(e);process.exitCode=1;});

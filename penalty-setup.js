'use strict';
(() => {
 const $=id=>document.getElementById(id),model=globalThis.FCLPenalty;
 let config=null,draft=model.selection(null),step='shooters',displayOrder=[],rows=[],flipping=false,flipTimers=[];
 const format=n=>String(n).replace('.',',');
 const busy=()=>flipping||globalThis.FCLTutorial?.busy($('penalty-setup'));
 function portrait(player){
  const circle=document.createElement('span');circle.className='penalty-portrait';circle.setAttribute('aria-hidden','true');
  const face=document.createElement('img');face.className='penalty-face';face.src='assets/characters/penalty/fc/'+player.sprite+'/front_s.png?v=106';face.alt='';face.draggable=false;
  const selected=document.createElement('img');selected.className='penalty-selected';selected.src=config.assets.profile_selected.src;selected.alt='';selected.draggable=false;
  const overlay=document.createElement('canvas');overlay.className='penalty-number';overlay.width=overlay.height=64;
  const frame=document.createElement('img');frame.className='penalty-profile-frame';frame.src=config.assets.profile_circle.src;frame.alt='';frame.draggable=false;const crop=document.createElement('span');crop.className='penalty-head';crop.append(face);circle.append(crop,selected,overlay,frame);return circle;
 }
 function rating(value,label,unit='/10'){
  const n=document.createElement('span');n.className='penalty-rating';const title=document.createElement('small'),score=document.createElement('b');title.textContent=label;score.textContent=format(value)+unit;
  if(unit==='/10'){const t=Math.max(0,Math.min(1,(value-1)/9));score.style.color=`hsl(${Math.round(t*125)} 62% ${Math.round(39-t*10)}%)`;}
  n.append(title,score);return n;
 }
 function drawNumber(canvas,value){
  canvas.textContent=value;const c=canvas.getContext('2d');c.clearRect(0,0,64,64);if(!value)return;c.font='28px Minecraftia,monospace';let m=c.measureText(value),w=m.actualBoundingBoxLeft+m.actualBoundingBoxRight;
  if(w>46){c.font=(28*46/w)+'px Minecraftia,monospace';m=c.measureText(value);}
  const x=32+(m.actualBoundingBoxLeft-m.actualBoundingBoxRight)/2,y=32+(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2;c.fillStyle='#4e0b0b';c.fillText(value,x+2,y+2);c.fillStyle='#fff4d8';c.fillText(value,x,y);
 }
 function update(){
  const keeper=step==='keepers';
  for(const {player,button,number}of rows){const at=draft.selected.indexOf(player.id),chosen=keeper?draft.keeper===player.id:at>=0;button.setAttribute('aria-pressed',String(chosen));drawNumber(number,chosen&&!keeper?String(at+1):'');button.setAttribute('aria-label',player.name+(keeper?', Torwart':', Schütze')+(chosen?keeper?', ausgewählt':', Nummer '+(at+1):''));}
  const allowed=keeper?model.valid(draft):draft.selected.length>=5;$('penalty-setup-next').disabled=flipping||!allowed;$('penalty-setup-back').disabled=flipping;
  $('penalty-setup-prev').hidden=!keeper;$('penalty-setup-forward').hidden=keeper;$('penalty-setup-prev').disabled=flipping;$('penalty-setup-forward').disabled=flipping||!allowed;
  $('penalty-setup-next').hidden=!keeper;
  $('penalty-setup-count').hidden=keeper;$('penalty-setup-count').textContent=draft.selected.length+'/5';
 }
 function mixedPlayers(){
  const list=[...model.players];for(let i=list.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[list[i],list[j]]=[list[j],list[i]];}
  if(list.every((p,i)=>p===model.players[i]))list.push(list.shift());return list;
 }
 function build(){
  const keeper=step==='keepers';$('penalty-setup').dataset.step=step;$('penalty-board-players').dataset.role=step;
  $('penalty-setup-title').textContent=keeper?'Torwart auswählen':'Schützenreihenfolge festlegen';$('penalty-board-players').setAttribute('aria-label',keeper?'Torwart auswählen':'Schützenreihenfolge');
  $('penalty-setup-back').textContent='Verlassen';$('penalty-setup-next').textContent='Aufstellen';rows=[];
  const buttons=(keeper?model.players.filter(p=>p.keeping!==null):displayOrder).map(player=>{
   const b=document.createElement('button');b.type='button';b.className='penalty-person';b.dataset.player=player.id;
   const face=portrait(player),name=document.createElement('span'),values=document.createElement('span');name.className='penalty-name';name.textContent=player.name;values.className='penalty-values';
   if(keeper)values.append(rating(player.keeping,'Torwartstärke'),rating(player.height.toFixed(2),'Größe',' m'));
   else values.append(rating(player.safety,'Elfmetersicherheit'),rating(player.power,'Schusskraft'));
   b.append(face,name,values);
   b.onclick=()=>{if(busy())return;if(keeper)draft.keeper=player.id;else{const i=draft.selected.indexOf(player.id);if(i>=0)draft.selected.splice(i,1);else draft.selected.push(player.id);}config?.onChange?.(model.selection(draft));update();};
   rows.push({player,button:b,number:face.querySelector('.penalty-number')});return b;
  });
  $('penalty-board-players').replaceChildren(...buttons);if(keeper)for(const id of ['markus','pierre']){const title=document.createElement('span');title.className='penalty-goal-title';title.dataset.keeper=id;title.textContent='Letzte 10 Elfmeter';$('penalty-board-players').append(title);}update();
 }
 function setBoard(pose){$('penalty-board-art').src=config.assets['coaching_'+pose].src;}
 function focusPage(){rows[0]?.button.focus({preventScroll:true});}
 function clearFlip(){flipTimers.forEach(clearTimeout);flipTimers=[];flipping=false;$('penalty-setup').dataset.flipping='false';}
 function turn(to){
  if(busy())return;const poses=to==='keepers'?['front','1','2','3','back']:['back','3','2','1','front'];
  const scroll=$('penalty-setup-list').scrollTop;flipping=true;$('penalty-setup').dataset.flipping='true';update();
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){step=to;setBoard(poses[4]);build();$('penalty-setup-list').scrollTop=scroll;clearFlip();update();focusPage();return;}
  poses.forEach((pose,i)=>flipTimers.push(setTimeout(()=>{if(config)setBoard(pose);},i*55)));
  flipTimers.push(setTimeout(()=>{if(!config)return;step=to;build();$('penalty-setup-list').scrollTop=scroll;clearFlip();update();focusPage();},275));
 }
 function close(){if(!$('penalty-setup').open)return;globalThis.FCLTutorial?.close($('penalty-setup'),false);clearFlip();const previous=config;config=null;$('penalty-setup').close();previous?.onClose?.();}
 $('penalty-setup-back').onclick=()=>{if(!busy())close();};
 $('penalty-setup-prev').onclick=()=>{if(step==='keepers')turn('shooters');};
 $('penalty-setup-forward').onclick=()=>{if(step==='shooters'&&draft.selected.length>=5)turn('keepers');};
 $('penalty-setup-next').onclick=()=>{if(busy())return;if(step==='shooters'){if(draft.selected.length>=5)turn('keepers');}else if(model.valid(draft)){const value=model.selection(draft),submit=config?.onSubmit;close();submit?.(value);}};
 let outsideTap=null;
 function outsideBoard(e){const r=$('penalty-board').getBoundingClientRect();return e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom;}
 $('penalty-setup').addEventListener('pointerdown',e=>{outsideTap=!busy()&&e.isPrimary&&e.button===0&&!e.target.closest?.('button')&&outsideBoard(e)?{x:e.clientX,y:e.clientY}:null;});
 $('penalty-setup').addEventListener('pointercancel',()=>outsideTap=null);
 $('penalty-setup').addEventListener('click',e=>{const start=outsideTap;outsideTap=null;if(start&&!busy()&&!e.target.closest?.('button')&&outsideBoard(e)&&Math.hypot(e.clientX-start.x,e.clientY-start.y)<8){e.preventDefault();e.stopPropagation();close();}});
 document.fonts.ready.then(()=>{if(config)update();});
 $('penalty-setup').addEventListener('cancel',e=>{e.preventDefault();if(!busy())close();});
 globalThis.FCLPenaltySetup={open(options){if($('penalty-setup').open)return false;config=options;draft=model.selection(options.selection);displayOrder=mixedPlayers();step='shooters';clearFlip();setBoard('front');build();$('penalty-setup').showModal();$('penalty-setup-list').scrollTop=0;rows[0]?.button.focus({preventScroll:true});return true;},close};
})();

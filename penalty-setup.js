'use strict';
(() => {
 const $=id=>document.getElementById(id),model=globalThis.FCLPenalty;
 let config=null,draft=model.selection(null),step='shooters',rows=[],flipping=false,flipTimers=[];
 const format=n=>String(n).replace('.',',');
 const busy=()=>flipping||globalThis.FCLTutorial?.busy($('penalty-setup'));
 function portrait(player){
  const circle=document.createElement('span');circle.className='penalty-portrait';circle.setAttribute('aria-hidden','true');
  const face=document.createElement('img');face.className='penalty-face';face.src='assets/characters/penalty/fc/'+player.sprite+'/front_s.png?v=102';face.alt='';face.draggable=false;
  const overlay=document.createElement('span');overlay.className='penalty-number';
  const frame=document.createElement('img');frame.className='penalty-profile-frame';frame.src=config.assets.profile_circle.src;frame.alt='';frame.draggable=false;const crop=document.createElement('span');crop.className='penalty-head';crop.append(face);circle.append(crop,overlay,frame);return circle;
 }
 function rating(value,label){const n=document.createElement('span');n.className='penalty-rating';n.textContent=format(value)+'/10';n.setAttribute('aria-label',label+' '+format(value)+' von 10');return n;}
 function history(player){
  const plot=document.createElement('span');plot.className='penalty-history';plot.setAttribute('aria-label','Fiktive letzte zehn Elfmeter: fünf gehalten, fünf Tore');
  const goal=document.createElement('img');goal.src=config.assets.goal_large.src;goal.alt='';goal.draggable=false;plot.append(goal);
  const positions=[[.18,.24],[.78,.27],[.49,.18],[.3,.51],[.69,.55],[.13,.77],[.87,.74],[.42,.66],[.57,.82],[.52,.42]];
  positions.forEach(([x,y],i)=>{const dot=document.createElement('span');dot.className='penalty-history-dot '+(i%2===0?'saved':'goal');dot.style.left=(9+(player.id==='pierre'?1-x:x)*82)+'%';dot.style.top=(12+y*62)+'%';dot.setAttribute('aria-hidden','true');plot.append(dot);});
  const title=document.createElement('small');title.textContent='LETZTE 10';plot.append(title);return plot;
 }
 function update(){
  const keeper=step==='keepers';
  for(const {player,button,number}of rows){const at=draft.selected.indexOf(player.id),chosen=keeper?draft.keeper===player.id:at>=0;button.setAttribute('aria-pressed',String(chosen));number.textContent=chosen&&!keeper?String(at+1):'';button.setAttribute('aria-label',player.name+(keeper?', Torwart':', Schütze')+(chosen?keeper?', ausgewählt':', Nummer '+(at+1):''));}
  const allowed=keeper?model.valid(draft):draft.selected.length>=5;$('penalty-setup-next').disabled=flipping||!allowed;$('penalty-setup-back').disabled=flipping;
  $('penalty-setup-count').textContent=keeper?(model.get(draft.keeper)?.name||'Torwart wählen'):draft.selected.length+' gewählt · min. 5';
 }
 function build(){
  const keeper=step==='keepers';$('penalty-setup').dataset.step=step;$('penalty-board-players').dataset.role=step;
  $('penalty-setup-title').textContent=keeper?'Torwart auswählen':'Schützenreihenfolge festlegen';$('penalty-board-players').setAttribute('aria-label',keeper?'Torwart auswählen':'Schützenreihenfolge');
  $('penalty-setup-back').textContent=keeper?'Zurück':'Verlassen';$('penalty-setup-next').textContent=keeper?'Aufstellen':'Weiter';rows=[];
  const buttons=model.players.filter(p=>!keeper||p.keeping!==null).map(player=>{
   const b=document.createElement('button');b.type='button';b.className='penalty-person';b.dataset.player=player.id;
   const face=portrait(player),name=document.createElement('span'),values=document.createElement('span');name.className='penalty-name';name.textContent=player.name;values.className='penalty-values';
   if(keeper){values.append(rating(player.keeping,'Halten'));const height=document.createElement('span');height.className='penalty-rating';height.textContent=format(player.height.toFixed(2))+' m';values.append(height);}
   else values.append(rating(player.safety,'Sicherheit'),rating(player.power,'Schusskraft'));
   b.append(face,name,values);if(keeper)b.append(history(player));
   b.onclick=()=>{if(busy())return;if(keeper)draft.keeper=player.id;else{const i=draft.selected.indexOf(player.id);if(i>=0)draft.selected.splice(i,1);else draft.selected.push(player.id);}config?.onChange?.(model.selection(draft));update();};
   rows.push({player,button:b,number:face.querySelector('.penalty-number')});return b;
  });
  $('penalty-board-players').replaceChildren(...buttons);update();
 }
 function setBoard(pose){$('penalty-board-art').src=config.assets['coaching_'+pose].src;}
 function clearFlip(){flipTimers.forEach(clearTimeout);flipTimers=[];flipping=false;$('penalty-setup').dataset.flipping='false';}
 function turn(to){
  if(busy())return;const poses=to==='keepers'?['front','1','2','3','back']:['back','3','2','1','front'];
  $('penalty-setup-list').scrollTop=0;flipping=true;$('penalty-setup').dataset.flipping='true';update();
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){step=to;setBoard(poses[4]);build();clearFlip();update();rows[0]?.button.focus({preventScroll:true});return;}
  poses.forEach((pose,i)=>flipTimers.push(setTimeout(()=>{if(config)setBoard(pose);},i*110)));
  flipTimers.push(setTimeout(()=>{if(!config)return;step=to;build();clearFlip();update();rows[0]?.button.focus({preventScroll:true});},550));
 }
 function close(){if(!$('penalty-setup').open)return;globalThis.FCLTutorial?.close($('penalty-setup'),false);clearFlip();const previous=config;config=null;$('penalty-setup').close();previous?.onClose?.();}
 $('penalty-setup-back').onclick=()=>{if(busy())return;if(step==='keepers')turn('shooters');else close();};
 $('penalty-setup-next').onclick=()=>{if(busy())return;if(step==='shooters'){if(draft.selected.length>=5)turn('keepers');}else if(model.valid(draft)){const value=model.selection(draft),submit=config?.onSubmit;close();submit?.(value);}};
 $('penalty-setup').addEventListener('cancel',e=>{e.preventDefault();if(!busy())close();});
 globalThis.FCLPenaltySetup={open(options){if($('penalty-setup').open)return false;config=options;draft=model.selection(options.selection);step='shooters';clearFlip();setBoard('front');build();$('penalty-setup').showModal();$('penalty-setup-list').scrollTop=0;rows[0]?.button.focus({preventScroll:true});return true;},close};
})();

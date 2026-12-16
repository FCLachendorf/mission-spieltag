'use strict';
(() => {
 const $=id=>document.getElementById(id),model=globalThis.FCLPenalty;
 let config=null,draft=model.selection(null),step='shooters',rows=[];
 const format=n=>String(n).replace('.',',');
 function portrait(player) {
  const circle=document.createElement('span');circle.className='penalty-portrait';circle.setAttribute('aria-hidden','true');
  if(player.sprite){const img=document.createElement('img');img.src='assets/characters/penalty/fc/'+player.sprite+'/front_s.png?v=101';img.alt='';img.draggable=false;circle.append(img);}
  else{const initials=document.createElement('span');initials.className='penalty-initials';initials.textContent=player.name.slice(0,2).toUpperCase();circle.append(initials);}
  const number=document.createElement('span');number.className='penalty-number';circle.append(number);return circle;
 }
 function rating(value,label) {
  const box=document.createElement('span');box.className='penalty-rating';
  const name=document.createElement('small');name.textContent=label;
  const number=document.createElement('strong');number.textContent=format(value)+'/10';number.style.color=value>=8?'#a7d6a0':value>=5?'#f3d48b':'#f3a899';
  box.append(name,number);return box;
 }
 function build() {
  const keeper=step==='keepers';$('penalty-setup').dataset.step=step;
  $('penalty-setup-title').textContent=keeper?'Wer hält den Kasten sauber?':'Wer schießt zuerst?';
  $('penalty-setup-step').textContent=keeper?'2 / 2 · TORWART':'1 / 2 · SCHÜTZEN';
  $('penalty-setup-help').textContent=keeper?'Pierre und Markus dürfen auch schießen. Wähle einen von beiden für das Tor.':'In deiner Wunschreihenfolge antippen. Erneut tippen entfernt den Spieler und rückt die Nummern nach.';
  $('penalty-setup-rule').textContent=keeper?'Danach geht es zu Fuß zum oberen Elfmeterpunkt.'+(config?.price?' Neuer Antritt dort: '+config.price+' Taler.':' Der erste Antritt ist kostenlos.'):'Mindestens fünf wählen. Danach folgen übrige Spieler in Listenreihenfolge. Erst wenn alle dran waren, beginnt die Reihenfolge erneut.';
  $('penalty-setup-back').textContent=keeper?'Zurück zu den Schützen':'Verlassen';
  $('penalty-setup-next').textContent=keeper?'Aufstellung steht':'Weiter';
  rows=[];
  const buttons=model.players.filter(p=>!keeper||p.keeping!==null).map(player=>{
   const button=document.createElement('button');button.type='button';button.className='penalty-person';button.dataset.player=player.id;
   const face=portrait(player),name=document.createElement('span');name.className='penalty-name';name.textContent=player.name;
   if(player.keeping!==null){const role=document.createElement('small');role.textContent='TORWART';name.append(role);}
   button.append(face,name);
   if(keeper){button.append(rating(player.keeping,'Halten'));const height=document.createElement('span');height.className='penalty-rating';height.textContent=format(player.height.toFixed(2))+' m';button.append(height);}
   else button.append(rating(player.safety,'Sicherheit'),rating(player.power,'Schusskraft'));
   button.onclick=()=>{
    if(keeper)draft.keeper=player.id;
    else{const at=draft.selected.indexOf(player.id);if(at>=0)draft.selected.splice(at,1);else draft.selected.push(player.id);}
    config?.onChange?.(model.selection(draft));update();
   };
   rows.push({player,button,number:face.querySelector('.penalty-number')});return button;
  });
  $('penalty-setup-list').replaceChildren(...buttons);$('penalty-setup-list').scrollTop=0;update();
 }
 function update() {
  const keeper=step==='keepers';
  for(const {player,button,number}of rows){
   const at=draft.selected.indexOf(player.id),chosen=keeper?draft.keeper===player.id:at>=0;
   button.setAttribute('aria-pressed',String(chosen));number.textContent=chosen?(keeper?'✓':String(at+1)):'';
   button.setAttribute('aria-label',player.name+(keeper?', Halten '+format(player.keeping)+' von 10, '+format(player.height)+' Meter':', Sicherheit '+player.safety+' von 10, Schusskraft '+player.power+' von 10')+(chosen?keeper?', ausgewählt':', Schütze '+(at+1):''));
  }
  const allowed=keeper?model.valid(draft):draft.selected.length>=5,next=$('penalty-setup-next');
  next.disabled=!allowed;next.dataset.ready=String(allowed);
  $('penalty-setup-count').textContent=keeper?(model.get(draft.keeper)?.name||'Noch keinen Torwart gewählt'):draft.selected.length+' / 20 gewählt · mindestens 5';
 }
 function close() {
  if(!$('penalty-setup').open)return;const previous=config;config=null;$('penalty-setup').close();previous?.onClose?.();
 }
 $('penalty-setup-back').onclick=()=>{if(step==='keepers'){step='shooters';build();$('penalty-setup-next').focus();}else close();};
 $('penalty-setup-next').onclick=()=>{
  if(step==='shooters'){if(draft.selected.length<5)return;step='keepers';build();rows[0]?.button.focus();}
  else if(model.valid(draft)){const value=model.selection(draft),submit=config?.onSubmit;close();submit?.(value);}
 };
 $('penalty-setup').addEventListener('cancel',e=>{e.preventDefault();close();});
 globalThis.FCLPenaltySetup={open(options){if($('penalty-setup').open)return false;config=options;draft=model.selection(options.selection);step='shooters';build();$('penalty-setup').showModal();rows[0]?.button.focus();return true;},close};
})();

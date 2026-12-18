'use strict';
(() => {
 const layers=new WeakMap();let previousBalance=null;
 const coinURL='assets/gui/coin.png?v=72';
 function activeHost(){const dialogs=Array.from(document.querySelectorAll('dialog[open]'));return dialogs.at(-1)||document.body;}
 function layerFor(host=activeHost()){
  let record=layers.get(host);if(record?.node.isConnected)return record;
  const node=document.createElement('div');node.className='game-feedback-layer';node.dataset.world=String(host===document.body);node.setAttribute('aria-hidden','true');host.append(node);record={node,lastTone:null,lastPulse:0};layers.set(host,record);return record;
 }
 function removeLater(node,ms){node.addEventListener('animationend',()=>node.remove(),{once:true});setTimeout(()=>node.remove(),ms);}
 function outcome(won,{host=activeHost(),small=false}={}){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const record=layerFor(host),tone=won?'won':'lost',now=performance.now();if(record.lastTone===tone&&now-record.lastPulse<150)return;
  record.node.querySelector('.feedback-pulse')?.remove();const pulse=document.createElement('div');pulse.className='feedback-pulse'+(small?' feedback-small':'');pulse.dataset.tone=tone;record.node.append(pulse);record.lastTone=tone;record.lastPulse=now;removeLater(pulse,750);
 }
 function money(delta,{host=activeHost()}={}){
  if(!Number.isFinite(delta)||!delta)return;if(delta>0)globalThis.FCLWorldAudio?.play('coin_gain',{cooldown:220,volume:.22});const record=layerFor(host),pop=document.createElement('div'),amount=document.createElement('span'),coin=document.createElement('img');record.node.querySelector('.feedback-money')?.remove();
  pop.className='feedback-money'+(delta<0?' feedback-spent':'');if(matchMedia('(prefers-reduced-motion: reduce)').matches)pop.classList.add('feedback-reduced');amount.textContent=(delta>0?'+':'')+delta;coin.src=coinURL;coin.alt='';coin.draggable=false;pop.append(amount,coin);record.node.append(pop);removeLater(pop,1200);if(delta>0)outcome(true,{host,small:delta<=5});
 }
 function balance(value,{silent=false}={}){
  if(!Number.isFinite(value))return;for(const node of document.querySelectorAll('[data-game-balance]'))node.textContent=String(value);
  const delta=previousBalance===null?0:value-previousBalance;previousBalance=value;if(!silent&&delta)money(delta);
 }
 function notice(text,{host=activeHost()}={}){host.querySelector('.feedback-notice')?.remove();const pop=document.createElement('p');pop.className='feedback-notice';pop.dataset.world=String(host===document.body);pop.setAttribute('role','status');pop.setAttribute('aria-live','polite');pop.textContent=text;host.append(pop);removeLater(pop,2800);}
 globalThis.FCLFeedback={outcome,money,balance,notice};
})();

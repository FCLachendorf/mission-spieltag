'use strict';
(() => {
 const $=id=>document.getElementById(id);let pointer=null;
 const editable=target=>(target?.nodeType===3?target.parentElement:target)?.closest?.('input,textarea,[contenteditable="true"]');
 for(const name of ['selectstart','dragstart'])document.addEventListener(name,e=>{if(!editable(e.target))e.preventDefault();});
 const open=()=>{$('gui-preview').showModal();},close=()=>{pointer=null;$('gui-demo-knob').style.transform='';$('gui-preview').close();};
 document.addEventListener('dblclick',e=>{if(e.target.closest?.('button'))e.preventDefault();});
 $('gui-open').onclick=open;$('gui-close').onclick=close;
 $('gui-preview').addEventListener('cancel',e=>{e.preventDefault();close();});
 $('gui-demo-range').oninput=e=>{const n=Math.max(0,Math.min(100,Number(e.target.value)));$('gui-demo-fill').style.width=n+'%';$('gui-demo-percent').textContent=n+' %';$('gui-demo-track').setAttribute('aria-valuenow',String(n));};
 for(const id of ['gui-slot-a','gui-slot-b'])$(id).onclick=()=>{const n=$(id),on=n.getAttribute('aria-pressed')!=='true';n.setAttribute('aria-pressed',String(on));n.classList.toggle('selected',on);};
 const stick=$('gui-demo-stick'),reset=()=>{pointer=null;$('gui-demo-knob').style.transform='';};
 const move=e=>{if(pointer!==e.pointerId)return;const b=stick.getBoundingClientRect(),dx=e.clientX-b.left-b.width/2,dy=e.clientY-b.top-b.height/2,len=Math.hypot(dx,dy),scale=Math.min(1,34/Math.max(1,len));$('gui-demo-knob').style.transform='translate('+dx*scale*18/34+'px,'+dy*scale*18/34+'px)';};
 stick.addEventListener('pointerdown',e=>{if(pointer!==null||e.isPrimary===false)return;pointer=e.pointerId;stick.setPointerCapture(e.pointerId);move(e);});stick.addEventListener('pointermove',move);for(const ev of ['pointerup','pointercancel','lostpointercapture'])stick.addEventListener(ev,reset);window.addEventListener('blur',reset);
})();

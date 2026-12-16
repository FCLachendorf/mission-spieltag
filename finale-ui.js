'use strict';
(() => {
 const $=id=>document.getElementById(id);let intro=null,result=null,exporting=false;
 function finishIntro(){if(!intro)return;const done=intro.done;clearInterval(intro.timer);intro=null;$('finale-intro').close();done();}
 function tickIntro(){if(!intro)return;const now=performance.now(),dt=Math.max(0,now-intro.last);intro.last=now;if(document.hidden)return;intro.elapsed+=dt;if(intro.elapsed>=intro.duration)finishIntro();}
 function showIntro({assets,onDone}){
  if(intro)return false;$('finale-intro-home').src=assets.home.src;$('finale-intro-away').src=assets.away.src;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  $('finale-intro').dataset.reduced=String(reduced);$('finale-intro').dataset.paused=String(document.hidden);
  intro={done:onDone,last:performance.now(),elapsed:0,duration:reduced?700:3900,timer:null};$('finale-intro').showModal();intro.timer=setInterval(tickIntro,40);$('finale-intro-skip').focus();
  globalThis.FCLWorldAudio?.play('woosh',{volume:.22,cooldown:200});return true;
 }
 $('finale-intro-skip').onclick=finishIntro;
 $('finale-intro').addEventListener('cancel',e=>{e.preventDefault();finishIntro();});
 document.addEventListener('visibilitychange',()=>{if(intro){intro.last=performance.now();$('finale-intro').dataset.paused=String(document.hidden);}});
 function text(c,value,x,y,size,color='#fff0ce',font='Minecraftia',align='center',max=900){c.font=`${size}px ${font}, monospace`;c.fillStyle=color;c.textAlign=align;c.fillText(value,x,y,max);}
 function image(c,img,x,y,w,h){const scale=Math.min(w/img.naturalWidth,h/img.naturalHeight),dw=img.naturalWidth*scale,dh=img.naturalHeight*scale;c.drawImage(img,x+(w-dw)/2,y+(h-dh)/2,dw,dh);}
 function drawCard(canvas,s,assets){
  canvas.width=1080;canvas.height=1920;const c=canvas.getContext('2d');c.imageSmoothingEnabled=false;
  const won=s.result==='home',gold=won?'#f0cf75':'#b8daef',g=c.createLinearGradient(0,0,1080,1920);g.addColorStop(0,won?'#7c1828':'#12375f');g.addColorStop(1,won?'#1e1018':'#091d36');c.fillStyle=g;c.fillRect(0,0,1080,1920);
  // Provisional background; the artist's later red/gold and blue textures can replace this layer.
  c.strokeStyle=gold+'33';c.lineWidth=2;for(let i=-1920;i<1080;i+=120){c.beginPath();c.moveTo(i,0);c.lineTo(i+1920,1920);c.stroke();}
  c.strokeStyle=gold;c.lineWidth=5;c.strokeRect(45,50,990,1820);c.fillStyle='#080b1699';c.fillRect(85,930,910,610);
  text(c,'MISSION SPIELTAG',540,172,78,gold,'RasterForge');text(c,'FC LACHENDORF',540,232,28);
  image(c,assets.home,110,295,340,350);image(c,assets.away,630,295,340,350);text(c,'VS',540,505,60,gold,'RasterForge');
  text(c,won?'POKALSIEGER!':'FINALE VERLOREN',540,770,100,gold,'RasterForge');
  text(c,s.home+' : '+s.away,540,893,108,'#fff5df','RasterForge');text(c,'POKALFINALE · ELFMETERSCHIESSEN',540,952,23,gold);
  const rows=[['TALER ERSPIELT',String(s.earned)], [s.timingComplete?'AKTIVE SPIELZEIT':'SPIELZEIT SEIT UPDATE',FCLFinale.clock(s.activeMs)],['TRAININGS-TORE',String(s.trainingGoals)],['FINALVERSUCH',String(s.attempt)]];
  rows.forEach(([label,value],i)=>{const y=1040+i*125;text(c,label,125,y,23,gold,'Minecraftia','left',620);text(c,value,955,y+47,47,'#fff0ce','Minecraftia','right',500);});
  text(c,'Taler aus Aufgaben und Training',540,1568,20,gold);text(c,'Gespielt mit '+s.character,540,1650,26);text(c,won?'DER SPIELTAG IST GERETTET.':'DER NÄCHSTE VERSUCH WARTET.',540,1740,34,gold,'RasterForge');text(c,'fclachendorf.github.io/mission-spieltag',540,1810,20);
 }
 async function exportCard(share){
  if(!result||exporting)return;exporting=true;const status=$('finale-export-status');status.textContent='Storybild wird vorbereitet …';
  try{
   await document.fonts.ready;drawCard($('finale-card'),result.snapshot,result.assets);
   const blob=await new Promise((resolve,reject)=>$('finale-card').toBlob(b=>b?resolve(b):reject(Error('PNG konnte nicht erstellt werden.')),'image/png'));
   const file=new File([blob],'mission-spieltag-'+(result.snapshot.result==='home'?'pokalsieg':'finale')+'.png',{type:'image/png'});
   if(share&&navigator.canShare?.({files:[file]})){await navigator.share({files:[file],title:'Mein Spieltag beim FC Lachendorf'});status.textContent='Storybild geteilt.';}
   else{const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(url),60000);status.textContent='PNG gespeichert. Du kannst es in deiner Story verwenden.';}
  }catch(e){status.textContent=e.name==='AbortError'?'Teilen abgebrochen.':'Export nicht möglich: '+e.message;}finally{exporting=false;}
 }
 function closeResult(){if(!$('finale-result').open)return;const previous=result;result=null;$('finale-result').close();previous?.onClose?.();}
 function showResult(options){
  const snapshot=FCLFinale.snapshot(options.snapshot);if(!snapshot)return false;result={...options,snapshot};const won=snapshot.result==='home';
  $('finale-result').dataset.won=String(won);$('finale-result-title').textContent=won?'Pokal gewonnen!':'Finale verloren';$('finale-result-score').textContent='FC Lachendorf '+snapshot.home+' : '+snapshot.away+' TuS Rasendorf';
  $('finale-result-info').textContent=options.freeplay?'Freies Spielen ist freigeschaltet. Alle Minispiele kannst du erneut besuchen.':'Ein neuer Finalantritt kostet '+FCLFinale.RETRY_PRICE+' Taler. Im Training kannst du weitere Taler verdienen.';
  $('finale-result-exit').textContent=options.freeplay?'Zum freien Spielen':'Zurück zum Vereinsgelände';$('finale-export-status').textContent='Storyformat · 1080 × 1920 · PNG';
  drawCard($('finale-card'),snapshot,options.assets);document.fonts.ready.then(()=>{if(result?.snapshot===snapshot)drawCard($('finale-card'),snapshot,options.assets);});
  $('finale-result').showModal();$('finale-result-exit').focus();return true;
 }
 $('finale-result-exit').onclick=closeResult;$('finale-result-save').onclick=()=>exportCard(false);$('finale-result-share').onclick=()=>exportCard(true);
 $('finale-result').addEventListener('cancel',e=>{e.preventDefault();closeResult();});
 globalThis.FCLFinaleUI={showIntro,showResult,finishIntro,closeResult,drawCard,exportCard,busy:()=>!!intro||$('finale-result').open};
})();

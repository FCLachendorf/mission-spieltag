'use strict';
(() => {
 const $=id=>document.getElementById(id);let intro=null,result=null,exporting=false;
 function stopIntro(){if(!intro)return null;const current=intro;clearInterval(current.timer);intro=null;return current;}
 function finishIntro(){const current=stopIntro();if(!current)return;$('finale-intro').close();current.done();}
 function drawRays(angle,canvas=$('finale-intro-rays'),gold=false){
  const c=canvas.getContext('2d'),w=canvas.width,h=canvas.height,x=Math.round(w/2),y=gold?Math.round(h/2):h;
  c.clearRect(0,0,w,h);c.fillStyle=gold?'#f4c95d':'#fff0ce';const radius=Math.ceil(Math.hypot(w,h));
  for(let i=0;i<12;i++){const a=angle+i*Math.PI/6,b=a+.13;c.beginPath();c.moveTo(x,y);c.lineTo(Math.round(x+Math.cos(a)*radius),Math.round(y+Math.sin(a)*radius));c.lineTo(Math.round(x+Math.cos(b)*radius),Math.round(y+Math.sin(b)*radius));c.closePath();c.fill();}
 }
 function drawParticles(elapsed){
  const canvas=$('finale-intro-particles'),c=canvas.getContext('2d'),w=canvas.width,h=canvas.height;c.clearRect(0,0,w,h);
  for(const [side,hit]of [[0,280],[1,800]]){
   const x=w*(side?.66:.34),y=h*.33,age=elapsed-hit,flight=elapsed-(side?520:0);
   if(flight>=0&&flight<280){const p=flight/280,cy=y+(side?1:-1)*h*1.1*(1-p)**3;
    for(let i=0;i<14;i++){const size=1+i%3;c.globalAlpha=(1-p)*.7;c.fillStyle=i%3?'#fff0ce':side?'#a6cf8b':'#f1a054';c.fillRect(Math.round(x+Math.sin(i*9.1)*12),Math.round(cy+(side?1:-1)*i*4),size,size);}
   }
   if(age>=0&&age<650){const t=age/1000;
    for(let i=0;i<40;i++){const a=i*2.39996,speed=32+(i*19%81),life=300+i*13%330;if(age>life)continue;c.globalAlpha=(1-age/life)*.9;c.fillStyle=i%4===0?(side?'#87bd72':'#d94c3e'):i%3?'#fff0ce':'#e7c572';const size=1+i%3;c.fillRect(Math.round(x+Math.cos(a)*speed*t),Math.round(y+Math.sin(a)*speed*t+35*t*t),size,size);}
    if(age<220){const r=Math.round(10+age*.14);c.globalAlpha=(1-age/220)*.55;c.fillStyle='#fff0ce';for(const [dx,dy]of [[-1,0],[1,0],[0,-1],[0,1]])c.fillRect(Math.round(x+dx*r)-2,Math.round(y+dy*r)-2,4,4);}
   }
  }c.globalAlpha=1;
 }
 function drawHonour(time){const honour=$('finale-honour');if(honour.hidden||honour.dataset.won!=='true'||document.hidden)return;const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches,elapsed=Math.max(0,time-Number(honour.dataset.startedAt||time));drawRays(.1+(reduced?0:elapsed*.000065),$('finale-honour-rays'),true);$('finale-honour-badge').style.transform='translateY('+(reduced?0:Math.sin(elapsed*.0022)*-3)+'px)';}
 function showIntro({assets,onDone}){
  if(intro)return false;$('finale-intro-home').src=assets.home.src;$('finale-intro-away').src=assets.away.src;$('finale-intro-vs').src=assets.vs.src;
  const scene=$('finale-intro-scene'),c=scene.getContext('2d');scene.width=Math.max(1,Math.round(innerWidth/2));scene.height=Math.max(1,Math.round(innerHeight/2));c.imageSmoothingEnabled=false;
  if(assets.scene)c.drawImage(assets.scene,0,0,scene.width,scene.height);
  $('finale-intro').dataset.reduced=String(matchMedia('(prefers-reduced-motion: reduce)').matches);$('finale-intro').dataset.paused=String(document.hidden);
  const rays=$('finale-intro-rays');rays.width=240;rays.height=Math.max(1,Math.round(240*innerHeight/innerWidth));drawRays(.1);const particles=$('finale-intro-particles');particles.width=320;particles.height=Math.max(1,Math.round(320*innerHeight/innerWidth));drawParticles(-1);
  const reduced=$('finale-intro').dataset.reduced==='true';globalThis.FCLWorldAudio?.setCrowd?.(true);intro={done:onDone,timer:null,elapsed:0,last:performance.now(),cue:0};$('finale-intro').showModal();$('finale-intro-start').focus();
  const cues=[[0,'woosh'],[280,'badge_hit'],[520,'woosh'],[800,'badge_hit']];
  if(!reduced)intro.timer=setInterval(()=>{
   if(!intro)return;const now=performance.now(),dt=now-intro.last;intro.last=now;if(document.hidden)return;
   intro.elapsed+=dt;drawRays(.1+intro.elapsed*.000065);drawParticles(intro.elapsed);
   while(intro.cue<cues.length&&intro.elapsed>=cues[intro.cue][0]){const name=cues[intro.cue++][1];globalThis.FCLWorldAudio?.play(name,{volume:name==='badge_hit'?.4:.2,cooldown:100});}
  },50);return true;
 }
 $('finale-intro-start').onclick=finishIntro;
 $('finale-intro').addEventListener('cancel',e=>{e.preventDefault();});
 $('finale-intro').addEventListener('close',()=>{if(!$('finale-intro').open){stopIntro();if(!$('shoot').open)globalThis.FCLWorldAudio?.setCrowd?.(false);}});
 document.addEventListener('visibilitychange',()=>{if(intro){intro.last=performance.now();$('finale-intro').dataset.paused=String(document.hidden);}});
 function text(c,value,x,y,size,color='#fff0ce',font='Minecraftia',align='center',max=900){c.font=`${size}px ${font}, monospace`;c.fillStyle=color;c.textAlign=align;c.fillText(value,x,y,max);}
 function image(c,img,x,y,w,h){const scale=Math.min(w/img.naturalWidth,h/img.naturalHeight),dw=img.naturalWidth*scale,dh=img.naturalHeight*scale;c.drawImage(img,x+(w-dw)/2,y+(h-dh)/2,dw,dh);}
 // 16-pixel clock, enlarged without smoothing to match the supplied stat icons.
 function clockIcon(c,x,y,size){x=Math.round(x);y=Math.round(y);const pixels=['.....GGGGGG.....','...GGWWWWWWGG...','..GWWWWWWWWWWG..','.GWWWWWWWWWWWWG.','.GWWWWWDWWWWWWG.','GWWWWWWDWWWWWWWG','GWWWWWWDWWWWWWWG','GWWWWWWDDDDWWWWG','GWWWWWWWWWWWWWWG','GWWWWWWWWWWWWWWG','GWWWWWWWWWWWWWWG','.GWWWWWWWWWWWWG.','.GWWWWWWWWWWWWG.','..GWWWWWWWWWWG..','...GGWWWWWWGG...','.....GGGGGG.....'],colors={G:'#d4ac58',W:'#ffebbb',D:'#581722'},scale=size/16;pixels.forEach((row,py)=>[...row].forEach((v,px)=>{if(!colors[v])return;c.fillStyle=colors[v];c.fillRect(x+px*scale,y+py*scale,scale,scale);}));}
 function playerPortrait(c,s,assets,x,y,size){const known=globalThis.FCLPenalty?.players||[],id=s.characterId||known.find(p=>p.name.toLowerCase()===s.character.toLowerCase())?.id,portrait=assets.characters?.[id];if(!portrait?.naturalWidth)return false;c.save();c.beginPath();c.rect(x,y,size,size);c.clip();c.imageSmoothingEnabled=false;c.drawImage(portrait,0,0,portrait.naturalWidth,Math.min(portrait.naturalHeight,66),x,y,size,size);c.restore();return true;}
 function drawCard(canvas,s,assets){
  canvas.width=1080;canvas.height=1920;const c=canvas.getContext('2d');c.imageSmoothingEnabled=false;
  const won=s.result==='home',gold=won?'#f0cf75':'#b8daef',background=won?assets.win:assets.loss;
  c.fillStyle=won?'#641020':'#091d36';c.fillRect(0,0,1080,1920);if(background?.naturalWidth)c.drawImage(background,0,0,1080,1920);
  text(c,'MISSION FC STADION',540,172,78,gold,'RasterForge');text(c,'FC LACHENDORF',540,232,28);
  image(c,assets.home,110,295,340,350);image(c,assets.away,630,295,340,350);if(assets.vs)image(c,assets.vs,470,445,140,90);else text(c,'VS',540,505,60,gold,'RasterForge');
  text(c,won?'POKALSIEGER!':'FINALE VERLOREN',540,770,100,gold,'RasterForge');
  text(c,s.home+' : '+s.away,540,893,108,'#fff5df','RasterForge');
  const rows=[['TALER ERSPIELT',String(s.earned),'coin'],[s.timingComplete?'AKTIVE SPIELZEIT':'SPIELZEIT SEIT UPDATE',FCLFinale.clock(s.activeMs),'clock'],['TRAININGS-TORE',String(s.trainingGoals),'ball'],['FINALVERSUCH',String(s.attempt),'trophy']];
  rows.forEach(([label,value,icon],i)=>{const y=1025+i*112;text(c,label,125,y,23,gold,'Minecraftia','left',620);text(c,value,855,y+47,47,'#fff0ce','Minecraftia','right',500);const metrics=c.measureText(value),middle=y+47+(metrics.actualBoundingBoxDescent-metrics.actualBoundingBoxAscent)/2;if(icon==='clock')clockIcon(c,900,middle-32,64);else if(assets[icon]?.naturalWidth)image(c,assets[icon],892,middle-40,80,80);});
  if(s.beerpongMaster){if(assets.success)image(c,assets.success,116,1435,64,64);text(c,'ULTIMATIVER BIERPONG-GOTT',585,1475,43,'#f0cf75','RasterForge','center',780);text(c,'Alle Gegner besiegt',540,1510,20,'#f0cf75');}
  const size=s.beerpongMaster?180:240,y=s.beerpongMaster?1530:1475,portrait=playerPortrait(c,s,assets,230,y,size);
  text(c,'GESPIELT MIT',portrait?650:540,y+size*.37,23,gold);text(c,s.character,portrait?650:540,y+size*.68,52,'#fff0ce','RasterForge','center',500);
  text(c,won?'DER SPIELTAG IST GERETTET.':'DER NÄCHSTE VERSUCH WARTET.',540,1770,34,gold,'RasterForge');text(c,'fclachendorf.github.io/mission-spieltag',540,1840,20);

 }
 const mobile=()=>/Android|iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;
 function exportButtons(disabled){$('finale-result-save').disabled=disabled;$('finale-result-share').disabled=disabled;}
 function hidePhoto(){const layer=$('finale-photo-preview');layer.hidden=true;for(const el of $('finale-result').children)if(el!==layer)el.inert=false;$('finale-result-save').focus();}
 function showPhoto(){if(!result?.url)return;const layer=$('finale-photo-preview');$('finale-photo-image').src=result.url;layer.hidden=false;for(const el of $('finale-result').children)if(el!==layer)el.inert=true;$('finale-photo-close').focus();}
 async function prepareCard(current){exportButtons(true);const status=$('finale-export-status');status.textContent='Storybild wird vorbereitet …';try{await document.fonts.ready;if(result!==current)return;drawCard($('finale-card'),current.snapshot,current.assets);const blob=await new Promise((resolve,reject)=>$('finale-card').toBlob(b=>b?resolve(b):reject(Error('PNG konnte nicht erstellt werden.')),'image/png'));if(result!==current)return;current.file=new File([blob],'mission-fc-stadion-'+(current.snapshot.result==='home'?'pokalsieg':'finale')+'.png',{type:'image/png'});current.url=URL.createObjectURL(blob);exportButtons(false);status.textContent=mobile()?'Beim Speichern öffnet sich das Teilen-Menü. Dort „Bild sichern“ bzw. die Foto-App wählen.':'';}catch(e){if(result===current)status.textContent='Export nicht möglich: '+e.message;}}
 async function exportCard(share){
  if(!result?.file||exporting)return;const current=result,status=$('finale-export-status');exporting=true;exportButtons(true);
  try{
   // File encoding has already finished: share runs inside this button's user gesture.
   if((share||mobile())&&navigator.share&&navigator.canShare?.({files:[current.file]})){await navigator.share({files:[current.file],title:'Mein Spieltag beim FC Lachendorf'});if(result===current)status.textContent='Bild an das Teilen-Menü übergeben.';}
   else if(mobile()){showPhoto();status.textContent='Bild lange berühren und in Fotos speichern.';}
   else{const a=document.createElement('a');a.href=current.url;a.download=current.file.name;a.click();status.textContent='PNG heruntergeladen.';}
  }catch(e){if(result===current){if(e.name==='AbortError')status.textContent='Teilen abgebrochen.';else if(mobile()){showPhoto();status.textContent='Bild lange berühren und in Fotos speichern.';}else status.textContent='Export nicht möglich: '+e.message;}}finally{exporting=false;if(result===current)exportButtons(false);}
 }
 function closeResult(){if(!$('finale-result').open)return;const previous=result;if(previous?.url)URL.revokeObjectURL(previous.url);$('finale-photo-preview').hidden=true;for(const el of $('finale-result').children)el.inert=false;result=null;$('finale-result').close();previous?.onClose?.();}
 function showResult(options){
  const snapshot=FCLFinale.snapshot(options.snapshot);if(!snapshot)return false;if(result?.url)URL.revokeObjectURL(result.url);result={...options,snapshot};const won=snapshot.result==='home';
  $('finale-result').dataset.won=String(won);$('finale-result-title').textContent=won?'Pokal gewonnen!':'Finale verloren';$('finale-result-score').textContent='FC Lachendorf '+snapshot.home+' : '+snapshot.away+' TuS Rasendorf';
  $('finale-result-info').textContent=options.freeplay?'':'Neuer Finalversuch: '+FCLFinale.RETRY_PRICE+' Taler.';
  $('finale-result-exit').textContent=options.freeplay?'Zum freien Spielen':'Zurück zum Vereinsgelände';$('finale-export-status').textContent='';
  drawCard($('finale-card'),snapshot,options.assets);prepareCard(result);
  $('finale-result').showModal();$('finale-result-exit').focus();return true;
 }
 $('finale-photo-close').onclick=hidePhoto;$('finale-photo-preview').addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();hidePhoto();}if(e.key==='Tab'){e.preventDefault();$('finale-photo-close').focus();}});$('finale-result-exit').onclick=closeResult;$('finale-result-save').onclick=()=>exportCard(false);$('finale-result-share').onclick=()=>exportCard(true);
 $('finale-result').addEventListener('cancel',e=>{e.preventDefault();if(!$('finale-photo-preview').hidden)hidePhoto();else closeResult();});
 globalThis.FCLFinaleUI={showIntro,showResult,finishIntro,closeResult,drawCard,drawHonour,exportCard,busy:()=>!!intro||$('finale-result').open};
})();

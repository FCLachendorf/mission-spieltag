'use strict';
(() => {
 const KEY='fcl-world-audio-v1',VERSION='129',groups={path:2,pitch:3,snow:3,stone:3,storage:2,wood:3};
 const effects={pong_bounce:['pong_bounce'],pong_cup:['pong_cup'],telefon_dial:['dial_1','dial_2'],telefon_call:['calling'],scroll:['scroll'],confetti_shoot:['confetti_shoot'],win_penalty:['win_penalty'],lose_penalty:['lose_penalty'],crowd_cheer:['crowd_cheer'],crowd_groan:['crowd_groan'],keeper_save:['keeper_save'],generator_start:['generator_start'],whistle:['whistle'],badge_hit:['badge_hit'],kiosk_drink:['kiosk_drink'],kiosk_grill:['kiosk_grill'],kiosk_fryer:['kiosk_fryer'],kiosk_ready:['kiosk_ready'],kiosk_burnt:['kiosk_burnt'],kiosk_plate:['kiosk_plate'],kiosk_customer_happy:['kiosk_customer_happy'],kiosk_customer_leave:['kiosk_customer_leave'],clean:['clean'],trash:['trash'],shock:['shock'],electric:['electric'],bottle_speedup:['bottle_speedup'],woosh:['woosh'],ball_kick:['ball_kick1','ball_kick2'],ball_post:['ball_post'],ball_net:['ball_net'],bottle_merge:['bottle_merge'],bottle_pick:['bottle_pick'],buy:['buy'],cloth_wipe:['cloth_wipe'],coin_gain:['coin_gain'],crate_drop:['crate_drop'],door_open:['door_open'],item_pick:['item_pick'],item_place:['item_place'],nail_pull:['nail_pull'],obstacle_bump:['obstacle_bump'],page_turn:['page_turn'],retry:['retry'],row_clear:['row_clear'],snow_push:['snow_push'],snow_scrape:['snow_scrape'],success:['sucess'],ui_click:['ui_click'],wood_creak:['wood_creak']};
 const musicFiles={launch:'ambient_start',outside:'ambient_outside',container:'ambient_container',kiosk:'ambient_kiosk'};
 let prefs={effects:true,effectsVolume:.35,music:true,musicVolume:.8};
 try{const p=JSON.parse(localStorage.getItem(KEY)||'{}');prefs={effects:p.effects??p.steps??true,effectsVolume:Number.isFinite(p.effectsVolume)?Math.max(0,Math.min(1,p.effectsVolume)):.35,music:p.music??p.ambient??true,musicVolume:Number.isFinite(p.musicVolume)?Math.max(0,Math.min(1,p.musicVolume)):.8};}catch{}
 let context=null,sfxGain=null,musicGain=null,unlocked=false,primed=false,effectsWarmed=false,scene='outside',distance=0,lastSurface='',lastStep=-Infinity;
 let effectEpoch=0;const groupEpoch={};
 const buffers=new Map(),loading=new Map(),voices=new Set(),previous={},lastPlayed={},tracks=new Map(),externalMusic=new WeakMap();let currentTrack=null;const atmospheres={crowd:{file:'crowd_loop',level:.14,fade:2.5,wanted:false,voice:null,pending:false,token:0},confetti:{file:'confetti_flying',level:.09,fade:1,wanted:false,voice:null,pending:false,token:0}};
 const url=key=>'assets/sounds/'+key+'.ogg?v='+VERSION;
 function save(){try{localStorage.setItem(KEY,JSON.stringify(prefs));}catch{}}
 function setGain(node,value){if(!node)return;const p=node.gain;if(p.setTargetAtTime)p.setTargetAtTime(value,context.currentTime,.015);else p.value=value;}
 function updateGains(){setGain(sfxGain,prefs.effects?prefs.effectsVolume:0);setGain(musicGain,prefs.music?prefs.musicVolume:0);for(const r of tracks.values())if(!r.routed)r.audio.volume=(prefs.music?prefs.musicVolume:0)*.36*(r.fadeFactor??1);}
 function stopVoice(v){try{v.source.stop();}catch{}voices.delete(v);}
 function stop(group=null){for(const [id,loop]of Object.entries(atmospheres))if(!group||group===id){loop.token++;loop.pending=false;loop.voice=null;}if(group)groupEpoch[group]=(groupEpoch[group]||0)+1;else effectEpoch++;for(const v of voices)if(!group||v.group===group)stopVoice(v);if(!group||group==='steps')distance=0;}
 function ensureContext(){
  if(context)return context;const C=globalThis.AudioContext||globalThis.webkitAudioContext;if(!C)return null;
  try{context=new C();sfxGain=context.createGain();musicGain=context.createGain();sfxGain.connect(context.destination);musicGain.connect(context.destination);updateGains();}catch{context=null;}return context;
 }
 function routeMedia(audio,trim=.36){
  if(!ensureContext()||!context.createMediaElementSource)return false;
  try{const source=context.createMediaElementSource(audio),gain=context.createGain();gain.gain.value=trim;source.connect(gain);gain.connect(musicGain);return gain;}catch{return false;}
 }
 function connectMusicElement(audio){if(!audio||externalMusic.has(audio))return;externalMusic.set(audio,routeMedia(audio,1));}
 function cancelMusicFade(r){if(r.fadeTimer)clearTimeout(r.fadeTimer);r.fadeTimer=null;r.fading=false;r.fadeFactor=1;if(r.routed){const p=r.routed.gain;p.cancelScheduledValues?.(context.currentTime);p.setValueAtTime(.36,context.currentTime);}else r.audio.volume=.36*(prefs.music?prefs.musicVolume:0);}
 function pauseMusic(r){cancelMusicFade(r);r.audio.pause();}
 function fadeLaunch(r){
  cancelMusicFade(r);r.fading=true;const duration=1600,started=performance.now();
  if(r.routed){const p=r.routed.gain,now=context.currentTime;p.setValueAtTime(.36,now);p.linearRampToValueAtTime(0,now+duration/1000);}
  const step=()=>{if(!r.fading)return;const progress=Math.min(1,(performance.now()-started)/duration);r.fadeFactor=1-progress;if(!r.routed)r.audio.volume=.36*(prefs.music?prefs.musicVolume:0)*r.fadeFactor;if(progress>=1){r.fading=false;r.fadeTimer=null;r.audio.pause();}else r.fadeTimer=setTimeout(step,40);};r.fadeTimer=setTimeout(step,40);
 }
 function syncMusic(){
  const wanted=(unlocked||scene==='launch')&&prefs.music&&prefs.musicVolume>0&&!document.hidden&&musicFiles[scene]?scene:null;
  if(document.hidden||!prefs.music||!prefs.musicVolume){for(const r of tracks.values())pauseMusic(r);currentTrack=null;return;}
  if((currentTrack?.name||null)!==wanted){if(currentTrack){if(currentTrack.name==='launch')fadeLaunch(currentTrack);else pauseMusic(currentTrack);}currentTrack=null;}
  if(!wanted)return;
  let r=tracks.get(wanted);if(!r){const audio=new Audio(url(musicFiles[wanted]));audio.loop=true;audio.preload=wanted==='launch'?'auto':'none';r={name:wanted,audio,routed:wanted==='launch'&&!unlocked?false:routeMedia(audio),fadeFactor:1,blocked:false};if(!r.routed)audio.volume=.36*prefs.musicVolume;tracks.set(wanted,r);}
  if(unlocked&&!r.routed){const gain=routeMedia(r.audio);if(gain){r.routed=gain;r.audio.volume=1;}}if(r.fading||currentTrack!==r)cancelMusicFade(r);currentTrack=r;if(!r.audio.paused||r.pending||r.blocked&&!unlocked)return;r.pending=true;
  r.audio.play().then(()=>{r.pending=false;r.blocked=false;if((currentTrack!==r&&!r.fading)||document.hidden||!prefs.music)r.audio.pause();else if(r.name==='launch')launchAudioStatus(false);}).catch(()=>{r.pending=false;r.blocked=true;if(r.name==='launch'&&scene==='launch')launchAudioStatus(true);});
 }
 function launchAudioStatus(blocked){if(typeof CustomEvent==='function')globalThis.dispatchEvent?.(new CustomEvent('fcl-launch-audio',{detail:{blocked:blocked&&prefs.music&&prefs.musicVolume>0}}));}
 function leaveLaunch(){if(scene==='launch'){scene=null;syncMusic();}}

 function load(key){if(buffers.has(key))return Promise.resolve(buffers.get(key));if(loading.has(key))return loading.get(key);if(!ensureContext())return Promise.resolve(null);
  const promise=fetch(url(key)).then(r=>r.ok?r.arrayBuffer():Promise.reject(Error('audio unavailable'))).then(data=>context.decodeAudioData(data)).then(b=>{buffers.set(key,b);return b;}).catch(()=>null);loading.set(key,promise);return promise;
 }
 function syncAtmospheres(){for(const [id,loop]of Object.entries(atmospheres)){
  const audible=loop.wanted&&unlocked&&prefs.effects&&prefs.effectsVolume>0&&!document.hidden;
  if(!audible){if(loop.voice||loop.pending)stop(id);continue;}if(loop.voice||loop.pending)continue;loop.pending=true;const token=++loop.token;
  load(loop.file).then(buffer=>{if(token!==loop.token)return;loop.pending=false;if(!buffer||!loop.wanted||document.hidden||!prefs.effects)return;const v=voice(buffer,{group:id,volume:0,loop:true});if(!v)return;loop.voice=v;const at=context.currentTime;v.gain.gain.setValueAtTime(0,at);v.gain.gain.linearRampToValueAtTime(loop.level,at+loop.fade);v.source.addEventListener?.('ended',()=>{if(loop.voice===v)loop.voice=null;});});
 }}
 function setAtmosphere(id,active){const loop=atmospheres[id];loop.wanted=!!active;if(!loop.wanted){loop.token++;loop.pending=false;if(loop.voice){const v=loop.voice;loop.voice=null;const at=context.currentTime;v.gain.gain.cancelScheduledValues(at);v.gain.gain.setValueAtTime(v.gain.gain.value,at);v.gain.gain.linearRampToValueAtTime(0,at+.35);v.source.stop(at+.36);}return;}syncAtmospheres();}
 const setCrowd=active=>setAtmosphere('crowd',active),setConfetti=active=>setAtmosphere('confetti',active);
 function warm(surface){if(!groups[surface])return;for(let i=1;i<=groups[surface];i++)load(surface+i);}
 function unlock(){
  unlocked=true;try{if(globalThis.navigator?.audioSession)navigator.audioSession.type='playback';}catch{}
  if(ensureContext()){
   // Touch-end/click activation and a silent one-frame source also unlock older iOS Web Audio paths.
   if(context.state!=='running'||!primed){context.resume().catch(()=>{});if(context.createBuffer){try{const source=context.createBufferSource();source.buffer=context.createBuffer(1,1,22050);source.connect(context.destination);source.onended=()=>source.disconnect();source.start();primed=true;}catch{}}}
   if(prefs.effects&&!effectsWarmed){effectsWarmed=true;warm(lastSurface||'snow');for(const keys of Object.values(effects))for(const key of keys)load(key);}
  }syncMusic();syncAtmospheres();
 }
 function choose(name){const keys=effects[name]||[name],choices=keys.filter(k=>k!==previous[name]),list=choices.length?choices:keys,key=list[Math.floor(Math.random()*list.length)];previous[name]=key;return key;}
 function voice(buffer,{group='effect',volume=.28,rate=1,offset=0,duration=null,fade=false,loop=false}={}){
  if(!context||context.state!=='running'||!prefs.effects||!prefs.effectsVolume||document.hidden||!buffer)return null;
  const same=[...voices].filter(v=>v.group===group),limit=group==='steps'||group==='runner'||group==='npc-steps'?3:group==='uwe'?1:group==='nail'?2:8;while(same.length>=limit)stopVoice(same.shift());while(voices.size>=12)stopVoice(voices.values().next().value);
  const source=context.createBufferSource(),gain=context.createGain();source.buffer=buffer;source.playbackRate.value=rate;gain.gain.value=volume;source.connect(gain);gain.connect(sfxGain);const v={source,gain,group};voices.add(v);source.onended=()=>{voices.delete(v);source.disconnect();gain.disconnect();};
  const length=Math.max(.01,Math.min(duration??buffer.duration,buffer.duration-offset));if(fade&&gain.gain.setValueAtTime){const now=context.currentTime;gain.gain.setValueAtTime(0,now);gain.gain.linearRampToValueAtTime(volume,now+.012);gain.gain.setValueAtTime(volume,now+Math.max(.013,length-.04));gain.gain.linearRampToValueAtTime(0,now+length);}
  source.loop=loop;if(loop)source.start(0,Math.max(0,offset));else source.start(0,Math.max(0,offset),length);return v;
 }
 function prepare(names){for(const name of names)for(const key of effects[name]||[name])load(key);}
 function play(name,options={}){
  if(!unlocked||!prefs.effects||!prefs.effectsVolume||document.hidden)return false;const time=performance.now(),cooldown=options.cooldown??(name==='ui_click'?80:100);if(time-(lastPlayed[name]??-Infinity)<cooldown)return false;lastPlayed[name]=time;
  const key=choose(name),volume=options.volume??(name==='ui_click'?.10:.28),settings={...options,volume},epoch=effectEpoch,version=groupEpoch[settings.group]||0;if(buffers.has(key))voice(buffers.get(key),settings);else{load(key).then(buffer=>{if((settings.loop||performance.now()-time<400)&&epoch===effectEpoch&&version===(groupEpoch[settings.group]||0))voice(buffer,settings);});}return true;
 }
 const synthetic=new Map();
 function generated(kind){if(!ensureContext())return null;if(synthetic.has(kind))return synthetic.get(kind);const rate=22050,isWhoosh=kind==='woosh',length=Math.round(rate*(isWhoosh?.14:.085)),buffer=context.createBuffer(1,length,rate),data=buffer.getChannelData(0);let noise=0,seed=12345;const freq={a:225,e:262,i:300,o:190,u:168}[kind]||240;for(let i=0;i<length;i++){const t=i/rate,p=i/length,env=Math.sin(Math.PI*p)**1.4;seed=(Math.imul(seed,1664525)+1013904223)>>>0;noise=.77*noise+.23*(seed/2147483648-1);data[i]=env*(isWhoosh?noise*.8:Math.sin(2*Math.PI*freq*t+Math.sin(t*60)*.25)*.46+Math.sin(4*Math.PI*freq*t)*.17+Math.sin(6*Math.PI*freq*t)*.07);}synthetic.set(kind,buffer);return buffer;}
 function trashDrop(){if(!unlocked||!prefs.effects||document.hidden)return false;const now=performance.now();if(now-(lastPlayed.trashDrop??-Infinity)<90)return false;lastPlayed.trashDrop=now;const key='trash-drop';let buffer=synthetic.get(key);if(!buffer&&ensureContext()){const rate=22050,n=Math.round(rate*.22);buffer=context.createBuffer(1,n,rate);const data=buffer.getChannelData(0);let smooth=0,seed=4189;for(let i=0;i<n;i++){const t=i/rate;seed=(Math.imul(seed,1664525)+1013904223)>>>0;const noise=seed/2147483648-1;smooth=.86*smooth+.14*noise;const rustle=Math.sin(Math.PI*i/n)**.7*Math.exp(-t*9);data[i]=((noise-smooth)*.22+smooth*.55)*rustle+Math.sin(2*Math.PI*92*t)*Math.exp(-t*35)*.12;}synthetic.set(key,buffer);}voice(buffer,{group:'cleanup',volume:.16});return !!buffer;}
 function speakUwe(chars,{pitch=1}={}){if(!unlocked||!prefs.effects||!prefs.effectsVolume||document.hidden)return;const now=performance.now();if(now-(lastPlayed.uwe??-Infinity)<76)return;lastPlayed.uwe=now;const key=(chars.toLowerCase().match(/[aeiouäöü]/u)||['a'])[0],kind={ä:'e',ö:'o',ü:'u'}[key]||key;voice(generated(kind),{group:'uwe',volume:.14,rate:(.96+Math.random()*.14)*pitch});}
 function prepareRunner(){if(unlocked&&prefs.effects)warm('pitch');}
 function runnerStep(){if(!unlocked||!prefs.effects||document.hidden)return;const choices=['pitch1','pitch2','pitch3'].filter(k=>k!==previous.runnerStep&&buffers.has(k));const key=choices[Math.floor(Math.random()*choices.length)];if(key){previous.runnerStep=key;voice(buffers.get(key),{group:'runner',volume:.07,rate:.96+Math.random()*.08});}}
 function runnerWoosh(){return play('woosh',{group:'runner',volume:.16,cooldown:120});}
 function nail(progress,complete=false){
  if(!unlocked||!prefs.effects||document.hidden)return;const buffer=buffers.get('nail_pull');if(!buffer){load('nail_pull');return;}
  if(complete){stop('nail');voice(buffer,{group:'effect',volume:.22,offset:Math.max(0,buffer.duration-.65),duration:.65,fade:true});return;}
  const now=performance.now();if(now-(lastPlayed.nailWork??-Infinity)<140)return;lastPlayed.nailWork=now;
  voice(buffer,{group:'nail',volume:.20,offset:Math.max(0,Math.min(.94,progress))*(buffer.duration-.65),duration:.22,fade:true});
 }
 function update({musicScene,outdoors=false,moving=0,surface='snow',time=performance.now(),playing=false}={}){
  scene=musicScene||(outdoors?'outside':null);syncMusic();syncAtmospheres();
  if(!playing||!prefs.effects||!unlocked||document.hidden){if([...voices].some(v=>v.group==='steps')||distance)stop('steps');lastSurface='';return;}
  if(moving<=0||moving>16){distance=0;return;}if(lastSurface!==surface){distance=0;lastSurface=surface;}warm(surface);distance+=moving;
  if(distance>=34&&time-lastStep>=180){distance%=34;lastStep=time;const keys=Array.from({length:groups[surface]||0},(_,i)=>surface+(i+1)).filter(k=>buffers.has(k));const list=keys.filter(k=>k!==previous.step),key=(list.length?list:keys)[Math.floor(Math.random()*(list.length||keys.length))];if(key){previous.step=key;voice(buffers.get(key),{group:'steps',volume:.07,rate:.96+Math.random()*.08});}}
 }
 let lastNpcStep=-Infinity,lastNpcBall=-Infinity;
 function npcSound({kind,surface='snow',distance=220,soft=false}){
  if(!unlocked||!prefs.effects||!prefs.effectsVolume||document.hidden||distance>=220)return false;
  const attenuation=(1-Math.max(0,distance)/220)**2,now=performance.now();
  if(kind==='step'){if(now-lastNpcStep<90)return false;warm(surface);const keys=Array.from({length:groups[surface]||0},(_,i)=>surface+(i+1)).filter(k=>buffers.has(k));if(!keys.length)return false;lastNpcStep=now;voice(buffers.get(keys[Math.floor(Math.random()*keys.length)]),{group:'npc-steps',volume:.075*attenuation,rate:.98+Math.random()*.07,duration:.22});return true;}
  if(now-lastNpcBall<140)return false;lastNpcBall=now;return play('ball_kick',{group:'npc-ball',volume:(soft?.12:.23)*attenuation,cooldown:110});
 }
 function refreshControls(){for(const key of ['effects','music']){const toggle=document.getElementById('audio-'+key),range=document.getElementById('audio-'+key+'-volume'),value=document.getElementById('audio-'+key+'-value');if(toggle){toggle.textContent=prefs[key]?'An':'Aus';toggle.setAttribute('aria-pressed',String(prefs[key]));toggle.setAttribute('aria-label',(key==='effects'?'Geräusche':'Musik')+(prefs[key]?' stummschalten':' einschalten'));}if(range)range.value=Math.round(prefs[key+'Volume']*100);if(value)value.textContent=Math.round(prefs[key+'Volume']*100)+' %';}}
 function setPreference(name,value){name={steps:'effects',ambient:'music'}[name]||name;if(!(name in prefs))return;if(name==='music'&&!value||name==='musicVolume'&&!Number(value))launchAudioStatus(false);prefs[name]=name.endsWith('Volume')?Math.max(0,Math.min(1,Number(value)||0)):!!value;save();if(!prefs.effects)stop();updateGains();refreshControls();if(prefs.effects||prefs.music)unlock();syncMusic();syncAtmospheres();}
 function mount(){for(const key of ['effects','music']){document.getElementById('audio-'+key)?.addEventListener('click',()=>setPreference(key,!prefs[key]));document.getElementById('audio-'+key+'-volume')?.addEventListener('input',e=>setPreference(key+'Volume',Number(e.target.value)/100));}refreshControls();
  for(const name of ['pointerdown','pointerup','touchend','click','keydown'])document.addEventListener(name,unlock,{capture:true,passive:true});
  document.addEventListener('click',e=>{const b=e.target.closest?.('button');if(b&&!b.disabled&&!b.matches('.telefon-key,#telefon-call,.launch-person,.goods-slot,.deposit-cell,.snow-lane,.search-item,.electric-port,[id^="nail-"],#repair-step,#deposit-generate'))play('ui_click');});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else if(unlocked&&context?.state!=='running')context?.resume().catch(()=>{});syncMusic();syncAtmospheres();});globalThis.addEventListener?.('pageshow',()=>{if(unlocked)unlock();});
 }
 mount();globalThis.FCLWorldAudio={npcSound,leaveLaunch,prepare,setCrowd,setConfetti,update,setPreference,unlock,play,nail,stop,trashDrop,speakUwe,prepareRunner,runnerStep,runnerWoosh,connectMusicElement,get preferences(){return{...prefs};}};
})();


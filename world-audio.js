'use strict';
(() => {
 const KEY='fcl-world-audio-v1',groups={path:2,pitch:3,snow:3,stone:3,storage:2,wood:3};
 let prefs={steps:true,ambient:true};try{prefs={...prefs,...JSON.parse(localStorage.getItem(KEY)||'{}')};}catch{}
 let context=null,gain=null,unlocked=false,ambient=null,ambientWanted=false,ambientPlaying=false,distance=0,lastSurface='',lastStep=-Infinity;
 const buffers=new Map(),loading=new Map(),active=new Set(),previous={};
 function save(){try{localStorage.setItem(KEY,JSON.stringify(prefs));}catch{}}
 function stopSteps(){distance=0;for(const node of active){try{node.stop();}catch{}}active.clear();}
 function syncAmbient(){
  const play=unlocked&&prefs.ambient&&ambientWanted&&!document.hidden;
  if(play===ambientPlaying)return;ambientPlaying=play;
  if(!play){ambient?.pause();return;}
  if(!ambient){ambient=new Audio('assets/sounds/ambient_outside.ogg?v=78');ambient.loop=true;ambient.preload='none';ambient.volume=.18;}
  ambient.play().catch(()=>{ambientPlaying=false;});
 }
 function unlock(){
  if(!unlocked)unlocked=true;
  if(prefs.steps){const C=globalThis.AudioContext||globalThis.webkitAudioContext;if(C&&!context){try{context=new C();gain=context.createGain();gain.gain.value=.35;gain.connect(context.destination);}catch{}}
   if(context?.state==='suspended')context.resume().catch(()=>{});
  }syncAmbient();
 }
 function loadGroup(surface){
  if(!context||loading.has(surface))return;
  loading.set(surface,Promise.all(Array.from({length:groups[surface]},async(_,i)=>{const key=surface+(i+1);try{const r=await fetch('assets/sounds/'+key+'.ogg?v=78');if(!r.ok)return;const data=await context.decodeAudioData(await r.arrayBuffer());buffers.set(key,data);}catch{}})));
 }
 function footstep(surface){
  if(!context||context.state!=='running'||!groups[surface])return;loadGroup(surface);
  const available=Array.from({length:groups[surface]},(_,i)=>i+1).filter(i=>buffers.has(surface+i));if(!available.length)return;
  const choices=available.filter(i=>i!==previous[surface]),list=choices.length?choices:available,index=list[Math.floor(Math.random()*list.length)];previous[surface]=index;
  while(active.size>=3){const old=active.values().next().value;try{old.stop();}catch{}active.delete(old);}
  const node=context.createBufferSource();node.buffer=buffers.get(surface+index);node.playbackRate.value=.96+Math.random()*.08;node.connect(gain);active.add(node);node.onended=()=>{active.delete(node);node.disconnect();};node.start();
 }
 function update({outdoors=false,moving=0,surface='snow',time=performance.now(),playing=false}={}){
  ambientWanted=!!outdoors;syncAmbient();
  if(!playing||!prefs.steps||!unlocked||document.hidden){if(active.size||distance)stopSteps();lastSurface='';return;}
  if(moving<=0||moving>16){distance=0;return;}if(lastSurface!==surface){distance=0;lastSurface=surface;}
  loadGroup(surface);distance+=moving;
  if(distance>=34&&time-lastStep>=180){distance%=34;lastStep=time;footstep(surface);}
 }
 function setPreference(name,enabled){if(!(name in prefs))return;prefs[name]=!!enabled;save();if(!prefs.steps)stopSteps();if(prefs.steps)unlock();syncAmbient();}
 function mount(){for(const [id,key]of [['audio-steps','steps'],['audio-ambient','ambient']]){const node=document.getElementById(id);if(node){node.checked=!!prefs[key];node.addEventListener('change',()=>setPreference(key,node.checked));}}
  for(const name of ['pointerdown','keydown'])document.addEventListener(name,unlock,{capture:true,passive:true});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stopSteps();syncAmbient();});
 }
 mount();globalThis.FCLWorldAudio={update,setPreference,unlock,get preferences(){return{...prefs};}};
})();

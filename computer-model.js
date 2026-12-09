'use strict';
(() => {
 const APPS=['computer','archive','trash','winalachs','inventory','training','party','deleted','player'];
 const ICONS={computer:[.01,.01],winalachs:[.99,.04],archive:[.04,.92],trash:[.98,.98],inventory:[.38,.21],player:[.62,.65],training:[.02,.45]};
 const clamp=(n,a,b)=>Math.max(a,Math.min(b,n)),number=(n,f)=>Number.isFinite(n)?n:f;
 function rect(value,fallback){return{x:clamp(number(value?.x,fallback.x),0,1),y:clamp(number(value?.y,fallback.y),0,1),w:clamp(number(value?.w,fallback.w),.35,1),h:clamp(number(value?.h,fallback.h),.35,1)};}
 function createWindow(id,index=0){const large=id==='winalachs',player=id==='player';return{id,minimized:false,maximized:large,z:index+1,rect:{x:.04+(index%4)*.06,y:.04+(index%4)*.06,w:large?.94:player?.72:.69,h:large?.94:player?.78:.7}};}
 function normalize(s,data){const slate=Number.isInteger(s?.slate)?clamp(s.slate,0,100000):0,fixtures=data.fixturesFor(slate),windows=[];if(s?.v===2&&Array.isArray(s.windows)){for(const w of s.windows.slice(0,APPS.length)){if(!APPS.includes(w?.id)||windows.some(x=>x.id===w.id))continue;const base=createWindow(w.id,windows.length);windows.push({...base,rect:rect(w.rect,base.rect),minimized:w.minimized===true,maximized:w.maximized===true,z:clamp(number(w.z,base.z),1,10000)});}}
  else if(APPS.includes(s?.active)){const w=createWindow(s.active);w.minimized=s.minimized===true;w.maximized=s.maximized===true||s.active==='winalachs';windows.push(w);}
  const active=windows.find(w=>w.id===s?.active&&!w.minimized)?.id||windows.filter(w=>!w.minimized).sort((a,b)=>b.z-a.z)[0]?.id||null,icons={};for(const [id,p]of Object.entries(ICONS)){icons[id]={x:clamp(number(s?.icons?.[id]?.x,p[0]),0,1),y:clamp(number(s?.icons?.[id]?.y,p[1]),0,1)};}
  return{v:2,view:['near','full'].includes(s?.view)?s.view:null,active,windows,icons,customIcons:Array.isArray(s?.customIcons)?s.customIcons.filter(id=>Object.hasOwn(ICONS,id)):[],slate,fixture:fixtures.some(f=>f.id===s?.fixture)?s.fixture:fixtures[0].id,winaPage:['detail','ticket','extras','setup','live','history'].includes(s?.winaPage)?s.winaPage:'overview',betDraft:{picks:s?.betDraft?.picks&&typeof s.betDraft.picks==='object'?s.betDraft.picks:{},stake:Number.isInteger(s?.betDraft?.stake)?s.betDraft.stake:5},winaCategory:['league','europa','champions'].includes(s?.winaCategory)?s.winaCategory:'league',music:{time:clamp(number(s?.music?.time,0),0,188.3),volume:clamp(number(s?.music?.volume,.45),0,1)}};
 }
 function focus(s,id){const w=s.windows.find(w=>w.id===id);if(!w)return;w.minimized=false;w.z=Math.max(0,...s.windows.map(x=>x.z))+1;if(w.z>10000)s.windows.slice().sort((a,b)=>a.z-b.z).forEach((w,i)=>w.z=i+1);s.active=id;}
 function openWindow(s,id){if(!APPS.includes(id))return null;let w=s.windows.find(w=>w.id===id);if(!w){w=createWindow(id,s.windows.length);s.windows.push(w);}focus(s,id);return w;}
 function chooseActive(s){s.active=s.windows.filter(w=>!w.minimized).sort((a,b)=>b.z-a.z)[0]?.id||null;}
 function closeWindow(s,id){s.windows=s.windows.filter(w=>w.id!==id);chooseActive(s);}
 function minimize(s,id){const w=s.windows.find(w=>w.id===id);if(w)w.minimized=true;chooseActive(s);}
 function bounds(w,width,height){if(w.maximized)return{x:0,y:0,w:width,h:height};const minW=Math.min(width,w.id==='winalachs'?280:190),minH=Math.min(height,w.id==='player'?168:116),rw=clamp(w.rect.w*width,minW,width),rh=clamp(w.rect.h*height,minH,height);return{x:clamp(w.rect.x*width,0,width-rw),y:clamp(w.rect.y*height,0,height-rh),w:rw,h:rh};}
 const api={APPS,ICONS,normalize,createWindow,focus,openWindow,closeWindow,minimize,bounds,clamp};if(typeof module!=='undefined'&&module.exports)module.exports=api;else globalThis.FCLComputerModel=api;
})();

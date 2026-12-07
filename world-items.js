'use strict';
(() => {
 const ZONES=['base','training','stadium'],TYPES=[['ball','Fußball'],['red','Rotes Hütchen'],['kit','Trikot'],['yellow','Gelbes Hütchen'],['box','Materialkiste']];
 function valid(a){return Array.isArray(a)&&a.length>=6&&a.length<=12&&ZONES.every(z=>a.filter(o=>o?.zone===z).length>=2&&a.filter(o=>o?.zone===z).length<=4)&&a.every(o=>o&&ZONES.includes(o.zone)&&TYPES.some(t=>t[0]===o.k)&&Number.isFinite(o.x)&&o.x>=48&&o.x<=912&&Number.isFinite(o.y)&&o.y>=112&&o.y<=(o.zone==='stadium'?816:656));}
 function reachable(zone,isBlocked,isVisible){
  const h=zone==='stadium'?864:704,start=zone==='base'?[480,400]:zone==='training'?[256,400]:[640,144],seen=new Set(),todo=[start],candidates=[];
   for(let p=0;p<todo.length;p++){const [x,y]=todo[p],key=x+','+y;if(seen.has(key)||x<48||x>912||y<112||y>h-48||isBlocked(x,y,zone))continue;seen.add(key);if(y>=208&&x%32===0&&y%32===16)candidates.push({x,y});for(const [dx,dy]of [[16,0],[-16,0],[0,16],[0,-16]])todo.push([x+dx,y+dy]);}
  return candidates.filter(p=>isVisible(p.x,p.y,zone));
 }
 function generate(random,isBlocked,isVisible=()=>true){
  const out=[];for(const zone of ZONES){const count=2+Math.min(2,Math.floor(random()*3)),candidates=reachable(zone,isBlocked,isVisible);
   for(let i=candidates.length-1;i>0;i--){const j=Math.min(i,Math.floor(random()*(i+1)));[candidates[i],candidates[j]]=[candidates[j],candidates[i]];}
   const picks=[];for(const p of candidates){if(zone==='stadium'&&p.x>350&&p.x<550&&(p.y<220||p.y>700))continue;if(picks.every(q=>Math.hypot(p.x-q.x,p.y-q.y)>64)){picks.push(p);if(picks.length===count)break;}}
   if(picks.length!==count)throw Error('Keine sicheren Fundorte: '+zone);
   picks.forEach((p,i)=>{const [k,name]=TYPES[(Math.floor(random()*TYPES.length)+i)%TYPES.length];out.push({zone,...p,k,name});});
  }return out;
 }
 function repair(layout,collected,isBlocked,isVisible){
  const out=layout.map(o=>({...o,name:TYPES.find(t=>t[0]===o.k)?.[1]||o.name}));
  for(const zone of ZONES){let candidates;const pending=out.filter((o,i)=>o.zone===zone&&!collected.includes(i));
   for(const o of pending){if(isVisible(o.x,o.y,zone))continue;candidates??=reachable(zone,isBlocked,isVisible);const p=candidates.filter(p=>pending.every(q=>q===o||Math.hypot(p.x-q.x,p.y-q.y)>64)).sort((a,b)=>Math.hypot(a.x-o.x,a.y-o.y)-Math.hypot(b.x-o.x,b.y-o.y)||a.y-b.y||a.x-b.x)[0];if(!p)throw Error('Kein sichtbarer Ersatzfundort: '+zone);Object.assign(o,p);}
  }return out;
 }
 const api={valid,generate,repair};if(typeof module!=='undefined'&&module.exports)module.exports=api;else globalThis.FCLWorldItems=api;
})();

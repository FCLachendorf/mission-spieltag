'use strict';
(() => {
 const ZONES=['base','training','stadium'],TYPES=[['ball','Fussball'],['red','Rotes Huetchen'],['kit','Trikot'],['yellow','Gelbes Huetchen'],['box','Materialkiste']];
 function valid(a){return Array.isArray(a)&&a.length>=6&&a.length<=12&&ZONES.every(z=>a.filter(o=>o?.zone===z).length>=2&&a.filter(o=>o?.zone===z).length<=4)&&a.every(o=>o&&ZONES.includes(o.zone)&&TYPES.some(t=>t[0]===o.k)&&Number.isFinite(o.x)&&o.x>=48&&o.x<=912&&Number.isFinite(o.y)&&o.y>=112&&o.y<=(o.zone==='stadium'?816:656));}
 function generate(random,isBlocked){
  const out=[];for(const zone of ZONES){const count=2+Math.min(2,Math.floor(random()*3)),h=zone==='stadium'?864:704,start=zone==='base'?[480,400]:zone==='training'?[256,400]:[640,144],seen=new Set(),todo=[start],candidates=[];
   for(let p=0;p<todo.length;p++){const [x,y]=todo[p],key=x+','+y;if(seen.has(key)||x<48||x>912||y<112||y>h-48||isBlocked(x,y,zone))continue;seen.add(key);if(y>=208&&x%32===0&&y%32===16)candidates.push({x,y});for(const [dx,dy]of [[16,0],[-16,0],[0,16],[0,-16]])todo.push([x+dx,y+dy]);}
   // All entry grids are aligned to 16px; choose spacious reachable candidates.
   if(candidates.length<count)for(const key of seen){const [x,y]=key.split(',').map(Number);if(y>=208)candidates.push({x,y});}
   for(let i=candidates.length-1;i>0;i--){const j=Math.min(i,Math.floor(random()*(i+1)));[candidates[i],candidates[j]]=[candidates[j],candidates[i]];}
   const picks=[];for(const p of candidates){if(zone==='stadium'&&p.x>350&&p.x<550&&(p.y<220||p.y>700))continue;if(picks.every(q=>Math.hypot(p.x-q.x,p.y-q.y)>64)){picks.push(p);if(picks.length===count)break;}}
   if(picks.length!==count)throw Error('Keine sicheren Fundorte: '+zone);
   picks.forEach((p,i)=>{const [k,name]=TYPES[(Math.floor(random()*TYPES.length)+i)%TYPES.length];out.push({zone,...p,k,name});});
  }return out;
 }
 const api={valid,generate};if(typeof module!=='undefined'&&module.exports)module.exports=api;else globalThis.FCLWorldItems=api;
})();

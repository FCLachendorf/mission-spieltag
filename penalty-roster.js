'use strict';
(() => {
 // Fictional joke ratings supplied by Simon, 16 December 2026. Display only; never used by physics.
 const rows = [
  ['chrissi','Chrissi',6,7], ['julio','Julio',1,4],
  ['niklas','Niklas',8,10], ['malte','Malte',3,6],
  ['simon','Simon',4,8], ['lauro','Lauro',9,8],
  ['marvin','Marvin',2,6], ['samuel','Samuel',10,10],
  ['lewin','Lewin',9,5], ['markus','Markus',5,5,5,1.67],
  ['pierre','Pierre',8,9,7.8,1.61], ['timo','Timo',5,3],
  ['yannick','Yannick',2,10], ['phillip','Phillip',7,6],
  ['mauritz','Mauritz',1,7], ['soren','Sören',8,9],
  ['patto','Patto',8,7], ['florian','Florian',3,10],
  ['tobi','Tobi',5,6], ['jamie','Jamie',8,6]
 ];
 const players = Object.freeze(rows.map(([id,name,safety,power,keeping=null,height=null])=>Object.freeze({id,name,safety,power,keeping,height,sprite:id==='soren'?'s\u00f6ren':id==='tobi'?'tobias':id})));
 const byId = new Map(players.map(p=>[p.id,p]));
 const get = id=>byId.get(id)||null;
 function selection(value) {
  const selected=Array.isArray(value?.selected)?[...new Set(value.selected.filter(id=>byId.has(id)))]:[];
  const candidate=get(value?.keeper);return {version:1,selected,keeper:candidate&&candidate.keeping!==null?candidate.id:null};
 }
 function valid(value) { const s=selection(value);return s.selected.length>=5&&s.keeper!==null; }
 function order(value) { const s=selection(value);return [...s.selected,...players.filter(p=>!s.selected.includes(p.id)).map(p=>p.id)]; }
 function shooter(value,index) { const ids=order(value);return get(ids[Math.max(0,Math.floor(index)||0)%ids.length]); }
 // Ratings are fictional dressing. Every person uses the same shooting and saving rules.
 function shotTuning(){return {aimRate:1,controlHalfWidth:55,flightMs:650};}
 function keeperTuning(id){const p=get(id)||get('pierre');return {reactionMs:650,reach:72,scale:1.35*(p.height||1.67)/1.67};}
 // Same pitch coordinates as the final goal; no random reroll based on the chosen person.
 const point=cell=>({x:220+(cell%5+.5)*72,y:90+(Math.floor(cell/5)+.5)*175/3});
 function inReach(cell,target,reach) {
  if(!Number.isInteger(cell)||cell<0||cell>14||!target||!Number.isFinite(target.x)||!Number.isFinite(target.y))return false;
  const p=point(cell);return Math.hypot(p.x-target.x,p.y-target.y)<=reach;
 }
 function opponentSave(cell,target,flightMs) {return inReach(cell,target,30+Math.max(0,flightMs-180)*.07);}
 const api={players,get,selection,valid,order,shooter,shotTuning,keeperTuning,inReach,opponentSave,point};
 globalThis.FCLPenalty=api;if(typeof module!=='undefined'&&module.exports)module.exports=api;
})();

'use strict';
(() => {
 // Personal ratings supplied by Simon, 16 December 2026. A rating is not a real scoring percentage.
 const rows = [
  ['chrissi','Chrissi',6,7], ['florian','Florian',3,10], ['jamie','Jamie',8,7],
  ['julio','Julio',1,4], ['lauro','Lauro',9,8], ['lewin','Lewin',9,5],
  ['malte','Malte',7,6], ['markus','Markus',5,5,5,1.67], ['pierre','Pierre',8,9,7.8,1.61],
  ['marvin','Marvin',2,6], ['mauritz','Mauritz',1,7], ['niklas','Niklas',8,10],
  ['patto','Patto',8,7], ['phillip','Phillip',7,6], ['samuel','Samuel',10,10],
  ['simon','Simon',6,8], ['soren','Sören',8,9], ['timo','Timo',5,3],
  ['tobi','Tobi',5,6], ['yannick','Yannick',2,10]
 ];
 // Only inspected, present sprites are used. Missing faces stay recognizable as initials.
 const sprites = new Set(['chrissi','florian','jamie','julio','lauro','lewin','malte','markus','pierre','marvin','phillip','simon','timo']);
 const players = Object.freeze(rows.map(([id,name,safety,power,keeping=null,height=null])=>Object.freeze({id,name,safety,power,keeping,height,sprite:sprites.has(id)?id:null})));
 const byId = new Map(players.map(p=>[p.id,p]));
 const get = id=>byId.get(id)||null;
 function selection(value) {
  const selected=Array.isArray(value?.selected)?[...new Set(value.selected.filter(id=>byId.has(id)))]:[];
  const candidate=get(value?.keeper);return {version:1,selected,keeper:candidate&&candidate.keeping!==null?candidate.id:null};
 }
 function valid(value) { const s=selection(value);return s.selected.length>=5&&s.keeper!==null; }
 function order(value) { const s=selection(value);return [...s.selected,...players.filter(p=>!s.selected.includes(p.id)).map(p=>p.id)]; }
 function shooter(value,index) { const ids=order(value);return get(ids[Math.max(0,Math.floor(index)||0)%ids.length]); }
 function shotTuning(id) {
  const p=get(id)||get('chrissi');
  return {aimRate:1.28-(p.safety-1)*.045,controlHalfWidth:43+(p.safety-1)*2.5,flightMs:950-p.power*45};
 }
 function keeperTuning(id) {
  const candidate=get(id),p=candidate&&candidate.keeping!==null?candidate:get('pierre');
  return {reactionMs:500+p.keeping*17,reach:45+p.keeping*3.5+(p.height-1.6)*50,scale:1.35*p.height/1.67};
 }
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

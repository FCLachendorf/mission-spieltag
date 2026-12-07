'use strict';
(() => {
 const KINDS=['ball','kit','red','yellow','gloves','bib'],ROWS=15,SLOTS=3,TOTALS=[9,9,6,6,6,6];
 const clone=rows=>rows.map(row=>row.slice());
 function valid(s){if(!s||![1,2,3,4].includes(s.v)||!Array.isArray(s.rows)||![12,ROWS].includes(s.rows.length)||!Array.isArray(s.cleared)||s.cleared.length!==(s.v===4?6:s.v===3?4:5)||!Number.isInteger(s.moves)||s.moves<0||s.moves>100000)return false;const counts=Array(s.v===4?6:s.v===3?4:5).fill(0);for(const row of s.rows){if(!Array.isArray(row)||row.length!==SLOTS)return false;for(const k of row){if(k===null)continue;if(!Number.isInteger(k)||k<0||k>=(s.v===4?6:s.v===3?4:5))return false;counts[k]++;}if(row[0]!==null&&row.every(k=>k===row[0]))return false;}return s.cleared.every((n,k)=>Number.isInteger(n)&&n>=0&&counts[k]+n*3===(s.v===4?TOTALS[k]:s.v===3?[12,12,9,9][k]:s.v===2?[9,9,9,9,6][k]:6));}
 class GoodsRound {
  constructor(random=Math.random){
   let rows;const shuffle=rng=>{const items=TOTALS.flatMap((n,k)=>Array(n).fill(k)).concat([null,null,null]);for(let i=items.length-1;i>0;i--){const j=Math.min(i,Math.max(0,Math.floor(rng()*(i+1))));[items[i],items[j]]=[items[j],items[i]];}return Array.from({length:ROWS},(_,i)=>items.slice(i*3,i*3+3));};
   let seed=451;for(let attempt=0;;attempt++){rows=shuffle(attempt<500?random:()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296));if(rows.every(row=>row.filter(k=>k===null).length<=1&&!row.every(k=>k===row[0])))break;}
   this.v=4;this.rows=rows;this.cleared=Array(6).fill(0);this.moves=0;this.history=[];this.limit=100000;this.limit=this.plan().length+3;
  }
  get won(){return this.rows.every(r=>r.every(k=>k===null));}
  get lost(){return !this.won&&this.moves>=this.limit;}
  get remaining(){return Math.max(0,this.limit-this.moves);}
  get targetMatches(){return this.v>=2?14:10;}
  get matches(){return this.cleared.reduce((a,n)=>a+n,0);}
  snapshot(history=true){const s={v:this.v,rows:clone(this.rows),cleared:this.cleared.slice(),moves:this.moves,limit:this.limit};if(history)s.history=this.history.map(h=>({...h,rows:clone(h.rows),cleared:h.cleared.slice()}));return s;}
  static restore(s){if(!valid(s))return null;const r=Object.create(GoodsRound.prototype);r.v=s.v;r.rows=clone(s.rows);while(r.rows.length<ROWS)r.rows.push([null,null,null]);r.limit=Number.isInteger(s.limit)&&s.limit>=s.moves?s.limit:100000;r.cleared=s.cleared.slice();r.moves=s.moves;r.history=Array.isArray(s.history)?s.history.slice(-40).filter(h=>h.v===s.v&&valid(h)).map(h=>({v:s.v,rows:clone(h.rows),cleared:h.cleared.slice(),moves:h.moves,limit:r.limit})):[];return r;}
  move(fromRow,fromSlot,toRow,toSlot){if(this.won||this.lost||![fromRow,toRow].every(n=>Number.isInteger(n)&&n>=0&&n<ROWS)||![fromSlot,toSlot].every(n=>Number.isInteger(n)&&n>=0&&n<SLOTS))return null;const kind=this.rows[fromRow][fromSlot];if(kind===null||this.rows[toRow][toSlot]!==null)return null;this.history.push(this.snapshot(false));if(this.history.length>40)this.history.shift();this.rows[fromRow][fromSlot]=null;this.rows[toRow][toSlot]=kind;this.moves++;let matched=null;if(this.rows[toRow].every(k=>k===kind)){this.rows[toRow]=[null,null,null];this.cleared[kind]++;matched=kind;}return{kind,matched,row:toRow,won:this.won};}
  undo(){if(this.won||!this.history.length)return false;const s=this.history.pop();this.rows=clone(s.rows);while(this.rows.length<ROWS)this.rows.push([null,null,null]);this.cleared=s.cleared.slice();this.moves=s.moves;return true;}
  plan(){const r=GoodsRound.restore(this.snapshot(false)),plan=[];r.limit=100000;while(!r.won&&plan.length<300){let target=null;for(let row=0;row<ROWS;row++)for(let kind=0;kind<r.cleared.length;kind++){const count=r.rows[row].filter(k=>k===kind).length;if(count&&(!target||count>target.count))target={row,kind,count};}if(!target)return null;const {row,kind}=target,before=r.matches;while(r.matches===before&&plan.length<300){let fromRow,fromSlot,toRow,toSlot;const foreign=r.rows[row].findIndex(k=>k!==null&&k!==kind);if(foreign>=0){fromRow=row;fromSlot=foreign;toRow=r.rows.findIndex((a,i)=>i!==row&&a.includes(null));if(toRow<0)return null;toSlot=r.rows[toRow].indexOf(null);}else{toRow=row;toSlot=r.rows[row].indexOf(null);fromRow=r.rows.findIndex((a,i)=>i!==row&&a.includes(kind));if(toSlot<0||fromRow<0)return null;fromSlot=r.rows[fromRow].indexOf(kind);}const move=[fromRow,fromSlot,toRow,toSlot];if(!r.move(...move))return null;plan.push(move);}}return r.won?plan:null;}
  hint(){return this.plan()?.[0]||null;}
 }
 const api={GoodsRound,KINDS,ROWS,SLOTS};if(typeof module!=='undefined'&&module.exports)module.exports=api;else globalThis.FCLGoodsEngine=api;
})();


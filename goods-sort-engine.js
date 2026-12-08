'use strict';
(() => {
 const KINDS=['ball','kit','red','yellow','gloves','bib'],ROWS=15,SLOTS=3,TOTALS=[9,9,6,6,6,6];
 const clone=rows=>rows.map(row=>row.slice());
 function solutionFits(rows,path){if(!Array.isArray(path)||path.length>160)return false;const copy=clone(rows);for(const move of path){if(!Array.isArray(move)||move.length!==4)return false;const [a,b,c,d]=move;if(![a,c].every(x=>Number.isInteger(x)&&x>=0&&x<ROWS)||![b,d].every(x=>Number.isInteger(x)&&x>=0&&x<SLOTS))return false;const k=copy[a]?.[b];if(k===null||k===undefined||copy[c][d]!==null)return false;copy[a][b]=null;copy[c][d]=k;if(copy[c].every(x=>x===k))copy[c]=[null,null,null];}return copy.every(row=>row.every(k=>k===null));}
 function valid(s){if(!s||![1,2,3,4].includes(s.v)||!Array.isArray(s.rows)||![12,ROWS].includes(s.rows.length)||!Array.isArray(s.cleared)||s.cleared.length!==(s.v===4?6:s.v===3?4:5)||!Number.isInteger(s.moves)||s.moves<0||s.moves>100000)return false;const counts=Array(s.v===4?6:s.v===3?4:5).fill(0);for(const row of s.rows){if(!Array.isArray(row)||row.length!==SLOTS)return false;for(const k of row){if(k===null)continue;if(!Number.isInteger(k)||k<0||k>=(s.v===4?6:s.v===3?4:5))return false;counts[k]++;}if(row[0]!==null&&row.every(k=>k===row[0]))return false;}return s.cleared.every((n,k)=>Number.isInteger(n)&&n>=0&&counts[k]+n*3===(s.v===4?TOTALS[k]:s.v===3?[12,12,9,9][k]:s.v===2?[9,9,9,9,6][k]:6));}
 class GoodsRound {
  constructor(random=Math.random,failures=0){
   let rows;const shuffle=rng=>{const items=TOTALS.flatMap((n,k)=>Array(n).fill(k)).concat([null,null,null]);for(let i=items.length-1;i>0;i--){const j=Math.min(i,Math.max(0,Math.floor(rng()*(i+1))));[items[i],items[j]]=[items[j],items[i]];}return Array.from({length:ROWS},(_,i)=>items.slice(i*3,i*3+3));};
   let seed=451;for(let attempt=0;;attempt++){rows=shuffle(attempt<500?random:()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296));if(rows.every(row=>row.filter(k=>k===null).length<=1&&!row.every(k=>k===row[0])))break;}
   this.v=4;this.rows=rows;this.cleared=Array(6).fill(0);this.moves=0;this.history=[];this.failures=Number.isInteger(failures)?Math.max(0,Math.min(failures,10000)):0;this.limit=100000;this.limit=this.plan().length+Math.min(this.failures,4)*2;
  }
  get won(){return this.rows.every(r=>r.every(k=>k===null));}
  get lost(){return !this.won&&this.moves>=this.limit;}
  get remaining(){return Math.max(0,this.limit-this.moves);}
  get targetMatches(){return this.v>=2?14:10;}
  get matches(){return this.cleared.reduce((a,n)=>a+n,0);}
  snapshot(history=true){const s={v:this.v,failures:this.failures,solution:(this._plan||[]).map(m=>m.slice()),rows:clone(this.rows),cleared:this.cleared.slice(),moves:this.moves,limit:this.limit};if(history)s.history=this.history.map(h=>({...h,rows:clone(h.rows),cleared:h.cleared.slice()}));return s;}
  static restore(s){if(!valid(s))return null;const r=Object.create(GoodsRound.prototype);r.v=s.v;r.failures=Number.isInteger(s.failures)?Math.max(0,Math.min(s.failures,10000)):0;r.rows=clone(s.rows);while(r.rows.length<ROWS)r.rows.push([null,null,null]);r.limit=Number.isInteger(s.limit)&&s.limit>=s.moves?s.limit:100000;r.cleared=s.cleared.slice();r.moves=s.moves;r._plan=solutionFits(r.rows,s.solution)?s.solution.map(m=>m.slice()):null;r.history=Array.isArray(s.history)?s.history.slice(-40).filter(h=>h.v===s.v&&valid(h)).map(h=>({v:s.v,failures:r.failures,solution:Array.isArray(h.solution)?h.solution.map(m=>m.slice()):[],rows:clone(h.rows),cleared:h.cleared.slice(),moves:h.moves,limit:r.limit})):[];return r;}
  nextAttempt(random=Math.random){return new GoodsRound(random,this.won?0:this.failures+(this.lost?1:0));}
  move(fromRow,fromSlot,toRow,toSlot){if(this.won||this.lost||![fromRow,toRow].every(n=>Number.isInteger(n)&&n>=0&&n<ROWS)||![fromSlot,toSlot].every(n=>Number.isInteger(n)&&n>=0&&n<SLOTS))return null;const kind=this.rows[fromRow][fromSlot];if(kind===null||this.rows[toRow][toSlot]!==null)return null;this.history.push(this.snapshot(false));this._plan=this._plan?.[0]?.every((n,i)=>n===[fromRow,fromSlot,toRow,toSlot][i])?this._plan.slice(1):null;if(this.history.length>40)this.history.shift();this.rows[fromRow][fromSlot]=null;this.rows[toRow][toSlot]=kind;this.moves++;let matched=null;if(this.rows[toRow].every(k=>k===kind)){this.rows[toRow]=[null,null,null];this.cleared[kind]++;matched=kind;}return{kind,matched,row:toRow,won:this.won};}
  undo(){if(this.won||!this.history.length)return false;const s=this.history.pop();this.rows=clone(s.rows);while(this.rows.length<ROWS)this.rows.push([null,null,null]);this.cleared=s.cleared.slice();this.moves=s.moves;this._plan=solutionFits(this.rows,s.solution)?s.solution.map(m=>m.slice()):null;return true;}
  plan(){
   let best=this._plan?this._plan.map(m=>m.slice()):null;
   for(let variant=0;variant<24;variant++){
    const rows=clone(this.rows),plan=[];let cleared=0,step=0;
    const move=(a,b,c,d)=>{const k=rows[a][b];if(k===null||rows[c][d]!==null)return false;rows[a][b]=null;rows[c][d]=k;plan.push([a,b,c,d]);if(rows[c].every(x=>x===k)){rows[c]=[null,null,null];cleared++;}return true;};
    while(!rows.every(row=>row.every(k=>k===null))&&plan.length<160){
     let target=null;for(let row=0;row<ROWS;row++)for(let kind=0;kind<this.cleared.length;kind++){
      const count=rows[row].filter(k=>k===kind).length;if(!count)continue;
      const foreign=rows[row].filter(k=>k!==null&&k!==kind).length,score=variant===0?count*10:count*10-foreign*2;
      const tie=variant===0?-row:((Math.imul(row+1,73856093)^Math.imul(kind+1,19349663)^Math.imul(variant+step,83492791))>>>0);
      if(!target||score>target.score||score===target.score&&tie>target.tie)target={row,kind,score,tie};
     }
     if(!target)break;const {row,kind}=target,before=cleared;
     while(cleared===before&&plan.length<160){
      const foreign=rows[row].findIndex(k=>k!==null&&k!==kind);let a,b,c,d;
      if(foreign>=0){a=row;b=foreign;const choices=rows.map((r,i)=>({i,score:r.filter(k=>k===rows[row][foreign]).length})).filter(x=>x.i!==row&&rows[x.i].includes(null));choices.sort((a,b)=>variant%2?b.score-a.score:a.i-b.i);if(!choices.length)break;c=choices[0].i;d=rows[c].indexOf(null);}
      else{c=row;d=rows[row].indexOf(null);a=rows.findIndex((r,i)=>i!==row&&r.includes(kind));if(a<0||d<0)break;b=rows[a].indexOf(kind);}
      if(!move(a,b,c,d))break;
     }
     step++;if(step>30)break;
    }
    if(rows.every(row=>row.every(k=>k===null))&&(!best||plan.length<best.length))best=plan;
   }
   this._plan=best?best.map(m=>m.slice()):null;return best?best.map(m=>m.slice()):null;
  }
  hint(){return this.plan()?.[0]||null;}
 }
 const api={GoodsRound,KINDS,ROWS,SLOTS};if(typeof module!=='undefined'&&module.exports)module.exports=api;else globalThis.FCLGoodsEngine=api;
})();


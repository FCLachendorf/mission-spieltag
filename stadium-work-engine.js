'use strict';
(() => {
 const unique=(a,n)=>Array.isArray(a)?[...new Set(a.filter(x=>Number.isInteger(x)&&x>=0&&x<n))]:[];
 class Wires{
  constructor(random=Math.random){this.order=[0,1,2,3];for(let i=3;i>0;i--){const j=Math.min(i,Math.floor(random()*(i+1)));[this.order[i],this.order[j]]=[this.order[j],this.order[i]];}if(this.order.every((x,i)=>x===i))this.order.reverse();this.connected=[];}
  connect(left,right){if(this.won||!Number.isInteger(left)||!Number.isInteger(right)||left<0||left>3||right<0||right>3||this.connected.includes(left)||this.order[right]!==left)return false;this.connected.push(left);return true;}
  get won(){return this.connected.length===4;}
  snapshot(){return{v:1,order:[...this.order],connected:[...this.connected]};}
  static restore(data){if(!data||data.v!==1||!Array.isArray(data.order)||data.order.length!==4||unique(data.order,4).length!==4)return null;const r=new Wires(()=>0);r.order=[...data.order];r.connected=unique(data.connected,4);return r;}
 }
 class Search{
  constructor(seed=Math.floor(Math.random()*4294967296)){this.seed=seed>>>0;this.found=[];let n=this.seed;const random=()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296),ids=Array.from({length:45},(_,i)=>i);for(let i=44;i>0;i--){const j=Math.floor(random()*(i+1));[ids[i],ids[j]]=[ids[j],ids[i]];}this.items=ids.map((value,i)=>({id:i,kind:value%3,x:10+i%9*10+(random()-.5)*2,y:13+Math.floor(i/9)*18+(random()-.5)*3,rotation:(random()-.5)*35}));}
  find(id){if(!Number.isInteger(id)||id<0||id>=45||this.found.includes(id)||this.won)return false;this.found.push(id);return true;}
  count(kind){return this.found.filter(id=>this.items[id].kind===kind).length;}
  get won(){return this.found.length===45;}
  snapshot(){return{v:2,seed:this.seed,found:[...this.found]};}
  static restore(data){if(!data||![1,2].includes(data.v)||!Number.isInteger(data.seed)||data.seed<0||data.seed>4294967295)return null;const r=new Search(data.seed),old=unique(data.found,data.v===1?15:45);r.found=data.v===1&&old.length===15?Array.from({length:45},(_,i)=>i):old;return r;}
 }
 const api={Wires,Search};globalThis.FCLStadiumWork=api;if(typeof module!=='undefined'&&module.exports)module.exports=api;
})();

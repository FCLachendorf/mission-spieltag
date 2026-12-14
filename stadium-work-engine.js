'use strict';
(() => {
 const unique=(a,n)=>Array.isArray(a)?[...new Set(a.filter(x=>Number.isInteger(x)&&x>=0&&x<n))]:[];
 class Wires{
  constructor(random=Math.random){this.order=[0,1,2,3,4];for(let i=4;i>0;i--){const j=Math.min(i,Math.floor(random()*(i+1)));[this.order[i],this.order[j]]=[this.order[j],this.order[i]];}if(this.order.every((x,i)=>x===i))this.order.reverse();this.connected=[];}
  connect(left,right){if(this.won||!Number.isInteger(left)||!Number.isInteger(right)||left<0||left>4||right<0||right>4||this.connected.includes(left))return false;if(this.order[right]!==left){this.connected=[];return false;}this.connected.push(left);return true;}
  get won(){return this.connected.length===5;}
  snapshot(){return{v:2,order:[...this.order],connected:[...this.connected]};}
  static restore(data){if(!data||![1,2].includes(data.v)||!Array.isArray(data.order))return null;const n=data.v===1?4:5;if(data.order.length!==n||unique(data.order,n).length!==n)return null;const r=new Wires(()=>0);if(data.v===1){const map=[4,2,1,3],ids=unique(data.connected,4);r.order=data.order.map(id=>map[id]);r.order.splice(2,0,0);r.connected=ids.length===4?[0,1,2,3,4]:ids.map(id=>map[id]);}else{r.order=[...data.order];r.connected=unique(data.connected,5);}return r;}
 }
 class Search{
  constructor(seed=Math.floor(Math.random()*4294967296)){this.seed=seed>>>0;this.found=[];const {ids,random}=Search.shuffle(this.seed,15);this.items=ids.map((value,i)=>({id:i,kind:value%3,x:12+i%5*19+(random()-.5)*9,y:17+Math.floor(i/5)*33+(random()-.5)*12,rotation:(random()-.5)*35}));}
  static shuffle(seed,size){let n=seed;const random=()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296),ids=Array.from({length:size},(_,i)=>i);for(let i=size-1;i>0;i--){const j=Math.floor(random()*(i+1));[ids[i],ids[j]]=[ids[j],ids[i]];}return{ids,random};}
  find(id){if(!Number.isInteger(id)||id<0||id>=15||this.found.includes(id)||this.won)return false;this.found.push(id);return true;}
  count(kind){return this.found.filter(id=>this.items[id].kind===kind).length;}
  get won(){return this.found.length===15;}
  snapshot(){return{v:3,seed:this.seed,found:[...this.found]};}
  static restore(data){if(!data||![1,2,3].includes(data.v)||!Number.isInteger(data.seed)||data.seed<0||data.seed>4294967295)return null;const r=new Search(data.seed),old=unique(data.found,data.v===2?45:15);if(data.v===2){const ids=Search.shuffle(data.seed,45).ids;for(let kind=0;kind<3;kind++){const count=Math.ceil(old.filter(id=>ids[id]%3===kind).length/3);r.found.push(...r.items.filter(item=>item.kind===kind).slice(0,count).map(item=>item.id));}}else r.found=old;return r;}
 }
 const api={Wires,Search};globalThis.FCLStadiumWork=api;if(typeof module!=='undefined'&&module.exports)module.exports=api;
})();

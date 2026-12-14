'use strict';
(() => {
 const unique=(a,n)=>Array.isArray(a)?[...new Set(a.filter(x=>Number.isInteger(x)&&x>=0&&x<n))]:[];
 const permutations=a=>a.length?a.flatMap((id,i)=>permutations(a.filter((_,j)=>i!==j)).map(p=>[id,...p])):[[]];
 const wireLayouts=permutations([0,1,2,3,4]).filter(p=>p.every((id,i)=>id!==i)&&p.reduce((sum,id,i)=>sum+Math.abs(id-i),0)>=10&&p.some((id,i)=>Math.abs(id-i)===4)&&p.filter((id,i)=>Math.abs(id-i)>=3).length>=2);
 class Wires{
  constructor(random=Math.random){this.order=[...wireLayouts[Math.min(wireLayouts.length-1,Math.max(0,Math.floor(random()*wireLayouts.length)))]];this.connected=[];}
  connect(left,right){if(this.won||!Number.isInteger(left)||!Number.isInteger(right)||left<0||left>4||right<0||right>4||this.connected.includes(left))return false;if(this.order[right]!==left){this.connected=[];return false;}this.connected.push(left);return true;}
  get won(){return this.connected.length===5;}
  snapshot(){return{v:3,order:[...this.order],connected:[...this.connected]};}
  static restore(data){if(!data||![1,2,3].includes(data.v)||!Array.isArray(data.order))return null;const n=data.v===1?4:5;if(data.order.length!==n||unique(data.order,n).length!==n)return null;const r=new Wires();if(data.v===1){const map=[4,2,1,3],ids=unique(data.connected,4);if(ids.length){r.order=data.order.map(id=>map[id]);r.order.splice(2,0,0);r.connected=ids.length===4?[0,1,2,3,4]:ids.map(id=>map[id]);}}else{r.connected=unique(data.connected,5);if(data.v===3||r.connected.length)r.order=[...data.order];}return r;}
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
 function searchClutter(seed,targets=[]){const kinds=[...Array(4).fill(0),...Array(4).fill(1),...Array(4).fill(5),...Array(4).fill(6),...Array(4).fill(2),3,3,4,4,...Array(8).fill(9),...Array(6).fill(10),...Array(4).fill(11),...Array(4).fill(12),13,13],random=Search.shuffle((seed^0x59d32af1)>>>0,48),out=[],distance=(a,b)=>Math.hypot((a.x-b.x)*5.61,(a.y-b.y)*4.1);for(const index of random.ids){const kind=kinds[index];let best=null,bestScore=-1;for(let i=0;i<500;i++){let p;if(kind===3||kind===4)p={x:random.random()<.5?7+random.random()*5:89+random.random()*4,y:65+random.random()*28};else p={x:15+random.random()*73,y:(kind===2?[34,61,91]:kind>=9?[27,54,80,91]:[23,49,75])[Math.floor(random.random()*3)]+(random.random()-.5)*8};const near=Math.min(1000,...out.map(q=>distance(p,q))),same=Math.min(1000,...out.filter(q=>q.kind===kind).map(q=>distance(p,q))),target=Math.min(1000,...targets.map(q=>distance(p,q))),score=Math.min(near/29,same/94,target/23);if(score>bestScore){bestScore=score;best=p;}}out.push({...best,kind,rotation:kind===11||kind===12?65+random.random()*50:(random.random()-.5)*40});}return out;}
 const api={Wires,Search,searchClutter};globalThis.FCLStadiumWork=api;if(typeof module!=='undefined'&&module.exports)module.exports=api;
})();

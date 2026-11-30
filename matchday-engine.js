'use strict';
(() => {
 const FOOD=['sausage','fries','beer'];
 const TIMES={sausage:{cook:6,burn:9},fries:{cook:7,burn:10},beer:{cook:4,burn:Infinity}};
 class CookingRound{
  constructor(random=Math.random){this.random=random;this.reset();}
  reset(){this.elapsed=0;this.served=0;this.lost=0;this.serial=0;this.spawnIn=0;this.customers=[];this.stock={sausage:0,fries:0,beer:0};this.stations=Object.fromEntries(FOOD.map(k=>[k,{phase:'idle',time:0}]));this.started=false;this.ended=false;this.won=false;}
  start(){if(!this.ended)this.started=true;}
  spawn(){const recipes=[['sausage'],['fries'],['beer'],['sausage','beer'],['fries','beer'],['sausage','fries'],['sausage','fries','beer']];const items=recipes[Math.min(6,Math.floor(this.random()*recipes.length))];this.customers.push({id:++this.serial,items:[...items],delivered:[],patience:60,maxPatience:60});}
  tick(dt){if(!this.started||this.ended||!Number.isFinite(dt)||dt<=0)return;dt=Math.min(dt,180-this.elapsed);this.elapsed+=dt;
   for(const k of FOOD){const s=this.stations[k],t=this.times?.[k]||TIMES[k];if(s.phase==='cooking'){s.time+=dt;if(s.time>=t.cook){s.time-=t.cook;s.phase='ready';}}else if(s.phase==='ready'){s.time+=dt;if(s.time>=t.burn){s.phase='burnt';s.time=0;}}}
   for(const c of this.customers)c.patience-=dt;const before=this.customers.length;this.customers=this.customers.filter(c=>c.patience>0);this.lost+=before-this.customers.length;
   this.spawnIn-=dt;if(this.customers.length<3&&this.spawnIn<=0){this.spawn();this.spawnIn=7;}
   if(this.elapsed>=180){this.ended=true;this.won=this.served>=10;}
  }
  station(k){if(!this.started||this.ended||!FOOD.includes(k))return false;const s=this.stations[k];if(s.phase==='idle'){if(this.stock[k]>=3)return false;s.phase='cooking';s.time=0;}else if(s.phase==='ready'){if(this.stock[k]>=3)return false;this.stock[k]++;s.phase='idle';s.time=0;}else if(s.phase==='burnt'){s.phase='idle';s.time=0;}else return false;return true;}
  serve(id,k){if(!this.started||this.ended||!FOOD.includes(k)||this.stock[k]<1)return false;const c=this.customers.find(c=>c.id===id);if(!c||!c.items.includes(k)||c.delivered.includes(k))return false;this.stock[k]--;c.delivered.push(k);if(c.items.every(k=>c.delivered.includes(k))){this.served++;this.customers=this.customers.filter(x=>x.id!==id);if(this.served>=10){this.ended=this.won=true;}}return true;}
 }
 class KioskRound extends CookingRound{
  reset(){super.reset();this.hand=null;this.handPlate=[];this.handOrigin=null;this.handCount=1;this.plates=[[],[],[]];this.times={sausage:{cook:6,burn:24},fries:{cook:7,burn:20},beer:TIMES.beer};this.fullCrates=[6,6,6];this.emptyCrates=[0,0,0];this.emptyBottles=0;this.returnedBottles=0;this.discarded=0;for(const k of ['sausage','fries'])this.stations[k].remaining=0;}
  get plate(){return this.plates[0];}set plate(v){this.plates[0]=v;}
  get active(){return this.started&&!this.ended;}
  get cold(){const s=this.stations.beer;return s.phase==='ready'?1:s.phase==='cooking'?Math.min(1,s.time/TIMES.beer.cook):0;}
  clearHand(){this.hand=null;this.handOrigin=null;this.handPlate=[];this.handCount=1;}
  take(source){if(this.hand)return false;const [kind,indexText]=source.split(':'),index=Number(indexText)||0;if(['prep','full-crate','empty-crate'].includes(kind)&&(!Number.isInteger(index)||index<0||index>2))return false;if(!this.active&&!(this.started&&kind==='returns'))return false;
   if(kind==='full-crate'){if(this.fullCrates[index]<1)return false;this.fullCrates[index]--;this.hand='warm-beer';this.handOrigin={kind,index};return true;}
   if(kind==='returns'){if(!this.emptyBottles)return false;this.emptyBottles--;this.hand='empty-beer';this.handOrigin={kind};return true;}
   if(kind==='prep'){if(!this.plates[index]?.length)return false;this.handPlate=[...this.plates[index]];this.plates[index]=[];this.hand='plate';this.handOrigin={kind,index};return true;}
   if(kind==='ingredient-sausage'||kind==='ingredient-fries'){this.hand=kind==='ingredient-sausage'?'raw-sausage':'raw-fries';this.handCount=kind==='ingredient-sausage'?8:2;this.handOrigin={kind};return true;}
   if(!FOOD.includes(kind))return false;const s=this.stations[kind];if(kind==='beer'){if(s.phase!=='ready')return false;s.phase='idle';s.time=0;this.hand='cold-beer';this.handOrigin={kind};return true;}
   if(s.phase!=='ready'&&s.phase!=='burnt')return false;const burnt=s.phase==='burnt';this.hand=(burnt?'burnt-':'')+kind;this.handCount=burnt?s.remaining:1;this.handOrigin={kind};s.remaining-=this.handCount;if(s.remaining===0){s.phase='idle';s.time=0;}return true;
  }
  place(target){if(!this.hand)return false;const [kind,indexText]=target.split(':'),index=Number(indexText)||0,h=this.hand;if(['prep','full-crate','empty-crate'].includes(kind)&&(!Number.isInteger(index)||index<0||index>2))return false;if(!this.started||!this.active&&['sausage','fries'].includes(kind))return false;
   if(kind==='trash'){if(h==='empty-beer')return false;this.discarded+=h==='plate'?this.handPlate.length:this.handCount;this.clearHand();return true;}
   if(kind==='empty-crate'&&h==='empty-beer'){if(this.emptyCrates[index]>=6)return false;this.emptyCrates[index]++;this.returnedBottles++;this.clearHand();return true;}
   if(kind==='full-crate'&&h==='warm-beer'){if(this.fullCrates[index]>=6)return false;this.fullCrates[index]++;this.clearHand();return true;}
   if(kind==='beer'&&['warm-beer','cold-beer'].includes(h)&&this.stations.beer.phase==='idle'){this.stations.beer={phase:h==='cold-beer'?'ready':'cooking',time:0};this.clearHand();return true;}
   if((kind==='sausage'&&h==='raw-sausage'||kind==='fries'&&h==='raw-fries')&&this.stations[kind].phase==='idle'){this.stations[kind]={phase:'cooking',time:0,remaining:kind==='sausage'?8:2};this.clearHand();return true;}
   if(kind==='ingredient-sausage'&&h==='raw-sausage'||kind==='ingredient-fries'&&h==='raw-fries'){this.clearHand();return true;}
   if(kind==='prep'&&this.plates[index]){if(h==='plate'&&!this.plates[index].length){this.plates[index]=[...this.handPlate];this.clearHand();return true;}if(['sausage','fries'].includes(h)&&!this.plates[index].includes(h)&&this.plates[index].length<2){this.plates[index].push(h);this.clearHand();return true;}}
   return false;
  }
  cancelHand(){if(!this.hand)return false;const h=this.hand,o=this.handOrigin;if(h==='empty-beer'){this.emptyBottles++;this.clearHand();return true;}if(h.startsWith('raw-')){this.clearHand();return true;}if(h==='warm-beer'){const i=o?.kind==='full-crate'&&this.fullCrates[o.index]<6?o.index:this.fullCrates.findIndex(n=>n<6);return i>=0&&this.place('full-crate:'+i);}if(h==='cold-beer')return this.place('beer');if(h==='plate'){const i=o?.kind==='prep'&&!this.plates[o.index].length?o.index:this.plates.findIndex(p=>!p.length);return i>=0&&this.place('prep:'+i);}if(['sausage','fries'].includes(h)){const s=this.stations[h],max=h==='sausage'?8:2;if(['ready','idle'].includes(s.phase)&&s.remaining<max){s.phase='ready';s.remaining++;this.clearHand();return true;}const i=this.plates.findIndex(p=>!p.includes(h)&&p.length<2);return i>=0&&this.place('prep:'+i);}return false;}
  give(id){if(!this.active)return false;const c=this.customers.find(c=>c.id===id);if(!c)return false;if(this.hand==='cold-beer'&&c.items.includes('beer')&&!c.delivered.includes('beer')){c.delivered.push('beer');this.emptyBottles++;this.clearHand();}else if(this.hand==='plate'){const need=c.items.filter(k=>k!=='beer');if(!need.length||need.some(k=>c.delivered.includes(k))||need.length!==this.handPlate.length||!need.every(k=>this.handPlate.includes(k)))return false;c.delivered.push(...need);this.clearHand();}else return false;if(c.items.every(k=>c.delivered.includes(k))){this.served++;this.customers=this.customers.filter(x=>x.id!==id);if(this.served>=10)this.ended=this.won=true;}return true;}
 }

 function distanceToSegment(p,a,b){const dx=b.x-a.x,dy=b.y-a.y,d=dx*dx+dy*dy,t=d?Math.max(0,Math.min(1,((p.x-a.x)*dx+(p.y-a.y)*dy)/d)):0;return Math.hypot(p.x-a.x-dx*t,p.y-a.y-dy*t);}
 class ChalkCourse{
  constructor(paths){this.paths=paths;this.samples=[];this.groups=[];for(const path of paths){const group=[];for(let i=1;i<path.length;i++){const a=path[i-1],b=path[i],n=Math.max(1,Math.ceil(Math.hypot(b.x-a.x,b.y-a.y)/5));for(let j=0;j<n;j++){group.push(this.samples.length);this.samples.push({x:a.x+(b.x-a.x)*j/n,y:a.y+(b.y-a.y)*j/n});}}group.push(this.samples.length);this.samples.push({...path.at(-1)});this.groups.push(group);}this.marks=new Set();}
  restore(ids){this.marks=new Set(Array.isArray(ids)?ids.filter(n=>Number.isInteger(n)&&n>=0&&n<this.samples.length):[]);}
  paint(a,b){const d=Math.hypot(a.x-b.x,a.y-b.y);if(d<.2||d>24)return false;const before=this.marks.size;this.samples.forEach((p,i)=>{if(distanceToSegment(p,a,b)<=10)this.marks.add(i);});for(const group of this.groups)if(group.filter(i=>this.marks.has(i)).length/group.length>=.95)for(const i of group)this.marks.add(i);return this.marks.size!==before;}
  get progress(){return this.marks.size/this.samples.length;}
  get done(){return this.groups.every(g=>g.every(i=>this.marks.has(i)));}
 }
 class PenaltyMatch{
  constructor(policy,random=Math.random){if(policy!=='classic')throw Error('Choose a match policy');this.policy=policy;this.random=random;this.home=[];this.away=[];this.result=null;this.phase='shoot';this.keeperCell=this.pick();this.botPlan=null;}
  pick(){return Math.min(14,Math.floor(this.random()*15));}
  static saves(a,b){return Number.isInteger(a)&&Number.isInteger(b)&&a>=0&&a<15&&b>=0&&b<15&&Math.abs(a%5-b%5)+Math.abs(Math.floor(a/5)-Math.floor(b/5))<=1;}
  get score(){return{home:this.home.filter(Boolean).length,away:this.away.filter(Boolean).length};}
  check(){const s=this.score,h=this.home.length,a=this.away.length;if(h<=5&&a<=5){if(s.home>s.away+5-a)this.result='home';else if(s.away>s.home+5-h)this.result='away';}if(h===a&&h>=5&&s.home!==s.away)this.result=s.home>s.away?'home':'away';if(this.result)this.phase='ended';return this.result;}
  shoot(cell,onTarget){if(this.phase!=='shoot'||this.result)return null;onTarget=!!onTarget&&Number.isInteger(cell)&&cell>=0&&cell<15;const saved=onTarget&&PenaltyMatch.saves(this.keeperCell,cell),goal=onTarget&&!saved;this.home.push(goal);if(!this.check()){this.phase='defend';this.botPlan={cell:this.pick(),onTarget:this.random()<.85};}return{goal,saved};}
  defend(cell){if(this.phase!=='defend'||!this.botPlan||this.result)return null;const saved=this.botPlan.onTarget&&PenaltyMatch.saves(cell,this.botPlan.cell),goal=this.botPlan.onTarget&&!saved;this.away.push(goal);if(!this.check()){this.phase='shoot';this.keeperCell=this.pick();this.botPlan=null;}return{goal,saved};}
  snapshot(){return{policy:this.policy,home:[...this.home],away:[...this.away],keeperCell:this.keeperCell,botPlan:this.botPlan?{...this.botPlan}:null};}
  static restore(data,random=Math.random){if(!data||data.policy!=='classic')return null;const h=data.home,a=data.away;if(!Array.isArray(h)||!Array.isArray(a)||h.length>100||a.length>100||h.some(v=>typeof v!=='boolean')||a.some(v=>typeof v!=='boolean')||h.length<a.length||h.length>a.length+1)return null;const m=new PenaltyMatch(data.policy,random);m.home=[...h];m.away=[...a];if(Number.isInteger(data.keeperCell)&&data.keeperCell>=0&&data.keeperCell<15)m.keeperCell=data.keeperCell;if(!m.check()){m.phase=h.length===a.length?'shoot':'defend';if(m.phase==='defend'){const p=data.botPlan;if(!p||!Number.isInteger(p.cell)||p.cell<0||p.cell>14||typeof p.onTarget!=='boolean')return null;m.botPlan={...p};}}return m;}
 }
 const api={CookingRound,KioskRound,ChalkCourse,PenaltyMatch,FOOD,TIMES};globalThis.FCLMatchday=api;if(typeof module!=='undefined'&&module.exports)module.exports=api;
})();

'use strict';
(() => {
 const FOOD=['sausage','fries','beer'];
 const TIMES={sausage:{cook:6,burn:9},fries:{cook:7,burn:10},beer:{cook:4,burn:Infinity}};
 class CookingRound{
  constructor(random=Math.random){this.random=random;this.reset();}
  reset(){this.elapsed=0;this.served=0;this.lost=0;this.serial=0;this.spawnIn=0;this.customers=[];this.stock={sausage:0,fries:0,beer:0};this.stations=Object.fromEntries(FOOD.map(k=>[k,{phase:'idle',time:0}]));this.started=false;this.ended=false;this.won=false;}
  start(){if(!this.ended)this.started=true;}
  spawn(){const slot=[0,1,2].find(i=>!this.customers.some(c=>c.slot===i));if(slot===undefined)return false;const recipes=[['sausage'],['fries'],['beer'],['sausage','beer'],['fries','beer'],['sausage','fries'],['sausage','fries','beer']];const items=recipes[Math.min(6,Math.floor(this.random()*recipes.length))];this.customers.push({id:++this.serial,slot,items:[...items],delivered:[],patience:60,maxPatience:60});}
  tick(dt){if(!this.started||this.ended||!Number.isFinite(dt)||dt<=0)return;dt=Math.min(dt,180-this.elapsed);this.elapsed+=dt;
   this.tickStations(dt);
   for(const c of this.customers){const entering=Math.max(0,c.arrival||0),walk=Math.min(entering,dt);if(entering)c.arrival=Math.max(0,entering-dt);c.patience-=dt-walk;}const before=this.customers.length;this.customers=this.customers.filter(c=>c.patience>0);this.lost+=before-this.customers.length;
   if((this.mistakes??this.lost)>=(this.lossLimit??Infinity)){this.ended=true;this.won=false;return;}
   this.spawnIn-=dt;if(this.customers.length<3&&this.spawnIn<=0){this.spawn();this.spawnIn=7;}
   if(this.elapsed>=180){this.ended=true;this.won=this.served>=10;}
  }
  tickStations(dt){for(const k of FOOD){const s=this.stations[k],t=this.times?.[k]||TIMES[k];if(s.phase==='cooking'){s.time+=dt;if(s.time>=t.cook){s.time-=t.cook;s.phase='ready';}}else if(s.phase==='ready'){s.time+=dt;if(s.time>=t.burn){s.phase='burnt';s.time=0;}}}}
  station(k){if(!this.started||this.ended||!FOOD.includes(k))return false;const s=this.stations[k];if(s.phase==='idle'){if(this.stock[k]>=3)return false;s.phase='cooking';s.time=0;}else if(s.phase==='ready'){if(this.stock[k]>=3)return false;this.stock[k]++;s.phase='idle';s.time=0;}else if(s.phase==='burnt'){s.phase='idle';s.time=0;}else return false;return true;}
  serve(id,k){if(!this.started||this.ended||!FOOD.includes(k)||this.stock[k]<1)return false;const c=this.customers.find(c=>c.id===id);if(!c||!c.items.includes(k)||c.delivered.includes(k))return false;this.stock[k]--;c.delivered.push(k);if(c.items.every(k=>c.delivered.includes(k))){this.served++;this.customers=this.customers.filter(x=>x.id!==id);if(this.served>=10){this.ended=this.won=true;}}return true;}
 }
 class KioskRound extends CookingRound{
  reset(){super.reset();this.lossLimit=3;this.burnMistakes=0;this.nextBatch=0;this.penalizedBatches=new Set();this.hand=null;this.handPlate=[];this.handOrigin=null;this.handCount=1;this.plates=[[],[],[]];this.fullCrates=[6,6,6];this.emptyCrates=[0,0,0];this.emptyBottles=0;this.returnedBottles=0;this.discarded=0;this.times={sausage:{cook:6,burn:24},fries:{cook:7,burn:20},beer:TIMES.beer};this.units={sausage:Array.from({length:8},()=>this.emptyUnit()),fries:Array.from({length:2},()=>this.emptyUnit()),beer:Array.from({length:3},()=>this.emptyUnit())};this.syncStations();}
  emptyUnit(){return{phase:'idle',time:0};}
  get plate(){return this.plates[0];}set plate(v){this.plates[0]=v;}
  get active(){return this.started&&!this.ended;}
  get mistakes(){return this.lost+this.burnMistakes;}
  get emptyBottles(){return this.emptyBottleSlots.length;}
  set emptyBottles(n){this.emptyBottleSlots=Array.from({length:Math.max(0,Math.floor(Number(n)||0))},(_,i)=>i%3);}
  get blockedPrepCount(){return new Set(this.emptyBottleSlots).size;}
  prepBlocked(index){return this.emptyBottleSlots.includes(index);}
  spawn(){const before=this.serial;super.spawn();if(this.serial===before)return false;const c=this.customers.at(-1);c.arrival=.9;c.approach=c.slot===0?'left':c.slot===2?'right':c.id%2?'left':'right';return true;}
  get cold(){const occupied=this.units.beer.filter(u=>u.phase!=='idle');return occupied.length?occupied.reduce((v,u)=>v+this.unitProgress('beer',u),0)/occupied.length:0;}
  unitProgress(k,u){return u.phase==='idle'?0:u.phase==='cooking'?Math.min(1,u.time/this.times[k].cook):1;}
  syncStations(){for(const k of FOOD){const occupied=this.units[k].filter(u=>u.phase!=='idle'),u=occupied.find(u=>u.phase==='ready')||occupied.find(u=>u.phase==='burnt')||occupied[0];this.stations[k]={phase:u?.phase||'idle',time:u?.time||0,remaining:occupied.length};}}
  tickStations(dt){for(const k of FOOD)for(const u of this.units[k]){const t=this.times[k];if(u.phase==='cooking'){u.time+=dt;if(u.time>=t.cook){u.time-=t.cook;u.phase='ready';}}else if(u.phase==='ready')u.time+=dt;if(u.phase==='ready'&&u.time>=t.burn){u.phase='burnt';u.time=0;const batch=u.batch??k;if(!this.penalizedBatches.has(batch)){this.penalizedBatches.add(batch);this.burnMistakes++;}} }this.syncStations();}
  clearHand(){this.hand=null;this.handOrigin=null;this.handPlate=[];this.handCount=1;}
  parse(value){const [kind,n]=value.split(':');return{kind,index:n===undefined?null:Number(n)};}
  take(source){if(this.hand)return false;const {kind,index}=this.parse(source),i=index??0;if(index!==null&&(!Number.isInteger(index)||index<0))return false;if(!this.active&&!(this.started&&kind==='returns'))return false;
   if(kind==='full-crate'){if(i>2||this.fullCrates[i]<1)return false;this.fullCrates[i]--;this.hand='warm-beer';this.handOrigin={kind,index:i};return true;}
   if(kind==='returns'){if(!this.emptyBottles)return false;const at=index===null?this.emptyBottleSlots.length-1:this.emptyBottleSlots.lastIndexOf(index);if(at<0)return false;const slot=this.emptyBottleSlots.splice(at,1)[0];this.hand='empty-beer';this.handOrigin={kind,index:slot};return true;}
   if(kind==='prep'){if(i>2||this.prepBlocked(i)||!this.plates[i].length)return false;this.handPlate=[...this.plates[i]];this.plates[i]=[];this.hand='plate';this.handOrigin={kind,index:i};return true;}
   if(kind==='ingredient-sausage'||kind==='ingredient-fries'){this.hand=kind==='ingredient-sausage'?'raw-sausage':'raw-fries';this.handCount=kind==='ingredient-sausage'?2:1;this.handOrigin={kind};return true;}
   if(!FOOD.includes(kind))return false;const units=this.units[kind];if(index!==null&&index>=units.length)return false;const ready=index===null?units.findIndex(u=>u.phase==='ready'):index;
   if(kind==='beer'){if(ready<0||units[ready].phase!=='ready')return false;this.hand='cold-beer';this.handOrigin={kind,index:ready,unit:{...units[ready]}};units[ready]=this.emptyUnit();this.syncStations();return true;}
   const burnt=units.map((u,i)=>({u,i})).filter(({u,i})=>u.phase==='burnt'&&(index===null||i===index));if(burnt.length){this.hand='burnt-'+kind;this.handCount=burnt.length;this.handOrigin={kind,units:burnt.map(({u,i})=>({index:i,unit:{...u}}))};for(const {i}of burnt)units[i]=this.emptyUnit();this.syncStations();return true;}
   if(ready<0||units[ready].phase!=='ready')return false;this.hand=kind;this.handOrigin={kind,index:ready,unit:{...units[ready]}};units[ready]=this.emptyUnit();this.syncStations();return true;
  }
  place(target){if(!this.hand)return false;const {kind,index}=this.parse(target),i=index??0,h=this.hand;if(index!==null&&(!Number.isInteger(index)||index<0))return false;if(!this.started||!this.active&&['sausage','fries'].includes(kind))return false;
   if(kind==='trash'){if(h==='empty-beer')return false;this.discarded+=h==='plate'?this.handPlate.length:this.handCount;this.clearHand();return true;}
   if(kind==='empty-crate'&&h==='empty-beer'){if(i>2||this.emptyCrates[i]>=6)return false;this.emptyCrates[i]++;this.returnedBottles++;this.clearHand();return true;}
   if(kind==='full-crate'&&h==='warm-beer'){if(i>2||this.fullCrates[i]>=6)return false;this.fullCrates[i]++;this.clearHand();return true;}
   if(kind==='beer'&&['warm-beer','cold-beer'].includes(h)){const slot=index??this.units.beer.findIndex(u=>u.phase==='idle');if(slot<0||slot>2||this.units.beer[slot].phase!=='idle')return false;this.units.beer[slot]={phase:h==='cold-beer'?'ready':'cooking',time:0};this.clearHand();this.syncStations();return true;}
   if(kind==='sausage'&&h==='raw-sausage'){const free=this.units.sausage.map((u,i)=>u.phase==='idle'?i:-1).filter(i=>i>=0);if(free.length<2)return false;const batch=++this.nextBatch;for(const slot of free.slice(0,2))this.units.sausage[slot]={phase:'cooking',time:0,batch};this.clearHand();this.syncStations();return true;}
   if(kind==='fries'&&h==='raw-fries'){const slot=index??this.units.fries.findIndex(u=>u.phase==='idle');if(slot<0||slot>1||this.units.fries[slot].phase!=='idle')return false;this.units.fries[slot]={phase:'cooking',time:0,batch:++this.nextBatch};this.clearHand();this.syncStations();return true;}
   if(kind==='ingredient-sausage'&&h==='raw-sausage'||kind==='ingredient-fries'&&h==='raw-fries'){this.clearHand();return true;}
   if(kind==='prep'&&i<=2&&!this.prepBlocked(i)){if(h==='plate'&&!this.plates[i].length){this.plates[i]=[...this.handPlate];this.clearHand();return true;}if(['sausage','fries'].includes(h)&&!this.plates[i].includes(h)&&this.plates[i].length<2){this.plates[i].push(h);this.clearHand();return true;}}
   return false;
  }
  cancelHand(){if(!this.hand)return false;const h=this.hand,o=this.handOrigin;if(h==='empty-beer'){this.emptyBottleSlots.push(o?.index??0);this.clearHand();return true;}if(h.startsWith('raw-')){this.clearHand();return true;}if(h==='warm-beer'){const i=o?.kind==='full-crate'&&this.fullCrates[o.index]<6?o.index:this.fullCrates.findIndex(n=>n<6);return i>=0&&this.place('full-crate:'+i);}if(h==='cold-beer')return this.place('beer:'+((o?.kind==='beer'&&this.units.beer[o.index].phase==='idle')?o.index:this.units.beer.findIndex(u=>u.phase==='idle')));if(h==='plate'){const i=o?.kind==='prep'&&!this.prepBlocked(o.index)&&!this.plates[o.index].length?o.index:this.plates.findIndex((p,i)=>!this.prepBlocked(i)&&!p.length);return i>=0&&this.place('prep:'+i);}if(o&&FOOD.includes(o.kind)){const restore=o.units||[{index:o.index,unit:o.unit}];if(restore.every(v=>v.index!==undefined&&this.units[o.kind][v.index].phase==='idle')){for(const v of restore)this.units[o.kind][v.index]={...v.unit};this.clearHand();this.syncStations();return true;}}if(['sausage','fries'].includes(h)){const i=this.plates.findIndex((p,i)=>!this.prepBlocked(i)&&!p.includes(h)&&p.length<2);return i>=0&&this.place('prep:'+i);}return false;}
  give(id){if(!this.active)return false;const c=this.customers.find(c=>c.id===id);if(!c||(c.arrival||0)>0)return false;if(this.hand==='cold-beer'&&c.items.includes('beer')&&!c.delivered.includes('beer')){c.delivered.push('beer');const counts=[0,1,2].map(i=>this.emptyBottleSlots.filter(n=>n===i).length);this.emptyBottleSlots.push(counts.indexOf(Math.min(...counts)));this.clearHand();}else if(this.hand==='plate'){const need=c.items.filter(k=>k!=='beer');if(!need.length||need.some(k=>c.delivered.includes(k))||need.length!==this.handPlate.length||!need.every(k=>this.handPlate.includes(k)))return false;c.delivered.push(...need);this.clearHand();}else return false;if(c.items.every(k=>c.delivered.includes(k))){this.served++;this.customers=this.customers.filter(x=>x.id!==id);if(this.served>=10)this.ended=this.won=true;}return true;}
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
  constructor(policy,random=Math.random,grid='legacy'){if(policy!=='classic')throw Error('Choose a match policy');this.policy=policy;this.random=random;this.grid=grid;this.home=[];this.away=[];this.result=null;this.phase='shoot';this.keeperCell=this.pick();this.botPlan=null;}
  pick(role='shoot'){const count=this.grid==='nine-six'?(role==='defend'?6:9):15;return Math.min(count-1,Math.floor(this.random()*count));}
  upgrade(){if(this.grid==='nine-six')return this;const map=(cell,rows)=>Math.min(2,Math.floor((cell%5)*3/5))+3*Math.min(rows-1,Math.floor(Math.floor(cell/5)*rows/3));this.keeperCell=map(this.keeperCell,3);if(this.botPlan)this.botPlan={...this.botPlan,cell:map(this.botPlan.cell,2)};this.grid='nine-six';return this;}
  static saves(a,b,coverage=null){if(!Number.isInteger(a)||!Number.isInteger(b)||a<0||a>=15||b<0||b>=15)return false;if(coverage){const {target,reach}=coverage;if(!target||!Number.isFinite(target.x)||!Number.isFinite(target.y)||!Number.isFinite(reach)||reach<0)return false;const x=220+(a%5+.5)*72,y=90+(Math.floor(a/5)+.5)*175/3;return Math.hypot(x-target.x,y-target.y)<=reach;}return Math.abs(a%5-b%5)+Math.abs(Math.floor(a/5)-Math.floor(b/5))<=1;}
  get score(){return{home:this.home.filter(Boolean).length,away:this.away.filter(Boolean).length};}
  check(){const s=this.score,h=this.home.length,a=this.away.length;if(h<=5&&a<=5){if(s.home>s.away+5-a)this.result='home';else if(s.away>s.home+5-h)this.result='away';}if(h===a&&h>=5&&s.home!==s.away)this.result=s.home>s.away?'home':'away';if(this.result)this.phase='ended';return this.result;}
  shoot(cell,onTarget,coverage=null){if(this.phase!=='shoot'||this.result)return null;onTarget=!!onTarget&&Number.isInteger(cell)&&cell>=0&&cell<(this.grid==='nine-six'?9:15);const saved=onTarget&&(this.grid==='nine-six'?this.keeperCell===cell:PenaltyMatch.saves(this.keeperCell,cell,coverage)),goal=onTarget&&!saved;this.home.push(goal);if(!this.check()){this.phase='defend';this.botPlan={cell:this.pick('defend'),onTarget:this.random()<.85};}return{goal,saved};}
  defend(cell,coverage=null){if(this.phase!=='defend'||!this.botPlan||this.result)return null;const saved=this.botPlan.onTarget&&(this.grid==='nine-six'?Number.isInteger(cell)&&cell>=0&&cell<6&&cell===this.botPlan.cell:PenaltyMatch.saves(cell,this.botPlan.cell,coverage)),goal=this.botPlan.onTarget&&!saved;this.away.push(goal);if(!this.check()){this.phase='shoot';this.keeperCell=this.pick();this.botPlan=null;}return{goal,saved};}
  snapshot(){return{...(this.grid==='nine-six'?{grid:'nine-six'}:{}),policy:this.policy,home:[...this.home],away:[...this.away],keeperCell:this.keeperCell,botPlan:this.botPlan?{...this.botPlan}:null};}
  static restore(data,random=Math.random){if(!data||data.policy!=='classic')return null;const h=data.home,a=data.away;if(!Array.isArray(h)||!Array.isArray(a)||h.length>100||a.length>100||h.some(v=>typeof v!=='boolean')||a.some(v=>typeof v!=='boolean')||h.length<a.length||h.length>a.length+1)return null;if(data.grid!==undefined&&data.grid!=='nine-six')return null;if(data.grid==='nine-six'&&(!Number.isInteger(data.keeperCell)||data.keeperCell<0||data.keeperCell>=9))return null;const m=new PenaltyMatch(data.policy,random,data.grid||'legacy');m.home=[...h];m.away=[...a];if(Number.isInteger(data.keeperCell)&&data.keeperCell>=0&&data.keeperCell<(m.grid==='nine-six'?9:15))m.keeperCell=data.keeperCell;if(!m.check()){m.phase=h.length===a.length?'shoot':'defend';if(m.phase==='defend'){const p=data.botPlan;if(!p||!Number.isInteger(p.cell)||p.cell<0||p.cell>=(m.grid==='nine-six'?6:15)||typeof p.onTarget!=='boolean')return null;m.botPlan={...p};}}return m;}
 }
 const api={CookingRound,KioskRound,ChalkCourse,PenaltyMatch,FOOD,TIMES};globalThis.FCLMatchday=api;if(typeof module!=='undefined'&&module.exports)module.exports=api;
})();


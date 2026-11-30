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
   for(const k of FOOD){const s=this.stations[k],t=TIMES[k];if(s.phase==='cooking'){s.time+=dt;if(s.time>=t.cook){s.time-=t.cook;s.phase='ready';}}else if(s.phase==='ready'){s.time+=dt;if(s.time>=t.burn){s.phase='burnt';s.time=0;}}}
   for(const c of this.customers)c.patience-=dt;const before=this.customers.length;this.customers=this.customers.filter(c=>c.patience>0);this.lost+=before-this.customers.length;
   this.spawnIn-=dt;if(this.customers.length<3&&this.spawnIn<=0){this.spawn();this.spawnIn=7;}
   if(this.elapsed>=180){this.ended=true;this.won=this.served>=10;}
  }
  station(k){if(!this.started||this.ended||!FOOD.includes(k))return false;const s=this.stations[k];if(s.phase==='idle'){if(this.stock[k]>=3)return false;s.phase='cooking';s.time=0;}else if(s.phase==='ready'){if(this.stock[k]>=3)return false;this.stock[k]++;s.phase='idle';s.time=0;}else if(s.phase==='burnt'){s.phase='idle';s.time=0;}else return false;return true;}
  serve(id,k){if(!this.started||this.ended||!FOOD.includes(k)||this.stock[k]<1)return false;const c=this.customers.find(c=>c.id===id);if(!c||!c.items.includes(k)||c.delivered.includes(k))return false;this.stock[k]--;c.delivered.push(k);if(c.items.every(k=>c.delivered.includes(k))){this.served++;this.customers=this.customers.filter(x=>x.id!==id);if(this.served>=10){this.ended=this.won=true;}}return true;}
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
 const api={CookingRound,ChalkCourse,PenaltyMatch,FOOD,TIMES};globalThis.FCLMatchday=api;if(typeof module!=='undefined'&&module.exports)module.exports=api;
})();

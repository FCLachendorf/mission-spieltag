'use strict';
(() => {
 const SIZE=25,MAX_LEVEL=4,GOAL=6,INTERVAL=600,DURATION=60000,LEVEL2_CHANCE=.65;
 const copy=s=>JSON.parse(JSON.stringify(s));
 function valid(s){if(!s||![1,2,3].includes(s.v)||!Array.isArray(s.board)||s.board.length!==SIZE||!Array.isArray(s.stored)||s.stored.length!==2||!Array.isArray(s.spawned)||s.spawned.length!==2)return false;const mass=[0,0];for(const x of s.board){if(x===null)continue;if(!x||!Number.isInteger(x.kind)||x.kind<0||x.kind>1||!Number.isInteger(x.level)||x.level<1||x.level>(s.v===1?5:MAX_LEVEL))return false;mass[x.kind]+=2**(x.level-1);}if(!s.stored.every((n,k)=>Number.isInteger(n)&&n>=0&&n<=GOAL&&Number.isInteger(s.spawned[k])&&s.spawned[k]>=0&&s.spawned[k]<=GOAL*(s.v===1?16:8)&&mass[k]+n*(s.v===1?16:8)===s.spawned[k]))return false;if(s.v>=2&&(!Number.isFinite(s.charge)||s.charge<0||s.charge>1||![0,1].includes(s.nextKind)))return false;if(s.v===3&&(!Number.isFinite(s.timeLeft)||s.timeLeft<0||s.timeLeft>DURATION||![1,2].includes(s.nextLevel)))return false;return true;}
 class DepositRound{
  constructor(){this.board=Array(SIZE).fill(null);this.stored=[0,0];this.spawned=[0,0];this.history=[];this.charge=0;this.nextKind=0;this.nextLevel=1;this.timeLeft=DURATION;}
  get won(){return this.stored.every(n=>n===GOAL);}
  get lost(){return !this.won&&this.timeLeft<=0;}
  snapshot(history=true){const s={v:3,timeLeft:this.timeLeft,charge:this.charge,nextKind:this.nextKind,nextLevel:this.nextLevel,board:copy(this.board),stored:this.stored.slice(),spawned:this.spawned.slice()};if(history)s.history=copy(this.history);return s;}
  static restore(s){if(!valid(s))return null;const r=new DepositRound();Object.assign(r,copy({board:s.board,stored:s.stored,spawned:s.spawned}));if(s.v===1){r.board=r.board.map(x=>x?{kind:x.kind,level:Math.min(x.level,MAX_LEVEL)}:null);r.spawned=r.stored.map((n,k)=>n*8+r.board.reduce((sum,x)=>sum+(x?.kind===k?2**(x.level-1):0),0));}else{r.charge=s.charge;r.nextKind=s.nextKind;}if(s.v===3){r.timeLeft=s.timeLeft;r.nextLevel=s.nextLevel;r.history=Array.isArray(s.history)?s.history.slice(-40).filter(h=>h.v===3&&valid(h)).map(h=>copy({...h,history:undefined})):[];}return r;}
  remember(){this.history.push(this.snapshot(false));if(this.history.length>40)this.history.shift();}
  spawn(kind,level=1){if(this.won||this.lost||![0,1].includes(kind)||![1,2].includes(level)||this.stored[kind]===GOAL||this.spawned[kind]+2**(level-1)>GOAL*8)return false;const i=this.board.indexOf(null);if(i<0)return false;this.remember();this.board[i]={kind,level};this.spawned[kind]+=2**(level-1);return true;}
  get available(){return [0,1].filter(k=>this.stored[k]<GOAL&&this.spawned[k]<GOAL*8);}
  generate(random=Math.random){const kinds=this.available;if(this.won||this.lost||!kinds.length||!this.board.includes(null)||this.charge<1)return false;const k=kinds.includes(this.nextKind)?this.nextKind:kinds[0],level=this.spawned[k]+2<=GOAL*8?this.nextLevel:1;this.charge=0;if(!this.spawn(k,level)){this.charge=1;return false;}const next=this.available;this.nextKind=next.length?next[Math.min(next.length-1,Math.floor(random()*next.length))]:0;this.nextLevel=random()<LEVEL2_CHANCE?2:1;return true;}
  advance(ms,random=Math.random){if(this.won||this.lost)return false;if(Number.isFinite(ms)&&ms>0){this.timeLeft=Math.max(0,this.timeLeft-ms);this.charge=Math.min(1,this.charge+ms/INTERVAL);}if(this.lost)return false;return this.generate(random);}
  boost(random=Math.random){if(this.won||this.lost||!this.available.length)return false;this.charge=Math.min(1,this.charge+.25);return this.generate(random);}
  move(a,b){if(this.won||this.lost||!Number.isInteger(a)||!Number.isInteger(b)||a<0||b<0||a>=SIZE||b>=SIZE||a===b||!this.board[a])return false;const x=this.board[a],y=this.board[b];if(y&&(x.kind!==y.kind||x.level!==y.level||x.level===MAX_LEVEL))return false;this.remember();this.board[b]=y?{kind:x.kind,level:x.level+1}:x;this.board[a]=null;return true;}
  store(i,kind){const x=this.board[i];if(this.won||this.lost||![0,1].includes(kind)||!Number.isInteger(i)||i<0||i>=SIZE||!x||x.kind!==kind||x.level!==MAX_LEVEL||this.stored[kind]>=GOAL)return false;this.remember();this.board[i]=null;this.stored[kind]++;return true;}
  undo(){if(this.won||this.lost||!this.history.length)return false;const time=this.timeLeft;Object.assign(this,this.history.pop());this.timeLeft=Math.min(time,this.timeLeft);return true;}
 }
 const api={DepositRound,SIZE,MAX_LEVEL,GOAL,INTERVAL,DURATION,LEVEL2_CHANCE};if(typeof module!=='undefined'&&module.exports)module.exports=api;else globalThis.FCLDepositEngine=api;
})();

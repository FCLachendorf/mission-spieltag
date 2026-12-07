'use strict';
(() => {
 const SIZE=25,MAX_LEVEL=4,GOAL=6,INTERVAL=4000;
 const copy=s=>JSON.parse(JSON.stringify(s));
 function valid(s){if(!s||![1,2].includes(s.v)||!Array.isArray(s.board)||s.board.length!==SIZE||!Array.isArray(s.stored)||s.stored.length!==2||!Array.isArray(s.spawned)||s.spawned.length!==2)return false;const mass=[0,0];for(const x of s.board){if(x===null)continue;if(!x||!Number.isInteger(x.kind)||x.kind<0||x.kind>1||!Number.isInteger(x.level)||x.level<1||x.level>(s.v===1?5:MAX_LEVEL))return false;mass[x.kind]+=2**(x.level-1);}return s.stored.every((n,k)=>Number.isInteger(n)&&n>=0&&n<=GOAL&&Number.isInteger(s.spawned[k])&&s.spawned[k]>=0&&s.spawned[k]<=10000&&mass[k]+n*(s.v===1?16:8)===s.spawned[k]);}
 class DepositRound{
  constructor(){this.board=Array(SIZE).fill(null);this.stored=[0,0];this.spawned=[0,0];this.history=[];this.charge=0;this.nextKind=0;}
  get won(){return this.stored.every(n=>n===GOAL);}
  snapshot(history=true){const s={v:2,charge:this.charge,nextKind:this.nextKind,board:copy(this.board),stored:this.stored.slice(),spawned:this.spawned.slice()};if(history)s.history=copy(this.history);return s;}
  static restore(s){if(!valid(s))return null;if(s.v===2&&(!Number.isFinite(s.charge)||s.charge<0||s.charge>1||![0,1].includes(s.nextKind)))return null;const r=new DepositRound();Object.assign(r,copy({board:s.board,stored:s.stored,spawned:s.spawned}));if(s.v===1){r.board=r.board.map(x=>x?{kind:x.kind,level:Math.min(x.level,MAX_LEVEL)}:null);r.spawned=r.stored.map((n,k)=>n*8+r.board.reduce((sum,x)=>sum+(x?.kind===k?2**(x.level-1):0),0));}else{r.charge=s.charge;r.nextKind=s.nextKind;r.history=Array.isArray(s.history)?s.history.slice(-40).filter(h=>h.v===2&&valid(h)&&Number.isFinite(h.charge)&&h.charge>=0&&h.charge<=1&&[0,1].includes(h.nextKind)).map(h=>copy({...h,history:undefined})):[];}return r;}
  remember(){this.history.push(this.snapshot(false));if(this.history.length>40)this.history.shift();}
  spawn(kind){if(this.won||![0,1].includes(kind)||this.stored[kind]===GOAL||this.spawned[kind]>=GOAL*8)return false;const i=this.board.indexOf(null);if(i<0)return false;this.remember();this.board[i]={kind,level:1};this.spawned[kind]++;return true;}
  get available(){return [0,1].filter(k=>this.stored[k]<GOAL&&this.spawned[k]<GOAL*8);}
  generate(random=Math.random){const kinds=this.available;if(this.won||!kinds.length||!this.board.includes(null)||this.charge<1)return false;const k=kinds.includes(this.nextKind)?this.nextKind:kinds[0];this.charge=0;if(!this.spawn(k)){this.charge=1;return false;}const next=this.available;this.nextKind=next.length?next[Math.min(next.length-1,Math.floor(random()*next.length))]:0;return true;}
  advance(ms,random=Math.random){if(this.won||!this.available.length)return false;if(Number.isFinite(ms)&&ms>0)this.charge=Math.min(1,this.charge+Math.min(ms,INTERVAL)/INTERVAL);return this.generate(random);}
  boost(random=Math.random){if(this.won||!this.available.length)return false;this.charge=Math.min(1,this.charge+.25);return this.generate(random);}
  move(a,b){if(this.won||!Number.isInteger(a)||!Number.isInteger(b)||a<0||b<0||a>=SIZE||b>=SIZE||a===b||!this.board[a])return false;const x=this.board[a],y=this.board[b];if(y&&(x.kind!==y.kind||x.level!==y.level||x.level===MAX_LEVEL))return false;this.remember();this.board[b]=y?{kind:x.kind,level:x.level+1}:x;this.board[a]=null;return true;}
  store(i,kind){const x=this.board[i];if(this.won||![0,1].includes(kind)||!Number.isInteger(i)||i<0||i>=SIZE||!x||x.kind!==kind||x.level!==MAX_LEVEL||this.stored[kind]>=GOAL)return false;this.remember();this.board[i]=null;this.stored[kind]++;return true;}
  undo(){if(this.won||!this.history.length)return false;Object.assign(this,this.history.pop());return true;}
 }
 const api={DepositRound,SIZE,MAX_LEVEL,GOAL,INTERVAL};if(typeof module!=='undefined'&&module.exports)module.exports=api;else globalThis.FCLDepositEngine=api;
})();

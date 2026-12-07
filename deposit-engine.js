'use strict';
(() => {
 const SIZE=25,MAX_LEVEL=5,GOAL=6;
 const copy=s=>JSON.parse(JSON.stringify(s));
 function valid(s){if(!s||s.v!==1||!Array.isArray(s.board)||s.board.length!==SIZE||!Array.isArray(s.stored)||s.stored.length!==2||!Array.isArray(s.spawned)||s.spawned.length!==2)return false;const mass=[0,0];for(const x of s.board){if(x===null)continue;if(!x||!Number.isInteger(x.kind)||x.kind<0||x.kind>1||!Number.isInteger(x.level)||x.level<1||x.level>MAX_LEVEL)return false;mass[x.kind]+=2**(x.level-1);}return s.stored.every((n,k)=>Number.isInteger(n)&&n>=0&&n<=GOAL&&Number.isInteger(s.spawned[k])&&s.spawned[k]>=0&&s.spawned[k]<=10000&&mass[k]+n*16===s.spawned[k]);}
 class DepositRound{
  constructor(){this.board=Array(SIZE).fill(null);this.stored=[0,0];this.spawned=[0,0];this.history=[];}
  get won(){return this.stored.every(n=>n===GOAL);}
  snapshot(history=true){const s={v:1,board:copy(this.board),stored:this.stored.slice(),spawned:this.spawned.slice()};if(history)s.history=copy(this.history);return s;}
  static restore(s){if(!valid(s))return null;const r=new DepositRound();Object.assign(r,copy({board:s.board,stored:s.stored,spawned:s.spawned}));r.history=Array.isArray(s.history)?s.history.slice(-40).filter(valid).map(h=>copy({...h,history:undefined})):[];return r;}
  remember(){this.history.push(this.snapshot(false));if(this.history.length>40)this.history.shift();}
  spawn(kind){if(this.won||![0,1].includes(kind)||this.stored[kind]===GOAL)return false;const i=this.board.indexOf(null);if(i<0)return false;this.remember();this.board[i]={kind,level:1};this.spawned[kind]++;return true;}
  move(a,b){if(this.won||!Number.isInteger(a)||!Number.isInteger(b)||a<0||b<0||a>=SIZE||b>=SIZE||a===b||!this.board[a])return false;const x=this.board[a],y=this.board[b];if(y&&(x.kind!==y.kind||x.level!==y.level||x.level===MAX_LEVEL))return false;this.remember();this.board[b]=y?{kind:x.kind,level:x.level+1}:x;this.board[a]=null;return true;}
  store(i,kind){const x=this.board[i];if(this.won||![0,1].includes(kind)||!Number.isInteger(i)||i<0||i>=SIZE||!x||x.kind!==kind||x.level!==MAX_LEVEL||this.stored[kind]>=GOAL)return false;this.remember();this.board[i]=null;this.stored[kind]++;return true;}
  undo(){if(this.won||!this.history.length)return false;Object.assign(this,this.history.pop());return true;}
 }
 const api={DepositRound,SIZE,MAX_LEVEL,GOAL};if(typeof module!=='undefined'&&module.exports)module.exports=api;else globalThis.FCLDepositEngine=api;
})();

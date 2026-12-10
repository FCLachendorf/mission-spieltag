const fs=require('fs'),vm=require('vm'),assert=require('assert');
let now=1000,reduced=false,dialogs=[];
function node(){return{children:[],dataset:{},className:'',textContent:'',parent:null,isConnected:true,setAttribute(){},addEventListener(){},append(...nodes){for(const n of nodes){n.parent=this;this.children.push(n);}},remove(){if(this.parent)this.parent.children=this.parent.children.filter(n=>n!==this);this.isConnected=false;},querySelector(selector){const key=selector.slice(1);return this.children.find(n=>n.className.split(' ').includes(key))||this.children.map(n=>n.querySelector(selector)).find(Boolean)||null;},get classList(){return{add:name=>this.className+=' '+name}}};}
const body=node(),wallet=node(),dialog=node(),context={document:{body,createElement:()=>node(),querySelectorAll:s=>s==='dialog[open]'?dialogs:[wallet]},performance:{now:()=>now},matchMedia:()=>({matches:reduced}),setTimeout:()=>0};vm.createContext(context);vm.runInContext(fs.readFileSync('game-feedback.js','utf8'),context);const f=context.FCLFeedback;
f.balance(20,{silent:true});assert.equal(wallet.textContent,'20');assert.equal(body.children.length,0,'loading created a fake reward');
f.balance(35);assert.equal(wallet.textContent,'35');assert.equal(body.querySelector('.feedback-money').children[0].textContent,'+15');assert(body.querySelector('.feedback-money').children[1].src.includes('assets/gui/coin.png'));assert.equal(body.querySelector('.feedback-pulse').dataset.tone,'won');
const pop=body.querySelector('.feedback-money');f.balance(35);assert.equal(body.querySelector('.feedback-money'),pop,'same balance replayed a reward');
f.balance(999,{silent:true});assert.equal(body.querySelector('.feedback-money'),pop,'save restoration showed fake income');
dialogs=[dialog];now+=500;f.balance(1009);assert.equal(dialog.querySelector('.feedback-money').children[0].textContent,'+10');assert.equal(dialog.querySelector('.feedback-pulse').dataset.tone,'won');
now+=500;f.outcome(false,{host:dialog});assert.equal(dialog.querySelector('.feedback-pulse').dataset.tone,'lost');
now+=500;f.balance(994);assert(dialog.querySelector('.feedback-money').className.includes('feedback-spent'));assert.equal(dialog.querySelector('.feedback-money').children[0].textContent,'-15');
reduced=true;now+=500;f.money(5,{host:dialog});assert(dialog.querySelector('.feedback-money').className.includes('feedback-reduced'));
console.log('PASS: no fake startup/restoration rewards, one popup per balance change, coin texture, active-dialog feedback, losses and reduced motion.');

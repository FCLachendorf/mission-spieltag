'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8'),nodes={};
const node=id=>nodes[id]??(nodes[id]={value:50,textContent:'',open:false,style:{},attrs:{},classes:new Set(),events:{},onclick:null,oninput:null,showModal(){this.open=true},close(){this.open=false},setAttribute(k,v){this.attrs[k]=v},getAttribute(k){return this.attrs[k]??null},classList:{toggle(c,on){on?nodes[id].classes.add(c):nodes[id].classes.delete(c)}},addEventListener(k,fn){this.events[k]=fn},setPointerCapture(){},getBoundingClientRect(){return{left:0,top:0,width:128,height:128}}});
for(const id of ['gui-open','gui-preview','gui-close','gui-demo-range','gui-demo-fill','gui-demo-percent','gui-demo-track','gui-slot-a','gui-slot-b','gui-demo-stick','gui-demo-knob']){assert(html.includes('id="'+id+'"'));node(id);}
const guards={},document={getElementById:node,addEventListener:(name,fn)=>guards[name]=fn},window={events:{},addEventListener(k,f){this.events[k]=f}};
vm.runInNewContext(fs.readFileSync('gui.js','utf8'),{document,window});
nodes['gui-open'].onclick();assert(nodes['gui-preview'].open);
for(const value of [0,37,100]){nodes['gui-demo-range'].oninput({target:{value}});assert.equal(nodes['gui-demo-fill'].style.width,value+'%');assert.equal(nodes['gui-demo-track'].attrs['aria-valuenow'],String(value));}
nodes['gui-slot-a'].onclick();assert(nodes['gui-slot-a'].classes.has('selected'));nodes['gui-slot-a'].onclick();assert(!nodes['gui-slot-a'].classes.has('selected'));
nodes['gui-demo-stick'].events.pointerdown({pointerId:1,isPrimary:true,clientX:128,clientY:64});assert(nodes['gui-demo-knob'].style.transform.includes('18px'));nodes['gui-demo-stick'].events.pointerup();assert.equal(nodes['gui-demo-knob'].style.transform,'');
nodes['gui-close'].onclick();assert(!nodes['gui-preview'].open);
nodes['gui-open'].onclick();let prevented=false;nodes['gui-preview'].events.cancel({preventDefault(){prevented=true}});assert(prevented&&!nodes['gui-preview'].open);
const css=fs.readFileSync('gui.css','utf8');assert(html.lastIndexOf('gui.css')>html.lastIndexOf('deposit.css'));assert(css.includes('border-image:var(--gui-main) 8 fill stretch'));assert(css.includes('border-image:var(--gui-slot) 4 fill stretch'));assert(css.includes('.gui-primary).gui-force-pressed'));
for(const name of ['selectstart','dragstart']){let blocked=false;guards[name]({target:{closest:()=>null},preventDefault(){blocked=true}});assert(blocked);blocked=false;guards[name]({target:{closest:()=>({})},preventDefault(){blocked=true}});assert(!blocked);}
console.log('PASS: gallery IDs, menu entry, close/Escape, progress 0/37/100%, slot toggle, joystick drag/reset and skin hook ordering.');

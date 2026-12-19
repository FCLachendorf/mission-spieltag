'use strict';
(() => {
 const RETRY_PRICE=25;
 const integer=(n,max=1e12)=>Number.isFinite(n)?Math.max(0,Math.min(max,Math.floor(n))):0;
 function run(value,legacy=false){return{version:1,activeMs:integer(value?.activeMs),timingComplete:value?.version===1?value.timingComplete===true:!legacy};}
 function earned(state,economy,totalItems,sortCount){return Math.floor((state.items?.length||0)*economy.finds/Math.max(1,totalItems))+integer(state.trainingEarnings)+(state.garage?economy.deposit:0)+(state.sorted?.length===sortCount?economy.sort:0)+(state.trash?.length||0)*economy.trash+(state.pitchLines?.length===5?(economy.chalk||0):0);}
 function snapshot(value){
  if(!value||!['home','away'].includes(value.result)||!Number.isInteger(value.attempt)||value.attempt<1)return null;
  return{version:1,beerpongMaster:value.beerpongMaster===true,result:value.result,attempt:integer(value.attempt),home:integer(value.home,10000),away:integer(value.away,10000),activeMs:integer(value.activeMs),timingComplete:value.timingComplete===true,earned:integer(value.earned),trainingGoals:integer(value.trainingGoals),keeper:['markus','pierre'].includes(value.keeper)?value.keeper:'pierre',characterId:typeof value.characterId==='string'&&/^[a-z]{2,20}$/.test(value.characterId)?value.characterId:null,character:typeof value.character==='string'?value.character.slice(0,30):'Julio'};
 }
 function clock(ms){const seconds=Math.floor(integer(ms)/1000),h=Math.floor(seconds/3600),m=Math.floor(seconds/60)%60,s=seconds%60;return(h?h+':':'')+(h?String(m).padStart(2,'0'):String(m))+':'+String(s).padStart(2,'0');}
 const api={RETRY_PRICE,run,earned,snapshot,clock,integer};globalThis.FCLFinale=api;if(typeof module!=='undefined'&&module.exports)module.exports=api;
})();

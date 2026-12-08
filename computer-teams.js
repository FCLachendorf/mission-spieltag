'use strict';
(() => {
 const teams={
  baeren:{name:'FC Bayern Müsli',short:'FBM',country:'Deutschland',color:'#b62032',att:88,mit:86,def:85},
  dosen:{name:'Bierussia Dosenmund',short:'BD',country:'Deutschland',color:'#b99a09',att:84,mit:80,def:77},
  city:{name:'Manchester Schitty',short:'MS',country:'England',color:'#4a85a6',att:88,mit:89,def:85},
  leberpool:{name:'FC Leberpool',short:'FCL',country:'England',color:'#b52931',att:86,mit:83,def:82},
  real:{name:'Real Matratze',short:'RM',country:'Spanien',color:'#606b91',att:89,mit:88,def:86},
  barzelona:{name:'FC Ballcelona',short:'FCB',country:'Spanien',color:'#783c86',att:86,mit:84,def:81},
  arsenal:{name:'Arschsenal London',short:'AL',country:'England',color:'#a92e36',att:85,mit:84,def:84},
  chelsea:{name:'FC Schelsea',short:'FCS',country:'England',color:'#345cba',att:81,mit:82,def:80},
  inter:{name:'Inter Maulhalten',short:'IM',country:'Italien',color:'#3856a0',att:85,mit:84,def:86},
  milan:{name:'AC Mehlan',short:'ACM',country:'Italien',color:'#93363b',att:82,mit:80,def:80},
  juve:{name:'Juventus Durstino',short:'JD',country:'Italien',color:'#4c4e57',att:81,mit:82,def:83},
  napoli:{name:'SSC Napolizei',short:'SN',country:'Italien',color:'#297ea7',att:84,mit:80,def:79},
  paris:{name:'Paris Sauf-Germain',short:'PSG',country:'Frankreich',color:'#304b83',att:87,mit:84,def:82},
  marseille:{name:'Olympique Marsecco',short:'OM',country:'Frankreich',color:'#388ca2',att:79,mit:78,def:76},
  werder:{name:'Werder Bremsen',short:'WB',country:'Deutschland',color:'#25805a',att:75,mit:74,def:73},
  freiburg:{name:'SC Freibad',short:'SCF',country:'Deutschland',color:'#b43a36',att:77,mit:76,def:78},
  leverkusen:{name:'Bayer 04 Leverkuchen',short:'B04',country:'Deutschland',color:'#8d282e',att:84,mit:85,def:82},
  hannover:{name:'Hangover 96',short:'H96',country:'Deutschland',color:'#2b6951',att:75,mit:74,def:73},
  cottbus:{name:'Energie Kopfnuss',short:'EK',country:'Deutschland',color:'#b32b2f',att:66,mit:64,def:63}
 };
 const competitions={champions:{name:'Champions League',color:'#6260b8'},europa:{name:'Europa League',color:'#bd7025'},league:{name:'Liga',color:'#318657'}};
 const fixtures=[{id:'bayern-dortmund',home:'baeren',away:'dosen',competition:'league'},{id:'freiburg-leverkusen',home:'freiburg',away:'leverkusen',competition:'league'},{id:'hannover-cottbus',home:'hannover',away:'cottbus',competition:'league'},{id:'real-paris',home:'real',away:'paris',competition:'champions'},{id:'liverpool-inter',home:'leberpool',away:'inter',competition:'europa'}];
 const overall=t=>Math.round((t.att+t.mit+t.def)/3),stars=t=>{const n=overall(t);return n>=85?5:n>=80?4.5:n>=76?4:n>=72?3.5:n>=68?3:n>=64?2.5:n>=60?2:1.5;};
 const api={teams,competitions,fixtures,overall,stars};if(typeof module!=='undefined'&&module.exports)module.exports=api;else globalThis.FCLComputerTeams=api;
})();

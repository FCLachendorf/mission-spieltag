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
 const leagues={bundesliga:'Bundesliga',laliga:'La Liga',premier:'Premier League',ligue1:'Ligue 1',seriea:'Serie A',zweite:'2. Bundesliga'};
 const leagueColors={bundesliga:'#e22936',laliga:'#ff625c',premier:'#9541c2',ligue1:'#c6de3b',seriea:'#4588ec',zweite:'#e22936'};
 const kitColors={baeren:['#dc2639','#fff'],dosen:['#f5d225','#171717'],city:['#69bde4','#69bde4'],leberpool:['#d72535','#d72535'],real:['#f4f4f0','#f4f4f0'],barzelona:['#253e98','#a62643'],arsenal:['#e2343b','#fff'],chelsea:['#315fd1','#315fd1'],inter:['#2e5ccc','#171717'],milan:['#c62c39','#171717'],juve:['#eee','#181818'],napoli:['#4cbbdf','#4cbbdf'],paris:['#213d83','#d82d39'],marseille:['#f4f4f4','#66c9e8'],werder:['#25946a','#fff'],freiburg:['#e33940','#202020'],leverkusen:['#d32e3b','#181818'],hannover:['#238451','#238451'],cottbus:['#dc313c','#fff']};
 function palette(f){const color=f.competition==='league'?leagueColors[f.league]:f.competition==='europa'?'#f68a16':'#8760ff',value=parseInt(color.slice(1),16);return{color,rgb:[value>>16,(value>>8)&255,value&255].join(',')};}
 const domestic=[{id:'bayern-dortmund',home:'baeren',away:'dosen',league:'bundesliga'},{id:'city-liverpool',home:'city',away:'leberpool',league:'premier'},{id:'hannover-cottbus',home:'hannover',away:'cottbus',league:'zweite'},{id:'real-barcelona',home:'real',away:'barzelona',league:'laliga'},{id:'paris-marseille',home:'paris',away:'marseille',league:'ligue1'},{id:'inter-milan',home:'inter',away:'milan',league:'seriea'},{id:'freiburg-leverkusen',home:'freiburg',away:'leverkusen',league:'bundesliga'}];
 const champions=[{id:'real-paris',home:'real',away:'paris'},{id:'arsenal-juve',home:'arsenal',away:'juve'},{id:'city-barcelona',home:'city',away:'barzelona'}],europa=[{id:'werder-napoli',home:'werder',away:'napoli'},{id:'chelsea-marseille',home:'chelsea',away:'marseille'},{id:'liverpool-inter',home:'leberpool',away:'inter'}];
 function fixturesFor(round=0){const list=Array.from({length:3},(_,i)=>({...domestic[(round*3+i)%domestic.length],competition:'league'})),used=new Set(list.flatMap(f=>[f.home,f.away]));for(const [pool,competition]of [[champions,'champions'],[europa,'europa']]){const f=pool.find(f=>!used.has(f.home)&&!used.has(f.away))||pool[0];list.push({...f,competition});used.add(f.home);used.add(f.away);}return list;}
 const fixtures=fixturesFor(0);
 function assessment(f){const home=overall(teams[f.home]),away=overall(teams[f.away]),difference=Math.abs(home-away),favorite=home===away?null:home>away?f.home:f.away;return difference>=7?{level:3,label:'Klarer Favorit',short:'Favorit',color:'#397340',favorite}:difference>=3?{level:2,label:'Leichter Favorit',short:'Tendenz',color:'#98601b',favorite}:{level:1,label:'Offene Partie',short:'Offen',color:'#a63532',favorite};}
 const overall=t=>Math.round((t.att+t.mit+t.def)/3),stars=t=>{const n=overall(t);return n>=85?5:n>=80?4.5:n>=76?4:n>=72?3.5:n>=68?3:n>=64?2.5:n>=60?2:1.5;};
 const api={teams,competitions,leagues,leagueColors,kitColors,palette,fixtures,fixturesFor,assessment,overall,stars};if(typeof module!=='undefined'&&module.exports)module.exports=api;else globalThis.FCLComputerTeams=api;
})();

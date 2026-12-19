'use strict';
// Source for the silent, illustrative Safari/Chrome walkthrough clips.
// This draws example browser controls; it never drives the user's browser or installs anything.
(() => {
 const lerp=(a,b,t)=>a+(b-a)*Math.max(0,Math.min(1,t));
 function draw(canvas,platform,time,art){
  const c=canvas.getContext('2d'),ios=platform==='iphone',t=time%12;c.clearRect(0,0,768,432);c.fillStyle='#21171b';c.fillRect(0,0,768,432);
  function box(x,y,w,h,color,r=0){c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill();}
  function text(s,x,y,size=19,color='#24252a',align='left',bold=false){c.font=(bold?'600 ':'')+size+'px Arial,sans-serif';c.textAlign=align;c.fillStyle=color;c.fillText(s,x,y);}
  function image(a,x,y,w,h){if(a?.naturalWidth)c.drawImage(a,x,y,w,h);}
  function touch(x,y,age){const pulse=.5+.5*Math.sin(age*7);c.save();c.shadowColor='#0008';c.shadowBlur=8;box(x-12,y-12,24,24,'#ffffffea',12);c.shadowBlur=0;c.strokeStyle='#1676e6';c.lineWidth=3;c.beginPath();c.arc(x,y,19+pulse*5,0,Math.PI*2);c.stroke();c.restore();}
  function share(x,y){c.strokeStyle='#176ce2';c.lineWidth=2.5;c.strokeRect(x-9,y-2,18,15);c.beginPath();c.moveTo(x,y+5);c.lineTo(x,y-14);c.moveTo(x-6,y-8);c.lineTo(x,y-14);c.lineTo(x+6,y-8);c.stroke();}
  function game(full=false){c.save();c.beginPath();c.roundRect(25,34,718,364,15);c.clip();const g=c.createLinearGradient(0,0,768,432);g.addColorStop(0,'#65131d');g.addColorStop(1,'#21171b');c.fillStyle=g;c.fillRect(25,34,718,364);const h=full?364:ios?318:316,top=ios?34:80;image(art.rays,25,top,718,h);c.fillStyle='#170a1444';c.fillRect(25,top,718,h);const cx=384;image(art.logo,cx-52,top+14,104,112);image(art.title,cx-150,top+117,300,100);box(cx-106,top+229,212,37,'#a81b1c',2);c.strokeStyle='#e2b64f';c.lineWidth=2;c.strokeRect(cx-106,top+229,212,37);text('Spiel starten',cx,top+254,20,'#fff0ce','center',true);c.restore();}
  box(7,15,754,400,'#08090c',25);box(15,23,738,384,'#44464b',20);game();
  if(ios){box(25,350,718,48,'#f3f4f8');text('‹',59,383,37,'#176ce2');text('›',103,383,37,'#a3abb4');box(170,357,380,31,'#e1e3e9',9);text('fclachendorf.github.io',360,379,16,'#42464d','center');share(624,374);c.strokeStyle='#176ce2';c.lineWidth=2;c.strokeRect(684,365,16,16);c.strokeRect(690,359,16,16);box(29,162,15,70,'#050506',8);}
  else{box(25,34,718,48,'#f5f6fa');box(85,40,551,35,'#e7e9ee',18);text('fclachendorf.github.io',108,64,18,'#444950');text('⌂',53,67,26,'#59616a','center');box(666,49,20,20,'#fff',3);text('1',676,65,16,'#46525f','center');for(let i=0;i<3;i++)box(716,46+i*9,4,4,'#434951',2);box(315,400,138,4,'#f2f3f5',2);}
  if(t<2.1){if(ios)touch(624,372,t);else touch(718,58,t);}
  else if(t<5.4){
   if(ios){box(159,112,450,282,'#f9fafc',18);box(342,120,84,5,'#c7c9cd',3);image(art.icon,178,143,41,41);text('Mission FC Stadion',232,157,18,'#22252c',undefined,true);text('fclachendorf.github.io',232,179,14,'#747a83');
    const colors=['#68b3ff','#4eca5d','#2279ee'];['AirDrop','Nachrichten','Mail'].forEach((s,i)=>{box(190+i*122,201,45,43,colors[i],12);text(i===0?'◎':i===1?'…':'✉',212+i*122,229,28,'#fff','center');text(s,212+i*122,264,13,'#353943','center');});box(176,278,416,42,'#eceef2',10);text('Kopieren',194,305,19);box(176,328,416,48,'#e4efff',10);text('Zum Home-Bildschirm',194,358,20,'#176ce2');text('⊞',564,359,26,'#176ce2','center');if(t>3.7)touch(383,352,t);}
   else{box(402,76,328,300,'#f9fafc',15);['Neuer Tab','Verlauf','Downloads','Einstellungen'].forEach((s,i)=>text(s,427,112+i*46,20));box(414,276,302,76,'#e4efff',8);text('Installieren und',427,303,18,'#176ce2');text('Verknüpfung erstellen',427,330,18,'#176ce2');if(t>3.7)touch(562,310,t);}
  }else if(t<8.8){
   if(ios){box(114,77,540,315,'#fbfcfe',17);text('Abbrechen',132,112,18,'#176ce2');text('Zum Home-Bildschirm',384,112,20,'#22252c','center',true);text('Hinzufügen',636,112,18,'#176ce2','right',true);image(art.icon,151,144,63,63);text('Mission FC',236,170,22,'#20242c',undefined,true);text('fclachendorf.github.io',236,197,17,'#757c86');box(133,239,502,56,'#edeff3',10);text('Als Web-App öffnen',150,274,20);box(557,253,60,30,'#34c767',16);box(589,256,24,24,'#fff',12);text('Ein Symbol auf deinem Home-Bildschirm.',384,337,17,'#6a727c','center');if(t>7.3)touch(592,110,t);}
   else{box(166,112,436,238,'#fcfcff',25);text('App installieren',195,153,25,'#222630',undefined,true);image(art.icon,198,181,64,64);text('Mission FC Stadion',280,210,22,'#232a35',undefined,true);text('fclachendorf.github.io',280,238,17,'#6d7480');text('Abbrechen',397,315,20,'#176ce2','right');box(425,281,149,48,'#176ce2',24);text('Installieren',500,312,20,'#fff','center',true);if(t>7.3)touch(498,303,t);}
  }else if(t<10.7){
   const g=c.createLinearGradient(25,34,743,398);g.addColorStop(0,ios?'#b4b1f1':'#d7e8d2');g.addColorStop(.55,ios?'#425ca5':'#8baeb0');g.addColorStop(1,'#182a49');c.fillStyle=g;c.beginPath();c.roundRect(25,34,718,364,15);c.fill();text('15:41',55,64,15,'#fff');for(let row=0;row<2;row++)for(let i=0;i<5;i++)box(111+i*122,95+row*114,54,54,['#396ede','#76bb7d','#aa7ad4','#dfb463','#6aa6d3'][(row+i)%5],13);image(art.icon,356,152,58,58);text('Mission FC',385,234,17,'#fff','center',true);touch(385,184,t);
  }else game(true);
  box(315,400,138,4,'#f1f1f3',2);
  const caption=t<2.1?(ios?'1 · Teilen öffnen':'1 · Chrome-Menü öffnen'):t<5.4?(ios?'2 · Zum Home-Bildschirm':'2 · App installieren wählen'):t<8.8?(ios?'3 · Hinzufügen bestätigen':'3 · Installation bestätigen'):'4 · Über das neue Symbol starten';box(180,5,408,30,'#171318e8',8);text(caption,384,26,18,'#fff0ce','center',true);
 }
 globalThis.FCLInstallDemo={draw};
})();

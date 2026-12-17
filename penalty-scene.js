'use strict';
(() => {
 const GOAL=Object.freeze({left:220,right:580,top:98,bottom:265}),RUNUP=700,FLIGHT=800;
 const clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n));
 const grid=role=>({cols:3,rows:role==='defend'?2:3});
 function point(cell,role='shoot'){const {cols,rows}=grid(role);cell=clamp(Math.floor(cell||0),0,cols*rows-1);return{x:GOAL.left+(cell%cols+.5)*(GOAL.right-GOAL.left)/cols,y:GOAL.top+(Math.floor(cell/cols)+.5)*(GOAL.bottom-GOAL.top)/rows};}
 function cellAt(x,y,role='shoot'){if(!Number.isFinite(x)||!Number.isFinite(y)||x<GOAL.left||x>GOAL.right||y<GOAL.top||y>GOAL.bottom)return null;const {cols,rows}=grid(role);return Math.min(cols-1,Math.floor((x-GOAL.left)/(GOAL.right-GOAL.left)*cols))+cols*Math.min(rows-1,Math.floor((y-GOAL.top)/(GOAL.bottom-GOAL.top)*rows));}
 function goalArt(){const scale=(GOAL.right-GOAL.left)/200;return{x:GOAL.left-12*scale,y:GOAL.bottom-118*scale,w:224*scale,h:128*scale,ground:GOAL.bottom};}
 function shooterGeometry(progress=0){const t=clamp(progress),ease=t*t*(3-2*t),scale=.98-.25*ease,foot=430-39*ease;return{x:378+10*ease-32*scale,y:foot-120*scale,w:64*scale,h:128*scale,foot,scale};}
 function keeperGeometry(meta,cell=null,t=0,role='shoot',scale=1.35,target=null){
  t=clamp(t);const idle=cell===null||t<.16;let pose=idle?'idle_1':cell%3===0?'dive_left':cell%3===2?'dive_right':Math.floor(cell/3)===0?'save_high':'save_low';
  const m=meta.poses[pose],source=meta.sourceScale||1,s=scale/source,foot=m.foot||m.h,w=m.w*s,h=m.h*s,baseX=400-w/2,baseY=GOAL.bottom-foot*s;
  if(idle)return{pose,x:baseX,y:baseY,w,h,foot:GOAL.bottom,hand:null};
  const p=target||point(cell,role),u=clamp((t-.16)/.84),ease=1-(1-u)**3,endX=p.x-m.contact.x*s,endY=pose.startsWith('dive')?p.y-m.contact.y*s:Math.min(baseY+4,p.y-m.contact.y*s),arc=pose.startsWith('dive')?Math.sin(Math.PI*u)*12:0;
  const x=baseX+(endX-baseX)*ease,y=baseY+(endY-baseY)*ease-arc;
  return{pose,x,y,w,h,foot:y+foot*s,hand:{x:x+m.contact.x*s,y:y+m.contact.y*s}};
 }
 const KEEPER_WINDOW=4000,LANDING=480,ROUND_PAUSE=1600;
 function keeperMotion(meta,cell,elapsed,role='shoot',scale=1.08,target=null,contactMs=570){
  if(cell===null||elapsed<90)return {...keeperGeometry(meta,null,0,role,scale),rotation:0,blend:1,bottom:GOAL.bottom};
  const reach=clamp((elapsed-90)/(contactMs-90)),g=keeperGeometry(meta,cell,.16+.84*reach,role,scale,target),side=cell%3===0?-1:cell%3===2?1:0,land=clamp((elapsed-contactMs)/LANDING),rotation=side*(-.16*(1-reach)+.92*(land*land*(3-2*land)));
  const pose=meta.poses[g.pose],bounds=pose.bounds||{left:0,top:0,right:pose.w,bottom:pose.h},cx=g.x+g.w/2,cy=g.y+g.h/2,extent=Math.max(...(pose.support||[bounds.left,bounds.right].flatMap(x=>[bounds.top,bounds.bottom].map(y=>({x,y})))).map(p=>(p.x/pose.w-.5)*g.w*Math.sin(rotation)+(p.y/pose.h-.5)*g.h*Math.cos(rotation))),center={x:cx+side*8*land,y:cy+(GOAL.bottom+7-extent-cy)*land*land};
  const hand=g.hand?{x:center.x+(g.hand.x-cx)*Math.cos(rotation)-(g.hand.y-cy)*Math.sin(rotation),y:center.y+(g.hand.x-cx)*Math.sin(rotation)+(g.hand.y-cy)*Math.cos(rotation)}:null;
  return {...g,x:center.x-g.w/2,y:center.y-g.h/2,hand,rotation,blend:clamp((elapsed-90)/100),bottom:center.y+extent,land};
 }
 function pitchLines(left,right,bottom){return [
  [{x:left,y:GOAL.bottom},{x:right,y:GOAL.bottom}],
  [{x:200,y:GOAL.bottom},{x:175,y:335},{x:625,y:335},{x:600,y:GOAL.bottom}],
  [{x:70,y:GOAL.bottom},{x:-75,y:445},{x:875,y:445},{x:730,y:GOAL.bottom}]
 ];}
 function shadow(c,x,y,w,h,alpha=.2){c.fillStyle=`rgba(4,20,10,${alpha})`;c.fillRect(Math.round(x-w/2),Math.round(y-h/2),Math.round(w),Math.round(h));}
 const shadowCache=new WeakMap();
 function silhouette(image){let tile=shadowCache.get(image);if(!tile){tile=document.createElement('canvas');tile.width=image.naturalWidth;tile.height=image.naturalHeight;const c=tile.getContext('2d');c.drawImage(image,0,0);c.globalCompositeOperation='source-in';c.fillStyle='#071710';c.fillRect(0,0,tile.width,tile.height);shadowCache.set(image,tile);}return tile;}
 function castShadow(c,image,b,foot,alpha=.22,flatten=.18){if(!image?.naturalWidth)return;c.save();c.globalAlpha=alpha;c.translate(0,foot);c.transform(1,0,.32,-flatten,0,0);if(b.rotation){c.translate(b.x+b.w/2,b.y-foot+b.h/2);c.rotate(b.rotation);c.drawImage(silhouette(image),-b.w/2,-b.h/2,b.w,b.h);}else c.drawImage(silhouette(image),b.x,b.y-foot,b.w,b.h);c.restore();}
 function standLayout(v){const width=v.width/4,height=width*96/320,crowdWidth=Math.max(1000,v.width*1.12)*.8,crowdHeight=crowdWidth*96/320;return{left:v.left,width,height,top:212-height,crowdLeft:400-crowdWidth/2,crowdWidth,crowdHeight,crowdY:212-height-crowdHeight+15};}
 function drawCrowd(c,assets,now=0,v={left:0,width:800},cheer=false){
  const layout=standLayout(v),reduced=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  c.fillStyle='#182a26';const backTop=Math.min(80,layout.crowdY-6);c.fillRect(v.left,backTop,v.width,layout.top-backTop);
  for(const layer of ['back','front']){const image=assets['cup_crowd_'+(cheer?2:1)+'_'+layer];if(!image)continue;const phase=now*.005+(layer==='back'?1.8:0),jump=reduced?0:Math.max(0,Math.sin(phase))*(cheer?6:1.6);c.drawImage(image,layout.crowdLeft,Math.round(layout.crowdY-jump),layout.crowdWidth,layout.crowdHeight);}
  c.fillStyle='#08190f42';c.fillRect(v.left,212,v.width,13);c.fillStyle='#07120e36';c.beginPath();c.moveTo(v.left,212);c.lineTo(v.left+v.width,212);c.lineTo(v.left+v.width-25,232);c.lineTo(v.left-25,232);c.fill();
  for(let i=0;i<4;i++){const image=assets['cup_board_'+(i+1)];if(image)c.drawImage(image,layout.left+i*layout.width,layout.top,layout.width+.5,layout.height);}c.fillStyle='#08120c66';c.fillRect(v.left,209,v.width,3);
 }
 function transitionTheme(team='home'){return team==='home'?{base:'#38151d',edge:'#ba3945',badge:'fc_badge'}:{base:'#102c24',edge:'#388366',badge:'tus_badge'};}
 function drawTransition(c,v,progress,assets,team='home'){const p=clamp(progress);if(p<=0)return;const theme=transitionTheme(team);c.save();const rows=10,h=v.height/rows;c.fillStyle=theme.base;for(let i=0;i<rows;i++){const u=clamp(p*1.3-(i%3)*.10),width=v.width*u,x=i%2?v.left+v.width-width:v.left;c.fillRect(x,v.top+i*h,width,Math.ceil(h)+1);c.fillStyle=theme.edge;c.fillRect(i%2?x:x+width-4,v.top+i*h,4,Math.ceil(h)+1);c.fillStyle=theme.base;}if(p>.8&&assets[theme.badge]){c.globalAlpha=clamp((p-.8)*5);const size=Math.min(100,v.height*.25);c.drawImage(assets[theme.badge],400-size/2,v.top+v.height/2-size/2,size,size);}c.restore();}
 let backdrop=null;
 function background(c,v,assets){
  const key=[v.width,v.height,v.left,v.top].join(':');if(!backdrop||backdrop.key!==key){const canvas=document.createElement('canvas');canvas.width=Math.ceil(v.width);canvas.height=Math.ceil(v.height);const b=canvas.getContext('2d');b.imageSmoothingEnabled=false;b.translate(-v.left,-v.top);
   b.fillStyle='#182a26';b.fillRect(v.left,v.top,v.width,v.height);b.fillStyle='#b8c5c0';b.fillRect(v.left,80,v.width,88);b.fillStyle='#243b2b';b.fillRect(v.left,168,v.width,v.top+v.height-168);
   const grass=assets.grass;for(let y=168;y<v.top+v.height;y+=16){const tile=Math.max(14,Math.round(14+(y-168)*.09));for(let x=Math.floor(v.left/tile)*tile;x<v.left+v.width;x+=tile)if(grass)b.drawImage(grass,x,y,tile,16);b.fillStyle=(Math.floor((y-168)/48)%2?'#071d1024':'#c3d6a00b');b.fillRect(v.left,y,v.width,16);}
   b.strokeStyle='#d5dfc3';b.lineWidth=2;for(const line of pitchLines(v.left,v.left+v.width,v.top+v.height)){b.beginPath();line.forEach((p,i)=>b[i?'lineTo':'moveTo'](p.x,p.y));b.stroke();}b.fillStyle='#d6dfc5';b.fillRect(397,392,6,3);
   backdrop={key,canvas};
  }c.drawImage(backdrop.canvas,v.left,v.top,v.width,v.height);
 }
 function drawGrid(c,role,selected=null){const {cols,rows}=grid(role),w=(GOAL.right-GOAL.left)/cols,h=(GOAL.bottom-GOAL.top)/rows;c.save();c.lineWidth=1;
  for(let i=0;i<cols*rows;i++){const x=GOAL.left+i%cols*w,y=GOAL.top+Math.floor(i/cols)*h;c.fillStyle=i===selected?'#c73d4150':'#111c1855';c.fillRect(x+2,y+2,w-4,h-4);c.strokeStyle=i===selected?'#f2d47f':'#f4e4c5b0';c.strokeRect(x+1,y+1,w-2,h-2);if(role==='defend'){c.fillStyle='#fff0ce';c.font='14px Minecraftia,monospace';c.textAlign='left';c.fillText(String(i+1),x+8,y+24);}}
  c.restore();
 }
 const api={GOAL,RUNUP,FLIGHT,KEEPER_WINDOW,LANDING,ROUND_PAUSE,keeperMotion,pitchLines,standLayout,drawTransition,transitionTheme,castShadow,grid,point,cellAt,goalArt,shooterGeometry,keeperGeometry,shadow,background,drawCrowd,drawGrid};globalThis.FCLPenaltyScene=api;if(typeof module!=='undefined'&&module.exports)module.exports=api;
})();

'use strict';
(() => {
 let active=false,particles=[],last=null,burstAge=0,spawn=0,random=Math.random;
 const MAX=520;
 function particle(side,burst,level=0){return{x:0,y:-20,vx:(random()-.5)*35,vy:25+random()*30,age:0,delay:burst?random()*.55:0,life:burst?14:18,size:(8+random()*7)*1.6,turn:random()*Math.PI*2,spin:(random()-.5)*3,art:Math.floor(random()*15),side,level,burst};}
 function start({cannon=true,quiet=false,random:source=Math.random}={}){if(active)return;active=true;random=source;particles=[];last=null;burstAge=0;spawn=0;if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&cannon)for(let i=0;i<280;i++)particles.push(particle(Math.floor(i/70)%2,true,Math.floor(i/140)));if(!quiet){globalThis.FCLWorldAudio?.setConfetti?.(true);if(cannon)globalThis.FCLWorldAudio?.play('confetti_shoot',{volume:.3});}}
 function stop(){active=false;particles=[];last=null;globalThis.FCLWorldAudio?.setConfetti?.(false);}
 function draw(c,v,time,assets){if(!active)return;const dt=last===null||document.hidden?0:Math.max(0,Math.min(.05,(time-last)/1000));last=time;if(document.hidden)return;const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;if(reduced)return;burstAge+=dt;spawn+=dt;if(burstAge>1.3)while(spawn>.045&&particles.length<MAX){spawn-=.045;const p=particle(0,false);p.x=v.left+random()*v.width;p.y=v.top-20;particles.push(p);}if(particles.length>=MAX)spawn=0;
  for(const p of particles){if(p.burst&&!p.placed){p.x=p.side?v.left+v.width+12:v.left-12;p.y=v.top+v.height*(p.level?.5:.97);p.vy=-Math.sqrt(250*(p.y-v.top+45+random()*180));const apex=-p.vy/125,target=v.left+v.width*(.08+random()*.84);p.vx=(target-p.x)*.6/(1-Math.exp(-.6*apex));p.placed=true;}p.age+=dt;const motion=p.age<p.delay?0:Math.min(dt,p.age-p.delay);p.vx*=Math.exp(-motion*.6);p.vy=Math.min(58,p.vy+motion*(p.burst?125:8));p.x+=p.vx*motion+Math.sin(p.age*3+p.turn)*motion*12;p.y+=p.vy*motion;p.turn+=p.spin*motion;const image=assets['cup_confetti_'+p.art];if(!image)continue;c.save();c.translate(Math.round(p.x),Math.round(p.y));c.rotate(p.turn);c.scale(.35+.65*Math.abs(Math.cos(p.age*2+p.art)),1);c.drawImage(image,-p.size/2,-p.size/2,p.size,p.size);c.restore();}
  particles=particles.filter(p=>p.age<p.life&&p.y<v.top+v.height+30&&p.x>v.left-100&&p.x<v.left+v.width+100);
 }
 document.addEventListener('visibilitychange',()=>{last=null;});
 globalThis.FCLFinaleEffects={start,stop,draw,get active(){return active;},get count(){return particles.length;}};
})();

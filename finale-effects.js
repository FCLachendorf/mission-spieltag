'use strict';
(() => {
 let active=false,particles=[],last=null,burstAge=0,spawn=0,random=Math.random;
 const MAX=210;
 function particle(side,burst){const w=800,x=burst?(side?w+12:-12):random()*w,y=burst?400: -20;return{x,y,vx:burst?(side?-1:1)*(105+random()*170):(random()-.5)*35,vy:burst?-230-random()*130:25+random()*30,age:0,life:burst?8:12,size:8+random()*7,turn:random()*Math.PI*2,spin:(random()-.5)*3,art:Math.floor(random()*15),side,burst};}
 function start({cannon=true,quiet=false,random:source=Math.random}={}){if(active)return;active=true;random=source;particles=[];last=null;burstAge=0;spawn=0;if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&cannon)for(let i=0;i<120;i++)particles.push(particle(i%2,true));if(!quiet){globalThis.FCLWorldAudio?.setConfetti?.(true);if(cannon)globalThis.FCLWorldAudio?.play('confetti_shoot',{volume:.3});}}
 function stop(){active=false;particles=[];last=null;globalThis.FCLWorldAudio?.setConfetti?.(false);}
 function draw(c,v,time,assets){if(!active)return;const dt=last===null||document.hidden?0:Math.max(0,Math.min(.05,(time-last)/1000));last=time;if(document.hidden)return;const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;if(reduced)return;burstAge+=dt;spawn+=dt;if(burstAge>1.3)while(spawn>.045&&particles.length<MAX){spawn-=.045;const p=particle(0,false);p.x=v.left+random()*v.width;p.y=v.top-20;particles.push(p);}if(particles.length>=MAX)spawn=0;
  for(const p of particles){if(p.burst&&!p.placed){p.x=p.side?v.left+v.width+12:v.left-12;p.y=v.top+v.height*.83;p.placed=true;}p.age+=dt;p.vx*=Math.exp(-dt*.6);p.vy=Math.min(58,p.vy+dt*(p.burst?125:8));p.x+=p.vx*dt+Math.sin(p.age*3+p.turn)*dt*12;p.y+=p.vy*dt;p.turn+=p.spin*dt;const image=assets['cup_confetti_'+p.art];if(!image)continue;c.save();c.translate(Math.round(p.x),Math.round(p.y));c.rotate(p.turn);c.scale(.35+.65*Math.abs(Math.cos(p.age*2+p.art)),1);c.drawImage(image,-p.size/2,-p.size/2,p.size,p.size);c.restore();}
  particles=particles.filter(p=>p.age<p.life&&p.y<v.top+v.height+30&&p.x>v.left-100&&p.x<v.left+v.width+100);
 }
 document.addEventListener('visibilitychange',()=>{last=null;});
 globalThis.FCLFinaleEffects={start,stop,draw,get active(){return active;},get count(){return particles.length;}};
})();

const fs=require('node:fs'),path=require('node:path'),{spawn}=require('node:child_process'),{once}=require('node:events'),assert=require('node:assert/strict'),browser=require('./check-browser-harness.cjs');
const html=fs.readFileSync('index.html','utf8').replace(/src="game.js[^\"]*"/,'src="/check-game.js"').replace('</body>','<script src="install-demo-source.js"></script></body>');
const source=fs.readFileSync('game.js','utf8').replaceAll('requestAnimationFrame(frame)','0').replace(/\}\)\(\);\s*$/,'globalThis.preview={get ready(){return ready}};})();');
const out=path.resolve('assets/tutorials');fs.mkdirSync(out,{recursive:true});
browser({html,source,tag:'install-video130',tempRoot:process.env.MISSION_CHECK_OUTPUT,check:async({run})=>{
 await run(`(async()=>{globalThis.demoCanvas=document.createElement('canvas');demoCanvas.width=768;demoCanvas.height=432;globalThis.demoArt={};await Promise.all(Object.entries({icon:'gui/icon.png',logo:'gui/intro_icon.png',title:'gui/intro_text.png',rays:'gui/startscreen_background.png'}).map(async([key,file])=>{const img=new Image();img.src='assets/'+file;await img.decode();demoArt[key]=img;}));})()`);
 const outputs=[];
 for(const platform of ['iphone','android']){
  const file=path.join(out,'homescreen-'+platform+'.mp4'),encoder=spawn(process.env.FFMPEG_PATH||'C:/Users/strik/Desktop/FFmpeg/ffmpeg-7.1.1-essentials_build/bin/ffmpeg.exe',['-y','-loglevel','error','-f','image2pipe','-framerate','15','-vcodec','png','-i','pipe:0','-an','-c:v','libx264','-preset','medium','-crf','23','-pix_fmt','yuv420p','-movflags','+faststart',file],{windowsHide:true,stdio:['pipe','ignore','pipe']});let errors='';encoder.stderr.on('data',d=>errors+=d.toString());const finished=once(encoder,'exit');
  for(let i=0;i<180;i++){const encoded=await run(`(()=>{FCLInstallDemo.draw(demoCanvas,${JSON.stringify(platform)},${i/15},demoArt);return demoCanvas.toDataURL('image/png').split(',')[1]})()`);const bytes=Buffer.from(encoded,'base64');if(i===0)fs.writeFileSync(path.join(out,'homescreen-'+platform+'-poster.png'),bytes);if(i===60)fs.writeFileSync(path.join(process.env.MISSION_CHECK_OUTPUT||out,'homescreen-'+platform+'-step.png'),bytes);if(!encoder.stdin.write(bytes))await once(encoder.stdin,'drain');}
  encoder.stdin.end();const [code]=await finished;assert.equal(code,0,errors);outputs.push({file,bytes:fs.statSync(file).size});
 }
 return{outputs};
}}).then(r=>console.log(JSON.stringify(r))).catch(e=>{console.error(e);process.exitCode=1;});

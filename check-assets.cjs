const fs=require('fs'),path=require('path'),crypto=require('crypto');
const source='C:/Users/strik/Desktop/1x/Advent 2026 FC Lachendorf/4. Advent - Minispiel Browser/assets';
const hash=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const changes=[],added=[];let checked=0;
function walk(dir){for(const e of fs.readdirSync(dir,{withFileTypes:true})){const p=path.join(dir,e.name);if(e.isDirectory())walk(p);else if(/\.(png|jpe?g|webp|svg)$/i.test(e.name)){checked++;const rel=path.relative(source,p).replaceAll('\\','/'),dest=path.join('assets',rel);if(!fs.existsSync(dest))added.push(rel);else if(hash(p)!==hash(dest))changes.push(rel);}}}
walk(source);console.log(JSON.stringify({checked,changes,added}));

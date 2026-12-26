// Two-way sync: GitHub release <-> docs/downloads site.
// Newer release -> copy assets to site. Newer site -> create release from site files.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, rmSync, mkdirSync } from 'node:fs';
const sh=(c,a)=>execFileSync(c,a,{encoding:'utf8',stdio:['ignore','pipe','inherit']}).trim();
const cmp=(a,b)=>{const x=a.split('.').map(Number),y=b.split('.').map(Number);for(let i=0;i<3;i++){if(x[i]!==y[i])return x[i]-y[i]}return 0};
let siteVer='0.0.0';
try{siteVer=JSON.parse(readFileSync('docs/downloads/update.json','utf8')).version}catch{}
let relVer='0.0.0',tag='';
try{tag=sh('gh',['release','view','--json','tagName','-q','.tagName']);relVer=tag.replace(/^v/,'')}catch{}
console.log(`site=${siteVer} release=${relVer}`);
if(cmp(relVer,siteVer)>0){
  mkdirSync('/tmp/assets',{recursive:true});
  sh('gh',['release','download',tag,'-D','/tmp/assets','--clobber']);
  for(const f of readdirSync('docs/downloads')) rmSync('docs/downloads/'+f);
  sh('cp',['-r','/tmp/assets/.','docs/downloads/']);
  let html=readFileSync('docs/index.html','utf8');
  html=html.replaceAll(siteVer,relVer);
  // download links point at versioned files; rewrite any old version token
  html=html.replace(/PROJECT\.4O4_\d+\.\d+\.\d+_/g,`PROJECT.4O4_${relVer}_`);
  execFileSync('tee',['docs/index.html'],{input:html});
  console.log('site updated to',relVer);
}else if(cmp(siteVer,relVer)>0){
  const files=readdirSync('docs/downloads').map(f=>'docs/downloads/'+f);
  sh('gh',['release','create','v'+siteVer,...files,'--title','PROJECT 4O4 v'+siteVer,'--notes','PROJECT 4O4 v'+siteVer+' for Windows, macOS and Linux. Payments prepared but not connected. Unsigned installers: SmartScreen More info / Run anyway, Gatekeeper Open anyway. 7-day free trial.','--latest']);
  console.log('release created v'+siteVer);
}else console.log('already in sync');

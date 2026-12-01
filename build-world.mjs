import fs from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {parquetReadObjects} from 'hyparquet';
import {compressors} from 'hyparquet-compressors';
const assets=['index.html','cloud-client.js','cloud-ui.js','generations.js','trophies.js','trophies.css','coverage.js','game-ui.js','game-ui.css','onboarding.js','onboarding.css','career-modes.js'];
await fs.mkdir('dist',{recursive:true});for(const f of assets)await fs.copyFile(f,'dist/'+f);
const seed=JSON.parse(await fs.readFile('world-seed.json','utf8'));
let out=seed, report={source:'pl-catalogue/FPL',worldImport:'not run',clubs:seed.clubs.length,players:seed.players.length,leagues:1};
const root='https://florentfougeres.github.io/OpenFootballBase/data/';
async function get(path){if(!/^[a-zA-Z0-9_./-]+$/.test(path)||path.includes('..')||path.startsWith('/'))throw Error('Invalid data path');let r=await fetch(root+path,{signal:AbortSignal.timeout(25000)});if(!r.ok)throw Error('HTTP '+r.status+' '+path);return r}
async function read(e){if(!e?.path||!e.sha256)throw Error('Missing manifest fingerprint');let file=await(await get(e.path)).arrayBuffer();if(createHash('sha256').update(Buffer.from(file)).digest('hex')!==e.sha256.toLowerCase())throw Error('Hash mismatch '+e.path);return parquetReadObjects({file,compressors})}
try{
 const m=await(await get('manifest.json')).json(),se=m.seasons?.['2026/27'];if(!se?.files?.squad||!se?.files?.club_season)throw Error('2026/27 not in manifest');
 const [sr,cr,br]=await Promise.all([read(se.files.squad),read(se.files.club_season),m.tables?.birth?read(m.tables.birth).catch(()=>[]):[]]);
 const html=await fs.readFile('index.html','utf8'),js=html.match(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/)[1];
 const engine=new Function('localStorage','document','structuredClone',js+'\nreturn {buildWorld,validBase};')({getItem:()=>null},{getElementById:()=>null},structuredClone);
 const b=engine.buildWorld(sr,cr,br,m,seed),n=new Set(b.clubs.map(c=>c.country+'|'+c.league)).size;
 if(n>1){out=b;report={...report,source:b.source,worldImport:'validated',release:b.release,sourceSquadRows:sr.length,sourceClubRows:cr.length,clubs:b.clubs.length,players:b.players.length,leagues:n,coverage:b.coverage};}else{report={...report,worldImport:'no additional league passed validation',release:m.generated_at,sourceSquadRows:sr.length,sourceClubRows:cr.length,coverage:b.coverage};out={...seed,coverage:b.coverage};}
}catch(e){report.worldImport='failed: '+String(e.message).slice(0,400)}
await fs.writeFile('dist/world-seed.json',JSON.stringify(out));
await fs.writeFile('dist/world-coverage-report.json',JSON.stringify(report,null,2));
console.log('WORLDTOUCH_DATA_REPORT',JSON.stringify({clubs:out.clubs.length,players:out.players.length,leagues:new Set(out.clubs.map(c=>c.country+'|'+c.league)).size,worldImport:report.worldImport}));

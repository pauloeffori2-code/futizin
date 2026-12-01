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
 const engine=new Function('localStorage','document','structuredClone',js+'\nreturn {buildWorld,validBase,TARGETS,v5Country};')({getItem:()=>null},{getElementById:()=>null},structuredClone);
 const b=engine.buildWorld(sr,cr,br,m,seed),n=new Set(b.clubs.map(c=>c.country+'|'+c.league)).size;
 if(n>1){out=b;report={...report,source:b.source,worldImport:'validated',release:b.release,sourceSquadRows:sr.length,sourceClubRows:cr.length,clubs:b.clubs.length,players:b.players.length,leagues:n,coverage:b.coverage};}else{report={...report,worldImport:'no additional league passed validation',release:m.generated_at,sourceSquadRows:sr.length,sourceClubRows:cr.length,coverage:b.coverage};out={...seed,coverage:b.coverage};}

// The provider contains other first/second-tier leagues, often incomplete. Attempt every current domestic competition,
// retaining the already verified 18 even if an extra league has ambiguous identities.
try{
 const [comps,countries,clubMeta]=await Promise.all([read(m.tables.competition),read(m.tables.country),read(m.tables.club)]);
 const countryBy=new Map(countries.map(c=>[c.code,c.name_en]));
 const compBy=new Map(comps.map(c=>[c.code,c]));
 const known=new Set(Object.keys(engine.TARGETS)),leagueKeys=new Set(Object.values(engine.TARGETS).map(v=>v[0]+'|'+v[1]));
 for(const c of comps){if(known.has(c.code)||!c.country_code||!(Number(c.level)>=1&&Number(c.level)<=4)||!countryBy.has(c.country_code)||!c.name_en)continue;
  let rows=cr.filter(x=>x.competition===c.code&&x.club);if(new Set(rows.map(x=>x.club)).size<3)continue;
  let country=engine.v5Country(countryBy.get(c.country_code)),name=c.name_en;
  if(country==='Brasil'&&Number(c.level)>=1&&Number(c.level)<=4)name='Brasileirão Série '+'ABCD'[Number(c.level)-1];
  if(leagueKeys.has(country+'|'+name))continue;
  const season=rows[0].season;if(typeof season!=='string')continue;
  engine.TARGETS[c.code]=[country,name,season];leagueKeys.add(country+'|'+name);
 }
 const expanded=engine.buildWorld(sr,cr,br,m,seed),baseCodes=new Set(out.clubs.map(c=>c.leagueCode||'ENG-PL')),ids=new Set(out.players.map(p=>p.id)),names=new Set(out.clubs.map(c=>c.country+'|'+c.name));
 const extraReport=expanded.coverage.filter(r=>!baseCodes.has(r.code));
 for(const row of extraReport.filter(r=>r.status==='carregada')){
  const cs=expanded.clubs.filter(c=>c.leagueCode===row.code),keys=new Set(cs.map(c=>c.id)),ps=expanded.players.filter(p=>keys.has(p.clubId));
  if(cs.some(c=>names.has(c.country+'|'+c.name))||ps.some(p=>ids.has(p.id))){row.status='conflito de vínculo';row.missing=['Identidade ou clube já existe na base validada.'];continue;}
  out.clubs.push(...cs);out.players.push(...ps);for(const p of ps)ids.add(p.id);for(const c of cs)names.add(c.country+'|'+c.name);
 }
 const meta=new Map(clubMeta.filter(c=>c.wikipedia_title).map(c=>[c.wikipedia_title,c]));
 let badgeCount=0;
 for(const c of out.clubs){
  const info=meta.get(c.name),level=Number(compBy.get(c.leagueCode)?.level)||1;
  c.divisionLevel=level;
  if(!info)continue;
  const cap=Number(info.stadium_capacity),notability=Number(info.wikipedia_count);
  if(cap>0||notability>0)c.prestige=Math.max(5,Math.min(99,Math.round(18+Math.log2(Math.max(1,cap||1)/1000+1)*7+Math.log2(Math.max(1,notability||1))*4-(level-1)*12)));
  const free=typeof info.logo_commons_url==='string'&&/^https:\/\/upload\.wikimedia\.org\//.test(info.logo_commons_url)?info.logo_commons_url:(typeof info.logo_url==='string'&&/^https:\/\/upload\.wikimedia\.org\//.test(info.logo_url)&&/CC BY|public domain|CC0/i.test(info.logo_license||'')?info.logo_url:null);
  if(free){c.badgeUrl=free;c.badgeSource=info.wikipedia_en_url||'https://commons.wikimedia.org/';c.badgeLicense=info.logo_commons_url===free?'Wikimedia Commons; confira licença do arquivo':info.logo_license;badgeCount++}
 }
 const allCoverage=[...out.coverage,...extraReport.filter(r=>!out.coverage.some(q=>q.code===r.code))];out.coverage=allCoverage;
 engine.validBase(out);
 report={...report,clubs:out.clubs.length,players:out.players.length,leagues:new Set(out.clubs.map(c=>c.country+'|'+c.league)).size,coverage:allCoverage,extraCompetitionsChecked:extraReport.length,clubBadgeMappings:badgeCount};
}catch(e){report.extraImport='not completed: '+String(e.message).slice(0,300)}
}catch(e){report.worldImport='failed: '+String(e.message).slice(0,400)}

const checkHtml=await fs.readFile('index.html','utf8'),checkJs=checkHtml.match(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/)[1];
const moduleNames=['generations.js','trophies.js','coverage.js','game-ui.js','career-modes.js','onboarding.js'];
const moduleCodes=await Promise.all(moduleNames.map(f=>fs.readFile(f,'utf8')));
const testCode=checkJs+'\nrender=()=>{};save=()=>{};notify=()=>{};\n'+moduleCodes.join('\n')+`
base=validBase(seed);
const keys=[...new Set(base.clubs.map(leagueKey))];
for(const key of keys){if(base.clubs.filter(c=>leagueKey(c)===key).length<3)continue;const offers=wtCareer.initialOffers(base.clubs,key);if(offers.length!==3||new Set(offers.map(c=>c.id)).size!==3||offers.some(c=>leagueKey(c)!==key))throw Error('Invalid RNG '+key);}
const key=keys.find(k=>k.startsWith('Brasil|'))||keys[0],offer=wtCareer.initialOffers(base.clubs,key)[0];
if(!offer||!wtCareer.begin('professional',offer.id,0,key))throw Error('Career creation failed');
if(wt8Integrity(S).errors.length)throw Error('Career integrity '+wt8Integrity(S).errors.slice(0,3).join('; '));
const before=S.round;quick();if(S.round!==before+1||S.match||wt8Integrity(S).errors.length)throw Error('Round integrity');
return {snapshot:S,report:{rngLeagues:keys.length,createdClub:team().name,realPlayers:S.players.filter(p=>!p.generated).length,generatedPlayers:S.players.filter(p=>p.generated).length,round:S.round,integrityErrors:0}};
`;
const mem=new Map(),test=new Function('localStorage','document','structuredClone','window','seed',testCode)({getItem:k=>mem.get(k)||null,setItem:(k,v)=>mem.set(k,v),removeItem:k=>mem.delete(k)},{getElementById:()=>null},structuredClone,{},out);
const cloudCode=await fs.readFile('cloud-ui.js','utf8'),codecCode=cloudCode.slice(0,cloudCode.indexOf('function mountCloudUI'));
const codec=new Function(codecCode+'\nreturn {pack:wtPackSave,unpack:wtUnpackSave}')();
const packed=await codec.pack(test.snapshot),restored=await codec.unpack(packed);
if(JSON.stringify(restored)!==JSON.stringify(test.snapshot))throw Error('Cloud gzip round-trip mismatch');
report.validation={...test.report,rawBytes:Buffer.byteLength(JSON.stringify(test.snapshot)),cloudBytes:Buffer.byteLength(JSON.stringify(packed)),cloudRoundtrip:true};

await fs.writeFile('dist/world-seed.json',JSON.stringify(out));
await fs.writeFile('dist/world-coverage-report.json',JSON.stringify(report,null,2));
console.log('WORLDTOUCH_DATA_REPORT',JSON.stringify({clubs:out.clubs.length,players:out.players.length,leagues:new Set(out.clubs.map(c=>c.country+'|'+c.league)).size,worldImport:report.worldImport}));

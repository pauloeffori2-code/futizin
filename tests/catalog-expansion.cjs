// Offline catalogue: factual identities, all Brazilian divisions, all CONMEBOL associations, idempotency.
const fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const js=html.split('<script>')[1].split('</script>')[0].replace(/bootWorld\(\);\s*$/,'');
const probe=`
return (()=>{let b=f3seed(base),ids=new Set(b.clubs.map(c=>c.id)),pids=new Set(b.players.map(p=>p.id)),counts=new Map;
if(b.clubs.length!==1203||b.players.length!==21838||new Set(b.clubs.map(leagueKey)).size!==65||new Set(b.clubs.map(c=>c.country)).size!==50)throw Error('catalogue counts');
if(ids.size!==b.clubs.length||pids.size!==b.players.length||b.players.some(p=>!ids.has(p.clubId)||p.generated||!p.realStats?.Fonte))throw Error('identity integrity');
for(let p of b.players){let a=counts.get(p.clubId)||[0,0];a[0]++;a[1]+=p.pos==='GOL';counts.set(p.clubId,a)}
const br=b.clubs.filter(c=>c.country==='Brasil');if(br.length!==156||br.some(c=>!counts.has(c.id)))throw Error('Brazil club coverage');
let brp=b.players.filter(p=>br.some(c=>c.id===p.clubId));if(brp.length!==3960)throw Error('Brazil identity count');
let sa=['Argentina','Bolívia','Brasil','Chile','Colômbia','Equador','Paraguai','Peru','Uruguai','Venezuela'];if(sa.some(c=>!b.clubs.some(x=>x.country===c&&x.sourceLevel===1)))throw Error('CONMEBOL association');
let next=f3seed(b);if(next.players.length!==b.players.length||next.players.some((p,i)=>p.id!==b.players[i].id))throw Error('idempotence');
if(b.coverage.length!==65||b.coverage.reduce((n,x)=>n+x.players,0)!==b.players.length)throw Error('coverage reconciliation');
return {clubs:b.clubs.length,players:b.players.length,leagues:b.coverage.length,clubsWithImportedPlayers:counts.size,clubs16WithGoalkeeper:b.clubs.filter(c=>(counts.get(c.id)?.[0]||0)>=16&&counts.get(c.id)[1]>0).length,brazilianClubs:br.length,brazilianPlayers:brp.length,idempotent:true};
})();`;
const result=new Function('localStorage','document','structuredClone',js+'\n'+probe)({getItem:()=>null},{getElementById:()=>null},globalThis.structuredClone);console.log(JSON.stringify(result,null,2));

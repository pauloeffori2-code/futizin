// Generate a genuinely standalone HTML file from the game's own normalization logic.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const input=process.argv[2]||'world-rows.json', target=process.argv[3]||'index.html';
const template=process.argv[4]||'src/worldtouch.html';
const html=fs.readFileSync(template,'utf8');
const start='// WT_EMBEDDED_DATA_START',end='// WT_EMBEDDED_DATA_END';
assert.equal(html.split(start).length,2);assert.equal(html.split(end).length,2);
const clean=html.slice(0,html.indexOf(start)+start.length)+'\n'+html.slice(html.indexOf(end));
const code=clean.slice(clean.indexOf('<script>')+8,clean.lastIndexOf('</script>')).replace(/bootWorld\(\);\s*$/,'');
const context=vm.createContext({console,structuredClone,localStorage:{getItem(){return null}},setTimeout,clearTimeout,setInterval,clearInterval});
vm.runInContext(code,context,{filename:'index.html'});
const run=expr=>vm.runInContext(expr,context);
const rows=JSON.parse(fs.readFileSync(input,'utf8'));context.__wtInput=rows;
const data=run('buildWorld(__wtInput.squads,__wtInput.clubs,__wtInput.birth,__wtInput.manifest,BASE_SEED)');
assert.ok(data.clubs.length>20,'No additional playable clubs; existing HTML left intact');
assert.ok(new Set(data.clubs.map(c=>c.country+'|'+c.league)).size>1,'No additional playable league');
const counts=new Map();for(const p of data.players){assert.ok(p.realStats);let r=counts.get(p.clubId)||[];r.push(p);counts.set(p.clubId,r);}
assert.equal(new Set(data.players.map(p=>p.id)).size,data.players.length);
assert.equal(new Set(data.clubs.map(c=>c.id)).size,data.clubs.length);
for(const c of data.clubs){const r=counts.get(c.id)||[];assert.ok(r.some(p=>p.pos==='GOL')&&r.filter(p=>p.pos!=='GOL').length>=10,c.name+' cannot field a team');}
context.__wtBuilt=data;run('base=validBase(__wtBuilt)');
const serial=JSON.stringify(data).replace(/</g,'\\u003c').replace(/\u2028/g,'\\u2028').replace(/\u2029/g,'\\u2029');
const output=clean.replace(start+'\n'+end,()=>start+'\nbase='+serial+';\n'+end);
assert.ok(output!==clean);new vm.Script(output.slice(output.indexOf('<script>')+8,output.lastIndexOf('</script>')));
fs.writeFileSync(target,output);
fs.mkdirSync('data',{recursive:true});
fs.writeFileSync('data/worldtouch-base.json',JSON.stringify(data));
const report={release:data.release,source:data.source,clubs:data.clubs.length,players:data.players.length,leagues:new Set(data.clubs.map(c=>c.country+'|'+c.league)).size,coverage:data.coverage,catalogued:data.catalog.length};
fs.writeFileSync('data/coverage.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report,null,2));

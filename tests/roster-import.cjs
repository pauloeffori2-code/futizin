// Local import regression. Fixtures are synthetic test records only; never persisted.
const fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const js=html.split('<script>')[1].split('</script>')[0].replace(/bootWorld\(\);\s*$/,'');
const probe=String.raw`
return (()=>{base=f3seed(base);let b=base,c=b.clubs.find(c=>c.league==='Brasileirão Série D'),d=b.clubs.find(x=>x.league===c.league&&x.id!==c.id);
let wc=b.players.filter(p=>p.id.startsWith('wc26:'));if(wc.length!==496||f3seed(b).players.length!==b.players.length||wc.some(p=>!p.realStats.Nascimento||!p.nationalTeam||p.generated))throw Error('historical seed');
let row={source_id:'test:001',club_id:c.id,name:'Teste fixture CSV 001',position:'GOL',birth_date:'2001-02-03',source:'Fixture de teste',source_date:'2026-12-01',qid:'Q999999999',fm_id:'999999999'};
let p=db5stage(b,[row]);if(p.inserted!==1||p.next.players.length!==b.players.length+1)throw Error('insert');let moved=db5stage(p.next,[{...row,club_id:d.id}]);if(moved.moves!==1||moved.updated!==1)throw Error('move');let bad=0;for(let a of [[row,row],[{...row,club_id:'invalid'}],[{...row,birth_date:'2001-02-31'}],[{...row,position:'?'}],[{...row,source_date:'2099-01-01'}]])try{db5stage(b,a)}catch(e){bad++}if(bad!==5)throw Error('validation');
let hom=db5stage(p.next,[{...row,source_id:'test:002',birth_date:'2002-02-03',qid:'Q999999998',fm_id:'999999998'}]);if(hom.inserted!==1)throw Error('homonym');base=p.next;if(fm5links('player').get('999999999')!=='local-roster:test:001')throw Error('FM crosswalk');if(fm5links('player','999999999 - '+base.players[0].name).has('999999999'))throw Error('FM conflict');let csv='\uFEFF"source_id","club_id"\r\n"test:001","club-1"';if(f4csv(csv.replace(/^\uFEFF/,'')).at(0).source_id!=='test:001')throw Error('CSV BOM');
return {historical:wc.length,insert:1,move:1,rejected:bad,homonym:true,fm:true,bom:true}})();
`;
const result=new Function('localStorage','document','structuredClone','clearInterval','setInterval',js+'\n'+probe)({getItem:()=>null,setItem:()=>{},removeItem:()=>{}},{getElementById:()=>null},globalThis.structuredClone,()=>{},()=>0);
console.log(JSON.stringify(result,null,2));

/* Coverage is measured from loaded records, not from importer targets. */
function wtCoverage(){
 const clubs=S.clubs, ps=S.players, keys=new Map();
 for(const c of clubs){const k=c.country+'|'+c.league;(keys.get(k)||keys.set(k,[]).get(k)).push(c.id)}
 const targets=[...Object.values(TARGETS).map(x=>[x[0],x[1]]),['Brasil','Brasileirão Série B'],['Brasil','Brasileirão Série C'],['Brasil','Brasileirão Série D']];
 const normal=(country,league)=>plain(country)+'|'+plain(league);
 const known=new Set([...keys.keys()].map(k=>{let [c,l]=k.split('|');return normal(c,l)}));
 const missing=targets.filter(([c,l])=>!known.has(normal(c,l)));
 return heading('Dados','Cobertura mundial','Identidades reais, atletas artificiais e ligas disponíveis são contabilizados separadamente.')+
 '<div class="grid">'+stat('Clubes carregados',clubs.length)+stat('Ligas carregadas',keys.size)+stat('Registros reais de clubes',ps.filter(p=>!p.generated).length)+stat('Newgens ativos',ps.filter(p=>p.generated&&!p.retired).length)+stat('Seleções na base',S.nations6?.dataset?.length||0)+'</div>'+
 '<div class="notice spaced">Nenhuma fonte universal autorizada foi integrada. Ligas listadas como pendentes não são jogáveis apenas por estarem no catálogo. Dados de seleções podem se sobrepor aos de clubes; não são somados como pessoas únicas.</div>'+
 '<div class="card spaced"><h2>Cobertura por liga carregada</h2>'+w7Table([...keys].map(([k,ids])=>{let athletes=ps.filter(p=>ids.includes(p.clubId));return [esc(k.replace('|',' · ')),ids.length,athletes.filter(p=>!p.generated).length,athletes.filter(p=>p.generated&&!p.retired).length,'Parcial / sem certificação de elenco completo']}),['Competição','Clubes','Registros reais','Newgens ativos','Cobertura'])+'</div>'+
 '<div class="card spaced"><h2>Fila prioritária de expansão</h2>'+w7Table(missing.map(([c,l])=>[esc(c),esc(l),'Pendente de importação e validação']),['País','Liga','Estado'])+'<p>Esta fila não representa todas as competições do planeta.</p></div>';
}
WT8_PAGES.coverage9=wtCoverage;navs.push(['coverage9','◎ Cobertura mundial']);

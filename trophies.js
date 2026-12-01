const WT_TROPHY_ASSETS=[
  {
    "name": "Premier League",
    "aliases": [
      "Premier League"
    ],
    "model": "b2f0d28025084df086cf40b2295a7432",
    "artist": "feisalkassim",
    "source": "https://sketchfab.com/3d-models/epl-cup-b2f0d28025084df086cf40b2295a7432",
    "license": "CC BY",
    "photo": "https://upload.wikimedia.org/wikipedia/commons/7/71/England_Premier_League_Champion%27sTrophy.JPG",
    "photoSource": "https://commons.wikimedia.org/wiki/File:England_Premier_League_Champion%27sTrophy.JPG",
    "photoCredit": "Mclarensenna · domínio público"
  },
  {
    "name": "Brasileirão Série A",
    "aliases": [
      "Brasileirão",
      "Brasileirão Série A",
      "Serie A Brasil"
    ],
    "model": "5a2955df0be44360ae93c4c015f3b4f5",
    "artist": "Gavinho.yuri",
    "source": "https://sketchfab.com/3d-models/trofeu-brasileirao-5a2955df0be44360ae93c4c015f3b4f5",
    "license": "CC BY"
  },
  {
    "name": "CONMEBOL Libertadores",
    "aliases": [
      "CONMEBOL Libertadores",
      "Copa Libertadores",
      "Libertadores"
    ],
    "model": "c16ee94f64f94df497ddb073b8c1bafa",
    "artist": "anDDDres",
    "source": "https://sketchfab.com/3d-models/copa-libertadores-c16ee94f64f94df497ddb073b8c1bafa",
    "license": "CC BY",
    "note": "Placas históricas até 2017."
  },
  {
    "name": "Copa do Mundo FIFA",
    "aliases": [
      "Copa do Mundo FIFA",
      "Copa do Mundo",
      "FIFA World Cup"
    ],
    "model": "8a7abb3c91644e5da66546e7ec552f22",
    "artist": "prabinpandey631",
    "source": "https://sketchfab.com/3d-models/fifa-trophy-8a7abb3c91644e5da66546e7ec552f22",
    "license": "CC BY",
    "photo": "https://upload.wikimedia.org/wikipedia/commons/c/ce/FIFA_World_Cup_Trophy_photo_by_Djuradj_Vujcic.jpg",
    "photoSource": "https://commons.wikimedia.org/wiki/File:FIFA_World_Cup_Trophy_photo_by_Djuradj_Vujcic.jpg",
    "photoCredit": "Djuradj Vujcic · CC BY 2.0",
    "photoLicense": "https://creativecommons.org/licenses/by/2.0/"
  },
  {
    "name": "FA Cup",
    "aliases": [
      "FA Cup"
    ],
    "photo": "https://upload.wikimedia.org/wikipedia/commons/d/d2/FA_Cup_trophy_displayed_in_Liverpool_museum.jpg",
    "photoSource": "https://commons.wikimedia.org/wiki/File:FA_Cup_trophy_displayed_in_Liverpool_museum.jpg",
    "photoCredit": "FYI2023 · CC0 1.0",
    "photoLicense": "https://creativecommons.org/publicdomain/zero/1.0/"
  }
];
function installTrophies(assets){
 const lookup=name=>assets.find(a=>a.aliases.some(x=>plain(x)===plain(name)));
 function media(a){if(!a)return '<p class="muted">Modelo/fotografia desta competição ainda não cadastrado.</p>';return (a.photo?`<img class="wt-trophy-photo" src="${esc(a.photo)}" alt="Fotografia do troféu ${esc(a.name)}" loading="lazy" referrerpolicy="no-referrer"><p class="small muted"><a href="${esc(a.photoSource)}" target="_blank" rel="noopener noreferrer">${esc(a.photoCredit)}</a>${a.photoLicense?` · <a href="${esc(a.photoLicense)}" target="_blank" rel="noopener noreferrer">Licença</a>`:''}</p>`:'')+(a.model?`<button class="primary" data-trophy="${assets.indexOf(a)}" onclick="wtTrophy3D(this)">Explorar modelo 3D</button><div class="wt-3d-host"></div><p class="small muted"><a href="${esc(a.source)}" target="_blank" rel="noopener noreferrer">${esc(a.artist)} · Sketchfab · ${esc(a.license)}</a> · modelo de terceiro baseado na taça real (não scan oficial). ${esc(a.note||'')}</p>`:'<p class="small muted">Fotografia real; modelo 3D ainda indisponível.</p>')}
 window.wtTrophy3D=b=>{let a=assets[Number(b.dataset.trophy)];if(!a?.model)return;let host=b.nextElementSibling;if(host.querySelector('iframe')){host.replaceChildren();b.textContent='Explorar modelo 3D';return}let f=document.createElement('iframe');f.src='https://sketchfab.com/models/'+a.model+'/embed?autostart=1';f.title='Modelo 3D: '+a.name;f.allow='fullscreen; xr-spatial-tracking';f.allowFullscreen=true;f.referrerPolicy='no-referrer';f.loading='lazy';host.append(f);b.textContent='Fechar modelo 3D'};
 function view(){let entries=(S.world5?.archive||[]).filter(x=>x.winner===S.clubId).slice().reverse();return heading('Conquistas','Sala de troféus','Fotografias e modelos de terceiros baseados nos troféus reais; competições sem asset são sinalizadas.')+`<div class="card"><h2>Títulos de ${esc(team().name)}</h2><div class="wt-trophy-grid">${entries.map((x,i)=>`<article class="card"><p class="eyebrow">${x.season}</p><h3>${esc(x.name)}</h3><button data-i="${i}" onclick="wtTrophyReplay(Number(this.dataset.i))">Rever celebração</button></article>`).join('')||'<p>Nenhum título conquistado nesta carreira.</p>'}</div></div><div class="card spaced"><h2>Galeria de competições</h2><div class="wt-trophy-grid">${assets.map(a=>`<article class="card"><h3>${esc(a.name)}</h3>${media(a)}</article>`).join('')}</div></div>`}
 function ceremony(x,preview=false){if(typeof document==='undefined'||!document.body)return;let d=document.getElementById('wt-victory');if(!d){d=document.createElement('dialog');d.id='wt-victory';document.body.append(d);d.addEventListener('close',()=>d.replaceChildren())}if(d.open)return;const a=lookup(x.name),particles=Array.from({length:64},(_,i)=>`<i style="--x:${i*53%100}%;--d:${(i*37%21)/10}s;--r:${i*61%360}deg;--c:${['#ffe28b','#fff','#c4f65a'][i%3]}"></i>`).join('');
 d.innerHTML=`<div class="wt-victory-particles" aria-hidden="true">${particles}</div><div class="wt-victory-content"><p class="eyebrow">${preview?'REPLAY / DEMONSTRAÇÃO':'CONQUISTA REGISTRADA'} · ${esc(x.season)}</p><h1>CAMPEÃO!</h1><h2>${esc(x.name)}</h2><p>${esc(x.club)}</p><div class="wt-victory-trophy">${media(a)}</div><div class="flex" style="justify-content:center"><button class="primary" onclick="document.getElementById('wt-victory').close()">Continuar carreira</button></div></div>`;d.showModal()}
 function wonLeague(s){if(!s||s.match||!s.world5||s.round<s.world5.leagueWeeks)return null;let c=team(),list=standings(c.country,c.league);if(list[0]?.id!==s.clubId)return null;let planned=(s.groups[c.country+'|'+c.league]||[]).flat().filter(f=>f.includes(c.id)).length;if(!planned||s.table[c.id]?.p<planned)return null;return {season:s.season,name:c.league,club:c.name,winner:c.id}}
 function record(x){if(!x)return false;const w=S.trophies9??={shown:{}};let key=x.season+'|'+x.name+'|'+x.winner;if(w.shown[key])return false;w.shown[key]=true;save();return true}
 function check(){let x=wonLeague(S);if(record(x))ceremony(x);return x}
 const oldFinish=finish;finish=function(){oldFinish();check()};
 const oldBye=bye;bye=function(){oldBye();check()};
 const oldNext=nextSeason;nextSeason=function(){let x=wonLeague(S),fresh=record(x),year=S?.season;oldNext();if(fresh&&S?.season!==year)ceremony(x)};
 window.wtTrophyReplay=i=>{let x=(S.world5?.archive||[]).filter(x=>x.winner===S.clubId).slice().reverse()[i];if(x)ceremony(x,true)};
 window.wtTrophyDemo=()=>ceremony({season:S?.season||2026,name:'Premier League',club:'Demonstração — nenhum título concedido'},true);
 WT8_PAGES.trophies9=()=>view()+`<div class="card spaced"><button onclick="wtTrophyDemo()">Prévia da cerimônia da liga (sem conceder título)</button></div>`;
 navs.splice(5,0,['trophies9','♜ Sala de troféus']);
 return {lookup,wonLeague,record,check};
}
const wtTrophies=installTrophies(WT_TROPHY_ASSETS);

// Large-world saves remain private in the existing slot; legacy raw saves remain readable.
async function wtPackSave(snapshot){
 const raw=JSON.stringify(snapshot);
 if(new Blob([raw]).size>128000000)throw Error('Carreira excede o limite local de exportação em nuvem.');
 if(typeof CompressionStream==='undefined'){if(new Blob([raw]).size>9000000)throw Error('Navegador sem compactação de saves grandes. Exporte localmente.');return snapshot}
 const compressed=new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer());
 let str='';for(let i=0;i<compressed.length;i+=16384)str+=String.fromCharCode(...compressed.subarray(i,i+16384));
 const packed={codec:'wt-gzip-base64-v1',data:btoa(str)};
 if(new Blob([JSON.stringify(packed)]).size>9000000)throw Error('Save compactado maior que o limite de nuvem. Exporte localmente.');
 return packed;
}
async function wtUnpackSave(packed){
 if(!packed||packed.codec!=='wt-gzip-base64-v1')return packed;
 if(typeof packed.data!=='string'||packed.data.length>9000000||typeof DecompressionStream==='undefined')throw Error('Save compactado incompatível com o navegador.');
 const bytes=Uint8Array.from(atob(packed.data),c=>c.charCodeAt(0));
 const reader=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip')).getReader(),decoder=new TextDecoder('utf-8',{fatal:true});let size=0,parts=[];
 try{while(true){let {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>128000000)throw Error('Save descompactado acima do limite.');parts.push(decoder.decode(value,{stream:true}));}parts.push(decoder.decode());return JSON.parse(parts.join(''))}catch(e){await reader.cancel().catch(()=>{});throw e}finally{reader.releaseLock()}
}
/* WORLDTOUCH cloud preview; no persistent tokens. */
function mountCloudUI(client){
 const shell=document.createElement('div');shell.id='wt-cloud-shell';
 shell.innerHTML=`<style>
 #wt-cloud-launch{position:fixed;bottom:14px;left:14px;z-index:24;border:1px solid #4d765e;border-radius:12px;background:#122d25;color:#d2fb83;box-shadow:0 6px 20px #0006;font-weight:800;padding:10px 15px}
 #wt-cloud-dialog{max-width:min(600px,94vw);width:600px;padding:20px;max-height:85dvh;overflow:auto}
 #wt-cloud-dialog h2{margin-bottom:8px}#wt-cloud-dialog input,#wt-cloud-dialog select{width:100%;min-width:0}
 #wt-cloud-dialog .wt-cloud-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}
 #wt-cloud-dialog .wt-cloud-status{white-space:pre-wrap;overflow-wrap:anywhere;margin-top:12px;min-height:1.6em}
 #wt-cloud-dialog .wt-cloud-head{display:flex;justify-content:space-between;align-items:start;gap:10px}
 #wt-cloud-dialog .wt-cloud-note{color:#aab9ca;font-size:12px;line-height:1.6}
 @media(max-width:640px){#wt-cloud-launch{bottom:8px;left:8px;font-size:12px}}
 </style><button id="wt-cloud-launch" type="button">☁ Conta e nuvem</button>
 <dialog id="wt-cloud-dialog"><div class="wt-cloud-head"><div><div class="eyebrow">WORLDTOUCH CLOUD · 0.9 preview</div><h2>Minha conta e carreiras</h2></div><button id="wt-cloud-close" type="button" aria-label="Fechar">✕</button></div>
 <p class="wt-cloud-note">A carreira local permanece no navegador. A nuvem guarda cópias manuais em até dez slots privados. Entre novamente após recarregar a página.</p>
 <form id="wt-cloud-auth" class="card spaced"><label for="wt-cloud-email">E-mail</label><input id="wt-cloud-email" type="email" required autocomplete="email" maxlength="254"><label for="wt-cloud-pass">Senha (cadastro: mínimo de 8 caracteres)</label><input id="wt-cloud-pass" type="password" required autocomplete="current-password" maxlength="128"><div class="wt-cloud-actions"><button class="primary" type="submit">Entrar</button><button id="wt-cloud-signup" type="button">Criar conta</button></div><p class="wt-cloud-note">Se for solicitado, confirme seu e-mail antes de entrar. Não use a senha de outras contas.</p></form>
 <section id="wt-cloud-account" class="card spaced" hidden><div class="flex between"><strong id="wt-cloud-identity"></strong><button id="wt-cloud-logout" type="button">Sair</button></div><label for="wt-cloud-slot">Slot de carreira</label><select id="wt-cloud-slot"></select><p id="wt-cloud-selected" class="wt-cloud-note"></p><div class="wt-cloud-actions"><button id="wt-cloud-save" class="primary" type="button">Salvar carreira atual</button><button id="wt-cloud-load" type="button">Restaurar carreira</button><button id="wt-cloud-refresh" type="button">Atualizar slots</button></div></section>
 <div id="wt-cloud-status" class="wt-cloud-status" role="status" aria-live="polite"></div></dialog>`;
 document.body.append(shell);
 const get=id=>document.getElementById('wt-cloud-'+id), dialog=get('dialog');let rows=[],busy=false;
 function status(t){get('status').textContent=t}
 function paint(){
  const identity=client.identity(), select=get('slot'), slot=Number(select.value)||1;
  get('auth').hidden=!!identity;get('account').hidden=!identity;
  get('identity').textContent=identity?.email||'Conta conectada';
  select.replaceChildren();for(let i=1;i<=10;i++){const row=rows.find(x=>Number(x.slot)===i),opt=document.createElement('option');opt.value=String(i);opt.textContent=String(i).padStart(2,'0')+' · '+(row?row.title+' · rev. '+row.revision:'Vazio');select.append(opt)}
  select.value=String(slot);const row=rows.find(x=>Number(x.slot)===slot);
  get('selected').textContent=row?.updated_at?'Atualizado em '+new Date(row.updated_at).toLocaleString('pt-BR'):'Selecione um slot para salvar.';
  for(const e of dialog.querySelectorAll('button,input,select'))e.disabled=busy;
  get('close').disabled=false;
  get('save').disabled=busy||!identity||!S||!!S.match;
  get('load').disabled=busy||!identity||!row||!!S?.match;
 }
 async function refresh(){rows=await client.list()}
 async function run(fn){if(busy)return;busy=true;paint();status('Processando…');try{await fn()}catch(e){status('Não concluído: '+(e?.message||'Erro inesperado.'));if(!client.identity())rows=[]}finally{busy=false;paint()}}
 function open(){if(!dialog.open)dialog.showModal();paint();if(client.identity())run(async()=>{await refresh();status('Slots atualizados.')});else status('Entre ou crie sua conta para acessar a nuvem.')}
 get('launch').onclick=open;get('close').onclick=()=>dialog.close();get('slot').onchange=paint;
 get('auth').onsubmit=e=>{e.preventDefault();const email=get('email').value.trim(),pass=get('pass').value;get('pass').value='';run(async()=>{rows=[];await client.login(email,pass);await refresh();status('Conta conectada. Escolha um slot.')})};
 get('signup').onclick=()=>{if(!get('auth').reportValidity())return;const email=get('email').value.trim(),pass=get('pass').value;if(pass.length<8){status('Escolha uma senha com pelo menos 8 caracteres.');return}get('pass').value='';run(async()=>{rows=[];const account=await client.signup(email,pass,'https://worldtouch.vercel.app/');if(account){await refresh();status('Conta conectada.')}else status('Cadastro solicitado. Confira seu e-mail e confirme a conta, se necessário; depois volte e entre.')})};
 get('logout').onclick=()=>run(async()=>{rows=[];try{await client.logout();status('Sessão encerrada.')}catch{status('Sessão encerrada neste dispositivo; não foi possível revogar a sessão remota.') }});
 get('refresh').onclick=()=>run(async()=>{await refresh();status('Slots atualizados.')});
 get('save').onclick=()=>{if(!S||S.match){status('Finalize a partida ou inicie uma carreira primeiro.');return}const slot=Number(get('slot').value),row=rows.find(x=>Number(x.slot)===slot);if(row&&!confirm('Substituir o save do slot '+slot+' (revisão '+row.revision+')? A carreira local não será apagada.'))return;run(async()=>{const q=wt8Integrity(S);if(q.errors.length)throw Error('Carreira com erros de integridade: '+q.errors.slice(0,3).join('; '));const snapshot=structuredClone(S);const packed=await wtPackSave(snapshot);const title=(team().name+' · '+snapshot.season).slice(0,100);const result=await client.save(slot,title,packed,row?Number(row.revision):null);rows=rows.filter(x=>Number(x.slot)!==slot).concat(result);status('Salvo na nuvem · slot '+slot+' · revisão '+result.revision+'.')})};
 get('load').onclick=()=>{if(S?.match){status('Finalize a partida antes de restaurar.');return}const slot=Number(get('slot').value);if(S&&!confirm('Restaurar este slot substituirá a carreira aberta. Uma cópia local será exportada primeiro. Continuar?'))return;run(async()=>{const row=await client.load(slot);const x=await wtUnpackSave(row.payload);if(!x||x.version!==1||x.realOnly!==true||!x.groups||!Array.isArray(x.history)||!Object.hasOwn(formations,x.formation)||wt8Integrity(x).errors.length)throw Error('Save incompatível ou inválido.');const old=S;if(old)download('worldtouch-backup-before-cloud.json',old);await restore(new Blob([JSON.stringify(x)],{type:'application/json'}));if(S===old)throw Error('Não foi possível restaurar; carreira atual preservada.');status('Carreira restaurada do slot '+slot+'.');dialog.close()})};
 if(location.hash.includes('access_token=')||location.hash.includes('error_description=')){history.replaceState(null,'',location.pathname+location.search);status('Se confirmou seu e-mail, entre na sua conta.');}
 paint();
 return {open};
}
const wtCloud=mountCloudUI(createCloudClient("https://szkjqbijokknsqfagklk.supabase.co","sb_publishable_I2iJ-PSTFl9s7cd_XWDuAQ_jkxaXki8"));
wt8Server=async function(){wtCloud.open()};

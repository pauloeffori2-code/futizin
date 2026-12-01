/* WORLDTOUCH cloud client: browser session in memory only. */
function createCloudClient(base,key,fetcher=globalThis.fetch,clock=Date.now){
 let session=null;
 const root=base.replace(/\/$/,'');
 async function request(path,{method='GET',body,token,prefer}={}){
  const headers={apikey:key,Accept:'application/json'};
  if(body!==undefined)headers['Content-Type']='application/json';
  if(token)headers.Authorization='Bearer '+token;
  if(prefer)headers.Prefer=prefer;
  const res=await fetcher(root+path,{method,headers,body:body===undefined?undefined:JSON.stringify(body),cache:'no-store',credentials:'omit'});
  let data=null;const raw=await res.text();if(raw){try{data=JSON.parse(raw)}catch{throw Error('Resposta inesperada do servidor.');}}
  if(!res.ok){const e=Error(res.status===409?'Este slot foi alterado em outro dispositivo. Atualize a lista.':(data?.msg||data?.message||data?.error_description||data?.error||'Falha de comunicação ('+res.status+').'));e.status=res.status;throw e}
  return data;
 }
 function accept(d){if(!d?.access_token||!d?.user?.id||!d?.refresh_token)throw Error('Sessão inválida. Entre novamente.');session={access:d.access_token,refresh:d.refresh_token,id:d.user.id,email:d.user.email||'',expires:clock()+Math.max(0,Number(d.expires_in)||3600)*1000};return identity()}
 function identity(){return session?{id:session.id,email:session.email}:null}
 async function login(email,password){session=null;return accept(await request('/auth/v1/token?grant_type=password',{method:'POST',body:{email,password}}))}
 async function signup(email,password,redirect){session=null;let d=await request('/auth/v1/signup?redirect_to='+encodeURIComponent(redirect),{method:'POST',body:{email,password}});return d?.access_token?accept(d):null}
 async function auth(){if(!session)throw Error('Entre na sua conta primeiro.');if(session.expires<=clock()+30000){let old=session;try{let d=await request('/auth/v1/token?grant_type=refresh_token',{method:'POST',body:{refresh_token:old.refresh}});if(d?.user?.id!==old.id)throw Error('Identidade da sessão alterada.');accept(d)}catch(e){session=null;throw Error('Sessão expirada. Entre novamente.')}}return session}
 async function logout(){let old=session;session=null;if(old)await request('/auth/v1/logout?scope=local',{method:'POST',token:old.access})}
 const slotCheck=n=>{if(!Number.isInteger(n)||n<1||n>10)throw Error('Slot inválido.');return n};
 const filter=(u,n)=>'user_id=eq.'+encodeURIComponent(u.id)+'&slot=eq.'+slotCheck(n);
 async function list(){let u=await auth();return await request('/rest/v1/wt_career_saves?select=slot,title,revision,updated_at&user_id=eq.'+encodeURIComponent(u.id)+'&order=slot.asc',{token:u.access})||[]}
 async function load(slot){let u=await auth();let rows=await request('/rest/v1/wt_career_saves?select=slot,title,revision,payload&'+filter(u,slot),{token:u.access});if(!rows?.length)throw Error('Slot vazio ou indisponível.');return rows[0]}
 async function save(slot,title,payload,expected){let u=await auth();slotCheck(slot);if(expected!==null&&(!Number.isSafeInteger(expected)||expected<1))throw Error('Revisão inválida.');if(typeof title!=='string'||title.length<1||title.length>100)throw Error('Título inválido.');if(!payload||typeof payload!=='object'||Array.isArray(payload))throw Error('Carreira inválida.');let data={title,payload},params='select=slot,title,revision,updated_at';let rows=expected===null?await request('/rest/v1/wt_career_saves?'+params,{method:'POST',token:u.access,prefer:'return=representation',body:{...data,user_id:u.id,slot}}):await request('/rest/v1/wt_career_saves?'+filter(u,slot)+'&revision=eq.'+expected+'&'+params,{method:'PATCH',token:u.access,prefer:'return=representation',body:data});if(!Array.isArray(rows)||rows.length!==1)throw Error('Conflito de revisão. Atualize a lista antes de salvar.');return rows[0]}
 return {identity,login,signup,logout,list,load,save};
}
if(typeof module!=="undefined")module.exports={createCloudClient};

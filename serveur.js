/* =========================================================
   serveur.js — serveurs SSE+ (étapes 1 à 3 : régulation, lignes locales, demandes de ligne, serveurs publics)
   Chargé à la demande par index.html (bouton « Serveurs »).
   Connexion Discord · création · code · coupure · membres
   ========================================================= */
(()=>{
if(window.SRV)return;
const CLIENT_ID="1575157600050216970";
const DK="reg_discord_v1",CK="reg_sv_cur",SK="reg_dc_st";
const DURS=[[30,"30 minutes"],[60,"1 heure"],[180,"3 heures"],[720,"12 heures"],[1440,"24 heures"],[0,"Jusqu’à ma réactivation"]];
const COLS=["#9a0e54","#003da4","#008080","#00643c","#c21727","#425ba2","#6e3fb5","#b35f00"];
const CH="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

let D=ls.get(DK);            /* profil Discord {id,name,avatar,exp} */
let CUR=null;                /* serveur courant {id,d} */
let TM=null,HB=null,myIh=null,LB={mine:null,pub:[]},LT=null,lastHtml="";

/* ---------- utilitaires ---------- */
const $q=(s,r=document)=>r.querySelector(s);
const put=async(m,p,b)=>{const r=await jsend(m,p,b);if(!r.ok)throw new Error(r.status);return r};
const clean=x=>String(x||"").replace(/[<>&"`]/g,"").replace(/\s+/g," ").trim().slice(0,20);
const fdt=t=>new Date(t+GAME_OFFSET).toLocaleString("fr-FR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"});
const dn=()=>(typeof acct!=="undefined"&&acct&&acct.pseudo)||(D&&D.name)||"Joueur";
const dOK=()=>!!(D&&D.id&&D.exp>Date.now());
const closedNow=m=>!!m&&m.off===1&&(m.until===0||m.until>rn());
const roleOf=(d,id)=>d.meta.owner===id?2:((d.members||{})[id]||{}).r===1?1:0;
const RN=["Membre","Régulateur","Créateur"];
const isOn=m=>m&&m.t&&rn()-m.t<90000;
const gen=()=>"SSE-"+[0,1,2].map(()=>Array.from({length:4},()=>CH[Math.floor(Math.random()*CH.length)]).join("")).join("-");
const I={
  discord:'<rect x="3" y="8" width="18" height="9" rx="4"/><path d="M8 11v3M6.5 12.5h3M16 12h.01M18 13.5h.01"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  enter:'<path d="M14 4h5v16h-5M9 8l4 4-4 4M13 12H4"/>',
  exit:'<path d="M10 4H5v16h5M15 8l4 4-4 4M19 12H9"/>',
  trash:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  power:'<path d="M12 3v9"/><path d="M6.3 6.300a8 8 0 1 0 11.4 0"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  copy:'<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h8"/>',
  shield:'<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/>',
  stop:'<circle cx="12" cy="12" r="9"/><path d="M5.6 5.600l12.8 12.8"/>',
  edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',
  undo:'<path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>',
  check:'<path d="m5 12.5 4.5 4.500L19 7.5"/>'
};
Object.assign(I,{book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M9 8h6"/>',route:'<circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.5"/>',key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3"/>',bus:'<rect x="4" y="3" width="16" height="14" rx="3"/><path d="M4 11h16M8 21v-4M16 21v-4M8 14h.01M16 14h.01"/>'});
const ico=(n,s=18)=>n==="discord"&&typeof dcLogoImg==="function"?dcLogoImg(s):`<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]||""}</svg>`;
const av=(u,n)=>`<span class="sv-av">${u?`<img src="${esc(u)}" alt="" referrerpolicy="no-referrer" onerror="this.remove()">`:""}<i>${esc((n||"?")[0].toUpperCase())}</i></span>`;
async function ihash(){
  if(myIh)return myIh;const ip=typeof myIp!=="undefined"&&myIp;if(!ip)return null;
  try{const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode("sse|"+ip));myIh=[...new Uint8Array(b)].slice(0,8).map(x=>x.toString(16).padStart(2,"0")).join("")}catch(_){myIh=ipKey(ip)}
  return myIh;
}

/* ---------- styles ---------- */
const st=document.createElement("style");st.id="sv-css";st.textContent=`
.sv-b{font:inherit;font-weight:700;border:0;border-radius:12px;padding:11px 18px;cursor:pointer;color:#fff;display:inline-flex;align-items:center;justify-content:center;gap:8px;background:var(--blue);box-shadow:none}
.sv-b.sm{padding:8px 13px;font-size:14px;border-radius:10px}.sv-b.lg{padding:14px 24px;font-size:16.5px;border-radius:14px}
.sv-b.red{background:#d6281c}.sv-b.warn{background:#ff8a00;color:#2a1500}.sv-b.ok{background:#0a8a4a}.sv-b.discord{background:#5865f2}
.sv-b.g{background:#fff;color:var(--ink);box-shadow:inset 0 0 0 1px var(--line)}
.sv-b[disabled]{opacity:.4;pointer-events:none}
.sv-b:focus-visible,.sv-f input:focus-visible,.sv-f select:focus-visible{outline:3px solid var(--led);outline-offset:2px}
.sv-c{display:flex;flex-direction:column;gap:14px;margin-bottom:16px}
.sv-c h3{font-size:20px;color:var(--ink);margin:0}.sv-c p{color:var(--muted);line-height:1.4}
.sv-row{display:flex;gap:10px;flex-wrap:wrap}.sv-row>*{flex:0 0 auto}.sv-end{justify-content:flex-end}
.sv-f{display:flex;align-items:center;padding:0 14px;border-radius:14px;background:#fff;box-shadow:inset 0 0 0 1px #c5cde0;flex:1;min-width:180px}
.sv-f:focus-within{box-shadow:inset 0 0 0 2px var(--blue)}
.sv-f input,.sv-f select{flex:1;min-width:0;border:0;outline:0;background:none;font:inherit;color:var(--ink);padding:13px 0}
.sv-code{font-variant-numeric:tabular-nums;font-weight:700;letter-spacing:.12em;color:var(--led);background:#000;padding:8px 14px;border-radius:10px;display:inline-block}
.sv-av{position:relative;flex:none;width:42px;height:42px;border-radius:50%;overflow:hidden;background:var(--blue);color:#fff;display:grid;place-items:center;font-weight:700;font-size:18px}
.sv-av img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.sv-me{display:flex;align-items:center;gap:12px;flex-wrap:wrap}.sv-me b{font-size:20px;flex:1;min-width:120px}
.sv-m{display:flex;align-items:center;gap:12px;flex-wrap:wrap;background:var(--surface-2);box-shadow:inset 0 0 0 1px var(--line);border-radius:14px;padding:10px 12px}
.sv-m .nm{flex:1;min-width:140px;display:flex;flex-direction:column;gap:3px}.sv-m .nm b{font-size:17px;word-break:break-word}
.sv-m .tg{display:flex;gap:6px;flex-wrap:wrap}.sv-m .ac{display:flex;gap:6px;flex-wrap:wrap}
.sv-bd{display:inline-block;padding:2px 10px;border-radius:99px;font-size:12.5px;font-weight:700;background:rgba(18,40,90,.1);color:var(--ink)}
.sv-bd.ok{background:rgba(10,138,74,.14);color:var(--ok)}.sv-bd.ko{background:rgba(214,40,28,.14);color:var(--late)}.sv-bd.wr{background:#f3ead3;color:#5f4a1c}
.sv-st{display:flex;gap:10px;flex-wrap:wrap}.sv-st>div{background:var(--surface-2);box-shadow:inset 0 0 0 1px var(--line);border-radius:14px;padding:10px 16px;min-width:110px}
.sv-st b{display:block;font-size:26px;line-height:1.1;color:var(--ink)}.sv-st small{color:var(--muted)}
.sv-tr{display:flex;align-items:center;justify-content:space-between;gap:12px;font-weight:700;color:var(--ink)}
.sv-sw{position:relative;flex:none;width:58px;height:32px;border-radius:99px;border:0;background:#aab3cc;cursor:pointer;}
.sv-sw:after{content:"";position:absolute;top:4px;left:4px;width:24px;height:24px;border-radius:50%;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.3);}
.sv-sw[aria-checked=true]{background:var(--ok)}.sv-sw[aria-checked=true]:after{transform:translateX(26px)}
.sv-empty{color:var(--muted);font-style:italic}
.sv-dlg{width:min(480px,100%)!important}.sv-dlg .sv-row{justify-content:flex-end}
#svb{position:relative;z-index:29}
.svb{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:8px clamp(14px,4vw,40px);background:var(--tc,#2458c4);color:#fff;font-weight:700;box-shadow:0 2px 10px rgba(0,0,0,.3);animation:in .4s cubic-bezier(.2,.8,.2,1) both}
.svb .d{width:10px;height:10px;border-radius:50%;background:#2fd47b;box-shadow:0 0 0 3px rgba(47,212,123,.3);flex:none}
.svb .r{background:rgba(255,255,255,.22);padding:2px 10px;border-radius:99px;font-size:12.5px}
.svb .sp{flex:1}
.svb button{font:inherit;font-weight:700;border:0;border-radius:10px;padding:6px 12px;cursor:pointer;background:rgba(255,255,255,.2);color:#fff}
`;
document.head.appendChild(st);

/* ---------- dialogue générique ---------- */
function dlg({title,text,fields=[],ok="Valider",danger=false,check}){
  return new Promise(res=>{
    const o=document.createElement("div");o.className="ovl";o.id="sv-dlg";
    o.innerHTML=`<form class="card sv-dlg" novalidate><h2>${esc(title)}</h2>${text?`<p>${esc(text)}</p>`:""}
    ${fields.map(f=>`<label class="sv-f">${f.type==="select"?`<select id="svf-${f.id}" aria-label="${esc(f.label)}">${f.options.map(([v,l])=>`<option value="${esc(v)}"${String(v)===String(f.value)?" selected":""}>${esc(l)}</option>`).join("")}</select>`:`<input id="svf-${f.id}" maxlength="${f.max||40}" placeholder="${esc(f.label)}" value="${esc(f.value||"")}" aria-label="${esc(f.label)}" autocomplete="off">`}</label>`).join("")}
    <p class="rm-err" role="alert"></p><div class="sv-row"><button type="button" class="sv-b g" data-x>${ico("undo",16)}Annuler</button><button type="submit" class="sv-b ${danger?"red":"ok"}">${ico(danger?"trash":"check",16)}${esc(ok)}</button></div></form>`;
    document.body.appendChild(o);
    const close=v=>{o.remove();res(v)},first=o.querySelector("input,select");if(first)setTimeout(()=>first.focus(),50);
    o.querySelector("[data-x]").onclick=()=>close(null);
    o.addEventListener("mousedown",e=>{if(e.target===o)close(null)});
    o.addEventListener("keydown",e=>{if(e.key==="Escape")close(null)});
    o.querySelector("form").onsubmit=e=>{e.preventDefault();const v={};fields.forEach(f=>v[f.id]=o.querySelector("#svf-"+f.id).value.trim());
      const er=check?check(v):"";if(er){o.querySelector(".rm-err").textContent=er;return}close(v)};
  });
}

/* ---------- connexion Discord ---------- */
const redirectUri=()=>location.origin+location.pathname;
function login(){
  if(typeof dcLogin==="function")return dcLogin("srv");
  const s=Math.random().toString(36).slice(2)+Date.now().toString(36);
  try{sessionStorage.setItem(SK,s)}catch(_){}
  location.href="https://discord.com/oauth2/authorize?client_id="+CLIENT_ID+"&response_type=token&scope=identify&redirect_uri="+encodeURIComponent(redirectUri())+"&state="+encodeURIComponent(s);
}
async function oauthReturn(){
  const h=new URLSearchParams(location.hash.slice(1));
  history.replaceState(null,"",location.pathname+location.search);
  if(h.get("error")){toast("Connexion Discord annulée.");return}
  const tok=h.get("access_token");let ok=false;
  try{ok=!!h.get("state")&&h.get("state")===sessionStorage.getItem(SK);sessionStorage.removeItem(SK)}catch(_){}
  if(!tok||!ok){toast("Connexion Discord invalide, réessaie.");return}
  try{
    const r=await fetch("https://discord.com/api/v10/users/@me",{headers:{Authorization:"Bearer "+tok}});if(!r.ok)throw 0;const u=await r.json();
    const img=u.avatar?`https://cdn.discordapp.com/avatars/${u.id}/${u.avatar}.png?size=64`:`https://cdn.discordapp.com/embed/avatars/${Number((BigInt(u.id)>>22n)%6n)}.png`;
    D={id:String(u.id),name:clean(u.global_name||u.username)||"Joueur",avatar:img,exp:Date.now()+(+h.get("expires_in")||604800)*1000};
    ls.set(DK,D);toast("Connecté avec Discord");
  }catch(_){toast("Discord injoignable, réessaie.")}
}

/* ---------- création / accès ---------- */
async function create(name,pub){
  const had=await jget("sv_owner/"+D.id);
  if(had&&await jget(`sv/${had}/meta`))return"Tu as déjà un serveur : un seul par personne.";
  let code,t=0;do{code=gen();t++}while(await jget("sv_codes/"+code)&&t<6);
  const sid="s"+Math.random().toString(36).slice(2,8)+Date.now().toString(36).slice(-4),ih=await ihash(),c=COLS[Math.floor(Math.random()*COLS.length)];
  const meta={name,code,owner:D.id,created:rn(),off:0,until:0,pub:pub?1:0,bn:1,c};
  await put("PUT","sv/"+sid,{meta,members:{[D.id]:{n:dn(),av:D.avatar,r:0,j:rn(),t:rn(),ih:ih||""}}});
  await put("PUT","sv_codes/"+code,{id:sid});await put("PUT","sv_owner/"+D.id,sid);
  if(pub)await put("PUT","sv_pub/"+sid,{n:name,c});
  return{sid};
}
async function joinCode(code){
  code=String(code||"").trim().toUpperCase();
  if(!/^SSE(-[A-Z0-9]{4}){3}$/.test(code))return"Code invalide (format SSE-XXXX-XXXX-XXXX).";
  const c=await jget("sv_codes/"+code);if(!c||!c.id)return"Code inconnu ou serveur supprimé.";
  return joinId(c.id);
}
async function joinId(sid,pubOnly,quiet){
  const d=await jget("sv/"+sid);if(!d||!d.meta)return"Ce serveur n’existe plus.";
  const own=d.meta.owner===D.id,ih=await ihash();
  if(pubOnly&&!d.meta.pub&&!own)return"Ce serveur n’est pas public.";
  if(d.ban&&d.ban[D.id])return"Tu es banni de ce serveur.";
  if(!own&&ih&&d.banip&&d.banip[ih])return"Ton adresse IP est bannie de ce serveur.";
  if(closedNow(d.meta)&&!own)return"Ce serveur est fermé"+(d.meta.until?" jusqu’au "+fdt(d.meta.until):" pour le moment")+".";
  if(CUR&&CUR.id!==sid)await leave(true);
  const mem=(d.members||{})[D.id];
  if(!mem){
    const taken=new Set(Object.values(d.members||{}).map(m=>normS(m.n||"")));let n=dn(),k=2;
    while(taken.has(normS(n)))n=dn().slice(0,16)+" ("+k++ +")";
    await put("PUT",`sv/${sid}/members/${D.id}`,{n,av:D.avatar,r:0,j:rn(),t:rn(),ih:ih||""});
  }else await put("PATCH",`sv/${sid}/members/${D.id}`,{t:rn(),av:D.avatar,ih:ih||""});
  await enter(sid,quiet);return"";
}
async function enter(sid,quiet){
  CUR={id:sid,d:null};ls.set(CK,sid);clearInterval(TM);clearInterval(HB);
  await tick();if(!CUR)return;
  SEENALL=rn();SUB=roleOf(CUR.d,D.id)>=1?"reg":"srv";PCC=[];OKL=null;REQ=[];REQK={};PCCSEEN="";INBOX=[];POPS=[];pubOn=false;lastPubSig="";lastHb=0;
  clearInterval(MT);clearInterval(PB);MT=setInterval(msgPoll,4000);PB=setInterval(pubTick,3000);msgPoll();
  if(driving())pubNow();else jsend("DELETE",`sv/${sid}/live/${D.id}`).catch(()=>{});
  TM=setInterval(tick,5000);
  HB=setInterval(()=>{if(CUR)jsend("PATCH",`sv/${CUR.id}/members/${D.id}`,{t:rn()}).catch(()=>{})},30000);
  if(quiet)bar();else view();
}

/* ---------- synchronisation ---------- */
function drop(msg){
  clearInterval(TM);clearInterval(HB);clearInterval(MT);clearInterval(PB);clearTimeout(pubTm);cancelAsk(true);CUR=null;ls.del(CK);window.SVNOBN=false;lastHtml="";pubOn=false;POPS=[];INBOX=[];SUB="srv";OKL=null;REQ=[];REQK={};LSIG="";
  window.SVLINES={};window.SVROOM=null;try{syncCustom()}catch(_){}   /* retire les lignes locales et sort le conducteur d’une ligne locale */
  const pp=$q("#sv-pops");if(pp)pp.remove();
  const o=$q("#sv-closed");if(o)o.remove();
  try{bnrDraw()}catch(_){}
  bar();if(msg)toast(msg);if(tab==="s")view();
}
async function leave(silent){
  if(!CUR)return;const id=CUR.id,own=CUR.d&&CUR.d.meta.owner===D.id;
  cancelAsk(false);unpub();
  if(!own)try{await jsend("DELETE",`sv/${id}/members/${D.id}`)}catch(_){}
  drop(silent?"":"Tu as quitté le serveur.");
}
async function tick(){
  if(!CUR)return;
  if(!dOK()){return drop("Session Discord expirée : reconnecte-toi.")}
  let d;try{d=await jget("sv/"+CUR.id)}catch(_){return}
  if(!CUR)return;
  if(!d||!d.meta)return drop("Ce serveur a été supprimé.");
  const own=d.meta.owner===D.id,ih=await ihash();
  if(d.ban&&d.ban[D.id])return drop("Tu as été banni du serveur.");
  if(!own&&ih&&d.banip&&d.banip[ih])return drop("Ton adresse IP est bannie de ce serveur.");
  if(!own&&!(d.members&&d.members[D.id]))return drop("Tu as été exclu du serveur.");
  CUR.d=d;syncLines();
  const nb=d.meta.bn===0;if(window.SVNOBN!==nb){window.SVNOBN=nb;try{bnrDraw()}catch(_){}}
  closedOverlay(d,own);bar();
  if(tab==="s"&&!$q("#sv-dlg"))hubDraw();
}
function closedOverlay(d,own){
  let o=$q("#sv-closed");
  if(closedNow(d.meta)&&!own){
    if(!o){o=document.createElement("div");o.className="ovl";o.id="sv-closed";o.style.zIndex=650;document.body.appendChild(o)}
    o.innerHTML=`<div class="card"><h2>Serveur fermé</h2><p>${esc(d.meta.name)} est fermé par son créateur${d.meta.until?` jusqu’au ${fdt(d.meta.until)}`:". Il rouvrira quand il le décidera"}.</p><button class="sv-b g" data-q>${ico("exit",16)}Quitter le serveur</button></div>`;
    o.querySelector("[data-q]").onclick=()=>leave();
  }else if(o)o.remove();
}
function bar(){
  let b=$q("#svb");
  if(!b){b=document.createElement("div");b.id="svb";A.parentNode.insertBefore(b,A)}
  if(!CUR||!CUR.d){b.innerHTML="";return}
  const m=CUR.d.meta,r=roleOf(CUR.d,D.id),cl=closedNow(m);
  b.innerHTML=`<div class="svb" style="--tc:${esc(m.c||"#2458c4")}"><span class="d"></span><b>${esc(m.name)}</b><span class="r">${RN[r]}</span>${cl?`<span class="r" style="background:#ff8a00;color:#2a1500">Fermé</span>`:""}<span class="sp"></span><button data-b="open">${r===2?"Gérer":r===1?"Régulation":"Détails"}</button><button data-b="leave">Quitter</button></div>`;
  b.querySelector('[data-b="open"]').onclick=view;
  b.querySelector('[data-b="leave"]').onclick=()=>leave();
}

/* ---------- vues ---------- */
function view(){
  tab="s";mark();line=null;dir=null;nvHide();setLineTheme(null);A.classList.remove("pop");
  lastHtml="";hubDraw();
  clearInterval(LT);
  if(!CUR){LT=setInterval(()=>{if(tab!=="s"||CUR)return clearInterval(LT);lobbyLoad()},10000);lobbyLoad()}
}
function bind(root,fn){root.querySelectorAll("[data-sv]").forEach(b=>b.onclick=()=>fn(b.dataset.sv,b))}
function hubDraw(){
  if(tab!=="s")return;
  let h,r=0;
  if(!dOK())h=loginHtml();
  else if(CUR&&CUR.d){
    r=roleOf(CUR.d,D.id);if(r<1)SUB="srv";
    h=r>=1&&SUB==="reg"?regHtml(CUR.d):r>=1&&SUB==="pcc"?pccHtml():panelHtml(CUR.d);
  }else{if(!$q("#sv-lobby")){A.innerHTML=lobbyHtml();bindLobby();lobbyFill()}return}
  const pcc=r>=1&&SUB==="pcc";
  if(h===lastHtml){if(pcc)pccDraw();return}
  if(r>=1&&SUB==="reg"&&Date.now()-SCRT<2500&&$q(".rg-sc"))return;   /* ne pas casser un défilement en cours */
  lastHtml=h;
  const sc={};A.querySelectorAll(".rg-sc").forEach(e=>{sc[e.dataset.k]=e.scrollLeft});
  A.innerHTML=h;bind(A,act);
  A.querySelectorAll(".rg-sc").forEach(e=>{const k=e.dataset.k;if(sc[k]!==undefined)e.scrollLeft=sc[k];else if(e.dataset.f)e.scrollLeft=Math.max(0,+e.dataset.f-e.clientWidth/2)});
  if(pcc){const i2=$q("#pcc-in");if(i2)i2.onkeydown=ev=>{if(ev.key==="Enter"){ev.preventDefault();act("pccsend")}};pccDraw()}
}
const loginHtml=()=>`<div class="hero v"><h2>Serveurs</h2><p class="hint">Joue avec tes amis sur un serveur privé : régulation, lignes locales et suivi des conducteurs.</p></div>
<section class="card sv-c v"><h3>Connexion</h3><p>La connexion Discord identifie chaque joueur de façon fiable (un seul serveur par personne, bannissements efficaces). SSE+ ne reçoit que ton identifiant, ton nom et ton avatar.</p>
<div class="sv-row"><button class="sv-b discord lg" data-sv="login">${ico("discord",20)}Se connecter avec Discord</button><button class="sv-b g lg" data-sv="tuto">${ico("book",18)}Tutoriel du serveur privé</button></div></section>`;
const lobbyHtml=()=>`<div id="sv-lobby"><div class="hero v"><h2>Serveurs</h2><p class="hint">Rejoins un serveur avec son code, ou crée le tien.</p></div>
<section class="card sv-c v"><div class="sv-me">${av(D.avatar,D.name)}<b>${esc(D.name)}</b><button class="sv-b g sm" data-sv="logout">${ico("exit",16)}Se déconnecter</button></div></section>
<section class="card sv-c v sv-promo"><div class="sv-pr"><span class="sv-tu-ic">${ico("book",26)}</span><div><h3>Nouveau sur les serveurs ?</h3><p>Le tutoriel te guide de la création du serveur jusqu’au premier conducteur.</p></div><button class="sv-b" data-sv="tuto">Ouvrir le tutoriel</button></div></section>
<section class="card sv-c v"><h3>Rejoindre avec un code</h3><div class="sv-row"><label class="sv-f"><input id="sv-code" maxlength="18" placeholder="SSE-XXXX-XXXX-XXXX" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="Code du serveur"></label><button class="sv-b lg" data-sv="join">${ico("enter",18)}Rejoindre</button></div><p class="rm-err" id="sv-err" role="alert"></p></section>
<section class="card sv-c v" id="sv-mine"></section>
<section class="card sv-c v"><h3>Serveurs publics</h3><div id="sv-pub" class="sv-c" style="margin:0"><span class="sv-empty">Chargement…</span></div></section></div>`;
function bindLobby(){
  const i=$q("#sv-code");
  i.oninput=()=>{let v=i.value.toUpperCase().replace(/[^A-Z0-9]/g,"");if(v.startsWith("SSE"))v=v.slice(3);v=v.slice(0,12);i.value=v?"SSE-"+(v.match(/.{1,4}/g)||[]).join("-"):""};
  i.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();act("join")}};
  bind(A,act);
}
function lobbyFill(){
  const m=$q("#sv-mine"),p=$q("#sv-pub");if(!m||!p)return;
  const mine=LB.mine;
  m.innerHTML=mine?`<h3>Mon serveur</h3><div class="sv-me"><b>${esc(mine.name)}</b>${closedNow(mine)?`<span class="sv-bd wr">Fermé</span>`:`<span class="sv-bd ok">Ouvert</span>`}<span class="sv-bd">${mine.pub?"Public":"Privé"}</span></div>${mine.pub?`<p>Serveur public : pas de code, il apparaît dans la liste ci-dessous.</p>`:`<div class="sv-row"><span class="sv-code">${esc(mine.code)}</span><button class="sv-b g sm" data-sv="copy" data-code="${esc(mine.code)}">${ico("copy",16)}Copier le code</button></div>`}<div class="sv-row"><button class="sv-b lg" data-sv="mine" data-id="${esc(mine.id)}">${ico("enter",18)}Ouvrir mon serveur</button></div>`
    :`<h3>Créer mon serveur</h3><p>Un seul serveur par personne. Il reste ouvert en permanence : toi seul peux le couper (définitivement ou temporairement).</p><div class="sv-row"><button class="sv-b ok lg" data-sv="create">${ico("plus",18)}Créer mon serveur</button></div>`;
  p.innerHTML=LB.pub.length?LB.pub.map(x=>`<div class="sv-m"><span class="sv-av" style="background:${esc(x.c||"#2458c4")}"><i>${esc((x.n||"?")[0].toUpperCase())}</i></span><div class="nm"><b>${esc(x.n)}</b></div><button class="sv-b sm" data-sv="pubjoin" data-id="${esc(x.id)}">${ico("enter",16)}Rejoindre</button></div>`).join(""):`<span class="sv-empty">Aucun serveur public pour le moment.</span>`;
  bind(m,act);bind(p,act);
}
async function lobbyLoad(){
  if(!dOK()||CUR)return;
  try{
    const[ow,pub]=await Promise.all([jget("sv_owner/"+D.id),jget("sv_pub")]);
    let mine=null;if(ow){const m=await jget(`sv/${ow}/meta`);if(m)mine={id:ow,...m}}
    LB.mine=mine;LB.pub=Object.entries(pub||{}).filter(([,x])=>x&&x.n).map(([id,x])=>({id,...x}));
  }catch(_){}
  if(tab==="s"&&!CUR)lobbyFill();
}
function panelHtml(d){
  const m=d.meta,own=m.owner===D.id,r=roleOf(d,D.id),mem=Object.entries(d.members||{}),cl=closedNow(m);
  const on=mem.filter(([,x])=>isOn(x)).length;
  const rows=mem.sort((a,b)=>roleOf(d,b[0])-roleOf(d,a[0])||(isOn(b[1])?1:0)-(isOn(a[1])?1:0)||String(a[1].n).localeCompare(String(b[1].n)))
    .map(([id,x])=>{const ro=roleOf(d,id);
      return`<div class="sv-m">${av(x.av,x.n)}<div class="nm"><b>${esc(x.n||"?")}</b><div class="tg"><span class="sv-bd${ro?" wr":""}">${RN[ro]}</span>${isOn(x)?`<span class="sv-bd ok">En ligne</span>`:""}${id===D.id?`<span class="sv-bd">Toi</span>`:""}</div></div>
      ${own&&id!==D.id?`<div class="ac"><button class="sv-b ${ro?"warn":"g"} sm" data-sv="reg" data-u="${esc(id)}" data-v="${ro?0:1}">${ico("shield",16)}${ro?"Retirer rég.":"Régulateur"}</button><button class="sv-b g sm" data-sv="ren" data-u="${esc(id)}">${ico("edit",16)}Renommer</button><button class="sv-b warn sm" data-sv="kick" data-u="${esc(id)}">${ico("exit",16)}Exclure</button><button class="sv-b red sm" data-sv="ban" data-u="${esc(id)}">${ico("stop",16)}Bannir</button><button class="sv-b red sm" data-sv="banip" data-u="${esc(id)}"${x.ih?"":" disabled"}>${ico("shield",16)}Bannir l’IP</button></div>`:""}</div>`}).join("");
  const bans=[...Object.entries(d.ban||{}).map(([k,v])=>["ban",k,v]),...Object.entries(d.banip||{}).map(([k,v])=>["banip",k,v])];
  return tabsHtml(r)+`<div class="hero v"><h2>${esc(m.name)}</h2><p class="hint">Tu es <b>${RN[r].toLowerCase()}</b> sur ce serveur. L’interface d’exploitation reste celle d’index : utilise les onglets Départs, Fiches et Exploitation.</p></div>
<section class="card sv-c v"><h3>Informations</h3>${m.pub?`<p>Serveur public : pas de code. Chacun peut devenir régulateur, mais aucune ligne locale n’est possible (seules les lignes de l’administration SSE+ sont disponibles).</p>`:`<div class="sv-row" style="align-items:center"><span class="sv-code">${esc(m.code)}</span><button class="sv-b g sm" data-sv="copy" data-code="${esc(m.code)}">${ico("copy",16)}Copier le code</button></div>`}
<div class="sv-st"><div><b>${mem.length}</b><small>membre${mem.length>1?"s":""}</small></div><div><b>${on}</b><small>en ligne</small></div><div><b>${cl?"Fermé":"Ouvert"}</b><small>${cl&&m.until?"jusqu’au "+fdt(m.until):"état"}</small></div></div>
<div class="sv-row">${m.pub&&!own?`<button class="sv-b ${r?"warn":"ok"}" data-sv="selfreg" data-v="${r?0:1}">${ico("shield",16)}${r?"Ne plus être régulateur":"Devenir régulateur"}</button>`:""}<button class="sv-b g" data-sv="tuto">${ico("book",16)}Tutoriel</button><button class="sv-b g" data-sv="leave">${ico("exit",16)}${own?"Sortir du serveur":"Quitter le serveur"}</button></div></section>
${own?`<section class="card sv-c v"><h3>État du serveur</h3><p>Le serveur reste ouvert en permanence tant que tu ne le coupes pas.</p>
<div class="sv-row">${cl?`<button class="sv-b ok lg" data-sv="reopen">${ico("power",18)}Rouvrir le serveur</button>`:`<button class="sv-b warn lg" data-sv="cut">${ico("power",18)}Couper</button><button class="sv-b warn" data-sv="cutfor">${ico("clock",18)}Couper pour une durée…</button>`}<button class="sv-b red" data-sv="del">${ico("trash",18)}Supprimer définitivement</button></div></section>
<section class="card sv-c v"><h3>Réglages</h3><div class="sv-tr"><span>Serveur public (visible dans la liste, sans code)</span><button class="sv-sw" role="switch" data-sv="pub" aria-checked="${m.pub?"true":"false"}" aria-label="Serveur public"></button></div>
<div class="sv-tr"><span>Afficher les bandeaux de l’administration SSE+</span><button class="sv-sw" role="switch" data-sv="bn" aria-checked="${m.bn===0?"false":"true"}" aria-label="Bandeaux administration"></button></div></section>`:""}
${linesHtml(d,own)}
<section class="card sv-c v"><h3>Membres</h3><div class="sv-c" style="margin:0;gap:10px">${rows}</div></section>
${own&&bans.length?`<section class="card sv-c v"><h3>Bannis</h3><div class="sv-c" style="margin:0;gap:10px">${bans.map(([t,k,v])=>`<div class="sv-m"><div class="nm"><b>${esc((v&&v.n)||k)}</b><div class="tg"><span class="sv-bd ko">${t==="ban"?"Compte":"Adresse IP"}</span></div></div><button class="sv-b ok sm" data-sv="unban" data-t="${t}" data-k="${esc(k)}">${ico("undo",16)}Lever</button></div>`).join("")}</div></section>`:""}`;
}


/* =========================================================
   TUTORIEL — serveur privé
   ========================================================= */
const TUTO=[
 {i:"discord",t:"Connecte-toi avec Discord",x:"<p>Au premier lancement, SSE+ te demande de te connecter avec Discord. <b>Un compte Discord = un joueur</b> : ton pseudo et ton avatar sont repris automatiquement, plus rien à choisir.</p>",tip:"Sur un autre appareil, reconnecte-toi avec le même compte Discord pour retrouver ton serveur."},
 {i:"plus",t:"Crée ton serveur",x:"<ol><li>Ouvre l’onglet <b>Serveurs</b>.</li><li>Clique sur <b>Créer mon serveur</b>.</li><li>Choisis un nom (3 à 30 caractères) et laisse la visibilité sur <b>Privé (accès par code)</b>.</li></ol>",tip:"Tu as droit à un seul serveur. Il reste ouvert tant que tu ne le coupes pas."},
 {i:"key",t:"Invite tes amis avec le code",x:"<p>Ton serveur reçoit un code du type <code>SSE-XXXX-XXXX-XXXX</code>. Copie-le avec le bouton <b>Copier le code</b> et envoie-le à tes amis.</p><ol><li>Ils ouvrent <b>Serveurs</b>.</li><li>Ils collent le code dans <b>Rejoindre avec un code</b>.</li></ol>",tip:"Un serveur privé n’apparaît dans aucune liste : seules les personnes qui ont le code peuvent entrer."},
 {i:"shield",t:"Nomme des régulateurs",x:"<p>Dans la liste <b>Membres</b>, clique sur <b>Régulateur</b> à côté d’un joueur. Il y a trois rôles :</p><ul><li><b>Créateur</b> (toi) : tout gérer.</li><li><b>Régulateur</b> : suit les conducteurs, accepte les demandes de ligne, utilise le canal PCC.</li><li><b>Membre</b> : conduit une ligne une fois accepté.</li></ul>",tip:"Tu peux retirer le rôle à tout moment avec le même bouton."},
 {i:"route",t:"Crée tes lignes locales",x:"<p>Dans <b>Lignes du serveur</b>, clique sur <b>Créer une ligne</b> :</p><ul><li>un numéro (1 à 5 lettres ou chiffres) et une couleur ;</li><li>les arrêts du sens 1, un par ligne ;</li><li>le sens 2 : l’inverse du sens 1, ou saisi à part ;</li><li>premier et dernier départ, fréquence, durée du trajet.</li></ul><p>Elles apparaissent dans <b>Départs</b>, uniquement pour les membres de ton serveur.</p>",tip:"Maximum 12 lignes par serveur. Un serveur public n’a pas de lignes locales."},
 {i:"bus",t:"Conduis une ligne",x:"<p>Choisis une ligne dans <b>Départs</b>. Quand tu es simple membre, une demande part aux régulateurs : l’écran <i>En attente d’un régulateur</i> s’affiche et la ligne démarre dès qu’elle est acceptée. Le créateur et les régulateurs conduisent sans demande.</p>",tip:"L’accord vaut jusqu’à ce que tu quittes la ligne."},
 {i:"users",t:"Régule en direct",x:"<p>L’onglet <b>Régulation</b> montre toutes les lignes, <b>le plan entier à l’écran</b> : si la ligne est longue, il se replie sur plusieurs rangées, sans défilement.</p><ul><li>Flèche pleine : position signalée. Flèche en pointillés (≈) : position estimée sur l’horaire.</li><li>Touche une flèche pour ouvrir la fiche du conducteur : <b>+/−</b> d’avance ou retard, <b>Fixer…</b>, <b>Message</b>.</li><li><b>Message à tous</b> prévient tous les conducteurs en pop-up.</li><li><b>PCC</b> : canal réservé aux régulateurs.</li></ul>"},
 {i:"chat",t:"Discute avec ta ligne",x:"<p>Quand tu conduis, le panneau <b>Discussions</b> te met en relation avec les autres conducteurs de la même ligne. Dans un serveur, <b>seuls les membres du serveur</b> voient ces messages.</p><p>Les pastilles en haut montrent qui est sur la ligne : touche un nom pour le mentionner.</p>"},
 {i:"power",t:"Gère ton serveur",x:"<ul><li><b>Couper</b> tout de suite ou pour une durée, puis <b>Rouvrir</b>. Les membres voient « serveur fermé », toi tu restes.</li><li><b>Exclure</b>, <b>Bannir</b> le compte ou <b>Bannir l’IP</b> d’un membre.</li><li>Passer le serveur en <b>public</b> ou le garder privé.</li><li>Afficher ou masquer les bandeaux de l’administration.</li><li><b>Supprimer définitivement</b> efface le serveur et ses données.</li></ul>",tip:"Relis ce tutoriel quand tu veux : le bouton est dans l’onglet Serveurs."}
];
function tuto(k=0){
  const old=$q("#tr");if(old)old.remove();
  if(!document.getElementById("sv-tr-css")){const c=document.createElement("style");c.id="sv-tr-css";c.textContent=`#tr .tr-card{width:min(400px,calc(100vw - 24px));max-height:calc(100vh - 24px);overflow:auto}#tr .tr-t{font-size:21px}#tr .tr-p{font-size:15px}#tr .sv-tu-tip{margin:10px 0 0;padding:8px 12px;border-radius:8px;background:rgba(36,88,196,.1);font-size:14px;color:var(--ink)}#tr .sv-tu-tip[hidden]{display:none}`;document.head.appendChild(c)}
  /* cibles : première correspondance visible ; sans cible, la carte s'affiche seule au centre */
  const T=[
    ["#sv-lobby [data-sv=login]","#acc"],["[data-sv=create]"],["#sv-code","[data-sv=copy]"],["[data-sv=reg]"],["[data-sv=lnew]"],
    [],[".rg-tabs"],[".nv3-r"],["[data-sv=cut]","[data-sv=pub]"]];
  const find=a=>{for(const q of a||[]){const e=document.querySelector(q);if(e){const r=e.getBoundingClientRect();if(r.width>2&&r.height>2)return e}}return null};
  const root=document.createElement("div");root.id="tr";root.style.zIndex=900;
  root.innerHTML='<div class="tr-hole"></div><div class="tr-card" role="dialog" aria-modal="true" aria-live="polite" aria-label="Tutoriel du serveur privé"><small class="tr-n"></small><h3 class="tr-t"></h3><div class="tr-p sv-tu-b"></div><p class="sv-tu-tip"></p><div class="tr-b"><button type="button" class="tr-skip">Passer</button><button type="button" class="tr-prev">Précédent</button><button type="button" class="tr-next">Suivant</button></div></div>';
  document.body.appendChild(root);
  const g=c=>root.querySelector(c),hole=g(".tr-hole"),card=g(".tr-card"),n=g(".tr-n"),t=g(".tr-t"),p=g(".tr-p"),tp=g(".sv-tu-tip"),prev=g(".tr-prev"),next=g(".tr-next");
  let raf=0,first=true;
  const show=()=>{const s=TUTO[k];n.textContent=`Étape ${k+1} sur ${TUTO.length}`;t.textContent=s.t;p.innerHTML=s.x;tp.hidden=!s.tip;tp.innerHTML=s.tip?`<b>Astuce.</b> ${esc(s.tip)}`:"";
    prev.hidden=k===0;next.textContent=k===TUTO.length-1?"Terminer":"Suivant";
    const e=find(T[k]);if(e&&e.scrollIntoView)e.scrollIntoView({block:"center"})};
  const place=()=>{const e=find(T[k]),vw=innerWidth,vh=innerHeight,pad=8;let r=e?e.getBoundingClientRect():null;
    if(r&&(r.bottom<0||r.top>vh))r=null;
    root.classList.toggle("nohole",!r);
    const cw=card.offsetWidth,ch=card.offsetHeight;let cx,cy;
    if(r){const x=Math.max(0,r.left-pad),y=Math.max(0,r.top-pad),w=Math.min(vw,r.right+pad)-x,h=Math.min(vh,r.bottom+pad)-y;
      hole.style.cssText=`left:${x}px;top:${y}px;width:${w}px;height:${h}px`;
      if(vh-(y+h)>=ch+20)cy=y+h+12;else if(y>=ch+20)cy=y-ch-12;
      else{cy=Math.max(12,Math.min(vh-ch-12,y+h/2-ch/2));if(x+w+12+cw<=vw-8)cx=x+w+12;else if(x-cw-12>=8)cx=x-cw-12;else cy=vh-ch-12}
      if(cx==null)cx=Math.max(12,Math.min(vw-cw-12,x+w/2-cw/2))}
    else{hole.style.cssText=`left:${vw/2}px;top:${vh/2}px;width:0;height:0`;cx=(vw-cw)/2;cy=(vh-ch)/2}
    card.style.left=Math.round(cx)+"px";card.style.top=Math.round(cy)+"px"};
  const loop=()=>{place();if(first){first=false;requestAnimationFrame(()=>root.classList.add("go"))}raf=requestAnimationFrame(loop)};
  const end=()=>{cancelAnimationFrame(raf);removeEventListener("keydown",key,true);root.remove()};
  const go=d=>{const j=k+d;if(j<0)return;if(j>=TUTO.length)return end();k=j;show()};
  const key=e=>{e.stopPropagation();
    if(e.key==="Escape"){e.preventDefault();end()}
    else if(e.key==="ArrowRight"||e.key==="Enter"){e.preventDefault();go(1)}
    else if(e.key==="ArrowLeft"){e.preventDefault();go(-1)}};
  g(".tr-skip").onclick=end;prev.onclick=()=>go(-1);next.onclick=()=>go(1);
  addEventListener("keydown",key,true);
  show();place();loop();next.focus();
}

/* ---------- actions ---------- */
const guard=async(fn,msg="Action impossible : vérifie la connexion.")=>{try{return await fn()}catch(_){toast(msg);return undefined}};
async function act(a,b){
  const sid=CUR&&CUR.id,d=CUR&&CUR.d,u=b&&b.dataset.u;
  if(a==="login")return login();
  if(a==="tuto")return tuto(0);
  if(a==="logout"){if(CUR)await leave(true);if(typeof dcLogout==="function")return dcLogout();D=null;ls.del(DK);LB={mine:null,pub:[]};toast("Déconnecté de Discord");return view()}
  if(a==="copy"){try{await navigator.clipboard.writeText(b.dataset.code);toast("Code copié")}catch(_){toast(b.dataset.code)}return}
  if(a==="join"){const e=$q("#sv-err");e.textContent="";const r=await guard(()=>joinCode($q("#sv-code").value),"Connexion impossible.");if(r)e.textContent=r;return}
  if(a==="mine"||a==="pubjoin"){const r=await guard(()=>joinId(b.dataset.id,a==="pubjoin"),"Connexion impossible.");if(r)toast(r);return}
  if(a==="create"){
    const v=await dlg({title:"Créer mon serveur",text:"Un seul serveur par personne. Il reste ouvert tant que tu ne le coupes pas.",fields:[{id:"n",label:"Nom du serveur",max:30},{id:"p",label:"Visibilité",type:"select",options:[["0","Privé (accès par code)"],["1","Public (visible dans la liste)"]],value:"0"}],ok:"Créer",check:v=>clean(v.n).length<3?"Entre 3 et 30 caractères.":""});
    if(!v)return;const r=await guard(()=>create(clean(v.n).slice(0,30)||"Serveur",v.p==="1"),"Création impossible.");
    if(!r)return;if(r.err)return toast(r.err);if(typeof r==="string")return toast(r);
    await guard(()=>enter(r.sid));toast("Serveur créé");return}
  if(!CUR||!d)return;
  if(a==="leave")return leave();
  if(a==="selfreg"){if(!d.meta.pub||d.meta.owner===D.id)return;const v=+b.dataset.v;
    if(await guard(()=>put("PATCH",`sv/${sid}/members/${D.id}`,{r:v?1:0}))!==undefined){toast(v?"Tu es régulateur sur ce serveur":"Tu n’es plus régulateur");if(v)SUB="reg";tick()}return}
  if(roleOf(d,D.id)>=1&&await regAct(a,b,d))return;
  const own=d.meta.owner===D.id;if(!own)return;
  const P=`sv/${sid}`;
  if(a==="cut"){if(await guard(()=>put("PATCH",P+"/meta",{off:1,until:0}))!==undefined){toast("Serveur coupé");tick()}return}
  if(a==="cutfor"){const v=await dlg({title:"Couper pour une durée",text:"Les membres voient « serveur fermé ». Toi, tu y restes.",fields:[{id:"d",label:"Durée",type:"select",options:DURS,value:60}],ok:"Couper"});if(!v)return;
    const m=+v.d;if(await guard(()=>put("PATCH",P+"/meta",{off:1,until:m?rn()+m*60000:0}))!==undefined){toast("Serveur coupé");tick()}return}
  if(a==="reopen"){if(await guard(()=>put("PATCH",P+"/meta",{off:0,until:0}))!==undefined){toast("Serveur rouvert");tick()}return}
  if(a==="del"){const v=await dlg({title:"Supprimer le serveur",text:`Êtes-vous sûr ? « ${d.meta.name} » et toutes ses données seront supprimés immédiatement, sans retour possible.`,ok:"Supprimer",danger:true});if(!v)return;
    const ok=await guard(async()=>{await put("DELETE",P);try{await put("DELETE","svx/"+sid)}catch(_){}await put("DELETE","sv_codes/"+d.meta.code);await put("DELETE","sv_pub/"+sid);await put("DELETE","sv_owner/"+D.id)});
    if(ok!==undefined){LB.mine=null;drop("Serveur supprimé.")}return}
  if(a==="pub"){const on=b.getAttribute("aria-checked")!=="true";
    if(on&&Object.keys(d.lines||{}).length){const v=await dlg({title:"Passer en serveur public",text:"Un serveur public n’a pas de lignes locales : elles seront conservées mais inutilisables tant que le serveur est public. Les régulateurs actuels le restent.",ok:"Passer en public"});if(!v)return}
    if(await guard(async()=>{await put("PATCH",P+"/meta",{pub:on?1:0});on?await put("PUT","sv_pub/"+sid,{n:d.meta.name,c:d.meta.c}):await put("DELETE","sv_pub/"+sid)})!==undefined){toast(on?"Serveur public":"Serveur privé");tick()}return}
  if(a==="bn"){const on=b.getAttribute("aria-checked")!=="true";if(await guard(()=>put("PATCH",P+"/meta",{bn:on?1:0}))!==undefined){toast(on?"Bandeaux activés":"Bandeaux désactivés");tick()}return}
  if(a==="reg"){if(await guard(()=>put("PATCH",`${P}/members/${u}`,{r:+b.dataset.v}))!==undefined){toast(+b.dataset.v?"Nommé régulateur":"Régulateur retiré");tick()}return}
  if(a==="ren"){const x=d.members[u];if(!x)return;
    const v=await dlg({title:"Renommer",text:`Pseudo actuel : ${x.n}`,fields:[{id:"n",label:"Nouveau pseudo",value:x.n,max:20}],ok:"Renommer",
      check:v=>{const n=clean(v.n);if(n.length<3)return"Entre 3 et 20 caractères.";return Object.entries(d.members).some(([i,m])=>i!==u&&normS(m.n||"")===normS(n))?"Ce pseudo est déjà pris sur le serveur.":""}});
    if(v&&await guard(()=>put("PATCH",`${P}/members/${u}`,{n:clean(v.n)}))!==undefined){toast("Pseudo modifié");tick()}return}
  if(a==="kick"){const x=d.members[u];const v=await dlg({title:"Exclure du serveur",text:`${x&&x.n} sera renvoyé du serveur. Il pourra revenir avec le code.`,ok:"Exclure",danger:true});
    if(v&&await guard(async()=>{await put("DELETE",`${P}/members/${u}`);await purgeUser(u)})!==undefined){toast("Membre exclu");tick()}return}
  if(a==="ban"||a==="banip"){const x=d.members[u];if(!x)return;
    const v=await dlg({title:a==="ban"?"Bannir le compte":"Bannir l’adresse IP",text:a==="ban"?`${x.n} ne pourra plus rejoindre ce serveur avec ce compte Discord.`:`Toute personne utilisant la même adresse IP que ${x.n} sera bloquée sur ce serveur.`,ok:"Bannir",danger:true});if(!v)return;
    const rec={n:x.n,t:rn()};
    if(await guard(async()=>{a==="ban"?await put("PUT",`${P}/ban/${u}`,rec):await put("PUT",`${P}/banip/${x.ih}`,rec);await put("DELETE",`${P}/members/${u}`);await purgeUser(u)})!==undefined){toast("Sanction appliquée");tick()}return}
  if(a==="lnew"||a==="ledit"||a==="ldel")return lineAct(a,b,d);
  if(a==="unban"){if(await guard(()=>put("DELETE",`${P}/${b.dataset.t}/${b.dataset.k}`))!==undefined){toast("Sanction levée");tick()}return}
}

/* =========================================================
   ÉTAPE 2 — RÉGULATION
   Position publiée par les conducteurs (sv/<sid>/live/<did>),
   vue Régulation, messages, canal PCC, avance/retard.
   ========================================================= */
Object.assign(I,{
  send:'<path d="M4 12 20 4l-5 16-3-7z"/>',
  chat:'<path d="M4 5h16v11H9l-5 4z"/>',
  users:'<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6"/><path d="M16 5.2a3.2 3.2 0 0 1 0 5.6M17.5 14.2c2.2.6 3.5 2.6 3.5 5.8"/>'
});
const EST_MS=210000,DROP_MS=720000,MS_MIN=60000,TW=78,PAD=44,AW=112;
let OKL=null,ASK=null,AP=null,REQ=[],REQK={},LSIG="",SUB="srv",PCC=[],PCCSEEN="",INBOX=[],POPS=[],SEENALL=0,MT=null,PB=null,lastPubSig="",lastHb=0,pubTm=null,pubOn=false,OPENL={},SCRT=0;
const PRE=["Tenez l’horaire : ne partez pas en avance.","Rattrapez votre retard si possible.","Attendez au terminus avant de repartir.","Contactez le PCC dès que possible.","Régulation en cours : suivez les consignes."];

const clampDl=v=>Math.max(-60,Math.min(120,Math.round(+v)||0));
const dlTxt=v=>v>0?"+"+v:v<0?"−"+Math.abs(v):"0";
const dlCls=v=>v>0?"late":v<0?"early":"ok";
const stopTxt=s=>String(s==null?"":s).replace(/ §T/,"");
const hm=t=>fmt(t+GAME_OFFSET);
const hms=t=>new Date(t+GAME_OFFSET).toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit",second:"2-digit"});
const ago=t=>{const s=Math.max(0,Math.round((rn()-t)/1000));return s<60?s+" s":s<3600?Math.floor(s/60)+" min":Math.floor(s/3600)+" h"};
const myName=()=>{const m=CUR&&CUR.d&&CUR.d.members&&CUR.d.members[D.id];return(m&&m.n)||(D&&D.name)||"?"};
const jq=async(p,qs)=>{const r=await fetch(`${DB}/${p}.json?${qs}`);if(!r.ok)throw new Error(r.status);return r.json()};

const sty2=document.createElement("style");sty2.id="sv-css2";sty2.textContent=`
.rg-tabs{display:flex;gap:4px;flex-wrap:wrap;margin:0 0 16px;padding:4px;border-radius:14px;background:var(--glass);width:fit-content;max-width:100%}
.rg-tabs button{font:inherit;font-weight:700;border:0;border-radius:10px;padding:9px 18px;cursor:pointer;background:transparent;color:#fff;opacity:.8;display:inline-flex;align-items:center;gap:8px;}.rg-tabs button.on{background:var(--surface);color:var(--ink);opacity:1}
.rg-tabs .n{background:#d6281c;color:#fff;border-radius:99px;font-size:12px;padding:1px 7px}
.rg-hd{display:flex;align-items:center;gap:12px;flex-wrap:wrap}.rg-hd .nm{min-width:0}.rg-hd .nm b{display:block;font-size:19px;color:var(--ink)}.rg-hd .nm small{color:var(--muted)}.rg-hd .sp{flex:1}
.rg-sh{display:flex;align-items:center;gap:8px;flex-wrap:wrap;color:var(--ink);margin-top:6px}
.rg-sc{overflow-x:auto;overflow-y:hidden;padding-bottom:8px;scrollbar-width:thin;-webkit-overflow-scrolling:touch}
.rg-trk{position:relative}.rg-top{position:relative;margin-bottom:-6px}
.rg-rail{position:relative;height:26px}
.rg-rail .ln{position:absolute;left:var(--pad);right:var(--pad);top:10px;height:6px;border-radius:3px;background:var(--lc)}
.rg-rail .dt{position:absolute;top:3px;width:20px;height:20px;margin-left:-10px;border-radius:50%;background:#fff;border:4px solid var(--lc);box-sizing:border-box}
.rg-rail .dt.t{width:26px;height:26px;margin-left:-13px;top:0;background:var(--lc)}
.rg-rail .dt.o{border-color:#aab3cc;opacity:.85}
.rg-lbls{position:relative}
.rg-lb{position:absolute;top:4px;margin-left:-4px;transform-origin:0 0;transform:rotate(52deg);white-space:nowrap;font-size:12.5px;line-height:1;color:var(--ink)}
.rg-lb.t{font-weight:700}.rg-lb.o{color:var(--muted)}
.rg-ar{position:absolute;z-index:2;transform:translateX(-50%);width:${AW}px;display:flex;flex-direction:column;align-items:center;border:0;background:none;padding:0;cursor:pointer;font:inherit;--c:#2458c4;color:var(--c)}
.rg-ar.late{--c:#d6281c}.rg-ar.early{--c:#0a8a4a}
.rg-ar .pl{display:flex;align-items:center;gap:6px;max-width:${AW}px;padding:5px 9px;border-radius:99px;color:#fff;background:var(--c);font-size:13px;font-weight:700;white-space:nowrap;box-shadow:0 2px 0 rgba(0,0,0,.25);box-sizing:border-box}
.rg-ar .pl b{overflow:hidden;text-overflow:ellipsis;max-width:74px}
.rg-ar .pl i{font-style:normal;background:rgba(255,255,255,.28);border-radius:99px;padding:0 6px}
.rg-ar .sm{flex:1;width:0;border-left:2px solid var(--c);min-height:4px}
.rg-ar svg{display:block;width:16px;height:11px;flex:none}
.rg-ar.est .pl{background:#fff;color:var(--c);border:2px dashed var(--c);box-shadow:none}
.rg-ar.est .pl i{background:rgba(18,40,90,.08)}.rg-ar.est .sm{border-left-style:dashed}
.rg-ar:focus-visible{outline:3px solid var(--led);outline-offset:2px;border-radius:12px}
.rg-dg{display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:12px}
.rg-dc{background:var(--surface-2);box-shadow:inset 0 0 0 1px var(--line);border-radius:16px;padding:14px;display:flex;flex-direction:column;gap:10px}
.rg-dc.fl{animation:rgfl 1.3s ease}@keyframes rgfl{0%,70%{box-shadow:0 0 0 4px var(--led)}100%{box-shadow:inset 0 0 0 1px var(--line)}}
.rg-dh{display:flex;align-items:center;gap:12px}.rg-dh .nm{flex:1;min-width:0}.rg-dh .nm b{display:block;font-size:17px;word-break:break-word}
.rg-dlb{font-weight:800;font-size:30px;line-height:1;text-align:center;min-width:64px;color:var(--ink)}.rg-dlb small{display:block;font-size:12px;font-weight:700;color:var(--muted)}
.rg-dlb.late{color:var(--late)}.rg-dlb.early{color:var(--ok)}
.rg-kv{display:grid;grid-template-columns:auto 1fr;gap:4px 12px;margin:0;font-size:14px}.rg-kv dt{color:var(--muted)}.rg-kv dd{margin:0;font-weight:700;color:var(--ink);word-break:break-word}
.rg-pc{display:flex;flex-direction:column;gap:8px;max-height:52vh;overflow:auto;padding:2px}
.rg-pm{background:var(--surface-2);box-shadow:inset 0 0 0 1px var(--line);border-radius:14px;padding:8px 12px}
.rg-pm.me{background:rgba(36,88,196,.12)}.rg-pm.sy{font-style:italic;opacity:.85}
.rg-pm b{color:var(--ink)}.rg-pm em{color:var(--muted);font-style:normal;font-size:12.5px;margin-left:8px}.rg-pm p{margin:2px 0 0;color:var(--ink)}
#sv-pops{position:fixed;left:50%;bottom:calc(16px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:640;display:flex;flex-direction:column;gap:10px;width:min(520px,calc(100vw - 24px));pointer-events:none}
.sv-pop{pointer-events:auto;display:flex;gap:12px;align-items:center;background:#fff;color:var(--ink);border-radius:16px;padding:14px 16px;border-left:8px solid #ff8a00;box-shadow:0 10px 30px rgba(0,0,0,.45);animation:in .4s cubic-bezier(.2,.8,.2,1) both}
.sv-pop .tx{flex:1;min-width:0}.sv-pop small{display:block;color:var(--muted)}.sv-pop b{display:block;font-size:18px;word-break:break-word}
`;document.head.appendChild(sty2);
document.addEventListener("scroll",e=>{const t=e.target;if(t&&t.classList&&t.classList.contains("rg-sc"))SCRT=Date.now()},true);

/* ---------- côté conducteur : publication de la position ---------- */
const driving=()=>typeof line!=="undefined"&&line!=null&&dir!==null&&typeof cur!=="undefined"&&!!cur&&!!DATA[line];
const sigOf=p=>[p.l,p.k,p.i,p.a,p.e,p.dl,p.of,p.ci,p.v].join("|");
function snap(){
  if(!driving())return null;
  const dd=DATA[line],s=dd.s[dir],C=dd.C[dir],c=cur.c;
  let dest="";try{dest=termLab(R())}catch(_){dest=s[end]}
  let veh="";try{if(origin==="sheet"&&fState&&fState.generated&&fState.generated.bus)veh=String(fState.generated.bus)}catch(_){}
  return{n:myName(),l:String(line),k:dir,i:i,a:startIdx,e:end,s:stopTxt(s[i]),d:stopTxt(dest),dl:dl,bs:cur.base-GAME_OFFSET,of:cur.off||0,ci:C.indexOf(c),t0:c.t[c.o],v:veh};
}
async function pubNow(){
  clearTimeout(pubTm);pubTm=null;
  if(!CUR||!dOK())return;
  const p=snap();if(!p)return;
  const t=rn();p.t=t;p.hb=t;lastPubSig=sigOf(p);lastHb=t;pubOn=true;
  try{await jsend("PUT",`sv/${CUR.id}/live/${D.id}`,p)}catch(_){}
}
function pub(){if(!CUR||!dOK())return;clearTimeout(pubTm);pubTm=setTimeout(pubNow,600)}
function unpub(){
  clearTimeout(pubTm);pubTm=null;
  if(!CUR||!dOK())return;
  if(OKL){OKL=null;try{fetch(`${DB}/svx/${CUR.id}/ok/${D.id}.json`,{method:"DELETE",keepalive:true}).catch(()=>{})}catch(_){}}   /* l’accord de ligne vaut jusqu’à ce qu’on quitte la ligne */
  if(!pubOn)return;
  pubOn=false;lastPubSig="";
  try{fetch(`${DB}/sv/${CUR.id}/live/${D.id}.json`,{method:"DELETE",keepalive:true}).catch(()=>{})}catch(_){}
}
function pubTick(){
  if(POPS.some(p=>p.k!=="req"&&rn()-p.tt>=180000))popDraw();
  if(!CUR||!dOK())return;
  const p=snap();
  if(!p){if(pubOn||OKL)unpub();return}
  if(sigOf(p)!==lastPubSig)return pubNow();
  if(rn()-lastHb>8000){lastHb=rn();jsend("PATCH",`sv/${CUR.id}/live/${D.id}`,{hb:lastHb}).catch(()=>{})}
}

/* ---------- côté conducteur : messages et écarts reçus ---------- */
function notify(it){
  it.id=Math.random().toString(36).slice(2);it.tt=rn();
  POPS.push(it);INBOX.push(it);INBOX=INBOX.slice(-6);popDraw();
  try{navigator.vibrate&&navigator.vibrate([120,60,120])}catch(_){}
}
function popDraw(){
  POPS=POPS.filter(p=>p.k==="req"?REQ.some(r=>r.id===p.u&&r.l===p.l):rn()-p.tt<180000);
  let box=$q("#sv-pops");if(!box){box=document.createElement("div");box.id="sv-pops";document.body.appendChild(box)}
  box.innerHTML=POPS.map(p=>p.k==="req"?`<div class="sv-pop" role="alert" style="flex-wrap:wrap;border-left-color:#2458c4"><span>${ico("users",28)}</span><div class="tx"><small>Demande de ligne</small><b>${esc(p.n)} → ligne ${esc(p.l)}</b></div><button type="button" class="sv-b ok sm" data-pa="${esc(p.u)}" data-l="${esc(p.l)}">Accepter</button><button type="button" class="sv-b red sm" data-pr="${esc(p.u)}" data-l="${esc(p.l)}">Refuser</button></div>`:`<div class="sv-pop" role="alert"><span>${ico(p.k==="dl"?"clock":"chat",28)}</span><div class="tx"><small>${p.k==="dl"?"Avance/retard modifié":p.all?"Message à tous les conducteurs":"Message de la régulation"}${p.f?" · "+esc(p.f):""}</small><b>${p.k==="dl"?esc(dlTxt(p.v))+" min":esc(p.x)}</b></div><button type="button" class="sv-b ok sm" data-p="${esc(p.id)}">Reçu</button></div>`).join("");
  box.querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>{POPS=POPS.filter(p=>p.id!==b.dataset.p);popDraw()});
  box.querySelectorAll("[data-pa],[data-pr]").forEach(b=>b.onclick=()=>reqDecide(!!b.dataset.pa,b.dataset.pa||b.dataset.pr,b.dataset.l));
}
const cons=()=>INBOX.filter(p=>rn()-p.tt<1200000).map(p=>[p.k==="dl"?`Avance/retard fixé à ${dlTxt(p.v)} min par ${p.f||"la régulation"}`:`${p.f||"Régulation"} : ${p.x}`,true]);
async function msgPoll(){
  if(!CUR||!dOK())return;
  const id=CUR.id,B=`svx/${id}/to`;
  let mine=null,all=null;
  try{[mine,all]=await Promise.all([jget(`${B}/${D.id}`),jq(`${B}/_all`,'orderBy="$key"&limitToLast=10')])}catch(_){return}
  if(!CUR||CUR.id!==id)return;
  if(mine){
    const del={};let lastDl=null;
    for(const k of Object.keys(mine).sort()){
      const m=mine[k];del[k]=null;if(!m)continue;
      if(m.k==="dl")lastDl=m;else if(m.k==="msg"&&m.x)notify({k:"msg",f:m.f,x:String(m.x)});
    }
    try{await jsend("PATCH",`${B}/${D.id}`,del)}catch(_){}
    if(lastDl&&driving()&&typeof ecart==="function"){const v=clampDl(lastDl.v);if(v!==dl)ecart(v-dl);notify({k:"dl",f:lastDl.f,v})}
  }
  if(all){
    const rows=Object.values(all).filter(m=>m&&m.x&&m.t>SEENALL).sort((a,b)=>a.t-b.t);
    for(const m of rows){SEENALL=Math.max(SEENALL,m.t);if(driving())notify({k:"msg",f:m.f,x:String(m.x),all:true})}
  }
  if(roleOf(CUR.d||{meta:{},members:{}},D.id)>=1){pccPoll();reqPoll()}
}

/* ---------- analyse d’une position (fiable ou estimée) ---------- */
function analyse(L){
  const dd=DATA[L.l];if(!dd||!dd.s[L.k])return null;
  const s=dd.s[L.k],C=dd.C[L.k]||[];
  let c=C[L.ci];if(!c||c.t[c.o]!==L.t0)c=C.find(x=>x.t[x.o]===L.t0)||null;
  const nowG=Date.now(),age=rn()-(L.t||0),est=age>EST_MS,a=Math.max(0,L.a|0),e=Math.min(s.length-1,L.e|0),dlv=+L.dl||0;
  const bs=(L.bs||0)+GAME_OFFSET+(L.of||0),T=c?q=>bs+tOf(c,q)*MS_MIN:null;
  let pos=Math.max(a,Math.min(e,L.i|0)),nxt=pos,over=0,done=false;
  if(!est){
    /* position fiable : on se fie à l'arrêt indiqué par le conducteur (dernier arrêt validé), pas à l'horaire */
    pos=pos>a?pos-1:a;
    if(T&&nxt>a){const o=Math.floor((nowG-(T(nxt)+dlv*MS_MIN))/MS_MIN);over=o>=1?o:0}
  }else if(T&&est){
    if(nowG<=T(a)){pos=a;nxt=a}
    else if(nowG>=T(e)){pos=e;nxt=e;done=true}
    else{let q=a;while(q<e&&T(q+1)<=nowG)q++;const t1=T(q),t2=T(q+1);pos=q+(t2>t1?(nowG-t1)/(t2-t1):0);nxt=q+1}
  }
  return{s,est,age,pos,nxt,over,done,dl:dlv,arr:T?T(nxt)+(est?0:dlv*MS_MIN):null,dep:T?T(c.o):null};
}
function liveList(d){
  const out=[];
  for(const[id,L]of Object.entries(d.live||{})){
    if(!L||!L.l||!DATA[L.l]||!DATA[L.l].s[L.k])continue;
    if(d.members&&!d.members[id])continue;
    if(rn()-(L.hb||L.t||0)>DROP_MS)continue;
    const an=analyse(L);if(an)out.push({id,L,an});
  }
  return out.sort((x,y)=>String(x.L.l).localeCompare(String(y.L.l),"fr",{numeric:true})||x.L.k-y.L.k||String(x.L.n).localeCompare(String(y.L.n)));
}
function lineKeys(){
  const o=typeof NV_LINE_ORDER!=="undefined"?NV_LINE_ORDER:[];
  return Object.keys(DATA).sort((a,b)=>{const x=o.indexOf(a),y=o.indexOf(b);return(x<0?999:x)-(y<0?999:y)||a.localeCompare(b,"fr",{numeric:true})});
}
function lineStatus(l){
  if(!lineOn(l))return"Ligne désactivée par l’administration";
  try{
    const now=Date.now();
    if(isActive(l,now))return"Aucun conducteur · service théorique en cours";
    const nd=nextDep(l,now);
    if(nd==null)return"Service terminé";
    if(nd<dayMid(1))return"Pas en service · prochain départ à "+fmt(nd);
    if(nd<dayMid(2))return"Service terminé · reprise demain à "+fmt(nd);
    return"Service terminé · reprise "+new Date(nd).toLocaleDateString("fr-FR",{weekday:"long"})+" à "+fmt(nd);
  }catch(_){return"Pas en service"}
}

/* ---------- vue Régulation ---------- */
const pill=l=>{try{return expPill(l)}catch(_){return`<span class="sv-bd">${esc(l)}</span>`}};
function tabsHtml(r){
  if(r<1)return"";
  const unr=PCC.filter(m=>m.id>PCCSEEN&&m.u!==D.id&&!m.s).length;
  return`<div class="rg-tabs" role="tablist">${[["reg","Régulation"],["pcc","PCC"],["srv","Serveur"]].map(([k,l])=>{const nb=k==="pcc"?(SUB!=="pcc"?unr:0):k==="reg"?(SUB!=="reg"?REQ.length:0):0;return`<button type="button" role="tab" aria-selected="${SUB===k}" class="${SUB===k?"on":""}" data-sv="sub" data-v="${k}">${l}${nb?`<span class="n">${nb>9?"9+":nb}</span>`:""}</button>`}).join("")}</div>`;
}
const planW=()=>{const w=(A&&A.clientWidth)||window.innerWidth||360;return Math.max(240,Math.min(w-(w<640?64:96),1600))};
/* le tracé est toujours entièrement visible : si la ligne est longue, il se replie sur plusieurs rangées (aucun défilement) */
function trackHtml(l,k,items){
  const dd=DATA[l],s=dd.s[k],n=s.length,col=dd.c||"#2458c4";
  let rng=[0,n-1];try{const v=svR(l,k);if(v&&v[1]>v[0])rng=v}catch(_){}
  const PL=16,PR=64,MINS=28,MAXS=74,usable=Math.max(120,planW()-PL-PR);
  const perMax=Math.max(2,Math.floor(usable/MINS)+1),rows=Math.max(1,Math.ceil(n/perMax)),per=Math.ceil(n/rows);
  const S=per>1?Math.min(MAXS,usable/(per-1)):MAXS,Wt=Math.round(PL+(per-1)*S+PR);
  const by=Array.from({length:rows},()=>[]);
  items.forEach(it=>{
    const p=Math.max(0,Math.min(n-1,it.an.pos)),r=Math.min(rows-1,Math.floor(Math.round(p)/per)),a=r*per,m=Math.min(per,n-a);
    it.x=PL+Math.max(-16/S,Math.min(m-1+16/S,p-a))*S;by[r].push(it)});
  const out=[];
  for(let r=0;r<rows;r++){
    const a=r*per,b=Math.min(n,a+per),m=b-a,its=by[r].sort((p,q)=>p.x-q.x),ends=[];
    its.forEach(it=>{let j=0;while(j<ends.length&&it.x-AW/2<ends[j]+4)j++;if(j>5)j=5;ends[j]=it.x+AW/2;it.lane=j});
    const H=its.length?ends.length*46+14:6;
    const ars=its.map(it=>{const{an,L}=it,sh=Math.round(Math.max(AW/2,Math.min(Wt-AW/2,it.x))-it.x);
      return`<button type="button" class="rg-ar${an.est?" est":""} ${dlCls(an.dl)}" data-sv="sel" data-u="${esc(it.id)}" style="left:${Math.round(it.x)}px;top:${it.lane*46}px;bottom:0;--sh:${sh}px" title="${esc(L.n||"?")} · ${an.est?"position estimée (horaire théorique)":"position signalée"}"><span class="pl"><b>${esc(L.n||"?")}</b><i>${an.est?"≈":esc(dlTxt(an.dl))}</i></span><span class="sm"></span><svg viewBox="0 0 16 11" aria-hidden="true">${an.est?'<path d="M1.5 1.5h13L8 9.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-dasharray="3 2" stroke-linejoin="round"/>':'<path d="M0 0h16L8 11z" fill="currentColor"/>'}</svg></button>`}).join("");
    let dots="",lbs="";
    for(let q=a;q<b;q++){
      const x=Math.round(PL+(q-a)*S),nm=s[q],tx=stopTxt(nm),sh=tx.length>22?tx.slice(0,21)+"…":tx,off=q<rng[0]||q>rng[1],end=q===0||q===n-1;
      dots+=`<i class="dt${end?" t":""}${off?" o":""}" style="left:${x}px" title="${esc(tx)}"></i>`;
      lbs+=`<span class="rg-lb${end?" t":""}${off?" o":""}" style="left:${x}px" title="${esc(tx)}">${esc(sh)}</span>`;
    }
    const x0=r>0?4:PL,x1=PL+(m-1)*S+(r<rows-1?14:0);
    out.push(`<div class="rg-row" style="width:${Wt}px"><div class="rg-top" style="height:${H}px">${ars}</div><div class="rg-rail"><i class="ln" style="left:${x0}px;width:${Math.round(x1-x0)}px"></i>${r>0?`<i class="rg-cx" style="left:0"></i>`:""}${r<rows-1?`<i class="rg-cx" style="left:${Math.round(x1-4)}px"></i>`:""}${dots}</div><div class="rg-lbls" style="height:130px">${lbs}</div></div>`);
  }
  return`<div class="rg-plan" style="--lc:${esc(col)}">${out.join("")}</div>`;
}
let RZT=null;addEventListener("resize",()=>{clearTimeout(RZT);RZT=setTimeout(()=>{if(tab==="s"&&CUR&&SUB==="reg"){lastHtml="";hubDraw()}},200)});
function lineHtml(l,items,open){
  const head=`<div class="rg-hd">${pill(l)}<div class="nm"><b>Ligne ${esc(l)}${DATA[l].room?` <span class="sv-bd">Ligne du serveur</span>`:""}</b><small>${items.length?`${items.length} conducteur${items.length>1?"s":""} en ligne`:esc(lineStatus(l))}</small></div><span class="sp"></span><button type="button" class="sv-b g sm" data-sv="lt" data-l="${esc(l)}" aria-expanded="${open}">${open?"Replier":"Afficher le tracé"}</button></div>`;
  let body="";
  if(open)for(const k of[0,1]){
    const its=items.filter(x=>x.L.k===k);let lab="";try{lab=stopTxt(svLab(l,k))}catch(_){lab=stopTxt(DATA[l].s[k].at(-1))}
    body+=`<div class="rg-sh"><span class="sv-bd">Sens ${k+1}</span> vers <b>${esc(lab)}</b>${its.length?`<span class="sv-bd ok">${its.length} en ligne</span>`:""}</div>${trackHtml(l,k,its)}`;
  }
  return`<section class="card sv-c v" style="gap:10px">${head}${body}</section>`;
}
function driverCard(x,d){
  const{L,an,id}=x,m=(d.members||{})[id]||{},s=an.s,nm=m.n||L.n||"?";
  const partial=(L.a|0)>0||(L.e|0)<s.length-1;
  return`<div class="rg-dc" id="rgd-${esc(id)}"><div class="rg-dh">${av(m.av,nm)}<div class="nm"><b>${esc(nm)}</b><div class="tg">${pill(L.l)}<span class="sv-bd">Sens ${L.k+1}</span><span class="sv-bd ${an.est?"wr":"ok"}">${an.est?"Position estimée":"Position fiable"}</span></div></div><div class="rg-dlb ${dlCls(an.dl)}">${esc(dlTxt(an.dl))}<small>min</small></div></div>
<dl class="rg-kv"><dt>Direction</dt><dd>${esc(stopTxt(L.d)||"—")}</dd>
${an.est?"":`<dt>Arrêt actuel</dt><dd>${esc(stopTxt(s[Math.round(an.pos)]))}</dd>`}<dt>${an.est?"Arrêt théorique":"Prochain arrêt"}</dt><dd>${esc(stopTxt(s[an.nxt]))}${an.arr!=null?` · ${esc(fmt(an.arr))}`:""}${an.done?" (terminus atteint)":""}</dd>
<dt>Avance/retard</dt><dd>${an.dl>0?"Retard":an.dl<0?"Avance":"À l’heure"}${an.dl?" de "+Math.abs(an.dl)+" min":""}${an.over>=2&&!an.est?` <span class="sv-bd ko">heure dépassée de ${an.over} min</span>`:""}</dd>
<dt>Véhicule</dt><dd>${esc(L.v||"—")}</dd>
<dt>Course</dt><dd>${an.dep!=null?"départ "+esc(fmt(an.dep)):"—"}${partial?" · "+esc(stopTxt(s[L.a|0]))+" → "+esc(stopTxt(s[L.e|0])):""}</dd>
<dt>Mise à jour</dt><dd>${esc(hms(L.t||0))} · il y a ${esc(ago(L.t||0))}</dd></dl>
<div class="ac sv-row">${[-5,-1,1,5].map(v=>`<button type="button" class="sv-b g sm" data-sv="dl" data-u="${esc(id)}" data-v="${v}">${v>0?"+":"−"}${Math.abs(v)}</button>`).join("")}<button type="button" class="sv-b g sm" data-sv="dlset" data-u="${esc(id)}">${ico("edit",16)}Fixer…</button><button type="button" class="sv-b sm" data-sv="msg" data-u="${esc(id)}">${ico("chat",16)}Message</button></div></div>`;
}
function regHtml(d){
  const r=roleOf(d,D.id),list=liveList(d),by={};
  list.forEach(x=>{(by[x.L.l]=by[x.L.l]||[]).push(x)});
  const keys=lineKeys(),nEst=list.filter(x=>x.an.est).length;
  return tabsHtml(r)+`<div class="hero v"><h2>Régulation</h2><p class="hint">Position des conducteurs sur toutes les lignes. Une flèche en pointillés (≈) est une position estimée sur l’horaire théorique : le conducteur n’a rien signalé depuis plus de ${Math.round(EST_MS/60000*10)/10} minutes.</p></div>
${reqHtml()}<section class="card sv-c v"><div class="sv-st"><div><b>${list.length}</b><small>conducteur${list.length>1?"s":""} en ligne</small></div><div><b>${Object.keys(by).length}</b><small>ligne${Object.keys(by).length>1?"s":""} suivie${Object.keys(by).length>1?"s":""}</small></div><div><b>${nEst}</b><small>position${nEst>1?"s":""} estimée${nEst>1?"s":""}</small></div></div>
<div class="sv-row"><button type="button" class="sv-b" data-sv="msgall"${list.length?"":" disabled"}>${ico("send",16)}Message à tous les conducteurs</button></div></section>
${list.length?`<section class="card sv-c v"><h3>Conducteurs en ligne</h3><div class="rg-dg">${list.map(x=>driverCard(x,d)).join("")}</div></section>`:`<section class="card sv-c v"><h3>Conducteurs en ligne</h3><p class="sv-empty">Aucun conducteur pour le moment. Les joueurs apparaissent ici dès qu’ils conduisent une ligne.</p></section>`}
<section class="card sv-c v"><div class="rg-hd"><h3>Lignes</h3><span class="sp"></span><button type="button" class="sv-b g sm" data-sv="lall" data-v="1">Tout déplier</button><button type="button" class="sv-b g sm" data-sv="lall" data-v="0">Tout replier</button></div><p>Chaque ligne tient entièrement à l’écran, dans les deux sens : si elle est longue, le plan se replie sur plusieurs rangées. Aucun défilement nécessaire.</p></section>
${keys.map(l=>lineHtml(l,by[l]||[],OPENL[l]!==undefined?OPENL[l]:(by[l]||[]).length>0)).join("")}`;
}

/* ---------- PCC (canal entre régulateurs) ---------- */
const pccHtml=()=>tabsHtml(roleOf(CUR.d,D.id))+`<div class="hero v"><h2>PCC</h2><p class="hint">Canal réservé aux régulateurs et au créateur. Les messages envoyés aux conducteurs et les écarts modifiés y sont aussi consignés.</p></div>
<section class="card sv-c v"><div id="pcc-list" class="rg-pc"></div><div class="sv-row"><label class="sv-f"><input id="pcc-in" maxlength="300" placeholder="Écrire aux régulateurs…" autocomplete="off" aria-label="Message PCC"></label><button type="button" class="sv-b ok" data-sv="pccsend">${ico("send",16)}Envoyer</button></div></section>`;
async function pccPoll(){
  if(!CUR)return;const id=CUR.id;
  try{
    const j=await jq(`svx/${id}/pcc`,'orderBy="$key"&limitToLast=60');
    if(!CUR||CUR.id!==id)return;
    PCC=j?Object.entries(j).filter(([,m])=>m&&m.x).map(([k,m])=>({id:k,...m})).sort((a,b)=>a.id<b.id?-1:1):[];
  }catch(_){return}
  if(tab==="s"&&SUB==="pcc")pccDraw();
}
function pccDraw(){
  const e=$q("#pcc-list");if(!e)return;
  if(PCC.length)PCCSEEN=PCC[PCC.length-1].id;
  const h=PCC.length?PCC.map(m=>`<div class="rg-pm${m.u===D.id?" me":""}${m.s?" sy":""}"><b>${esc(m.n||"?")}</b><em>${esc(hm(m.t||0))}</em><p>${esc(m.x)}</p></div>`).join(""):`<span class="sv-empty">Aucun message pour le moment.</span>`;
  const first=e.dataset.h===undefined;
  if(e.dataset.h===h)return;
  const stick=first||e.scrollHeight-e.scrollTop-e.clientHeight<50;
  e.innerHTML=h;e.dataset.h=h;if(stick)e.scrollTop=e.scrollHeight;
}
async function pccSend(sys,txt){
  if(!CUR)return;
  const inp=$q("#pcc-in"),x=String(txt!==undefined?txt:(inp?inp.value:"")).trim().slice(0,300);if(!x)return;
  const m={n:myName(),u:D.id,x,t:rn()};if(sys)m.s=1;
  if(!sys&&inp)inp.value="";
  try{await put("POST",`svx/${CUR.id}/pcc`,m)}catch(_){toast("Envoi impossible.");return}
  pccPoll();
}

/* ---------- actions des régulateurs ---------- */
async function setDelay(u,v){
  const d=CUR.d,L=(d.live||{})[u],me=myName(),id=CUR.id;
  await put("POST",`svx/${id}/to/${u}`,{k:"dl",v,f:me,t:rn()});
  if(L)await put("PATCH",`sv/${id}/live/${u}`,{dl:v});
  pccSend(true,`${me} → ${(L&&L.n)||"?"} : écart fixé à ${dlTxt(v)} min`);
}
async function msgDlg(title,text){
  const v=await dlg({title,text,fields:[{id:"p",label:"Message type",type:"select",options:[["","Message libre ci-dessous"],...PRE.map((t,j)=>[String(j+1),t])],value:""},{id:"x",label:"Message libre",max:200}],ok:"Envoyer",check:v=>v.x||v.p?"":"Écris un message ou choisis-en un."});
  return v?(v.x||PRE[+v.p-1]||""):"";
}
async function regAct(a,b,d){
  const u=b&&b.dataset.u,id=CUR.id;
  if(a==="sub"){SUB=b.dataset.v;lastHtml="";hubDraw();return true}
  if(a==="lt"){const l=b.dataset.l,cur0=OPENL[l]!==undefined?OPENL[l]:liveList(d).some(x=>x.L.l===l);OPENL[l]=!cur0;lastHtml="";hubDraw();return true}
  if(a==="lall"){const on=b.dataset.v==="1";lineKeys().forEach(l=>{OPENL[l]=on});lastHtml="";hubDraw();return true}
  if(a==="sel"){const el=document.getElementById("rgd-"+u);if(el){el.scrollIntoView({behavior:"smooth",block:"center"});el.classList.add("fl");setTimeout(()=>el.classList.remove("fl"),1400)}return true}
  if(a==="pccsend"){await pccSend(false);return true}
  if(a==="reqok"||a==="reqno"){await reqDecide(a==="reqok",u,b.dataset.l);return true}
  if(a==="dl"){const L=(d.live||{})[u];if(!L)return true;if(await guard(()=>setDelay(u,clampDl((+L.dl||0)+ +b.dataset.v)))!==undefined)tick();return true}
  if(a==="dlset"){const L=(d.live||{})[u];if(!L)return true;
    const v=await dlg({title:"Fixer l’avance/retard",text:`${L.n} · actuellement ${dlTxt(+L.dl||0)} min (positif = retard, négatif = avance).`,fields:[{id:"v",label:"Minutes (ex. 3 ou -2)",value:String(+L.dl||0),max:5}],ok:"Envoyer",check:v=>/^[+\-−]?\d{1,3}$/.test(v.v)?"":"Entre un nombre entier de minutes."});
    if(!v)return true;if(await guard(()=>setDelay(u,clampDl(String(v.v).replace("−","-"))))!==undefined)tick();return true}
  if(a==="msg"){const L=(d.live||{})[u];if(!L)return true;const x=await msgDlg("Message au conducteur",`Pour ${L.n}. Il s’affichera chez lui en pop-up.`);if(!x)return true;
    if(await guard(async()=>{await put("POST",`svx/${id}/to/${u}`,{k:"msg",f:myName(),x,t:rn()});pccSend(true,`${myName()} → ${L.n} : ${x}`)})!==undefined)toast("Message envoyé");return true}
  if(a==="msgall"){const x=await msgDlg("Message à tous les conducteurs","Il s’affichera en pop-up chez tous les conducteurs en ligne.");if(!x)return true;
    if(await guard(async()=>{await put("POST",`svx/${id}/to/_all`,{f:myName(),x,t:rn()});pccSend(true,`${myName()} → tous les conducteurs : ${x}`);
      const o=await jget(`svx/${id}/to/_all`)||{},old={};Object.entries(o).forEach(([k,m])=>{if(!m||m.t<rn()-3600000)old[k]=null});if(Object.keys(old).length)await jsend("PATCH",`svx/${id}/to/_all`,old)})!==undefined)toast("Message envoyé");return true}
  return false;
}


/* =========================================================
   ÉTAPE 3 — LIGNES LOCALES, DEMANDES DE LIGNE, SERVEURS PUBLICS
   ========================================================= */
const sty3=document.createElement("style");sty3.id="sv-css3";sty3.textContent=`
.sv-f textarea{flex:1;min-width:0;border:0;outline:0;background:none;font:inherit;color:var(--ink);padding:13px 0;resize:vertical;min-height:90px}
.sv-ck{display:flex;align-items:center;gap:10px;color:var(--ink);font-weight:700}.sv-ck input{width:20px;height:20px}
.sv-g2{display:grid;grid-template-columns:1fr 1fr;gap:8px}.sv-g2 label{display:flex;flex-direction:column;gap:4px;font-size:13px;color:var(--muted);font-weight:700}.sv-g2 .sv-f{min-width:0}
.sv-ldlg{max-height:92vh;overflow:auto}
.sv-lb{display:inline-block;min-width:38px;text-align:center;padding:4px 10px;border-radius:8px;font-weight:800}
`;document.head.appendChild(sty3);
const sty4=document.createElement("style");sty4.id="sv-css4";sty4.textContent=`
.card.sv-c{border-radius:22px;gap:16px}
.sv-c h3{font-size:21px;letter-spacing:-.01em}
.hero.v h2{letter-spacing:-.015em}
.sv-m{border-radius:16px;padding:12px 14px;background:#fff}
.sv-av{box-shadow:0 0 0 3px #fff,0 0 0 4px var(--line)}
.sv-code{background:#0b1020;border-radius:12px;padding:10px 16px;font-size:18px}
.sv-st>div{background:#fff;border-radius:16px;padding:12px 18px}
.sv-bd{padding:3px 11px}
.rg-dc{background:#fff;border-radius:18px;padding:16px}
.rg-plan{display:flex;flex-direction:column;gap:6px;max-width:100%}
.rg-row{position:relative;max-width:100%}
.rg-row+.rg-row{border-top:1px dashed var(--line);padding-top:12px;margin-top:6px}
.rg-lb{transform:rotate(62deg);font-size:12px}
.rg-ar .pl{transform:translateX(var(--sh,0px))}
.rg-cx{position:absolute;top:6px;width:0;height:0;border-style:solid;border-width:7px 0 7px 10px;border-color:transparent transparent transparent var(--lc);opacity:.85}
.sv-pr{display:flex;align-items:center;gap:14px;flex-wrap:wrap}.sv-pr>div{flex:1;min-width:200px}.sv-pr h3,.sv-pr p{margin:0}
.sv-tu{width:min(580px,100%)!important;max-height:92vh;overflow:auto;display:flex;flex-direction:column;gap:14px}
.sv-tu-h{display:flex;align-items:center;gap:14px}.sv-tu-h small{color:var(--muted);font-weight:700}.sv-tu-h h2{margin:2px 0 0;font-size:23px}
.sv-tu-ic{flex:none;width:52px;height:52px;border-radius:16px;display:grid;place-items:center;background:var(--blue);color:#fff}
.sv-tu-bar{height:6px;border-radius:99px;background:rgba(18,40,90,.12);overflow:hidden}.sv-tu-bar i{display:block;height:100%;background:var(--blue);border-radius:99px}
.sv-tu-b{color:var(--ink);line-height:1.5;font-size:15.5px}.sv-tu-b p{margin:0 0 8px}.sv-tu-b ol,.sv-tu-b ul{margin:6px 0 0;padding-left:22px;display:grid;gap:5px}
.sv-tu-b code{background:#0b1020;color:var(--led);padding:2px 8px;border-radius:8px;font-weight:700;letter-spacing:.06em}
.sv-tu-tip{margin:0;padding:10px 14px;border-radius:12px;background:#fff6dd;color:#5f4a1c;line-height:1.4}
.sv-tu-dots{display:flex;gap:6px;justify-content:center}.sv-tu-dots button{width:10px;height:10px;border-radius:50%;border:0;padding:0;background:#c5cde0;cursor:pointer}.sv-tu-dots button.on{background:var(--blue);width:26px;border-radius:99px}
`;document.head.appendChild(sty4);

const MAXL=12;
const tmin=v=>{const m=/^(\d{1,2}):(\d{2})$/.exec(v||"");return m?+m[1]*60+ +m[2]:null};
const tstr=m=>String(Math.floor(m/60)%24).padStart(2,"0")+":"+String(m%60).padStart(2,"0");
const inkOn=c=>{const v=parseInt(String(c||"#2458c4").slice(1),16)||0;return(((v>>16)*299+((v>>8)&255)*587+(v&255)*114)/1000>150)?"#000":"#fff"};

/* formulaire de ligne (même logique que l’administration) */
function lineForm({title,init,taken}){
  return new Promise(res=>{
    const o=document.createElement("div");o.className="ovl";o.id="sv-dlg";const r=init||{},sc=r.sch||{first:300,last:1380,freq:15,dur:30};
    const st=a=>esc((a||[]).join("\n")),two=r.s&&r.s[1]&&r.s[1].length>1;
    o.innerHTML=`<form class="card sv-dlg sv-ldlg" novalidate><h2>${esc(title)}</h2>
    <div class="sv-row" style="justify-content:stretch;flex-wrap:nowrap"><label class="sv-f"><input id="lf-n" maxlength="5" placeholder="Numéro (ex. 12)" value="${esc(r.n||"")}"${init?" readonly":""} autocomplete="off" aria-label="Numéro de la ligne"></label><input id="lf-c" type="color" value="${esc(r.c||"#2458c4")}" aria-label="Couleur" style="width:52px;height:48px;border:0;background:none;padding:0;flex:none"></div>
    <label class="sv-f"><textarea id="lf-a" placeholder="Arrêts du sens 1, un par ligne (du départ au terminus)" aria-label="Arrêts du sens 1">${st(r.s&&r.s[0])}</textarea></label>
    <label class="sv-ck"><input type="checkbox" id="lf-r"${two?"":" checked"}> Sens 2 = sens 1 à l’envers</label>
    <label class="sv-f" id="lf-bl" hidden><textarea id="lf-b" placeholder="Arrêts du sens 2, un par ligne" aria-label="Arrêts du sens 2">${st(r.s&&r.s[1])}</textarea></label>
    <div class="sv-g2"><label>Premier départ<span class="sv-f"><input id="lf-f" type="time" value="${tstr(sc.first)}"></span></label><label>Dernier départ<span class="sv-f"><input id="lf-l" type="time" value="${tstr(sc.last)}"></span></label><label>Toutes les (min)<span class="sv-f"><input id="lf-q" type="number" min="1" max="240" value="${+sc.freq}"></span></label><label>Durée du trajet (min)<span class="sv-f"><input id="lf-d" type="number" min="1" max="400" value="${+sc.dur}"></span></label></div>
    <p class="rm-err" role="alert"></p><div class="sv-row"><button type="button" class="sv-b g" data-x>${ico("undo",16)}Annuler</button><button type="submit" class="sv-b ok">${ico("check",16)}${init?"Enregistrer":"Créer la ligne"}</button></div></form>`;
    document.body.appendChild(o);
    const q=x=>o.querySelector(x),er=q(".rm-err"),close=v=>{o.remove();res(v)};
    const tg=()=>{q("#lf-bl").hidden=q("#lf-r").checked};q("#lf-r").onchange=tg;tg();
    setTimeout(()=>q(init?"#lf-a":"#lf-n").focus(),50);
    q("[data-x]").onclick=()=>close(null);
    o.addEventListener("mousedown",e=>{if(e.target===o)close(null)});
    o.addEventListener("keydown",e=>{if(e.key==="Escape")close(null)});
    q("form").onsubmit=e=>{e.preventDefault();
      const fail=m=>{er.textContent=m},n=init?r.n:q("#lf-n").value.trim().toUpperCase(),c=q("#lf-c").value;
      const L=v=>v.split("\n").map(x=>cl(x)).filter(Boolean),a=L(q("#lf-a").value),b=q("#lf-r").checked?null:L(q("#lf-b").value);
      const first=tmin(q("#lf-f").value),last=tmin(q("#lf-l").value),freq=Math.round(+q("#lf-q").value),dur=Math.round(+q("#lf-d").value);
      if(!/^[A-Z0-9]{1,5}$/.test(n))return fail("Numéro : 1 à 5 lettres ou chiffres.");
      if(!init&&taken&&taken(n))return fail("Ce numéro est déjà utilisé.");
      if(a.length<2||a.length>80)return fail("Sens 1 : entre 2 et 80 arrêts.");
      if(b&&(b.length<2||b.length>80))return fail("Sens 2 : entre 2 et 80 arrêts.");
      if(first==null||last==null)return fail("Horaires invalides.");
      if(!(freq>=1&&freq<=240&&dur>=1&&dur<=400))return fail("Fréquence ou durée invalide.");
      if(Math.floor(((last<first?last+1440:last)-first)/freq)>400)return fail("Trop de départs : augmente la fréquence.");
      close({n,c,s:b?[a,b]:[a],sch:{first,last,freq,dur}});
    };
  });
}

/* lignes du serveur → injectées dans index (SVLINES lu par syncCustom) */
function syncLines(){
  const d=CUR&&CUR.d;
  const want=d&&d.meta&&!d.meta.pub&&d.lines?d.lines:{};
  const sig=(CUR?CUR.id:"")+"|"+JSON.stringify(want);
  if(sig===LSIG)return;LSIG=sig;
  window.SVLINES=want;window.SVROOM=CUR?CUR.id:null;
  try{syncCustom()}catch(_){}
  if(tab==="s")lastHtml="";
}
function linesHtml(d,own){
  const m=d.meta,ls0=Object.entries(d.lines||{}).filter(([,r])=>r&&r.s&&r.sch).sort((a,b)=>a[0].localeCompare(b[0],"fr",{numeric:true}));
  if(m.pub)return own?`<section class="card sv-c v"><h3>Lignes du serveur</h3><p>Un serveur public n’a pas de lignes locales : seules les lignes de l’administration SSE+ sont disponibles.</p></section>`:"";
  if(!own&&!ls0.length)return"";
  const rows=ls0.map(([n,r])=>{const s0=Object.values(r.s[0]||{}),sc=r.sch;
    return`<div class="sv-m"><span class="sv-lb" style="background:${esc(r.c||"#2458c4")};color:${inkOn(r.c)}">${esc(n)}</span><div class="nm"><b>Ligne ${esc(n)}</b><small>${esc(s0[0]||"")} → ${esc(s0[s0.length-1]||"")} · ${s0.length} arrêts · ${esc(tstr(+sc.first))}–${esc(tstr(+sc.last))} · toutes les ${+sc.freq} min</small></div>${own?`<div class="ac"><button class="sv-b g sm" data-sv="ledit" data-n="${esc(n)}">${ico("edit",16)}Modifier</button><button class="sv-b red sm" data-sv="ldel" data-n="${esc(n)}">${ico("trash",16)}Supprimer</button></div>`:""}</div>`}).join("");
  return`<section class="card sv-c v"><h3>Lignes du serveur</h3><p>${own?"Lignes propres à ton serveur : elles apparaissent dans Départs et dans la régulation, pour les membres de ce serveur uniquement.":"Lignes propres à ce serveur."}</p>${ls0.length?`<div class="sv-c" style="margin:0;gap:10px">${rows}</div>`:`<span class="sv-empty">Aucune ligne pour le moment.</span>`}${own?`<div class="sv-row"><button class="sv-b ok" data-sv="lnew"${ls0.length>=MAXL?" disabled":""}>${ico("plus",18)}Créer une ligne</button></div>`:""}</section>`;
}
async function lineAct(a,b,d){
  const sid=CUR.id,P=`sv/${sid}/lines`,n=b.dataset.n;
  if(d.meta.pub)return toast("Un serveur public ne peut pas avoir de lignes locales.");
  const save=async(v,old)=>{
    const rec={c:v.c,s:v.s,sch:v.sch,by:D.id,t:(old&&old.t)||rn()};
    try{cusBuild(rec,sid,"server")}catch(_){toast("Ligne invalide : vérifie les arrêts et les horaires.");return false}
    return await guard(()=>put("PUT",`${P}/${v.n}`,rec))!==undefined;
  };
  if(a==="lnew"){
    if(Object.keys(d.lines||{}).length>=MAXL)return toast(`Maximum ${MAXL} lignes par serveur.`);
    const v=await lineForm({title:"Créer une ligne du serveur",taken:x=>!!DATA[x]||!!(CFG.custom&&CFG.custom[x])||!!(d.lines&&d.lines[x])});
    if(v&&await save(v)){toast(`Ligne ${v.n} créée`);tick()}return}
  if(a==="ledit"){const r=(d.lines||{})[n];if(!r)return;
    const v=await lineForm({title:"Modifier la ligne "+n,init:{n,c:r.c,sch:r.sch,s:Object.values(r.s).map(x=>Object.values(x))}});
    if(v&&await save(v,r)){toast("Ligne modifiée");tick()}return}
  if(a==="ldel"){const v=await dlg({title:"Supprimer la ligne "+n,text:"Les conducteurs qui roulent sur cette ligne seront sortis de la ligne.",ok:"Supprimer",danger:true});if(!v)return;
    if(await guard(()=>put("DELETE",`${P}/${n}`))!==undefined){toast(`Ligne ${n} supprimée`);tick()}return}
}

/* ---------- demande de ligne : côté conducteur ---------- */
function askDraw(){
  let o=$q("#sv-wait");
  if(!ASK){if(o)o.remove();return}
  if(!o){o=document.createElement("div");o.className="ovl";o.id="sv-wait";o.style.zIndex=655;document.body.appendChild(o)}
  const d=CUR&&CUR.d,regs=d?Object.entries(d.members||{}).filter(([id,x])=>(id===d.meta.owner||x.r===1)&&isOn(x)).length:0;
  o.innerHTML=ASK.st==="no"
    ?`<div class="card sv-dlg"><h2>Demande refusée</h2><p>${esc(ASK.by||"Un régulateur")} a refusé ta demande pour la ligne ${esc(ASK.l)}.</p><div class="sv-row"><button class="sv-b g" data-w="ok">${ico("check",16)}OK</button></div></div>`
    :`<div class="card sv-dlg"><h2>En attente d’un régulateur…</h2><p>Ta demande pour la ligne <b>${esc(ASK.l)}</b> a été envoyée. La ligne démarrera dès qu’un régulateur l’aura acceptée.</p>${regs?"":`<p class="sv-empty">Aucun régulateur n’est en ligne pour le moment.</p>`}<div class="sv-row"><button class="sv-b g" data-w="cancel">${ico("undo",16)}Annuler la demande</button></div></div>`;
  o.querySelector("[data-w]").onclick=()=>cancelAsk(false);
}
function cancelAsk(silent){
  clearInterval(AP);AP=null;
  const a=ASK;ASK=null;
  if(a){try{fetch(`${DB}/svx/${a.id}/req/${D.id}.json`,{method:"DELETE",keepalive:true}).catch(()=>{})}catch(_){}}
  askDraw();
}
async function askLine(l,fn){
  if(ASK)cancelAsk(true);
  const id=CUR.id,a={l,fn,id,st:"wait"};ASK=a;askDraw();
  try{await jsend("DELETE",`svx/${id}/ok/${D.id}`);await put("PUT",`svx/${id}/req/${D.id}`,{l,n:myName(),t:rn()})}
  catch(_){if(ASK===a){ASK=null;askDraw();toast("Demande impossible : vérifie la connexion.")}return}
  if(ASK!==a)return;
  clearInterval(AP);AP=setInterval(askPoll,2000);askPoll();
}
async function askPoll(){
  const a=ASK;if(!a||!CUR||a.st==="no")return;
  let ok,rq;
  try{[ok,rq]=await Promise.all([jget(`svx/${a.id}/ok/${D.id}`),jget(`svx/${a.id}/req/${D.id}`)])}catch(_){return}
  if(ASK!==a||!CUR)return;
  if(ok&&ok.l===a.l){
    clearInterval(AP);AP=null;ASK=null;askDraw();
    if(dir===null){OKL=a.l;try{a.fn()}catch(_){OKL=null}}
    else jsend("DELETE",`svx/${a.id}/ok/${D.id}`).catch(()=>{});
    return;
  }
  if(rq&&rq.st==="no"){clearInterval(AP);AP=null;a.st="no";a.by=rq.by;askDraw();return}
  /* signe de vie, ou renvoi de la demande si elle a été purgée */
  try{rq?await jsend("PATCH",`svx/${a.id}/req/${D.id}`,{t:rn()}):await jsend("PUT",`svx/${a.id}/req/${D.id}`,{l:a.l,n:myName(),t:rn()})}catch(_){}
}
function canDrive(l,fn){
  try{
    if(!CUR||!CUR.d||!dOK())return true;
    l=String(l);if(OKL===l)return true;
    if(roleOf(CUR.d,D.id)>=1){OKL=l;jsend("PUT",`svx/${CUR.id}/ok/${D.id}`,{l,by:D.id,t:rn()}).catch(()=>{});return true}
    askLine(l,fn);return false;
  }catch(_){return true}
}

/* ---------- demande de ligne : côté régulateurs ---------- */
async function reqPoll(){
  if(!CUR)return;const id=CUR.id,d=CUR.d;let j;
  try{j=await jget(`svx/${id}/req`)}catch(_){return}
  if(!CUR||CUR.id!==id)return;
  const now=rn(),list=[],purge={};
  for(const[u,r]of Object.entries(j||{})){
    if(!r||!r.l){purge[u]=null;continue}
    if(r.st==="no"){if(now-(r.t||0)>120000)purge[u]=null;continue}
    if(d&&d.members&&!d.members[u]){purge[u]=null;continue}
    if(now-(r.t||0)>300000){purge[u]=null;continue}
    if(now-(r.t||0)>30000)continue;                       /* le demandeur n’est plus là */
    list.push({id:u,l:String(r.l),n:((d&&d.members&&d.members[u])||{}).n||r.n||"?",t:r.t||0});
  }
  if(Object.keys(purge).length)jsend("PATCH",`svx/${id}/req`,purge).catch(()=>{});
  list.sort((a,b)=>a.t-b.t);
  const changed=list.map(r=>r.id+":"+r.l).join(",")!==REQ.map(r=>r.id+":"+r.l).join(",");
  REQ=list;
  for(const r of list){const k=r.id+":"+r.l;if(!REQK[k]){REQK[k]=1;POPS.push({k:"req",u:r.id,l:r.l,n:r.n,tt:rn()});try{navigator.vibrate&&navigator.vibrate([120,60,120])}catch(_){}}}
  for(const k of Object.keys(REQK))if(!list.some(r=>r.id+":"+r.l===k))delete REQK[k];
  if(changed){popDraw();if(tab==="s")hubDraw()}
}
function reqHtml(){
  return`<section class="card sv-c v"><h3>Demandes de ligne${REQ.length?` <span class="sv-bd ko">${REQ.length}</span>`:""}</h3>${REQ.length?`<div class="sv-c" style="margin:0;gap:10px">${REQ.map(r=>`<div class="sv-m"><div class="nm"><b>${esc(r.n)}</b><div class="tg">${pill(r.l)}<span class="sv-bd wr">En attente</span></div></div><div class="ac"><button type="button" class="sv-b ok sm" data-sv="reqok" data-u="${esc(r.id)}" data-l="${esc(r.l)}">${ico("check",16)}Accepter</button><button type="button" class="sv-b red sm" data-sv="reqno" data-u="${esc(r.id)}" data-l="${esc(r.l)}">${ico("stop",16)}Refuser</button></div></div>`).join("")}</div>`:`<span class="sv-empty">Aucune demande en attente. Un joueur doit être accepté avant de conduire une ligne.</span>`}</section>`;
}
async function reqDecide(yes,u,l){
  if(!CUR||!u)return;const id=CUR.id,me=myName();
  const done=await guard(async()=>{
    const r=await jget(`svx/${id}/req/${u}`);
    if(!r||String(r.l)!==String(l)||r.st==="no"){toast("Cette demande a déjà été traitée.");return 0}
    const nm=((CUR.d.members||{})[u]||{}).n||r.n||"?";
    if(yes){await put("PUT",`svx/${id}/ok/${u}`,{l:String(l),by:me,t:rn()});await put("DELETE",`svx/${id}/req/${u}`)}
    else await put("PATCH",`svx/${id}/req/${u}`,{st:"no",by:me,t:rn()});
    pccSend(true,`${me} a ${yes?"accepté":"refusé"} ${nm} sur la ligne ${l}`);
    return 1;
  });
  if(done)toast(yes?"Demande acceptée":"Demande refusée");
  REQ=REQ.filter(r=>!(r.id===u&&r.l===String(l)));popDraw();reqPoll();if(tab==="s")hubDraw();
}
/* nettoyage d’un membre exclu ou banni */
async function purgeUser(u){
  const id=CUR.id;
  for(const p of[`svx/${id}/ok/${u}`,`svx/${id}/req/${u}`,`sv/${id}/live/${u}`])try{await jsend("DELETE",p)}catch(_){}
}

/* ---------- démarrage ---------- */
async function boot(){
  let back=!!window.__dcBack;
  if(/access_token=|error=/.test(location.hash)){await oauthReturn();back=true}
  const cur=ls.get(CK);
  if(dOK()&&cur){const r=await guard(()=>joinId(cur,false,!back),"");if(r){ls.del(CK);toast(r)}}
  else if(cur)ls.del(CK);
  if(back)view();
}
window.SRV={view,boot,leave,loggedIn:dOK,pub,unpub,cons,canDrive};
})();

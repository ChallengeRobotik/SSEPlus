/* =========================================================
   serveur.js — serveurs privés SSE+ (étape 1)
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
const ico=(n,s=18)=>`<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]||""}</svg>`;
const av=(u,n)=>`<span class="sv-av">${u?`<img src="${esc(u)}" alt="" referrerpolicy="no-referrer" onerror="this.remove()">`:""}<i>${esc((n||"?")[0].toUpperCase())}</i></span>`;
async function ihash(){
  if(myIh)return myIh;const ip=typeof myIp!=="undefined"&&myIp;if(!ip)return null;
  try{const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode("sse|"+ip));myIh=[...new Uint8Array(b)].slice(0,8).map(x=>x.toString(16).padStart(2,"0")).join("")}catch(_){myIh=ipKey(ip)}
  return myIh;
}

/* ---------- styles ---------- */
const st=document.createElement("style");st.id="sv-css";st.textContent=`
.sv-b{font:inherit;font-weight:700;border:0;border-radius:12px;padding:12px 20px;cursor:pointer;color:#fff;display:inline-flex;align-items:center;justify-content:center;gap:8px;background:linear-gradient(180deg,#3a76e8,#2458c4);box-shadow:0 3px 0 #173c8c,0 8px 16px rgba(23,60,140,.35);transition:transform .15s,background .2s,opacity .2s}
.sv-b:hover{transform:translateY(-1px)}.sv-b:active{transform:translateY(2px);box-shadow:0 1px 0 #173c8c}
.sv-b.sm{padding:9px 14px;font-size:14px;border-radius:11px}.sv-b.lg{padding:15px 26px;font-size:17px;border-radius:14px}
.sv-b.red{background:linear-gradient(180deg,#ec4a3d,#d6281c);box-shadow:0 3px 0 #94180f,0 8px 16px rgba(214,40,28,.35)}
.sv-b.warn{background:linear-gradient(180deg,#ffa82e,#ff8a00);color:#2a1500;box-shadow:0 3px 0 #b35f00,0 8px 16px rgba(255,138,0,.3)}
.sv-b.ok{background:linear-gradient(180deg,#14ad63,#0a8a4a);box-shadow:0 3px 0 #06602f,0 8px 16px rgba(10,138,74,.3)}
.sv-b.discord{background:linear-gradient(180deg,#6d7bff,#5865f2);box-shadow:0 3px 0 #3a43b0,0 8px 16px rgba(88,101,242,.4)}
.sv-b.g{background:#fff;color:var(--ink);box-shadow:inset 0 0 0 1px var(--line),0 2px 0 rgba(18,40,90,.18)}
.sv-b[disabled]{opacity:.45;pointer-events:none}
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
.sv-sw{position:relative;flex:none;width:58px;height:32px;border-radius:99px;border:0;background:#aab3cc;cursor:pointer;transition:background .25s}
.sv-sw:after{content:"";position:absolute;top:4px;left:4px;width:24px;height:24px;border-radius:50%;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.3);transition:transform .25s cubic-bezier(.3,1.4,.5,1)}
.sv-sw[aria-checked=true]{background:var(--ok)}.sv-sw[aria-checked=true]:after{transform:translateX(26px)}
.sv-empty{color:var(--muted);font-style:italic}
.sv-dlg{width:min(480px,100%)!important}.sv-dlg .sv-row{justify-content:flex-end}
#svb{position:relative;z-index:29}
.svb{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:8px clamp(14px,4vw,40px);background:var(--tc,#2458c4);color:#fff;font-weight:700;box-shadow:0 2px 10px rgba(0,0,0,.3);animation:in .4s cubic-bezier(.2,.8,.2,1) both}
.svb .d{width:10px;height:10px;border-radius:50%;background:#2fd47b;box-shadow:0 0 0 3px rgba(47,212,123,.3);flex:none}
.svb .r{background:rgba(255,255,255,.22);padding:2px 10px;border-radius:99px;font-size:12.5px}
.svb .sp{flex:1}
.svb button{font:inherit;font-weight:700;border:0;border-radius:10px;padding:6px 12px;cursor:pointer;background:rgba(255,255,255,.2);color:#fff}.svb button:hover{background:rgba(255,255,255,.32)}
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
  await put("PUT","sv/"+sid,{meta,members:{[D.id]:{n:D.name,av:D.avatar,r:0,j:rn(),t:rn(),ih:ih||""}}});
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
    const taken=new Set(Object.values(d.members||{}).map(m=>normS(m.n||"")));let n=D.name,k=2;
    while(taken.has(normS(n)))n=D.name.slice(0,16)+" ("+k++ +")";
    await put("PUT",`sv/${sid}/members/${D.id}`,{n,av:D.avatar,r:0,j:rn(),t:rn(),ih:ih||""});
  }else await put("PATCH",`sv/${sid}/members/${D.id}`,{t:rn(),av:D.avatar,ih:ih||""});
  await enter(sid,quiet);return"";
}
async function enter(sid,quiet){
  CUR={id:sid,d:null};ls.set(CK,sid);clearInterval(TM);clearInterval(HB);
  await tick();if(!CUR)return;
  TM=setInterval(tick,5000);
  HB=setInterval(()=>{if(CUR)jsend("PATCH",`sv/${CUR.id}/members/${D.id}`,{t:rn()}).catch(()=>{})},30000);
  if(quiet)bar();else view();
}

/* ---------- synchronisation ---------- */
function drop(msg){
  clearInterval(TM);clearInterval(HB);CUR=null;ls.del(CK);window.SVNOBN=false;lastHtml="";
  const o=$q("#sv-closed");if(o)o.remove();
  try{bnrDraw()}catch(_){}
  bar();if(msg)toast(msg);if(tab==="s")view();
}
async function leave(silent){
  if(!CUR)return;const id=CUR.id,own=CUR.d&&CUR.d.meta.owner===D.id;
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
  CUR.d=d;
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
  b.innerHTML=`<div class="svb" style="--tc:${esc(m.c||"#2458c4")}"><span class="d"></span><b>${esc(m.name)}</b><span class="r">${RN[r]}</span>${cl?`<span class="r" style="background:#ff8a00;color:#2a1500">Fermé</span>`:""}<span class="sp"></span><button data-b="open">${r===2?"Gérer":"Détails"}</button><button data-b="leave">Quitter</button></div>`;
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
  let h;
  if(!dOK())h=loginHtml();
  else if(CUR&&CUR.d)h=panelHtml(CUR.d);
  else{if(!$q("#sv-lobby")){A.innerHTML=lobbyHtml();bindLobby();lobbyFill()}return}
  if(h===lastHtml)return;lastHtml=h;A.innerHTML=h;bind(A,act);
}
const loginHtml=()=>`<div class="hero v"><h2>Serveurs</h2><p class="hint">Joue avec tes amis sur un serveur privé : régulation, lignes locales et suivi des conducteurs.</p></div>
<section class="card sv-c v"><h3>Connexion</h3><p>La connexion Discord identifie chaque joueur de façon fiable (un seul serveur par personne, bannissements efficaces). SSE+ ne reçoit que ton identifiant, ton nom et ton avatar.</p>
<div class="sv-row"><button class="sv-b discord lg" data-sv="login">${ico("discord",20)}Se connecter avec Discord</button></div></section>`;
const lobbyHtml=()=>`<div id="sv-lobby"><div class="hero v"><h2>Serveurs</h2><p class="hint">Rejoins un serveur avec son code, ou crée le tien.</p></div>
<section class="card sv-c v"><div class="sv-me">${av(D.avatar,D.name)}<b>${esc(D.name)}</b><button class="sv-b g sm" data-sv="logout">${ico("exit",16)}Se déconnecter</button></div></section>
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
  m.innerHTML=mine?`<h3>Mon serveur</h3><div class="sv-me"><b>${esc(mine.name)}</b>${closedNow(mine)?`<span class="sv-bd wr">Fermé</span>`:`<span class="sv-bd ok">Ouvert</span>`}<span class="sv-bd">${mine.pub?"Public":"Privé"}</span></div><div class="sv-row"><span class="sv-code">${esc(mine.code)}</span><button class="sv-b g sm" data-sv="copy" data-code="${esc(mine.code)}">${ico("copy",16)}Copier le code</button></div><div class="sv-row"><button class="sv-b lg" data-sv="mine" data-id="${esc(mine.id)}">${ico("enter",18)}Ouvrir mon serveur</button></div>`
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
  return`<div class="hero v"><h2>${esc(m.name)}</h2><p class="hint">Tu es <b>${RN[r].toLowerCase()}</b> sur ce serveur. L’interface d’exploitation reste celle d’index : utilise les onglets Départs, Fiches et Exploitation.</p></div>
<section class="card sv-c v"><h3>Informations</h3><div class="sv-row" style="align-items:center"><span class="sv-code">${esc(m.code)}</span><button class="sv-b g sm" data-sv="copy" data-code="${esc(m.code)}">${ico("copy",16)}Copier le code</button></div>
<div class="sv-st"><div><b>${mem.length}</b><small>membre${mem.length>1?"s":""}</small></div><div><b>${on}</b><small>en ligne</small></div><div><b>${cl?"Fermé":"Ouvert"}</b><small>${cl&&m.until?"jusqu’au "+fdt(m.until):"état"}</small></div></div>
<div class="sv-row"><button class="sv-b g" data-sv="leave">${ico("exit",16)}${own?"Sortir du serveur":"Quitter le serveur"}</button></div></section>
${own?`<section class="card sv-c v"><h3>État du serveur</h3><p>Le serveur reste ouvert en permanence tant que tu ne le coupes pas.</p>
<div class="sv-row">${cl?`<button class="sv-b ok lg" data-sv="reopen">${ico("power",18)}Rouvrir le serveur</button>`:`<button class="sv-b warn lg" data-sv="cut">${ico("power",18)}Couper</button><button class="sv-b warn" data-sv="cutfor">${ico("clock",18)}Couper pour une durée…</button>`}<button class="sv-b red" data-sv="del">${ico("trash",18)}Supprimer définitivement</button></div></section>
<section class="card sv-c v"><h3>Réglages</h3><div class="sv-tr"><span>Serveur public (visible dans la liste, sans code)</span><button class="sv-sw" role="switch" data-sv="pub" aria-checked="${m.pub?"true":"false"}" aria-label="Serveur public"></button></div>
<div class="sv-tr"><span>Afficher les bandeaux de l’administration SSE+</span><button class="sv-sw" role="switch" data-sv="bn" aria-checked="${m.bn===0?"false":"true"}" aria-label="Bandeaux administration"></button></div></section>`:""}
<section class="card sv-c v"><h3>Membres</h3><div class="sv-c" style="margin:0;gap:10px">${rows}</div></section>
${own&&bans.length?`<section class="card sv-c v"><h3>Bannis</h3><div class="sv-c" style="margin:0;gap:10px">${bans.map(([t,k,v])=>`<div class="sv-m"><div class="nm"><b>${esc((v&&v.n)||k)}</b><div class="tg"><span class="sv-bd ko">${t==="ban"?"Compte":"Adresse IP"}</span></div></div><button class="sv-b ok sm" data-sv="unban" data-t="${t}" data-k="${esc(k)}">${ico("undo",16)}Lever</button></div>`).join("")}</div></section>`:""}`;
}

/* ---------- actions ---------- */
const guard=async(fn,msg="Action impossible : vérifie la connexion.")=>{try{return await fn()}catch(_){toast(msg);return undefined}};
async function act(a,b){
  const sid=CUR&&CUR.id,d=CUR&&CUR.d,u=b&&b.dataset.u;
  if(a==="login")return login();
  if(a==="logout"){if(CUR)await leave(true);D=null;ls.del(DK);LB={mine:null,pub:[]};toast("Déconnecté de Discord");return view()}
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
  const own=d.meta.owner===D.id;if(!own)return;
  const P=`sv/${sid}`;
  if(a==="cut"){if(await guard(()=>put("PATCH",P+"/meta",{off:1,until:0}))!==undefined){toast("Serveur coupé");tick()}return}
  if(a==="cutfor"){const v=await dlg({title:"Couper pour une durée",text:"Les membres voient « serveur fermé ». Toi, tu y restes.",fields:[{id:"d",label:"Durée",type:"select",options:DURS,value:60}],ok:"Couper"});if(!v)return;
    const m=+v.d;if(await guard(()=>put("PATCH",P+"/meta",{off:1,until:m?rn()+m*60000:0}))!==undefined){toast("Serveur coupé");tick()}return}
  if(a==="reopen"){if(await guard(()=>put("PATCH",P+"/meta",{off:0,until:0}))!==undefined){toast("Serveur rouvert");tick()}return}
  if(a==="del"){const v=await dlg({title:"Supprimer le serveur",text:`Êtes-vous sûr ? « ${d.meta.name} » et toutes ses données seront supprimés immédiatement, sans retour possible.`,ok:"Supprimer",danger:true});if(!v)return;
    const ok=await guard(async()=>{await put("DELETE",P);await put("DELETE","sv_codes/"+d.meta.code);await put("DELETE","sv_pub/"+sid);await put("DELETE","sv_owner/"+D.id)});
    if(ok!==undefined){LB.mine=null;drop("Serveur supprimé.")}return}
  if(a==="pub"){const on=b.getAttribute("aria-checked")!=="true";
    if(await guard(async()=>{await put("PATCH",P+"/meta",{pub:on?1:0});on?await put("PUT","sv_pub/"+sid,{n:d.meta.name,c:d.meta.c}):await put("DELETE","sv_pub/"+sid)})!==undefined){toast(on?"Serveur public":"Serveur privé");tick()}return}
  if(a==="bn"){const on=b.getAttribute("aria-checked")!=="true";if(await guard(()=>put("PATCH",P+"/meta",{bn:on?1:0}))!==undefined){toast(on?"Bandeaux activés":"Bandeaux désactivés");tick()}return}
  if(a==="reg"){if(await guard(()=>put("PATCH",`${P}/members/${u}`,{r:+b.dataset.v}))!==undefined){toast(+b.dataset.v?"Nommé régulateur":"Régulateur retiré");tick()}return}
  if(a==="ren"){const x=d.members[u];if(!x)return;
    const v=await dlg({title:"Renommer",text:`Pseudo actuel : ${x.n}`,fields:[{id:"n",label:"Nouveau pseudo",value:x.n,max:20}],ok:"Renommer",
      check:v=>{const n=clean(v.n);if(n.length<3)return"Entre 3 et 20 caractères.";return Object.entries(d.members).some(([i,m])=>i!==u&&normS(m.n||"")===normS(n))?"Ce pseudo est déjà pris sur le serveur.":""}});
    if(v&&await guard(()=>put("PATCH",`${P}/members/${u}`,{n:clean(v.n)}))!==undefined){toast("Pseudo modifié");tick()}return}
  if(a==="kick"){const x=d.members[u];const v=await dlg({title:"Exclure du serveur",text:`${x&&x.n} sera renvoyé du serveur. Il pourra revenir avec le code.`,ok:"Exclure",danger:true});
    if(v&&await guard(()=>put("DELETE",`${P}/members/${u}`))!==undefined){toast("Membre exclu");tick()}return}
  if(a==="ban"||a==="banip"){const x=d.members[u];if(!x)return;
    const v=await dlg({title:a==="ban"?"Bannir le compte":"Bannir l’adresse IP",text:a==="ban"?`${x.n} ne pourra plus rejoindre ce serveur avec ce compte Discord.`:`Toute personne utilisant la même adresse IP que ${x.n} sera bloquée sur ce serveur.`,ok:"Bannir",danger:true});if(!v)return;
    const rec={n:x.n,t:rn()};
    if(await guard(async()=>{a==="ban"?await put("PUT",`${P}/ban/${u}`,rec):await put("PUT",`${P}/banip/${x.ih}`,rec);await put("DELETE",`${P}/members/${u}`)})!==undefined){toast("Sanction appliquée");tick()}return}
  if(a==="unban"){if(await guard(()=>put("DELETE",`${P}/${b.dataset.t}/${b.dataset.k}`))!==undefined){toast("Sanction levée");tick()}return}
}

/* ---------- démarrage ---------- */
async function boot(){
  let back=false;
  if(/access_token=|error=/.test(location.hash)){await oauthReturn();back=true}
  const cur=ls.get(CK);
  if(dOK()&&cur){const r=await guard(()=>joinId(cur,false,!back),"");if(r){ls.del(CK);toast(r)}}
  else if(cur)ls.del(CK);
  if(back)view();
}
window.SRV={view,boot,leave,loggedIn:dOK};
})();

<!doctype html>
<html lang="fr"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#162343">
<meta name="description" content="SSE+ - Votre appli de référence sur Seine Sud Est!.">
<title>SSE+</title>
<link rel="icon" type="image/png" href="https://image.noelshack.com/fichiers/2026/48/2/1795560462-gemini-generated-image-1geyxu1geyxu1gey-removebg-preview.png">
<link rel="apple-touch-icon" href="https://image.noelshack.com/fichiers/2026/48/2/1795560462-gemini-generated-image-1geyxu1geyxu1gey-removebg-preview.png">
<!--
  ==========================================================
  COULEURS DES LIGNES — Seine Sud Est (données de référence)
  ==========================================================
  Ligne | Couleur
  134   | #9a0e54
  135   | #ffbe00
  142   | #c4a2cb
  149   | #6e6e00
  233   | #008080
  242   | #003da4
  257   | #74dc65
  315   | #dbac29
  316   | #c21727
  433   | #00643c
  N76   | #f51c28
  Appliquées via LINE_COLOR (JS) : pastilles de ligne, grille de choix,
  fiches de service, barres et boutons.
-->
<style>
@font-face{font-family:Parisine;src:url(Parisine-Regular.otf) format("opentype");font-weight:400;font-style:normal;font-display:swap}@font-face{font-family:Parisine;src:url(Parisine-Bold.otf) format("opentype");font-weight:700;font-style:normal;font-display:swap}@font-face{font-family:Parisine;src:url(Parisine-Italic.otf) format("opentype");font-weight:400;font-style:italic;font-display:swap}@font-face{font-family:Parisine;src:url(Parisine-BoldItalic.otf) format("opentype");font-weight:700;font-style:italic;font-display:swap}
/* =========================================================
   THÈME UNIQUE — marine / bleu RATP / orange LED
   Surfaces claires sur fond marine, un seul jeu de couleurs.
   ========================================================= */
:root{
  --page:#0e1628;        /* fond de page */
  --bar:#162343;         /* barre du haut */
  --ink:#050d9e;         /* texte sur surface claire */
  --blue:#2458c4;        /* action principale */
  --blue-h:#2f66d8;      /* action principale (survol) */
  --blue-d:#173c8c;      /* bleu profond (hero) */
  --surface:#e6ebf5;     /* cartes */
  --surface-2:#f4f6fb;   /* champs / sous-blocs */
  --muted:#050d9e;       /* texte secondaire sur clair */
  --line:rgba(18,40,90,.14);
  --on-dark:#fff;
  --on-dark-2:rgba(255,255,255,.72);
  --glass:rgba(255,255,255,.12);
  --led:#ff8a00;         /* accent LED (focus, A/B, coches) */
  --warn-bg:#f3ead3;--warn-ink:#5f4a1c;--warn-bar:#d9b45a;
  --ok:#0a8a4a;--late:#d6281c;
  --y:#050d9e;           /* « à l’heure » = encre */
  --lc:#2458c4;          /* couleur de ligne (réglée par le JS) */
  --bf:brightness(0) invert(17%) sepia(95%) saturate(3500%) hue-rotate(215deg);
  --arr:none;            /* filtre des flèches : blanches par défaut */
  --r:16px;
}

*{box-sizing:border-box;margin:0;-webkit-tap-highlight-color:transparent}
html{background:var(--page);scroll-behavior:smooth;min-height:100%}
body{min-height:100vh;background:var(--page);color:var(--on-dark);font-family:Parisine,"Trebuchet MS",system-ui,sans-serif;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);overflow-x:hidden}
button,input,select,textarea{font-family:inherit}
button:focus-visible,input:focus-visible{outline:3px solid var(--led);outline-offset:2px}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}

main{position:relative;max-width:1100px;margin:auto;padding:clamp(16px,4vw,40px);padding-bottom:calc(60px + env(safe-area-inset-bottom))}
h1{font-size:clamp(34px,7vw,66px);line-height:1;color:var(--on-dark);font-weight:700;letter-spacing:-.02em;margin:.1em 0 .2em}
h2{font-size:clamp(28px,5.6vw,48px);line-height:1.05;letter-spacing:-.02em;margin:.1em 0 .25em;font-weight:700;color:var(--on-dark)}
.tag,.sec{font-size:12.5px;letter-spacing:.16em;text-transform:uppercase;font-weight:700;color:var(--on-dark-2)}
.sec{margin:28px 0 12px}
.hint{color:var(--on-dark-2);margin:6px 0 0;font-size:16px;line-height:1.4;max-width:560px}
.hero{margin:6px 0 20px}.hero .hint{margin:4px 0 0}
.hint .ico{display:none}
.v{animation:in .55s cubic-bezier(.2,.8,.2,1) both}
@keyframes in{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:none}}
@keyframes pop{from{transform:scale(.3)}to{transform:none}}
@keyframes pt{0%,49.99%{opacity:1}50%,100%{opacity:0}}

/* ---------- Images : flèches & logo RER ---------- */
.arr{display:inline-block;height:.82em;width:auto;vertical-align:-.08em;object-fit:contain;pointer-events:none;filter:var(--arr)}
.arr-dbl{display:inline;height:1.05em;max-height:18px;width:auto;vertical-align:-.18em;margin:0 5px;object-fit:contain;pointer-events:none;filter:var(--arr)}
.btn .arr{height:.9em;margin:0 4px}
.btn-idl{height:24px;width:auto;object-fit:contain;border-radius:4px;vertical-align:middle;pointer-events:none}
.rer{height:1.1em;width:auto;max-width:none;object-fit:contain;flex:none;vertical-align:-.16em;margin-left:15px;filter:none}

/* ---------- Surfaces claires : texte encre + flèches bleues ---------- */
.card,.row,.bcard,.lcard,.route,.srch{--arr:var(--bf)}
.card{background:var(--surface);color:var(--ink);border-radius:var(--r);padding:clamp(18px,3vw,28px);box-shadow:0 4px 14px rgba(0,0,0,.25)}
.lab{color:var(--muted);font-style:italic;font-size:15px}
.badge{display:inline-block;background:rgba(18,40,90,.1);color:var(--ink);padding:3px 11px;border-radius:99px;font-size:13.5px;font-weight:700}

/* ---------- Boutons ---------- */
.btn{font:inherit;font-weight:700;border:0;border-radius:12px;padding:12px 20px;cursor:pointer;background:var(--blue);color:#fff;--arr:none;transition:transform .15s,background .2s,opacity .2s;display:inline-flex;align-items:center;justify-content:center;gap:8px}
.btn.sm{padding:8px 14px;font-size:14px}
.btn[disabled]{opacity:.45;pointer-events:none;filter:grayscale(.5)}
/* secondaire sur fond sombre */
.btn.g{background:var(--glass);color:#fff;--arr:none}
/* secondaire sur carte claire */
.card .btn.g{background:#fff;color:var(--ink);--arr:var(--bf);box-shadow:inset 0 0 0 1px var(--line)}
.btn.g.on,.card .btn.g.on{background:var(--blue);color:#fff;--arr:none;box-shadow:none}
/* bouton blanc « commencer la ligne » */
.btn.sheet-go{background:#fff;color:var(--ink);--arr:var(--bf);box-shadow:0 1px 4px rgba(18,40,90,.18)}

.top{display:flex;align-items:center;gap:12px;margin-bottom:14px;flex-wrap:wrap}
.top .lg{height:48px;width:auto;border-radius:8px;display:block}
.top .btn{height:48px}

/* ---------- Barre du haut ---------- */
#hdr{position:sticky;top:0;z-index:30;padding-top:env(safe-area-inset-top);background:var(--bar);border-bottom:1px solid rgba(255,255,255,.08)}
#hdr .hi{max-width:1100px;margin:auto;display:flex;align-items:center;gap:12px 18px;flex-wrap:wrap;padding:10px clamp(16px,4vw,40px)}
.gt{margin-right:auto;min-width:0}
#hg{display:block;font-size:clamp(22px,5vw,32px);font-weight:700;line-height:1.05;letter-spacing:-.01em;color:#fff}
#hd{display:block;font-size:13px;color:var(--on-dark-2);margin-top:2px}#hd:first-letter{text-transform:uppercase}
#hc{font-variant-numeric:tabular-nums;font-weight:700;font-size:clamp(18px,3.6vw,24px);color:var(--led);background:#000;padding:6px 12px;border-radius:9px}
#hdr nav{display:flex;gap:4px;padding:4px;border-radius:14px;background:var(--glass)}
#hdr nav button{font:inherit;font-weight:700;border:0;border-radius:10px;padding:9px 20px;background:transparent;color:#fff;cursor:pointer;opacity:.78;transition:.2s}
#hdr nav button.on{background:var(--surface);color:var(--ink);opacity:1}

/* ---------- Départs ---------- */
.bd{display:flex;flex-direction:column;gap:12px}
.rowx{display:flex;gap:10px;align-items:stretch}
.pop .rowx{animation:in .55s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc(var(--i)*45ms)}
.row{flex:1;min-width:0;display:flex;align-items:stretch;min-height:86px;padding:0;overflow:hidden;font:inherit;text-align:left;cursor:pointer;border:0;border-radius:14px;background:var(--surface);color:var(--ink);box-shadow:0 4px 14px rgba(0,0,0,.25);transition:transform .15s,background .15s}
.row.off{cursor:default}
.rowx.off .row{background:#c3c9d8;box-shadow:0 2px 8px rgba(0,0,0,.15)}
.rowx.off .dn{color:#929292}
.rowx.off .tb b{opacity:.5}
.rowx.off .more{cursor:default;pointer-events:none;opacity:.35}
.lb{position:relative;isolation:isolate;flex:0 0 128px;width:128px;display:flex;align-items:center;justify-content:center;font-size:clamp(38px,8vw,56px);font-weight:700;letter-spacing:-.02em;background:var(--lc)}
.lb.tri:after{content:"";position:absolute;inset:0;z-index:-1;background:rgba(255,255,255,.5);clip-path:polygon(100% 0,100% 100%,0 100%);animation:pt 2s linear infinite}
.dn{flex:1;min-width:0;display:flex;align-items:center;gap:6px;padding:0 18px;color:var(--ink);font-weight:700;font-size:clamp(18px,3.8vw,30px);line-height:1.1}
.tb{display:grid;grid-template-columns:repeat(2,92px);gap:8px;align-items:center;padding:0 14px 0 6px}
.tb b{height:48px;display:flex;align-items:center;justify-content:center;border-radius:9px;background:#000;color:var(--led);font-size:26px;font-variant-numeric:tabular-nums}
.tb b.end{grid-column:1/-1;font-size:22px;padding:0 16px}
.more{flex:none;width:58px;display:grid;place-items:center;border:0;border-radius:14px;background:var(--glass);color:#fff;cursor:pointer;transition:background .2s}

/* ---------- Choix du sens ---------- */
.seg{display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:6px;margin:16px 0 18px;border-radius:20px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16)}
.seg button{font:inherit;color:#fff;background:transparent;border:0;border-radius:15px;padding:12px 16px;text-align:left;cursor:pointer;display:flex;flex-direction:column;gap:3px;min-width:0;--arr:none;transition:background .2s,color .2s}
.seg button small{font-size:11px;letter-spacing:.14em;text-transform:uppercase;opacity:.7}
.seg button b{display:flex;align-items:center;flex-wrap:wrap;gap:4px 8px;font-size:clamp(15px,3.4vw,21px);line-height:1.15}
.seg button:not(.on) .rer{background:#fff;border-radius:5px;padding:2px 3px}
.rer.r-gr,.rer.r-old{display:none}
.rowx.off .rer.r-on{display:none}.rowx.off .rer.r-gr{display:inline}
.seg button.on .rer.r-on{display:none}.seg button.on .rer.r-old{display:inline}
.seg button.on{background:var(--surface);color:var(--ink);--arr:var(--bf)}

/* ---------- Partiel libre ---------- */
.pl{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(300px,1fr);gap:18px;align-items:start}
.srch{display:flex;align-items:center;gap:10px;padding:0 14px;border-radius:14px;background:#fff;box-shadow:inset 0 0 0 1px #c5cde0;color:var(--muted)}
.srch:focus-within{box-shadow:inset 0 0 0 2px var(--blue)}
.srch input{flex:1;min-width:0;border:0;outline:0;background:none;font:inherit;color:var(--ink);padding:13px 0}
.rl{list-style:none;margin:12px 0 0;padding:0}
.rl li{position:relative}
.rl li:before,.rl li:after{content:"";position:absolute;left:21px;width:6px;margin-left:-3px;top:0;bottom:0;background:var(--lc)}
.rl li:before{opacity:.25}
.rl li:first-child:before{top:50%}.rl li:last-child:before{bottom:50%}
.rl li:after{opacity:0;transition:opacity .25s;pointer-events:none}
.rl li.lit:after,.rl li.a:after,.rl li.b:after{opacity:1}
.rl li.a:after{top:50%}.rl li.b:after{bottom:50%}
.rl button{position:relative;z-index:1;display:flex;align-items:center;gap:12px;width:100%;min-height:54px;padding:6px 10px 6px 0;border:0;background:none;color:var(--ink);font:inherit;text-align:left;cursor:pointer;border-radius:14px;transition:background .15s,opacity .2s}
.pin{flex:none;width:42px;display:grid;place-items:center}
.pin i{width:18px;height:18px;border-radius:50%;background:#fff;border:4px solid var(--lc);box-shadow:0 0 0 2px rgba(18,40,90,.18);display:grid;place-items:center;font:700 15px/1 Parisine,system-ui,sans-serif;font-style:normal;color:#fff;transition:all .2s}
.rl li.lit .pin i{border-color:var(--ink)}
.rl li.a .pin i,.rl li.b .pin i{width:34px;height:34px;border:0;background:var(--ink);box-shadow:0 0 0 3px var(--led)}
.rl li.a .pin i:after{content:"A"}.rl li.b .pin i:after{content:"B"}
.rl li.dflt .pin i{opacity:.6}
.rl li.out button{opacity:.5}
.rl .nm{flex:1;min-width:0;display:flex;align-items:center;flex-wrap:wrap;gap:4px 8px;font-weight:700;font-size:clamp(16px,3.2vw,19px);line-height:1.2}
.rl li.a .nm:after,.rl li.b .nm:after{font-size:10.5px;letter-spacing:.1em;text-transform:uppercase;padding:3px 9px;border-radius:99px;color:#fff;background:var(--ink)}
.rl li.a .nm:after{content:"Départ"}
.rl li.b .nm:after{content:"Arrivée";background:var(--led);color:#000}
.rl li.dflt .nm:after{content:"Terminus"}
.sum{position:sticky;top:98px;display:flex;flex-direction:column;gap:14px}
.route{display:flex;flex-direction:column;gap:10px;padding:14px;border-radius:14px;background:var(--surface-2);box-shadow:inset 0 0 0 1px var(--line)}
.pt{display:flex;align-items:center;gap:12px;min-width:0;font-weight:700;font-size:clamp(17px,3.6vw,21px);line-height:1.15;color:var(--ink)}
.pt em,.pt small{font-style:normal;font-weight:400;color:var(--muted);font-size:.8em;margin-left:6px}
.pn{flex:none;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:var(--ink);color:#fff;font-size:14px;font-style:normal;font-weight:700}
.pn.b{background:var(--led);color:#000}
.mt,.chips{display:flex;gap:8px;flex-wrap:wrap}
.ck{flex:none;font:inherit;font-weight:700;font-size:20px;line-height:1.1;display:flex;flex-direction:column;align-items:center;gap:2px;padding:9px 13px;border:0;border-radius:10px;cursor:pointer;background:#000;color:var(--led);transition:transform .15s;font-variant-numeric:tabular-nums}
.ck small{white-space:nowrap;font-size:11px;font-weight:400;color:#aaa}
.sum .act{margin:0}.sum .act .btn{flex:1 1 100%;font-size:18px;padding:16px}
.two{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.two .btn{padding:10px 8px;font-size:14px}

/* ---------- Régulation en cours ---------- */
.cols{display:grid;grid-template-columns:1.35fr 1fr;gap:18px}
.dest{font-size:clamp(22px,4vw,36px);font-weight:700;margin:4px 0 14px;display:flex;align-items:center;flex-wrap:wrap;gap:10px;color:var(--ink)}
.next{font-size:clamp(32px,6.5vw,66px);font-weight:700;color:var(--ink);line-height:1.08;min-height:2em;animation:in .45s both}
.nx{display:flex;align-items:center;gap:.35em}
.dot{flex:none;width:.68em;height:.68em;border-radius:50%;background:#fff;border:.15em solid var(--lc);animation:pop .5s both}
.rm{margin:6px 0 0;font-size:14px;color:var(--muted);font-variant-numeric:tabular-nums;min-height:1.4em}
.bar{height:9px;background:rgba(18,40,90,.14);border-radius:9px;margin:16px 0;overflow:hidden}
.bar i{display:block;height:100%;width:0;background:var(--lc);border-radius:9px;transition:width .8s cubic-bezier(.2,.8,.2,1)}
.list{list-style:none;padding:0;margin:4px 0 0;position:relative}
.list li{position:relative;padding:11px 0 11px 42px;font-size:clamp(16px,2.4vw,20px);color:var(--ink);animation:in .5s both;background:linear-gradient(var(--lc),var(--lc)) 8px 0/4px 100% no-repeat}
.list li:first-child{background-size:4px 50%;background-position:8px 100%;font-weight:700}
.list li:last-child{background-size:4px 50%;background-position:8px 0}
.list li:only-child{background:none}
.list li:before{content:"";box-sizing:border-box;position:absolute;left:0;top:50%;width:20px;height:20px;margin-top:-10px;border-radius:50%;background:#fff;border:4px solid var(--lc);box-shadow:0 0 0 2px rgba(18,40,90,.2)}
.list li.t:before{box-shadow:0 0 0 3px var(--ink)}
.tm{float:right;color:var(--muted);font-size:14px;font-weight:400;font-variant-numeric:tabular-nums;margin-left:12px}
.dep{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:14px}
.dep .lab{font-size:14px}
.dep input[type=time]{font:inherit;padding:10px 14px;border-radius:12px;background:#fff;color:var(--ink);border:1px solid #b9c2d8;color-scheme:light}
.dep .btn{padding:10px 14px;font-size:14px}
.delta{text-align:center;display:flex;flex-direction:column;justify-content:center}
.num{font-size:clamp(64px,14vw,120px);font-weight:700;line-height:1;transition:color .4s;font-variant-numeric:tabular-nums;margin:8px 0}
.st{font-size:20px;font-weight:700;letter-spacing:.06em;transition:color .4s}
.ctl{display:flex;gap:10px;justify-content:center;margin-top:16px;flex-wrap:wrap}
.ctl .btn{min-width:62px;font-size:24px}
.act{display:flex;gap:10px;margin-top:20px;flex-wrap:wrap}
.act .btn{flex:1 1 210px;font-size:18px;padding:15px 18px}

/* ---------- Fiches : choix des bus / lignes ---------- */
.steps{display:flex;gap:8px;margin:14px 0 6px}
.steps i{width:34px;height:6px;border-radius:6px;background:rgba(255,255,255,.2)}
.steps i.on{background:var(--led)}
.bgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:14px;margin-bottom:18px}
.bcard{position:relative;display:block;padding:0;margin:0;border:0;border-radius:var(--r);overflow:hidden;background:var(--surface);cursor:pointer;font:inherit;color:var(--ink);text-align:left;box-shadow:0 2px 8px rgba(0,0,0,.2);transition:transform .15s}
.bcard .bimg{display:block;width:100%;height:auto}
.bcard .bn{display:block;padding:8px 12px;font-weight:700;font-size:14.5px;color:var(--ink)}
.bcard .tick{position:absolute;top:0;right:0;width:30px;height:30px;display:none;align-items:center;justify-content:center;background:var(--led);color:#000;font-weight:900;border-bottom-left-radius:14px}
.bcard.on{outline:3px solid var(--led);outline-offset:-3px}.bcard.on .tick{display:flex}
.bcard.free{cursor:default}

/* ---------- Fiche de service « ma journée » ---------- */
#f-view .card{background:linear-gradient(135deg,#2358c9,var(--blue-d));color:#fff;box-shadow:none;--arr:none}
#f-view .card .lab{color:var(--on-dark-2)}
#f-view .f-bus{font-size:24px;font-weight:700;color:#fff}
#f-view .card .badge{background:rgba(255,255,255,.16);color:#fff}
.f-head{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px}
.f-meta{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
.f-launch-bar{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px;padding-top:14px;border-top:1px solid rgba(255,255,255,.22)}

.f-sheet{display:grid;grid-template-columns:28px 1fr;gap:0 14px;align-items:start;position:relative}
.f-rail{position:relative;width:28px;min-height:100%}
.f-rail-line{position:absolute;left:50%;width:3px;margin-left:-1.5px;background:repeating-linear-gradient(to bottom,rgba(255,255,255,.4) 0 6px,transparent 6px 12px);z-index:0}
.f-node{position:absolute;left:50%;width:20px;height:20px;margin-left:-10px;margin-top:-10px;border-radius:50%;border:4px solid #fff;background:var(--blue-d);z-index:1}
.f-blocks{display:flex;flex-direction:column;gap:12px}

.f-card{position:relative;overflow:hidden;border-radius:var(--r);padding:16px 20px 16px 24px;background:var(--surface);color:var(--ink);--arr:var(--bf);animation:in .45s both}
.f-card:before{content:"";position:absolute;left:0;top:0;bottom:0;width:6px;background:var(--lc,#8da0c8)}
.f-card.run{background:var(--surface-2)}
.f-card.brk{background:var(--warn-bg);color:var(--ink);padding:14px 20px 14px 24px}
.f-card.brk:before{background:var(--warn-bar)}
.f-card.brk .lab{color:var(--ink)}
.f-row{display:flex;align-items:center;gap:14px}
.f-ico{height:38px;width:auto;max-width:52px;object-fit:contain;flex:none}
.f-title{font-size:clamp(19px,3vw,25px);font-weight:700;line-height:1.15;color:var(--ink);display:flex;align-items:center;flex-wrap:wrap;gap:4px 8px}
.f-card.brk .f-title{color:var(--ink)}
.f-sub{font-size:clamp(15px,2.3vw,19px);font-weight:700;display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:3px;color:var(--ink)}
.f-route{position:relative;margin-top:14px;display:flex;flex-direction:column;gap:10px}
.f-route:before{content:"";position:absolute;left:5px;top:9px;bottom:9px;width:4px;border-radius:2px;background:var(--lc)}
.f-pt{position:relative;display:flex;align-items:center;gap:12px;font-size:15px;font-weight:700;color:var(--ink);z-index:1}
.f-pt span.o{width:14px;height:14px;border-radius:50%;background:#fff;border:4px solid var(--ink);flex:none}
.f-line-tag{position:relative;display:flex;align-items:center;gap:10px;padding-left:28px;font-size:14px;color:var(--ink);z-index:1}
.f-line-tag em{color:var(--muted)}
.f-line-tag img.hlp-lg{height:30px;width:auto;object-fit:contain;border-radius:5px;flex:none}
.f-card .badge{background:#fff;box-shadow:inset 0 0 0 1px var(--line)}
.f-endpoints{margin-top:12px;padding-top:10px;border-top:1px solid var(--line);display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:10px;font-size:14px;color:var(--ink)}
.f-endpoints b{display:block;color:var(--muted);font-weight:400;font-style:italic;font-size:12.5px}


/* ---------- Pastilles de ligne (couleurs Seine Sud Est) ---------- */
.lbg{display:inline-flex;align-items:center;justify-content:center;flex:none;background:linear-gradient(160deg,color-mix(in srgb,var(--lc) 86%,#fff),var(--lc) 60%);color:var(--li,#fff);font-weight:800;letter-spacing:-.01em;line-height:1;font-variant-numeric:tabular-nums;white-space:nowrap;pointer-events:none;box-shadow:inset 0 -2px 0 rgba(0,0,0,.2),inset 0 1px 0 rgba(255,255,255,.28),0 2px 6px color-mix(in srgb,var(--lc) 45%,transparent)}
.lbg.s{font-size:14px;height:24px;min-width:38px;padding:0 9px;border-radius:7px}
.lbg.m{font-size:18px;height:34px;min-width:52px;padding:0 12px;border-radius:10px}
.lbg.l{font-size:21px;height:40px;min-width:60px;padding:0 14px;border-radius:12px}
.lbg.xl{font-size:26px;height:48px;min-width:72px;padding:0 16px;border-radius:13px}

/* ---------- Menu des lignes ---------- */
.cnt{display:inline-flex;gap:4px;padding:5px;border-radius:16px;background:rgba(18,40,90,.08);margin-bottom:18px}
.cnt button{font:inherit;font-weight:800;font-size:20px;min-width:54px;height:46px;border:0;border-radius:12px;background:transparent;color:var(--ink);cursor:pointer;transition:background .2s,color .2s,transform .15s,box-shadow .2s}
.cnt button.on{background:var(--blue);color:#fff;box-shadow:0 4px 12px rgba(36,88,196,.45)}
.line-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:14px}
.lcard{position:relative;display:flex;flex-direction:column;padding:0;border:0;border-radius:18px;overflow:hidden;background:#fff;color:var(--ink);font:inherit;text-align:left;cursor:pointer;box-shadow:0 2px 10px rgba(18,40,90,.16);transition:transform .18s,box-shadow .18s;--arr:var(--bf)}
.lcard .lh{display:flex;align-items:center;justify-content:space-between;padding:12px 16px;background:linear-gradient(135deg,color-mix(in srgb,var(--lc) 82%,#fff),var(--lc) 55%,color-mix(in srgb,var(--lc) 78%,#000));color:var(--li)}
.lcard .ln{font-size:34px;font-weight:800;letter-spacing:-.02em;line-height:1}
.lcard .lk{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;border:2.5px solid color-mix(in srgb,var(--li) 55%,transparent);color:transparent;font-weight:900;font-size:16px;transition:all .18s}
.lcard .lb2{display:flex;flex-direction:column;gap:4px;padding:13px 16px 15px;font-size:13.5px;line-height:1.3;font-weight:600}
.lcard .lb2 .sep-v{line-height:1}
.lcard.on{box-shadow:0 0 0 3px #fff,0 0 0 6px var(--lc),0 12px 26px rgba(0,0,0,.3);transform:translateY(-2px)}
.lcard.on .lk{background:var(--li);border-color:var(--li);color:var(--lc)}
.lcard.on .lb2{background:color-mix(in srgb,var(--lc) 12%,#fff)}
@media(max-width:560px){.line-cards{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.lcard .ln{font-size:28px}.lcard .lb2{font-size:12.5px;padding:11px 12px 13px}.lcard .lh{padding:10px 12px}}

/* ---------- Fiches de service : couleurs de ligne ---------- */
.f-card.run,.f-card.hlp{background:linear-gradient(100deg,color-mix(in srgb,var(--lc) 15%,#fff) 0%,#fff 62%);box-shadow:0 0 0 1px color-mix(in srgb,var(--lc) 24%,transparent),0 4px 14px rgba(0,0,0,.18)}
.f-card.run:before,.f-card.hlp:before{width:9px;background:linear-gradient(180deg,var(--lc),color-mix(in srgb,var(--lc) 65%,#000))}
.f-card.run .f-endpoints{border-top-color:color-mix(in srgb,var(--lc) 30%,transparent)}
.f-card.run .badge{background:color-mix(in srgb,var(--lc) 14%,#fff);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--lc) 35%,transparent)}
.f-card.run .f-endpoints b{color:color-mix(in srgb,var(--lc) 55%,var(--ink))}
.f-card.run .btn.sheet-go{background:linear-gradient(160deg,color-mix(in srgb,var(--lc) 86%,#fff),var(--lc));color:var(--li);box-shadow:0 3px 10px color-mix(in srgb,var(--lc) 45%,transparent)}
.f-card.run:not(.lt) .btn.sheet-go{--arr:none}
.f-card.run .btn.sheet-go .lbg{background:var(--li);color:var(--lc);box-shadow:none}
.f-pt span.o{border-color:var(--lc,var(--ink))}
.f-card.brk{background:linear-gradient(100deg,#f6edd4,#fbf6e8)}
.f-node{background:var(--lc,var(--blue-d));box-shadow:0 0 0 3px rgba(255,255,255,.18)}


/* ---------- Responsive ---------- */
@media(max-width:860px){
  .pl{grid-template-columns:minmax(0,1fr)}.pl>*{min-width:0}
  .sum{top:auto;bottom:calc(10px + env(safe-area-inset-bottom));z-index:15;gap:10px;padding:14px;box-shadow:0 -6px 24px rgba(0,0,0,.4)}
  .sum .h{display:none}
  .chips{flex-wrap:nowrap;overflow-x:auto}
  .route{flex-direction:row;flex-wrap:wrap;gap:8px 16px}
}
@media(max-width:820px){.cols{grid-template-columns:1fr}}
@media(max-width:560px){
  #hdr nav{order:3;width:100%}#hdr nav button{flex:1}
  .lb{flex-basis:86px;width:86px;font-size:36px}.dn{padding:0 8px;font-size:15px;overflow:hidden;flex-wrap:wrap}
  .tb{grid-template-columns:repeat(2,54px);gap:4px;padding:0 6px 0 0}.tb b{height:40px;font-size:18px}.tb b.end{font-size:15px;padding:0 8px}
  .more{width:42px}.rowx{gap:6px}
}

/* =========================================================
   REFONTE PROPRE — indices plats (comme l'accueil), menu des lignes, fiche
   ========================================================= */
.lbg{background:var(--lc);color:var(--li,#fff);font-weight:700;letter-spacing:0;box-shadow:none;border-radius:7px}
.lbg.s{font-size:15px;height:24px;min-width:40px;padding:0 8px;border-radius:6px}
.lbg.m{font-size:19px;height:32px;min-width:52px;padding:0 10px;border-radius:8px}
.lbg.l{font-size:24px;height:40px;min-width:62px;padding:0 12px;border-radius:9px}
.lbg.xl{font-size:28px;height:48px;min-width:72px;padding:0 14px;border-radius:10px}

/* Menu des lignes : panneau gris légèrement plus clair que le fond */
.card.pk{background:#171f33;color:#fff;box-shadow:none;--arr:none}
.card.pk .lab{color:var(--on-dark-2);font-style:normal;font-size:14px}
.pk .cnt{background:rgba(255,255,255,.06);border-radius:14px;padding:4px;gap:2px;margin-bottom:18px}
.pk .cnt button{color:#fff;opacity:.75;border-radius:10px;height:42px;min-width:50px;font-weight:700}
.pk .cnt button.on{background:var(--blue);color:#fff;opacity:1;box-shadow:none}
.pk .line-cards{grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:10px}
.pk .lcard{flex-direction:row;align-items:stretch;min-height:74px;border-radius:12px;background:#222c45;color:#fff;box-shadow:none;--arr:none;transition:background .15s,box-shadow .15s}
.pk .lcard .lbk{flex:0 0 76px;display:flex;align-items:center;justify-content:center;background:var(--lc);color:var(--li);font-size:30px;font-weight:700;letter-spacing:-.01em}
.pk .lcard .lb2{flex:1;min-width:0;justify-content:center;gap:2px;padding:10px 12px 10px 14px;font-size:14px;font-weight:700;line-height:1.25;color:#fff}
.pk .lcard .lb2 span{overflow:hidden;text-overflow:ellipsis}
.pk .lcard .lb2 .sep-v .arr{height:.78em;opacity:.6;margin:0}
.pk .lcard .lk{align-self:center;flex:none;margin-right:14px;width:24px;height:24px;font-size:13px;border:2px solid rgba(255,255,255,.28);color:transparent;background:transparent}
.pk .lcard.on{background:#2a3554;box-shadow:inset 0 0 0 2px #fff;transform:none}
.pk .lcard.on .lb2{background:none}
.pk .lcard.on .lk{background:#fff;border-color:#fff;color:#171f33}
@media(max-width:560px){.pk .line-cards{grid-template-columns:1fr;gap:8px}.pk .lcard .lbk{font-size:28px;flex-basis:68px}.pk .lcard .lb2{font-size:14px;padding:10px 12px}}

/* Fiche de service : tout à plat */
#f-view .card{background:#1d4ab0;box-shadow:none;border-radius:var(--r)}
#f-view .f-bus{font-size:26px;font-weight:700}
#f-view .card .badge{background:rgba(255,255,255,.14);box-shadow:none;font-weight:700}
.f-launch-bar{gap:10px;margin-top:16px;padding-top:16px;border-top:1px solid rgba(255,255,255,.18)}
.f-launch-bar .btn.sheet-go{background:#fff;color:var(--ink);box-shadow:none;border-radius:10px}
.f-rail-line{background:repeating-linear-gradient(to bottom,rgba(255,255,255,.28) 0 6px,transparent 6px 12px)}
.f-node{background:var(--lc,var(--blue-d));border-color:var(--page);box-shadow:none}
.f-blocks{gap:10px}
.f-card{border-radius:14px;padding:16px 20px 16px 26px;box-shadow:none;background:#fff}
.f-card:before{width:6px;background:var(--lc,#8da0c8)}
.f-card.walk{background:#e6ebf5}
.f-card.walk:before{background:#9aa8c9}
.f-card.run,.f-card.hlp{background:#fff;box-shadow:none}
.f-card.run:before,.f-card.hlp:before{width:6px;background:var(--lc)}
.f-card.brk{background:#efe9da;box-shadow:none;padding:14px 20px 14px 26px}
.f-card.brk:before{background:#c9b27a}
.f-card.brk .lab{font-style:normal;font-size:14px;color:#6b5f3f}
.f-title{font-size:clamp(18px,2.8vw,23px)}
.f-top{display:flex;align-items:center;gap:14px}
.f-times{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-top:12px}
.f-time{font-size:15px;font-weight:700;color:var(--ink);font-variant-numeric:tabular-nums;background:#eef1f8;border-radius:8px;padding:6px 11px}
.f-card.run .btn.sheet-go{background:var(--blue);color:#fff;box-shadow:none;border-radius:10px;--arr:none}
.f-card.run .btn.sheet-go .lbg{background:var(--lc);color:var(--li)}
.f-card .badge,.f-card.run .badge{background:#eef1f8;box-shadow:none}
.f-card.run .f-endpoints{border-top:1px solid #e3e8f3;margin-top:14px;padding-top:12px}
.f-card.run .f-endpoints b{color:var(--muted);font-style:normal;font-size:12.5px;margin-bottom:2px}
.f-route:before{width:4px;background:var(--lc)}
.f-line-tag img.hlp-lg{height:auto}
@media(max-width:560px){.f-card{padding:14px 14px 14px 22px}.f-times .btn{flex:1 1 100%}}

/* =========================================================
   ÉCRANS NV — choix des véhicules, choix des lignes, régulation
   (surcouche plein écran, indépendante du thème de l'accueil)
   ========================================================= */
html.nv-open,html.nv-open body{overflow:hidden}
#nv{position:fixed;inset:0;z-index:200;font-family:Parisine,"Trebuchet MS",system-ui,sans-serif;--arr:none;animation:nvin .25s ease-out both}
#nv[hidden]{display:none}
@keyframes nvin{from{opacity:0}to{opacity:1}}
:where(#nv) *{box-sizing:border-box;margin:0}
#nv button{font:inherit;cursor:pointer;border:0;-webkit-tap-highlight-color:transparent}
.nv-sc{position:absolute;inset:0;display:flex;flex-direction:column;background:#666;color:#fff;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)}
.nv-top{flex:none;background:#4b4848;padding:6px 14px 8px;border-bottom:1px solid #353333;box-shadow:0 2px 4px rgba(0,0,0,.35);position:relative;z-index:2}
.nv-top h1{font-size:28px;line-height:1.1;font-weight:700;letter-spacing:0;margin:0;color:#fff;display:flex;align-items:center;gap:6px}
.nv-top h1 .arr{height:.78em;margin:0}
.nv-top p{font-style:italic;font-size:13px;color:#fff;margin:0;line-height:1.25}
.nv-mid{flex:1;min-height:0;overflow:auto;padding:14px 14px 22px}
.nv-bot{flex:none;background:#4b4848;border-top:1px solid #353333;padding:7px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;position:relative;z-index:2}
.nv-red{background:#d0191f;color:#fff;font-weight:700;font-size:20px;height:44px;padding:0 24px 0 14px;border-radius:5px;display:flex;align-items:center;gap:14px;box-shadow:0 2px 3px rgba(0,0,0,.4);transition:background .15s,transform .15s}
.nv-red .arr{height:.9em;margin:0}
.nv-gray{background:#a3a3a3;color:#fff;font-weight:700;font-size:20px;height:44px;min-width:min(425px,55vw);padding:0 14px 0 14px;border-radius:5px;display:flex;align-items:center;justify-content:space-between;gap:30px;box-shadow:0 2px 3px rgba(0,0,0,.35);transition:background .15s,transform .15s}
.nv-gray .arr{height:.9em;margin:0}
.nv-top.cn{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
.nv-cnt{display:flex;align-items:center;gap:8px;color:#fff;font-size:14px;font-weight:700}
.nv-cnt button{width:34px;height:34px;border-radius:5px;background:transparent;color:#fff;font-size:20px;font-weight:700;line-height:1;box-shadow:inset 0 0 0 1px rgba(255,255,255,.35);transition:background .15s}
.nv-cnt b{min-width:26px;text-align:center;font-size:22px;color:#ff8a00;font-variant-numeric:tabular-nums}
.nv-mini{display:flex;gap:8px}
.nv-mini button{background:transparent;color:#fff;font-size:13px;font-weight:700;padding:8px 12px;border-radius:5px;box-shadow:inset 0 0 0 1px rgba(255,255,255,.35);transition:background .15s}

/* ---- Écran 1 : constructeurs + véhicules ---- */
.nv-pan{max-width:1225px;margin:0 auto;background:#555;border:1px solid #444;border-radius:9px;padding:8px;box-shadow:0 2px 8px rgba(0,0,0,.3)}
.nv-tabs{display:grid;grid-template-columns:repeat(7,minmax(104px,1fr));gap:10px;overflow-x:auto;padding-bottom:2px}
.nv-tab{height:44px;border:0;border-radius:6px;isolation:isolate;background:none;display:flex;align-items:center;justify-content:center;padding:0;cursor:pointer}
.nv-tab img{width:100%;height:100%;object-fit:contain;pointer-events:none;transition:filter .15s,transform .15s}
.nv-tab.on{background:#0b94ff}.nv-tab.on img{filter:invert(1);mix-blend-mode:lighten}
.nv-cards{margin-top:8px;display:flex;flex-wrap:wrap;gap:10px;padding:8px 6px 12px;min-height:290px;background:#666;border-radius:6px;align-content:flex-start}
.nv-bc{position:relative;width:160px;height:250px;border-radius:6px;padding:0;background:transparent;box-shadow:none;transition:transform .2s,box-shadow .2s;animation:nvcard .35s both}
@keyframes nvcard{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
.nv-bc.on{box-shadow:none}
.nv-bw{position:absolute;inset:0;border-radius:5px;overflow:hidden}
.nv-bw img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .35s}

.nv-bt{position:absolute;left:7px;right:26px;bottom:7px;z-index:1;text-align:left;color:#fff;pointer-events:none}
.nv-bt b{display:block;font-size:14.5px;line-height:1.1;font-weight:800;text-shadow:0 1px 3px rgba(0,0,0,.7)}
.nv-bt small{display:block;font-size:8px;letter-spacing:.04em;text-transform:uppercase;margin-top:2px;text-shadow:0 1px 2px rgba(0,0,0,.7)}
.nv-ck{position:absolute;right:-9px;bottom:-9px;width:28px;height:28px;object-fit:contain;opacity:0;transform:scale(.3);transition:opacity .18s,transform .22s cubic-bezier(.3,1.6,.5,1);pointer-events:none;z-index:3}
.on>.nv-ck{opacity:1;transform:none}
.nv-empty{color:rgba(255,255,255,.7);font-style:italic;padding:12px}

/* ---- Écran 2 : lignes du réseau ---- */
.nv-grid{display:grid;grid-template-columns:repeat(4,190px);gap:10px 8px;justify-content:center;padding-top:6px}
.nv-lt{position:relative;width:190px;height:197px;border-radius:5px;padding:0;background:transparent;box-shadow:none;transition:transform .22s,box-shadow .22s;animation:nvcard .35s both}
.nv-lt.on{box-shadow:0 0 0 3px #fff}
.nv-lw{position:absolute;inset:0;border-radius:5px;overflow:hidden}
.nv-lw img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .4s,filter .25s}

.nv-ov{position:absolute;left:6px;right:6px;bottom:6px;z-index:2;text-align:left;pointer-events:none;color:#fff}
.nv-lg{display:flex;align-items:center;gap:6px;margin-bottom:6px}
.nv-lg .nv-bus{font-size:12px}
.nv-lg .nv-bus.n{font-size:22px}
.nv-lg .nv-pill{font-size:13px;padding:2px 7px;min-width:30px}
.nv-tx{display:block;font-size:11px;font-weight:800;line-height:1.3;text-shadow:0 1px 3px rgba(0,0,0,.85)}
.nv-tx .arr-dbl{height:.95em;margin:0 0 0 4px;vertical-align:-.12em}
.nv-tx .nv-rer{margin-left:3px}
.nv3-ls .nv-rer{font-size:.74em;margin-left:4px}.nv-tx .nv-rer{font-size:.78em}
.nv-tr{width:.95em;height:.95em;vertical-align:-.12em;margin-left:3px}

/* ---- pastille BUS / ligne / RER (partagé) ---- */
.nv-bus{font-weight:800;font-size:13px;letter-spacing:.02em;line-height:1;padding:2px 1px;border-top:2px solid #fff;border-bottom:2px solid #fff;display:inline-block;color:#fff}
.nv-bus.n{border:0;font-size:26px;padding:0}.nv-bus.n sup{font-size:.55em;vertical-align:.5em}
.nv-pill{font-style:normal;font-weight:800;font-size:14px;line-height:1;padding:3px 8px;border-radius:4px;background:var(--lc);min-width:34px;text-align:center;display:inline-block;color:var(--li,#fff)}
.nv-rer{display:inline-block;border:1.6px solid currentColor;border-radius:4px;font-size:.5em;font-weight:800;line-height:1;padding:.16em .26em .12em;letter-spacing:.02em;vertical-align:.25em;font-style:normal}

/* ---- Écran 3 : régulation ---- */
.nv3{position:absolute;inset:0;display:flex;flex-direction:column;background:#dcdcdc;color:#25303B;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)}
.nv3-h{flex:none;height:58px;display:flex;align-items:center;gap:14px;padding:0 16px;background:linear-gradient(#4a4a4a,#363636);border-bottom:2px solid #2b2b2b;color:#fff;box-shadow:0 2px 4px rgba(0,0,0,.4);position:relative;z-index:2}
.nv3-logo{display:flex;align-items:center;gap:7px;background:none;color:#fff;padding:0;transition:opacity .15s}
.nv3-dir{margin-right:auto;margin-left:2px;display:flex;flex-direction:column;line-height:1;min-width:0}
.nv3-dir small{font-size:9px;font-style:italic}
.nv3-dir b{font-size:22px;font-weight:700;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.nv3-clk{background:#25303B;color:#ff7a00;font-weight:800;font-size:32px;line-height:1;padding:7px 14px;border-radius:7px;font-variant-numeric:tabular-nums;cursor:pointer;user-select:none}
.nv3-b{flex:1;min-height:0;display:grid;grid-template-columns:minmax(250px,26%) 7px minmax(0,1.13fr) minmax(0,1fr);gap:0 8px;padding:8px 8px 8px}
.nv3-c{background:#fff;border-radius:5px;box-shadow:0 1px 3px rgba(0,0,0,.35);padding:8px 10px;position:relative;min-height:0}
.nv3-lab{display:block;font-size:11.5px;font-style:italic;color:#25303B;line-height:1.2}
.nv3-bar{background:var(--lc);border-radius:4px}
.nv3-l{display:flex;flex-direction:column;overflow:hidden}
.nv3-ns{display:flex;justify-content:space-between;align-items:flex-start;gap:8px;margin-top:3px}
.nv3-ns span{display:inline-block;font-size:clamp(20px,2.1vw,28px);font-weight:800;line-height:1.15;border-bottom:2px solid #25303B;padding-bottom:2px;min-width:0}
.nv3-ns em{font-size:11px;font-style:italic;padding-top:8px;white-space:nowrap}
.nv3-ls{position:relative;overflow:hidden;flex:1;min-height:0;list-style:none;padding:0 0 0 4px;margin:22px 0 0;display:flex;flex-direction:column}
.nv3-ls li{position:relative;z-index:1;flex:0 0 var(--rh,44px);display:flex;align-items:center;gap:10px}
/* un seul trait continu : de la 1re à la dernière pastille, jamais au-delà */
.nv3-trk{position:absolute;left:9.5px;top:calc(var(--rh,44px)/2);width:3px;height:0;border-radius:2px;background:var(--lc);transition:height var(--td,.4s) cubic-bezier(.2,.8,.2,1);pointer-events:none;z-index:0}
.nv-dot{position:relative;z-index:1;flex:none;width:14px;height:14px;border-radius:50%;background:var(--lc);border:2px solid #25303B;transition:width .3s cubic-bezier(.3,1.4,.5,1),height .3s cubic-bezier(.3,1.4,.5,1),margin .3s,background .3s,border-width .3s,box-shadow .3s}
/* terminus : pastille plus grande, bague blanche cerclée */
.nv3-ls li.l .nv-dot{width:24px;height:24px;margin:0 -5px;background:#fff;border:4px solid #25303B;box-shadow:0 0 0 2px var(--lc)}
.nv3-ls li.l b{font-size:16px}
/* terminus : nom encadré de noir */
.nv3-ls li.l b{background:#000;color:#fff;border:0;outline:0;box-shadow:none;border-radius:3px;padding:3px 10px;align-self:center}
/* dernier arrêt affiché qui n'est pas le terminus : la ligne s'efface en fondu */
.nv3-ls li.cut:after{content:"";position:absolute;left:5.5px;top:50%;width:3px;height:calc(var(--rh,44px)/2);background:linear-gradient(to bottom,var(--lc),transparent);pointer-events:none;z-index:0}
.nv3-ls li.nv3-endn{flex:0 0 auto;font-size:13.5px;font-style:italic;opacity:.7;padding:4px 0}
.nv3-ls b{font-size:13px;font-weight:800;line-height:1.15;min-width:0}
.nv3-ls em{margin-left:auto;font-size:10.5px;font-style:italic;white-space:nowrap}
.nv3-m{display:grid;grid-template-rows:1fr 1fr 1.25fr;gap:8px;min-height:0;margin-right:8px}
.nv3-cons{overflow:auto}
.nv3-cons p{font-size:13.5px;line-height:1.3;margin-top:5px}
.nv3-cons p.f{font-weight:800}
.nv3-tools{display:flex;gap:26px;align-items:flex-start;margin-top:4px}
.nv3-dlt{width:100px;flex:none}
.nv3-dbox{overflow:hidden;padding-left:6px;padding-right:6px;background:#25303B;color:#fff;border-radius:6px;height:90px;display:flex;align-items:baseline;justify-content:center;gap:3px;padding-top:12px}
.nv3-dbox b{font-size:52px;line-height:1;font-weight:800;transition:color .2s}
.nv3-dbox small{font-size:11px;font-style:italic}
.nv3-mini{display:flex;gap:3px;margin-top:5px;justify-content:center}
.nv3-mini button{background:#25303B;color:#fff;font-weight:700;font-size:11px;width:22px;height:21px;border-radius:4px;padding:0;transition:background .15s,transform .1s}
.nv3-mini i{width:1px;background:#999;margin:2px 2px}
.nv3-nav{flex:1;display:flex;flex-direction:column;gap:8px;min-width:0}
.nv3-nb{height:38px;border-radius:6px;background:#d2d2d2;color:#25303B;font-weight:700;font-size:19px;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:0 10px;box-shadow:0 1px 2px rgba(0,0,0,.35);transition:background .15s,transform .1s}
.nv3-nb.pv{flex-direction:row-reverse}
.nv3-nb .arr{height:.85em;margin:0;filter:brightness(0) saturate(100%) invert(16%) sepia(14%) saturate(1411%) hue-rotate(172deg) brightness(96%) contrast(92%)}
.nv3-nb[disabled]{color:#a9a9a9;box-shadow:none;cursor:default;background:#cfcfcf}
.nv3-nb[disabled] .arr{filter:brightness(0) saturate(100%) invert(16%) sepia(14%) saturate(1411%) hue-rotate(172deg) brightness(96%) contrast(92%) opacity(.3)}
.nv3-ar-h{display:flex;justify-content:space-between;font-size:11.5px;font-style:italic}
.nv3-ar-r{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin-top:6px}
.nv3-ar-r .n{font-size:clamp(20px,2.3vw,30px);font-weight:400;line-height:1.15;min-width:0}
.nv3-ar-r:first-of-type .n{font-weight:800}
.nv3-ar-r .t{font-size:clamp(22px,2.4vw,30px);font-weight:800;white-space:nowrap}
.nv3-ar-r .t small{font-size:11px;font-style:italic;font-weight:400;margin-left:2px}
.nv3-r{display:flex;flex-direction:column}
.nv3-msgs{flex:1;min-height:0;overflow:auto;margin-top:6px;display:flex;flex-direction:column;gap:7px}
.nv3-msg{font-size:13.5px;line-height:1.3;word-break:break-word}
.nv3-msg b{font-weight:800}.nv3-msg em{font-size:10px;color:#777;margin-left:6px;font-style:italic}
.nv3-msg.me b{color:var(--lc)}
.nv3-in{display:flex;gap:6px;margin-top:6px}
.nv3-in input{flex:1;min-width:0;border:0;border-radius:5px;background:#ececec;padding:8px 10px;font:inherit;font-size:14px;color:#25303B;outline:none}
.nv3-in input:focus{box-shadow:inset 0 0 0 2px #25303B}
.nv3-in button{background:#25303B;color:#fff;border-radius:5px;font-weight:700;padding:0 14px}

.nv-busimg{height:24px;width:auto;display:block;pointer-events:none}
.nv-rerimg{height:.8em;width:auto;vertical-align:-.04em;margin-left:15px;pointer-events:none}
.nv3-h .nv-rerimg{filter:brightness(0) invert(1)}

/* animations écran 3 */
.nv-eta{display:inline-block}
.nv3-ar-r[hidden]{display:none}
.nv3-h{animation:nvdown .5s cubic-bezier(.2,.8,.2,1) both}
@keyframes nvdown{from{transform:translateY(-100%)}to{transform:none}}
.nv3-c{animation:nvup .55s var(--d,0s) cubic-bezier(.2,.8,.2,1) both}
@keyframes nvup{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}
.nv3-bar{transform-origin:top;animation:nvgrow .7s .05s cubic-bezier(.2,.8,.2,1) both}
@keyframes nvgrow{from{transform:scaleY(0)}to{transform:none}}
.nv3-nb .arr{transition:transform .2s}
.nv3-dbox b{transition:color .25s,font-size .2s}
@media(max-width:1000px){
  .nv-grid{grid-template-columns:repeat(auto-fill,minmax(150px,1fr))}
  .nv-lt{width:auto;height:178px}
}
@media(max-width:860px){
  .nv3-b{grid-template-columns:1fr;grid-template-rows:none;overflow:auto;gap:8px}
  .nv3-bar{height:6px;width:auto}
  .nv3-l{min-height:520px}
  .nv3-m{margin-right:0;grid-template-rows:none;gap:8px}
  .nv3-m .nv3-c{min-height:150px}
  .nv3-r{min-height:320px}
  .nv3-dir b{font-size:17px}.nv3-clk{font-size:24px;padding:6px 10px}
  .nv-gray{min-width:0;flex:1}.nv-mini button{padding:6px 8px;font-size:12px}
}


/* =========================================================
   COMPTE · MODÉRATION
   ========================================================= */
.ovl{position:fixed;inset:0;z-index:500;display:grid;place-items:center;padding:20px;background:rgba(14,22,40,.88);animation:nvin .25s ease-out both;overflow:auto}
#lock{z-index:600}
.ovl .card{width:min(440px,100%);display:flex;flex-direction:column;gap:14px;animation:in .45s cubic-bezier(.2,.8,.2,1) both}
.ovl h2{color:var(--ink);font-size:clamp(26px,6vw,34px);margin:0}
.ovl p{color:var(--muted);line-height:1.4}
.ovl .badge{align-self:flex-start}
.rm-err{min-height:1.2em;color:var(--late);font-weight:700;font-size:14px}
.shake{animation:shk .28s}
@keyframes shk{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
.toast{position:fixed;left:50%;bottom:calc(24px + env(safe-area-inset-bottom));transform:translate(-50%,14px);opacity:0;pointer-events:none;z-index:700;max-width:min(92vw,420px);background:#000;color:var(--led);padding:12px 18px;border-radius:12px;font-weight:700;text-align:center;transition:opacity .25s,transform .3s cubic-bezier(.2,.8,.2,1)}
.toast.on{opacity:1;transform:translate(-50%,0)}

.led{font:inherit;font-variant-numeric:tabular-nums;font-weight:700;letter-spacing:.14em;color:var(--led);background:#000;padding:5px 10px;border-radius:8px;border:0}
button.led{cursor:pointer;height:48px;padding:0 16px;font-size:20px;transition:transform .15s}
.gen-list{display:flex;flex-direction:column;gap:8px;margin:10px 0}
.gen{padding:10px 12px;border-radius:10px;background:var(--surface-2);box-shadow:inset 4px 0 0 var(--led);line-height:1.35;word-break:break-word}



/* ---------- lignes perso · lancements · consignes ---------- */
.frow{display:flex;gap:10px;justify-content:flex-end;align-items:center}
.srch textarea{flex:1;min-width:0;border:0;outline:0;background:none;font:inherit;color:var(--ink);padding:13px 0;resize:vertical;min-height:100px}
.srch select{flex:1;min-width:0;border:0;outline:0;background:none;font:inherit;color:var(--ink);padding:13px 0}
.ovl .card.dlg{width:min(520px,100%)}
.lf-g{display:grid;grid-template-columns:1fr 1fr;gap:10px}.lf-g label{display:flex;flex-direction:column;gap:4px;font-size:13px;color:var(--muted);font-style:italic}
.lf-ck{display:flex;gap:8px;align-items:center;color:var(--ink)}
@media(max-width:760px){.lf-g{grid-template-columns:1fr}}

/* ===== Fond unifié, bandeau d'attente, animations ===== */
:root{--bgx:radial-gradient(120% 70% at 50% -10%,#24376b 0%,rgba(36,55,107,0) 60%),linear-gradient(180deg,#14203f 0%,#0e1628 100%);--ez:cubic-bezier(.2,.8,.2,1)}
html,body{background:var(--bgx) fixed,var(--page)}
.nv-sc{background:var(--bgx),var(--page)}
.nv-top,.nv-bot{background:var(--bar);border-color:rgba(255,255,255,.08);box-shadow:0 2px 10px rgba(0,0,0,.35)}
.nv-top p{font-style:normal;color:var(--on-dark-2)}
.nv-gray{background:var(--blue)}
.nv-tab{background:var(--surface);border-radius:8px;padding:4px 10px;transition:background .2s,transform .2s,box-shadow .2s}
.nv-tab.on{background:#0b94ff;box-shadow:0 6px 16px rgba(11,148,255,.4)}
.wait-hd{display:flex;justify-content:flex-end;margin:0 82px -2px 0;animation:wdin .6s var(--ez) both}
.wait-hd img{width:192px;max-width:100%;height:auto;display:block;user-select:none;-webkit-user-drag:none}
@keyframes wdin{from{opacity:0;transform:translateY(-10px)}to{opacity:1;transform:none}}
@media(max-width:640px){.wait-hd{margin-right:54px}.wait-hd img{width:112px}}
.row{transition:transform .25s var(--ez),box-shadow .25s,filter .25s}
.more{transition:background .2s,transform .2s var(--ez)}
.tb b{transition:transform .25s var(--ez),box-shadow .25s}
#hdr nav button{transition:background .2s,color .2s,transform .2s}
.nv-cmid{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px}
.nv-nums{display:flex;gap:16px;flex-wrap:wrap;justify-content:center}
.nv-num{width:132px;height:152px;border-radius:16px;background:var(--surface);color:var(--ink);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;box-shadow:0 6px 18px rgba(0,0,0,.3);transition:transform .25s var(--ez),box-shadow .25s,background .2s,color .2s;animation:nvcard .45s var(--ez) both}
.nv-num b{font-size:62px;line-height:1;font-variant-numeric:tabular-nums}.nv-num span{font-size:14px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;opacity:.8}
.nv-num.on{background:var(--blue);color:#fff;box-shadow:0 0 0 3px var(--led),0 14px 30px rgba(36,88,196,.5);transform:translateY(-4px)}
.nv-cnote{color:var(--on-dark-2);font-size:16px;min-height:1.4em}
@media(max-width:640px){.nv-num{width:clamp(58px,17vw,88px);height:112px}.nv-num b{font-size:40px}.nv-num span{font-size:10px;letter-spacing:.04em}.nv-nums{gap:8px;flex-wrap:nowrap}}
.nv-pan{background:rgba(255,255,255,.05);border-color:rgba(255,255,255,.1);box-shadow:0 8px 24px rgba(0,0,0,.3)}.nv-cards{background:rgba(255,255,255,.04)}
@media(max-width:640px){.nv-bot{gap:6px;padding:7px 8px}.nv-gray{min-width:0;gap:8px;font-size:16px;padding:0 10px}.nv-red{font-size:16px;padding:0 10px;gap:8px}.nv-mini{gap:4px}.nv-mini button{font-size:11px;padding:0 6px}}

/* ===== v3 : menus, régulation, préchargement ===== */
#pre{position:fixed;inset:0;z-index:1000;background:var(--bgx),var(--page);display:grid;place-items:center;transition:opacity .55s ease,visibility .55s}
#pre.out{opacity:0;visibility:hidden;pointer-events:none}
.pre-in{display:flex;flex-direction:column;align-items:center;gap:16px;color:#fff;font-weight:700;letter-spacing:.04em}
.pre-sp{width:44px;height:44px;border-radius:50%;border:4px solid rgba(255,255,255,.15);border-top-color:var(--led);animation:presp .8s linear infinite}
@keyframes presp{to{transform:rotate(360deg)}}
.pre-in i{display:block;width:190px;height:5px;border-radius:5px;background:rgba(255,255,255,.14);overflow:hidden}
.pre-in u{display:block;height:100%;width:0;background:linear-gradient(90deg,var(--blue-h),var(--led));transition:width .25s ease}
.nv-top{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 18px 14px}
.nv-top h1{font-size:30px}
.nv-steps{display:flex;gap:8px;align-items:center}
.nv-steps i{width:26px;height:6px;border-radius:6px;background:rgba(255,255,255,.2);transition:background .3s,width .3s var(--ez)}
.nv-steps i.d{background:rgba(255,255,255,.55)}.nv-steps i.on{background:var(--led);width:42px}
.nv-pan{border-radius:20px;padding:16px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);box-shadow:0 18px 40px rgba(0,0,0,.35);backdrop-filter:blur(6px)}
.nv-tabs{gap:12px;padding-bottom:6px}
.nv-tab{height:52px;border-radius:12px;box-shadow:0 3px 10px rgba(0,0,0,.28)}
.nv-tab img{width:62%;height:58%}
.nv-tab.on{background:linear-gradient(135deg,#2f66d8,#0b94ff);box-shadow:0 8px 20px rgba(11,148,255,.45)}
.nv-cards{gap:26px 22px;padding:22px 12px 26px;margin-top:12px;border-radius:16px;background:rgba(0,0,0,.16);justify-content:flex-start}
.nv-bc{width:176px;height:262px;border-radius:14px;box-shadow:0 8px 22px rgba(0,0,0,.45);transition:transform .28s var(--ez),box-shadow .28s,filter .28s}
.nv-bw{border-radius:14px}
.nv-bc:not(.on){filter:saturate(.75) brightness(.9)}
.nv-bc.on{box-shadow:0 0 0 3px var(--led),0 14px 30px rgba(255,138,0,.28)}
.nv-ck{width:32px;height:32px;right:-10px;bottom:-10px;filter:drop-shadow(0 2px 4px rgba(0,0,0,.5))}
.nv-grid{grid-template-columns:repeat(4,190px);gap:34px 30px;padding:14px 10px 22px}
.nv-lt{border-radius:12px;box-shadow:0 8px 22px rgba(0,0,0,.45)}.nv-lw{border-radius:12px}
.nv-lt.on{box-shadow:0 0 0 3px #fff,0 12px 26px rgba(0,0,0,.5)}
.nv-lt .nv-ov{left:0;right:0;bottom:0;padding:38px 10px 10px;border-radius:0 0 12px 12px;background:linear-gradient(180deg,rgba(8,14,30,0) 0,rgba(8,14,30,.94) 30%)}
.nv-ov .nv-busimg{height:17px;filter:brightness(0) invert(1)}
.nv-ov .nv-rerimg{filter:brightness(0) invert(1)}
.nv-tx{display:block;font-size:11.5px;margin-top:2px}
.nv-par{display:inline-block;margin-left:6px;vertical-align:-1px;width:11px;height:11px;border-radius:2px;background:linear-gradient(to top left,#000 50%,#fff 50%)}
.nv-rerimg{margin-left:5px}
.nv3{background:var(--bgx),var(--page)}
.nv3-h{background:var(--bar);border-bottom:1px solid rgba(255,255,255,.1);box-shadow:0 2px 12px rgba(0,0,0,.4)}
.nv3-ns span{border-bottom:0;padding-bottom:0}
@media(max-width:900px){.nv-grid{grid-template-columns:repeat(2,minmax(0,190px));gap:26px 20px}.nv-cards{gap:20px 14px;justify-content:center}.nv-bc{width:150px;height:224px}}

/* ===== v4 : sobriété — pas d'effets, pas de contours sur les images ===== */
:root{--bgx:linear-gradient(var(--page),var(--page))}
.nv-pan{backdrop-filter:none;border-radius:6px;box-shadow:none;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);padding:12px}
.nv-cards{border-radius:4px;background:rgba(0,0,0,.18)}
.nv-bc,.nv-lt{border-radius:0;box-shadow:none;filter:none}
.nv-bw,.nv-lw{border-radius:0}
.nv-bc:not(.on){filter:none}
.nv-bc.on,.nv-lt.on{box-shadow:none}
.nv-ck{filter:none}
.nv-tab{border-radius:4px;box-shadow:none}
.nv-tab.on{background:#0b94ff;box-shadow:none}
.nv-top,.nv-bot{box-shadow:none}
.nv-gray{background:var(--blue)}
.nv-num{border-radius:6px;box-shadow:none}
.nv-num.on{background:var(--blue);color:#fff;box-shadow:none;transform:none}
.row{border-radius:8px}
.more{border-radius:8px}
.tb b{border-radius:6px}
.pre-in u{background:var(--led)}
.lbg,.lbg.s,.lbg.m,.lbg.l,.lbg.xl{border-radius:3px}
.nv-pill{border-radius:2px}
.nv3-h{box-shadow:none}
@media(max-width:900px){.nv-bc{border-radius:0}}
/* ===== v5 : indices de ligne peu arrondis, aucun effet sur les images ===== */
.lbg,.lbg.s,.lbg.m,.lbg.l,.lbg.xl,.nv-pill{border-radius:2px}
.nv-bc,.nv-bc.on,.nv-lt,.nv-lt.on{box-shadow:none;outline:0;filter:none}
.nv-ov{display:none}
/* ===== v6 : écran 3 sans blanc, images non rognées ===== */
.nv-bw img,.nv-lw img{object-fit:contain;background:var(--bar)}
.nv3{color:#e8edf8}
.nv3-c{background:#1a274b;box-shadow:none;border-radius:4px}
.nv3-lab{color:#9fb0d6}
.nv3-ns em,.nv3-ls em,.nv3-ar-h,.nv3-ar-r .t small{color:#9fb0d6}
.nv-dot{border-color:#1a274b}
.nv3-ls li.l .nv-dot{background:#e8edf8;border-color:#1a274b}
.nv3-dbox,.nv3-mini button{background:#0e1628}
.nv3-mini i{background:#3b4c7a}
.nv3-nb{background:#2c4278;color:#fff;box-shadow:none}
.nv3-nb .arr{filter:brightness(0) invert(1)}
.nv3-nb[disabled]{background:#222f57;color:#6f7fa8}
.nv3-nb[disabled] .arr{filter:brightness(0) invert(1) opacity(.35)}
.nv3-c .nv-rerimg{filter:brightness(0) invert(1)}
.nv3-msg em{color:#8190b6}
.nv3-in input{background:#0e1628;color:#e8edf8}
.nv3-in input::placeholder{color:#7384ad}
.nv3-in input:focus{box-shadow:inset 0 0 0 2px #2c4278}
.nv3-in button{background:#2c4278}
.nv3-clk{background:#0e1628}
/* ===== v7 : bouton accueil + animations des prochains arrêts ===== */
.nv3-home{flex:none;width:36px;height:36px;display:grid;place-items:center;border-radius:4px;background:transparent;color:#fff;box-shadow:inset 0 0 0 1px rgba(255,255,255,.28);transition:background .15s}
.nv3-trk{overflow:hidden}
.nv3-trk::after{content:"";position:absolute;left:0;right:0;top:-24px;height:24px;background:rgba(255,255,255,.55);animation:nvflow 2.4s linear infinite}
@keyframes nvflow{to{top:100%}}
.nv3-ls li:first-of-type .nv-dot{animation:nvping 1.8s ease-out infinite}
@keyframes nvping{0%{box-shadow:0 0 0 0 color-mix(in srgb,var(--lc) 70%,transparent)}70%,100%{box-shadow:0 0 0 9px transparent}}
.nv3-ls li b{transition:transform .2s}
.nv3-ls li:nth-of-type(n+5){opacity:.85}
.nv3-ls li:nth-of-type(n+7){opacity:.7}
.nv3-ns span{position:relative}
.nv3-ns span::after{content:"";position:absolute;left:0;bottom:-3px;height:2px;width:100%;background:var(--lc);transform-origin:left;animation:nvunder 2.6s cubic-bezier(.4,0,.2,1) infinite}
@keyframes nvunder{0%{transform:scaleX(0)}55%,80%{transform:scaleX(1);opacity:1}100%{transform:scaleX(1);opacity:0}}
@media(prefers-reduced-motion:reduce){.nv3-trk::after,.nv3-ls li:first-of-type .nv-dot,.nv3-ns span::after{animation:none}}
/* ===== v8 : tutoriel de première utilisation ===== */
#tr{position:fixed;inset:0;z-index:900;font-family:Parisine,"Trebuchet MS",system-ui,sans-serif}
.tr-hole{position:fixed;border-radius:6px;box-shadow:0 0 0 2px #fff,0 0 0 200vmax rgba(8,13,26,.82);pointer-events:none}
#tr.nohole .tr-hole{box-shadow:0 0 0 200vmax rgba(8,13,26,.82)}
#tr.go .tr-hole{transition:left .3s var(--ez),top .3s var(--ez),width .3s var(--ez),height .3s var(--ez)}
.tr-card{position:fixed;width:min(340px,calc(100vw - 24px));background:var(--surface);color:#1d2a4d;border-radius:8px;padding:16px 18px 14px;animation:nvin .3s ease-out both}
#tr.go .tr-card{transition:left .3s var(--ez),top .3s var(--ez)}
.tr-n{display:block;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#6b7ba8}
.tr-t{font-size:20px;line-height:1.15;margin:4px 0 6px;color:var(--ink)}
.tr-p{font-size:15px;line-height:1.4;margin:0}
.tr-b{display:flex;align-items:center;gap:8px;margin-top:14px}
.tr-b button{font:inherit;font-weight:700;border:0;border-radius:6px;padding:9px 14px;cursor:pointer}
.tr-b button[hidden]{display:none}
.tr-skip{background:none;color:#6b7ba8;padding-left:0!important;margin-right:auto}
.tr-prev{background:#d5dcec;color:var(--ink)}
.tr-next{background:var(--blue);color:#fff}
.pg-ghost{position:fixed;z-index:300;pointer-events:none;overflow:hidden}

/* ===== v8 : ligne de service stylisée (trait cerné de noir, pastilles grises, correspondances) ===== */
.nv3-trk{display:none}
.nv3-ls li{flex:0 0 auto;align-items:flex-start;gap:12px}
.nv3-ls li::before{content:"";position:absolute;left:4px;width:22px;top:calc(var(--rh,44px)/2);bottom:calc(var(--rh,44px)/-2);background:var(--lc);border-left:4px solid #000;border-right:4px solid #000;box-sizing:border-box;z-index:0;pointer-events:none}
.nv3-ls li.l::before,.nv3-ls li.cut::before,.nv3-ls li.nv3-endn::before{display:none}
.nv3-ls li .nv-dot,.nv3-ls li.l .nv-dot{box-sizing:content-box;width:22px;height:22px;margin:calc((var(--rh,44px) - 30px)/2) 0 0;background:#d9d9d9;border:4px solid #000;box-shadow:none}
.nv3-ls li.cut::after{left:4px;top:calc(var(--rh,44px)/2);width:22px;height:calc(var(--rh,44px)*1.1);background:linear-gradient(90deg,#000 4px,var(--lc) 4px calc(100% - 4px),#000 calc(100% - 4px));-webkit-mask-image:linear-gradient(to bottom,#000 10%,transparent);mask-image:linear-gradient(to bottom,#000 10%,transparent)}
.nv3-ls .tx{display:flex;flex-direction:column;align-items:flex-start;min-width:0;max-width:100%;flex:0 1 auto}
.nv3-ls li b{display:block;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:clamp(15px,1.5vw,19px);font-weight:400;line-height:var(--rh,44px);color:#fff}
.nv3-ls li.l .tx b{display:inline-block;margin-top:3px;line-height:calc(var(--rh,44px) - 6px);padding:0 12px;border-radius:6px;background:#000;font-size:clamp(16px,1.6vw,20px);box-sizing:border-box}
.nv3-ls li em{align-self:flex-start;line-height:var(--rh,44px)}
.nv3-cr{display:flex;align-items:center;gap:6px;height:20px;overflow:hidden;white-space:nowrap}
.nv3-cr:empty{display:none}
#nv-nc{margin-top:6px}
.nv3-bl{display:inline-flex;align-items:center;flex:none}
.nv3-busl{height:16px;width:auto;display:block;pointer-events:none}
.nv3-p{flex:none;font-style:normal;font-weight:800;font-size:11px;line-height:20px;height:20px;min-width:30px;padding:0 8px;text-align:center;border-radius:5px;background:var(--pc);color:var(--pi)}

/* =========================================================
   EXPLOITATION + CATÉGORIES DE LIGNES
   ========================================================= */
.cat{display:flex;flex-direction:column;gap:0}
.cat+.cat{margin-top:22px}
.cathd{display:flex;align-items:center;gap:14px;width:100%;padding:10px 16px;border:0;border-radius:10px;background:var(--glass);color:#fff;cursor:pointer;font:inherit;font-weight:700;text-align:left;transition:background .2s}
.cathd .ci{height:38px;width:auto;max-width:160px;object-fit:contain;pointer-events:none;-webkit-user-drag:none}
.cathd .cn{margin-left:auto;font-size:14px;color:var(--on-dark-2);letter-spacing:.02em}
.cathd .chev{height:16px;width:auto;flex:none;transition:transform .55s cubic-bezier(.34,1.56,.64,1);pointer-events:none}
.cat.shut .chev{transform:rotate(-90deg)}
.catbd{padding-top:12px}
.catin{display:flex;flex-direction:column;gap:12px;will-change:transform}
.cat.hid .catbd{display:none}
.lb.im{background:var(--bar)}
.lb.im img{max-width:84%;max-height:64px;object-fit:contain;pointer-events:none;-webkit-user-drag:none}
.dn.lg{font-size:clamp(15px,2.9vw,22px);line-height:1.15}
.rowx.off .tb b.end.na{opacity:1;color:#929292;font-size:14px;line-height:1.15;text-align:center;height:auto;min-height:48px;padding:4px 12px}
@media(max-width:560px){.rowx.off .tb b.end.na{font-size:11.5px;padding:3px 6px;min-height:44px}.cathd .ci{height:32px}}

.ex-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:0 0 16px}
.ex-st{padding:12px 16px;border-radius:10px;background:var(--glass)}
.ex-st b{display:block;font-size:clamp(26px,5vw,38px);line-height:1;font-variant-numeric:tabular-nums}
.ex-st small{display:block;margin-top:4px;font-size:13px;letter-spacing:.08em;text-transform:uppercase;font-weight:700;color:var(--on-dark-2)}
.ex-st.ok b{color:#5fe39a}.ex-st.ko b{color:#ff8b82}
.ex-ctl{display:flex;flex-direction:column;gap:12px;margin-bottom:8px}
.ex-ctl .lab2{font-size:12.5px;letter-spacing:.16em;text-transform:uppercase;font-weight:700;color:var(--muted)}
.ex-chips{display:flex;flex-wrap:wrap;gap:8px}
.ex-chips .btn{padding:8px 16px;font-size:15px}
.ex-g{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin:26px 0 10px}
.ex-g h3{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:clamp(18px,3.4vw,24px);font-weight:700;letter-spacing:-.01em;color:var(--on-dark)}
.ex-g .gn{margin-left:auto;font-size:14px;color:var(--on-dark-2)}
.ex-g .gn b{color:#5fe39a}
.ex-l{display:flex;flex-direction:column;gap:8px}
.exv{display:flex;align-items:center;gap:14px;padding:10px 14px 10px 10px;border-radius:8px;background:var(--surface);color:var(--ink);box-shadow:0 4px 14px rgba(0,0,0,.25)}
.exv.off{background:#c3c9d8;box-shadow:0 2px 8px rgba(0,0,0,.15)}
.exv .num{flex:none;width:84px;height:48px;display:flex;align-items:center;justify-content:center;border-radius:6px;background:#d3d8e6;color:#050d9e;font-size:24px;font-weight:700;font-variant-numeric:tabular-nums}
.exv.off .num{background:#b4bbcf;color:#929292}
.exv .mod{flex:1 1 200px;min-width:0;display:flex;flex-direction:column;gap:2px}
.exv .mod b{font-size:clamp(16px,3vw,20px);line-height:1.15}
.exv .mod small{font-size:13.5px;color:var(--muted);letter-spacing:.04em}
.exv.off .mod b,.exv.off .mod small{color:#929292}
.exv .ln{display:flex;flex-wrap:wrap;gap:4px;flex:0 1 auto;justify-content:flex-end;max-width:180px}
.exv .dp{flex:0 0 150px;font-size:14px;font-weight:700;color:var(--muted)}
.exv.off .dp{color:#929292}
.exv .st{flex:0 0 112px;display:flex;align-items:center;gap:7px;font-size:14px;font-weight:700;color:var(--ok)}
.exv .st:before{content:"";width:10px;height:10px;border-radius:50%;background:currentColor;flex:none}
.exv.off .st{color:var(--late)}
.ex-none{padding:28px 8px;color:var(--on-dark-2);font-size:17px}
@media(max-width:720px){
  .exv{flex-wrap:wrap;gap:8px 12px}
  .exv .mod{flex:1 1 calc(100% - 110px)}
  .exv .ln{max-width:none;justify-content:flex-start;flex:1 1 100%;order:3}
  .exv .dp{flex:1 1 auto;order:4}.exv .st{flex:0 0 auto;order:5}
  .ex-stats{gap:6px}.ex-st{padding:10px 12px}
}

/* ===== v9 : indices plus lisibles, horaires, RER A, bus en noir ===== */
.arr-n{filter:none!important;height:.9em;width:auto;vertical-align:-.1em;margin:0 4px}
.lbg.s{font-size:18px;height:24px;min-width:40px;padding:0 8px}
.lbg.m{font-size:23px;height:32px;min-width:52px;padding:0 10px}
.lbg.l{font-size:29px;height:40px;min-width:62px;padding:0 12px}
.lbg.xl{font-size:34px;height:48px;min-width:72px;padding:0 14px}
.nv-pill{font-size:17px;min-width:34px}
.nv3-p{font-size:15px;line-height:20px;height:20px;min-width:30px;padding:0 8px}
.f-pt .tm{margin-left:auto;padding-left:14px;float:none}
.f-top .f-end{margin-left:auto;flex:none}
.f-times{justify-content:flex-start}
.exv .mod b,.exv .mod small{color:#000}
.exv.off .mod b,.exv.off .mod small{color:#929292}
.f-card.walk .f-sub span{color:#000}

/* ===== v9 : écran de conduite — refonte visuelle ===== */
.nv3-h{height:70px;padding:0 18px;gap:16px;box-shadow:inset 0 -4px 0 var(--lc)}
.nv3-home{width:44px;height:44px;border-radius:10px}
.nv3-logo{gap:10px;padding:5px 8px;border-radius:10px;background:rgba(255,255,255,.07)}
.nv3-logo .nv-pill{font-size:22px}
.nv3-dir small{font-size:11px;font-style:normal;letter-spacing:.14em;text-transform:uppercase;color:#9fb0d6}
.nv3-dir b{font-size:clamp(20px,2.4vw,30px);margin-top:4px}
.nv3-clk{font-size:34px;padding:8px 16px;border-radius:10px;box-shadow:inset 0 0 0 1px rgba(255,255,255,.1)}
.nv3-b{grid-template-columns:minmax(260px,31%) minmax(0,1.1fr) minmax(0,.85fr);gap:12px;padding:12px}
.nv3-bar{display:none}
.nv3-m{margin-right:0;gap:12px;grid-template-rows:minmax(0,1fr) 228px 190px}
.nv3-m>.nv3-c:nth-child(2),.nv3-m>.nv3-c:nth-child(3){overflow:hidden}
.nv3-c{background:#18244a;border:1px solid rgba(255,255,255,.07);border-radius:14px;padding:14px 16px}
.nv3-lab,.nv3-ar-h{font-family:Parisine,"Trebuchet MS",system-ui,sans-serif;font-size:12px;font-style:italic;letter-spacing:.1em;text-transform:uppercase;font-weight:700;color:#8fa3d1}
.nv3-ns{margin-top:10px;align-items:center}
.nv3-ns span{font-size:clamp(26px,3vw,42px);line-height:1.08}
.nv3-ns span::after{display:none}
.nv3-ns em{font-size:clamp(20px,2vw,28px);font-style:normal;font-weight:800;padding:5px 12px;border-radius:8px;background:rgba(255,255,255,.1);color:#fff;white-space:nowrap}
.nv3-ns em:empty{display:none}
.nv3-ls{margin-top:14px;padding-top:12px;border-top:1px solid rgba(255,255,255,.08)}
.nv3-cons{overflow:auto}
.nv3-cons p{font-size:16px;line-height:1.35;margin-top:8px;padding:10px 12px 10px 14px;border-radius:10px;background:rgba(255,255,255,.05);border-left:4px solid var(--blue-h)}
.nv3-cons p.f{background:rgba(255,138,0,.12);border-left-color:#ff8a00}
.nv3-tools{display:grid;grid-template-columns:minmax(130px,170px) 1fr;gap:16px;margin-top:10px}
.nv3-dlt{width:auto}
.nv3-dbox{height:104px;padding:0;align-items:center;gap:5px;border-radius:12px;box-shadow:inset 0 0 0 1px rgba(255,255,255,.08)}
.nv3-dbox b{font-size:60px}.nv3-dbox small{font-size:13px;font-style:normal;color:#9fb0d6}
.nv3-mini{display:grid;grid-template-columns:1fr 1fr 1px 1fr 1fr;gap:5px;margin-top:8px;align-items:stretch}
.nv3-mini button{width:auto;height:36px;font-size:15px;border-radius:8px}
.nv3-mini button[data-v="5"],.nv3-mini button[data-v="1"]{color:#ff9d92}
.nv3-mini button[data-v="-1"],.nv3-mini button[data-v="-5"]{color:#7fe8a6}
.nv3-nav{gap:10px}
.nv3-nb{flex:1;height:auto;min-height:44px;border-radius:12px;font-size:19px;padding:0 16px}
.nv3-nb.nx{background:var(--blue-h);font-size:24px;font-weight:800;flex:2}
.nv3-nb.pv{background:transparent;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.22)}
.nv3-ar-r{align-items:center;margin-top:8px;padding:10px 14px;border-radius:10px;background:rgba(255,255,255,.05)}
.nv3-ar-r .n{font-size:clamp(18px,2vw,26px);font-weight:600}
.nv3-ar-r:first-of-type .n{font-weight:800}
.nv3-ar-r .t{font-size:clamp(26px,2.8vw,36px);display:flex;align-items:baseline;gap:3px}
.nv3-ar-r .t small{font-size:13px;font-style:normal}
.nv3-msgs{gap:8px;margin-top:10px}
.nv3-msg{align-self:flex-start;max-width:90%;padding:8px 12px;border-radius:14px 14px 14px 4px;background:rgba(255,255,255,.08);font-size:15px}
.nv3-msg b{font-size:12.5px;opacity:.9}
.nv3-msg.me{align-self:flex-end;background:var(--blue);border-radius:14px 14px 4px 14px}
.nv3-msg.me b,.nv3-msg.me em{color:#fff}
.nv3-in{margin-top:10px;gap:8px}
.nv3-in input{height:44px;border-radius:12px;padding:0 14px;font-size:15px}
.nv3-in button{height:44px;border-radius:12px;padding:0 18px;background:var(--blue)}
@media(max-width:860px){.nv3-m{grid-template-rows:none}.nv3-b{grid-template-columns:1fr}.nv3-h{height:62px}.nv3-clk{font-size:24px}.nv3-tools{grid-template-columns:1fr}}

/* ===== v10 : charte des indices — boîte 14 × 9 u ; marges 2 u gauche/droite, 1 u haut/bas ; chiffres gras de 10 × 7 u ===== */
.lbg,.nv-pill,.nv3-p{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;aspect-ratio:14/9;padding:0;min-width:0;line-height:1;font-weight:700;letter-spacing:0;white-space:nowrap;overflow:hidden;font-variant-numeric:lining-nums}
.ixs{display:block;width:100%;height:100%;overflow:visible}
.lbg.s{height:24px;width:37.33px;font-size:26.7px;padding:0;min-width:0}
.lbg.m{height:32px;width:49.78px;font-size:35.6px;padding:0;min-width:0}
.lbg.l{height:40px;width:62.22px;font-size:44.4px;padding:0;min-width:0}
.lbg.xl{height:48px;width:74.67px;font-size:53.3px;padding:0;min-width:0}
.nv-pill{height:36px;width:56px;font-size:40px;border-radius:2px}
.nv3-logo .nv-pill{height:40px;width:62.22px;font-size:44.4px}
.nv3-p{height:22px;width:34.22px;font-size:24.4px;border-radius:2px}

/* ===== bandeaux d'information (administration) ===== */
#bnr{position:relative;z-index:31}
#bnr .bn{display:flex;align-items:center;gap:12px;padding:10px clamp(14px,4vw,40px);color:#fff;font-weight:700;line-height:1.3;animation:bnin .45s cubic-bezier(.2,.8,.2,1) both}
#bnr .bn:first-child{padding-top:calc(10px + env(safe-area-inset-top))}
#bnr:not(:empty)+#hdr{padding-top:0}
#bnr .bn-i{flex:none;width:34px;height:34px;border-radius:10px;display:grid;place-items:center;background:rgba(255,255,255,.2)}
#bnr .bn-x{flex:1;min-width:0;overflow-wrap:anywhere;font-size:clamp(14px,2.6vw,17px)}
#bnr .bn-c{flex:none;border:0;width:30px;height:30px;border-radius:50%;background:rgba(0,0,0,.18);color:inherit;cursor:pointer;display:grid;place-items:center}
#bnr .k-info{background:linear-gradient(90deg,#1d4ab0,#2f66d8)}
#bnr .k-warn{background:linear-gradient(90deg,#ff8a00,#ffa733);color:#201000}#bnr .k-warn .bn-i{background:rgba(0,0,0,.14)}
#bnr .k-alert{background:linear-gradient(90deg,#b81e14,#e5372b)}
#bnr .k-ok{background:linear-gradient(90deg,#08733d,#0fa05a)}
@keyframes bnin{from{opacity:0;transform:translateY(-12px)}to{opacity:1;transform:none}}
/* boutons : aucun effet (survol, appui, transition) */
button,.btn,.row,.lcard,.bcard,.ck,.more,.nv-tab,.nv-bc,.nv-lt,.nv-red,.nv-gray,.sv-b,.sv-sw,.sv-sw:after,.rg-tabs button,.rg-ar{transition:none!important;animation:none!important}
button:hover,button:active,.btn:hover,.btn:active,.row:hover,.lcard:hover,.bcard:hover{transform:none!important;filter:none!important}

/* ===== finitions ===== */
.card{border-radius:22px;box-shadow:0 1px 0 rgba(255,255,255,.7) inset,0 14px 34px -14px rgba(5,13,60,.55)}
.hero h2{letter-spacing:-.015em}
.btn{border-radius:14px;letter-spacing:.005em}
.acc{display:inline-flex;align-items:center;gap:9px;max-width:200px;padding:4px 14px 4px 4px;border:0;border-radius:99px;background:var(--glass);color:#fff;font:inherit;font-weight:700;font-size:14px;cursor:pointer}
.acc[hidden]{display:none}
.acc b{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.acc-av,.nv3-av,.dc-av{position:relative;flex:none;display:grid;place-items:center;border-radius:50%;overflow:hidden;background:var(--blue);color:#fff;font-weight:800;font-style:normal}
.acc-av{width:30px;height:30px;font-size:14px}.dc-av{width:64px;height:64px;font-size:26px}
.acc-av img,.nv3-av img,.dc-av img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.acc-av i,.nv3-av i,.dc-av i{font-style:normal}
@media(max-width:700px){.acc b{display:none}.acc{padding:4px}}
/* connexion Discord */
.dc-gate{display:flex;flex-direction:column;gap:14px;align-items:stretch;text-align:center;width:min(440px,100%)}
.dc-gate h2{margin:0;font-size:26px}.dc-gate p{margin:0;line-height:1.45;color:var(--muted)}
.dc-ic{display:block;object-fit:contain}
.dc-logo{width:72px;height:72px;margin:0 auto;border-radius:22px;display:grid;place-items:center;background:#5865f2;color:#fff}
.dc-btn{background:#5865f2!important;font-size:17px;padding:15px 22px}
.dc-pts{display:grid;gap:8px;text-align:left;margin:2px 0;padding:0;list-style:none;color:var(--ink);font-size:14.5px}
.dc-pts li{display:flex;gap:10px;align-items:flex-start}.dc-pts svg{flex:none;margin-top:2px;color:var(--ok)}
.dc-me{display:flex;align-items:center;gap:14px;text-align:left}.dc-me b{display:block;font-size:20px;color:var(--ink)}.dc-me small{color:var(--muted)}
/* discussions de ligne */
.nv3-who{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-top:8px}
.nv3-w{display:inline-flex;align-items:center;gap:7px;padding:3px 11px 3px 3px;border:0;border-radius:99px;background:rgba(255,255,255,.1);color:inherit;font:inherit;font-size:13px;font-weight:700;cursor:pointer;max-width:100%}
.nv3-w span:last-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:120px}
.nv3-w.me{background:var(--lc,var(--blue));color:var(--li,#fff);cursor:default}
.nv3-w .nv3-av{width:24px;height:24px;font-size:12px}
.nv3-w.on:before{content:"";width:8px;height:8px;border-radius:50%;background:#2fd47b;order:3;margin-left:-2px;flex:none}
.nv3-wc{font-size:12.5px;font-weight:700;opacity:.75;margin-right:2px}
.nv3-msgs{gap:10px!important}
.nv3-msg{display:flex!important;align-items:flex-end;gap:9px;max-width:100%!important;padding:0!important;background:none!important;border-radius:0!important}
.nv3-msg.me{flex-direction:row-reverse}
.nv3-msg .nv3-av{width:30px;height:30px;font-size:13px}
.nv3-bub{min-width:0;max-width:min(84%,440px);padding:8px 13px;border-radius:16px 16px 16px 5px;background:rgba(255,255,255,.1)}
.nv3-msg.me .nv3-bub{background:var(--blue);color:#fff;border-radius:16px 16px 5px 16px}
.nv3-mh{display:flex;align-items:baseline;gap:8px}
.nv3-mh b{font-size:12.5px;opacity:.9}.nv3-mh em{margin:0!important;font-size:11px!important}
.nv3-bub p{margin:2px 0 0;line-height:1.35;font-size:15px;word-break:break-word}
.nv3-msgs .nv3-empty{margin:auto;text-align:center;opacity:.65;font-size:14px;line-height:1.4;padding:14px}
</style></head><body><div id="pre"><div class="pre-in"><div class="pre-sp"></div><b id="pre-t">Chargement…</b><i><u id="pre-b"></u></i></div></div><div id="bnr" aria-live="polite"></div><header id="hdr"><div class="hi"><div class="gt"><div><b id="hg">Bonjour</b><small id="hd"></small></div></div><time id="hc">--:--:--</time><button type="button" id="acc" class="acc" hidden></button><nav><button data-t="d">Départs</button><button data-t="f">Fiches</button><button data-t="x">Exploitation</button><button data-t="s">Serveurs</button></nav></div></header><main id="app"></main>
<script>

const GAME_OFFSET=36e5;
/* Heure du jeu = heure de Paris + 1 h, quel que soit le fuseau de l'appareil */
(()=>{const D=Date,n=D.now.bind(D),TZ="Europe/Paris";
const fm=new Intl.DateTimeFormat("en-GB",{timeZone:TZ,hourCycle:"h23",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric",weekday:"short"});
const WD={Sun:0,Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6};
const parts=t=>{const o={};for(const q of fm.formatToParts(t))o[q.type]=q.value;return{y:+o.year,mo:+o.month-1,d:+o.day,h:+o.hour,mi:+o.minute,s:+o.second,wd:WD[o.weekday]}};
const off=t=>{const q=parts(t);return D.UTC(q.y,q.mo,q.d,q.h,q.mi,q.s)-Math.floor(t/1000)*1000};
const fromWall=W=>{let t=W-off(W);t=W-off(t);return t};
const msOf=t=>((t%1000)+1000)%1000;
class G extends D{
  constructor(...a){a.length?super(...a):super(n()+GAME_OFFSET)}
  static now(){return n()+GAME_OFFSET}
  getFullYear(){return parts(this.getTime()).y}
  getMonth(){return parts(this.getTime()).mo}
  getDate(){return parts(this.getTime()).d}
  getDay(){return parts(this.getTime()).wd}
  getHours(){return parts(this.getTime()).h}
  getMinutes(){return parts(this.getTime()).mi}
  getSeconds(){return parts(this.getTime()).s}
  setHours(h,mi,sec,ms){const t=this.getTime(),q=parts(t);return this.setTime(fromWall(D.UTC(q.y,q.mo,q.d,h,mi??q.mi,sec??q.s,ms??msOf(t))))}
  setDate(d){const t=this.getTime(),q=parts(t);return this.setTime(fromWall(D.UTC(q.y,q.mo,d,q.h,q.mi,q.s,msOf(t))))}
  toLocaleTimeString(l,o){return super.toLocaleTimeString(l,{timeZone:TZ,...o})}
  toLocaleDateString(l,o){return super.toLocaleDateString(l,{timeZone:TZ,...o})}
  toDateString(){return super.toLocaleDateString("en-CA",{timeZone:TZ})}
}
window.Date=G})();

const PROD=true;
if(PROD){document.addEventListener("selectstart",e=>{if(!/^(INPUT|TEXTAREA)$/.test(e.target.tagName||""))e.preventDefault()});document.addEventListener("dragstart",e=>e.preventDefault());const k=e=>e.preventDefault();addEventListener("contextmenu",k);addEventListener("keydown",e=>{const c=e.key.toLowerCase();if(e.key==="F12"||(e.ctrlKey&&e.shiftKey&&"ijc".includes(c))||(e.ctrlKey&&(c==="u"||c==="s"))||(e.metaKey&&e.altKey&&"iuj".includes(c)))k(e)})}
const DB="https://confluens-default-rtdb.europe-west1.firebasedatabase.app";
let acct=null,myIp=null,CFG={lines:{},svc:{},bad:[],custom:{},banners:{}},GEN={bc:[]},lockRec=null;
const ARR={
  bas:"https://image.noelshack.com/fichiers/2026/47/5/1795191436-fleche-ratp-bas-blanche.png",
  haut:"https://image.noelshack.com/fichiers/2026/47/5/1795191436-fleche-ratp-haute-blanche.png",
  bg:"https://image.noelshack.com/fichiers/2026/47/5/1795191437-fleche-ratp-bas-gauche-blanche.png",
  hd:"https://image.noelshack.com/fichiers/2026/47/5/1795191437-fleche-ratp-haut-droite-blanche.png",
  d:"https://image.noelshack.com/fichiers/2026/47/5/1795191436-fleche-ratp-droite-blanche.png",
  g:"https://image.noelshack.com/fichiers/2026/47/5/1795191436-fleche-ratp-gauche-blanche.png",
  bd:"https://image.noelshack.com/fichiers/2026/47/5/1795191437-fleche-ratp-bas-droite-blanche.png",
  hg:"https://image.noelshack.com/fichiers/2026/47/5/1795191437-fleche-ratp-haut-gauche-blanche.png",
  dbl:"http://www.image-heberg.fr/files/17951916712193288563.png",
  walk:"https://image.noelshack.com/fichiers/2026/47/5/1795199625-prendre-mon-service-1.png",
  bus:"https://image.noelshack.com/fichiers/2026/47/5/1795201194-prendre-mon-service-2.png"
};
ARR.dn="https://image.noelshack.com/fichiers/2026/48/7/1795986634-fl-che-ratp-new.png";
const ic=(k,cls="arr")=>`<img class="${cls}" src="${ARR[k]}" alt="">`;
const icB=()=>`<img class="arr arr-n" src="${ARR.dn}" alt="">`;
/* Couleurs Seine Sud Est — 134 #9a0e54 · 135 #ffbe00 · 142 #c4a2cb · 149 #6e6e00 · 233 #008080 · 242 #003da4 · 257 #74dc65 · 315 #dbac29 · 316 #c21727 · 433 #00643c · N76 #f51c28 */
const LINE_COLOR={
  "257":"#74dc65",
  "242":"#003da4",
  "142":"#c4a2cb",
  "149":"#6e6e00",
  "233":"#008080",
  "433":"#00643c",
  "315":"#dbac29",
  "316":"#c21727",
  "N76":"#f51c28",
  "134":"#9a0e54",
  "135":"#ffbe00"
};
const TT={"134":[{"s":["Chaillot-Batignolles RER","Karakert","Alphand","Général de Gaulle","Chemin des Dames","Les Fleurs","Hôtel de Ville de Chaillot-Batignolles","Les Lotis - République","Boris Vian","Église Saint-Louis","Saussaye - Castillon","Jaurès - Poirée","Jaurès - Ferry","Groupe Scolaire Bergmann","Bourveuil","Amélie Nothomb","Rue des Défenseurs de Verdun","Henri Barbusse","Saint-Marc","République - Oradour-sur-Glâne","Valmy - Europe","Dampierre - Grenelle","Les Hauts d’Arlande","Les Barentins","Place du Général Leclerc","Sous-Préfecture – Champagne","Nicola Leuthe","Les Moulins","Giraudoux - Prett","Ampère","Parc de la Brèche","Aimé Césaire","Brévannes-lès-Roses - Lazare Carnot"],"c":[[0,384,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,414,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,423,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,435,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,447,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,459,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,471,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,483,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,495,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,507,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,519,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,531,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,543,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,555,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,567,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,579,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,591,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,603,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,621,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,639,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,657,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,675,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,693,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,711,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,729,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,747,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,765,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,783,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,801,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,819,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,837,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,855,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,873,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,891,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,909,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,927,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,945,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,963,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,975,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,987,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,999,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1011,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1023,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1035,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1047,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1059,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1071,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1083,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1095,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1107,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1119,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1131,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1143,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1167,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1191,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1215,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1239,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1263,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1303,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1343,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1383,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]},{"s":["Brévannes-lès-Roses - Lazare Carnot","Aimé Césaire","Parc de la Brèche","Ampère","Giraudoux - Prett","Les Moulins","Nicola Leuthe","Sous-Préfecture – Champagne","Place du Général Leclerc","Les Barentins","Les Hauts d’Arlande","Dampierre - Grenelle","Valmy - Europe","République - Oradour-sur-Glâne","Saint-Marc","Henri Barbusse","Rue des Défenseurs de Verdun","Amélie Nothomb","Bourveuil","Groupe Scolaire Bergmann","Jaurès - Ferry","Jaurès - Poirée","Saussaye - Castillon","Église Saint-Louis","Boris Vian","Les Lotis - République","Barrès - République","Hôtel de Ville de Chaillot-Batignolles","Les Fleurs","Chemin des Dames","Général de Gaulle","Alphand","Karakert","Chaillot-Batignolles RER"],"c":[[7,357,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[7,387,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[7,417,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,425,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[7,444,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,449,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[7,468,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,473,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[7,492,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,497,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[7,516,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,521,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[7,540,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,545,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[7,564,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,569,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[7,588,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,593,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[7,612,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[7,630,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[7,648,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[7,666,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[7,684,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[7,702,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[7,720,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[7,738,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[7,756,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[7,774,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[7,792,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[7,810,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[7,828,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[7,846,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[7,864,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[7,882,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[7,900,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[7,918,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[7,936,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[7,954,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,965,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[7,984,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,989,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[7,1008,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1013,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[7,1032,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1037,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[7,1056,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1061,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[7,1080,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1085,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[7,1104,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1109,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[7,1128,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1133,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[7,1152,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[7,1176,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[7,1200,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[7,1224,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[7,1248,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[7,1272,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[7,1312,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[7,1352,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]}],"135":[{"s":["Bonneuil-sur-Marne - Place Stensele","Les Sillons","Dumont d’Urville","Saint-Maur - Courboules","Bismarck - Courboules","Saint-Gilles","Blanche - Saint-Louis","Benjamin","Lion d’Or","Fort de Limeil","Berthéopôle","Marguerite - Alexandre Dumas","8 Mai 1945","Auriol","Saint-Sever","Cramain – Université RER","Ludwig Ahgren","Saint-Siméon","Boulevard National - Mac Mahon","La Vallée","Rue de l’Arche","Finlande","Narbérale RER","Cité des Érables","Pépinière","Stalingrad","Marx Dormoy","Pont de Chaillot","Jean-Baptiste Clément","Roses","Pénélope","Chaillot-Batignolles RER"],"c":[[19,315,1,1,1,1,1,1,1,1,1,1,1,1],[19,345,1,1,1,1,1,1,1,1,1,1,1,1],[0,355,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,385,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,415,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,425,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,436,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,447,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,458,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,469,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,480,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,491,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,502,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,513,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,524,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,535,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,546,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,557,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,568,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,579,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,590,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,599,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,616,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,633,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,650,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,667,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,684,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,701,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,718,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,735,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,752,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,769,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,786,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,803,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,820,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,837,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,854,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,871,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,888,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,905,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,922,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,939,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,956,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[4,963,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,966,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,974,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[4,975,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,981,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[4,991,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,992,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[4,1003,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1004,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[4,1015,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1016,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[4,1027,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1028,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[4,1039,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1040,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[4,1052,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1052,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[4,1064,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1064,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[4,1076,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1076,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[4,1088,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1088,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[4,1100,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1100,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[4,1112,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1112,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[4,1124,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1124,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[4,1136,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1136,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[4,1144,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1150,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1160,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1170,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1180,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1190,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1200,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1210,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1220,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1230,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1240,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1250,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1260,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1280,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1300,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1320,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1340,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1360,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1380,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1400,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1420,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1440,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1460,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1480,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]},{"s":["Chaillot-Batignolles RER","Pénélope","Roses","Jean-Baptiste Clément","Pont de Chaillot","Marx Dormoy","Stalingrad","Pépinière","Cité des Érables","Narbérale RER","Finlande","Rue de l’Arche","La Vallée","Boulevard National - Mac Mahon","Saint-Siméon","Ludwig Ahgren","Cramain – Université RER","Saint-Sever","Auriol","8 Mai 1945","Marguerite - Alexandre Dumas","Berthéopôle","Fort de Limeil","Lion d’Or","Benjamin","Blanche - Saint-Louis","Saint-Gilles","Bismarck - Courboules","Courboules - Jean Moulin","Rabelais","Commerce","Bonneuil-sur-Marne - Place Stensele"],"c":[[13,330,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,340,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,370,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,400,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,430,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,441,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,452,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,463,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,474,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,485,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,496,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,507,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,518,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,529,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,540,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,551,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,562,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,573,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,584,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,595,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,606,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,624,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,641,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,658,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,675,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,692,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,709,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,726,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,743,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,759,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,776,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,794,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,811,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,828,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,845,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,862,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,879,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,896,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,913,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,930,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,947,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,964,1,1,1,1,1,1,1,1,1,1,1,1],[0,974,1,1,1,1,1,1,1,1,1,1,1,1],[9,978,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,984,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[9,989,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,994,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,997,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1005,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1009,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1017,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1023,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1029,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1035,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1041,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1047,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1053,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1059,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1065,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1070,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1077,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1083,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1089,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1095,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1101,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1107,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1113,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1119,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1125,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1131,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1135,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1145,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1155,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1165,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1175,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1185,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1195,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1205,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1215,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1225,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1235,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1245,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1255,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1270,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1290,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1310,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1330,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1350,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1370,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1390,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1410,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1430,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1450,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1470,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1490,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1510,1,1,1,1,1,1,1,1,1,1,1,1],[0,1530,1,1,1,1,1,1,1,1,1,1,1,1]]}],"142":[{"s":["Chaillot-Batignolles RER","Carnot","Estivallière","Villette","Corentin - Laitières","Vercingetorix","Voltaire","Pradier – St-Sébastien","Rue de Cherbourg","Robert-André Vivien","Pont de Narbérale - Quai Bourbon","Bourbon - Arsenal","Alma","Labille-Guiard","Les Clamarts","Pont d’Austerlitz","Insurrection - Pont d’Arlande","Marceau","Bleuzen","Port-Perret - Village","Berthier","Pont de Perret","Le Grand Mail","Mayenne","Wilson - Diderot","Frédéric Clément","Archevêché","Joliot-Curie - Lénine","Mairie du Port-Perret","Noailles – Port-Perret - Métro","Cauchoise","Rue des Étudiants","Aspern-Essling","Noailles-le-Pont - Place Charras"],"c":[[0,312,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,342,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,372,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,392,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,412,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,432,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,440,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,448,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,456,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,464,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,472,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,480,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,488,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,496,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,504,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,512,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,520,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,528,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,536,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,544,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,552,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,560,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,568,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,572,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,580,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,588,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,592,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,600,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,613,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,626,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,639,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,652,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,665,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,678,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,691,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,704,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,717,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,730,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,743,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,756,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,769,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,782,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,795,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,808,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,821,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,834,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,847,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,860,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,873,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,886,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,899,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,912,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,925,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,938,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,951,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,964,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,971,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,978,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,985,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,992,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,999,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1006,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1013,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1020,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1027,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1034,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1041,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1048,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1055,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1062,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1069,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1076,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1083,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1090,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1097,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1104,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1111,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1118,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1125,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1132,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1139,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1146,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1156,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1166,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1176,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1186,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1196,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1206,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1216,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1226,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1236,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1246,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1256,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1266,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1286,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1306,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1326,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1346,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1366,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1386,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1406,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1426,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1446,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1466,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1486,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1506,1,1,1,1,1,1,1,1,1,1]]},{"s":["Noailles(-le-Pont) - Place Charras","Aspern-Essling","Rue des Étudiants","Cauchoise","Noailles – Port-Perret - Métro","Mairie du Port-Perret","Joliot-Curie - Lénine","Archevêché","Frédéric Clément","Wilson - Diderot","Mayenne","Le Grand Mail","Pont de Perret","Berthier","Port-Perret - Village","Bleuzen","Marceau","Insurrection - Pont d’Arlande","Romanée-Conti","Les Clamarts","Armorique","Labille-Guiard","Alma","Pont de Narbérale - Quai Bourbon","Robert-André Vivien","Rue de Cherbourg","Pradier – St-Sébastien","Vercingetorix","Corentin - Laitières","Olympe de Gouges","Villette","Estivallière","Carnot","Chaillot-Batignolles RER"],"c":[[14,335,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,351,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,361,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,381,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,408,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,428,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,436,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,444,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,452,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,460,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,468,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,476,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,484,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,492,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,500,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,508,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,516,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,524,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,532,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,540,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,548,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,556,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,564,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,572,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,580,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,588,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,596,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,604,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,617,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,643,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[14,644,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,669,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[14,670,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,695,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[14,696,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,721,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[14,722,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,747,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[14,748,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,773,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[14,774,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,799,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[14,800,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,825,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[14,826,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,851,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[14,852,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,877,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[14,878,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,903,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[14,904,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,929,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[14,930,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,955,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[14,956,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,968,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,975,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,982,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,989,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,996,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1003,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1010,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1017,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1024,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1031,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1038,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1045,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1052,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1059,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1066,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1073,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1080,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1087,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1094,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1101,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1108,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1115,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1122,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1129,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1136,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1143,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1153,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1163,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1173,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1183,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1193,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1203,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1213,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1223,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1233,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1243,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1253,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1263,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1283,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1303,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1323,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1343,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1363,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1383,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1403,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1423,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1443,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1463,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1483,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1503,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]}],"149":[{"s":["Chaillot-Batignolles RER","Karakert","Alphand","Général de Gaulle","Chemin des Dames","Les Fleurs","Clovis","Cimetière","Proudhon - Taine","Rue de Bréon","Molière","Allée Royale","Pagnol - Gilberte Brossolette","Ledru-Rollin","Charcot","Pasteur","Mairie du Petit-Passy","Meuniers - Bobillot","Carnot","Place des Victoires","Gambetta","Église du Petit-Passy"],"c":[[0,369,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,399,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,429,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,441,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,453,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,465,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,477,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,489,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,501,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,513,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,525,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,537,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,549,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,561,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,573,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,585,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,597,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,606,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,693,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,711,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,729,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,747,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,765,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,783,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,801,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,819,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,837,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,855,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,873,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,891,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,909,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,927,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,945,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,957,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,969,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,981,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,993,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1005,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1017,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1029,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1041,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1053,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1065,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1077,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1089,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1101,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1113,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1125,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1137,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1149,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1173,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1197,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1221,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]},{"s":["Église du Petit-Passy","Gambetta","Place des Victoires","Carnot","Meuniers - Bobillot","Mairie du Petit-Passy","Pasteur","Germaine Sablon","Arthur Rimbaud","Lycée Corneille","Rue de Bréon","Proudhon - Taine","Cimetière","Clovis","Les Fleurs","Chemin des Dames","Général de Gaulle","Alphand","Karakert","Chaillot-Batignolles RER"],"c":[[0,361,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,391,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,421,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,433,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,445,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,457,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,469,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,481,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,493,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,505,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,517,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,529,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,541,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,553,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,565,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,577,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,589,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,601,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,619,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,637,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,655,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,673,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,691,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,709,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,727,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,745,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,763,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,781,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,799,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,817,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,835,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,853,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,871,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,889,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,907,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,925,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,943,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,961,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,973,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,985,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,997,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1009,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1021,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1033,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1045,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1057,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1069,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1081,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1093,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1105,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1117,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1129,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1141,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1165,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1189,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]}],"233":[{"s":["Narbérale RER","Parmentier","L’Orme","Marcel Dassault","Maurice Barrès","Pont de Batignolles","Ernestine","Gallieni - Raffet","Hôtel de Ville de Chaillot-Batignolles"],"c":[[0,350,1,1,1,1,1,1,1,1],[0,366,1,1,1,1,1,1,1,1],[0,381,1,1,1,1,1,1,1,1],[0,396,1,1,1,1,1,1,1,1],[0,411,1,1,1,1,1,1,1,1],[0,426,1,1,1,1,1,1,1,1],[0,441,1,1,1,1,1,1,1,1],[0,456,1,1,1,1,1,1,1,1],[0,471,1,1,1,1,1,1,1,1],[0,486,1,1,1,1,1,1,1,1],[0,501,1,1,1,1,1,1,1,1],[0,516,1,1,1,1,1,1,1,1],[0,531,1,1,1,1,1,1,1,1],[0,546,1,1,1,1,1,1,1,1],[0,561,1,1,1,1,1,1,1,1],[0,576,1,1,1,1,1,1,1,1],[0,606,1,1,1,1,1,1,1,1],[0,636,1,1,1,1,1,1,1,1],[0,666,1,1,1,1,1,1,1,1],[0,696,1,1,1,1,1,1,1,1],[0,726,1,1,1,1,1,1,1,1],[0,756,1,1,1,1,1,1,1,1],[0,786,1,1,1,1,1,1,1,1],[0,816,1,1,1,1,1,1,1,1],[0,846,1,1,1,1,1,1,1,1],[0,876,1,1,1,1,1,1,1,1],[0,906,1,1,1,1,1,1,1,1],[0,936,1,1,1,1,1,1,1,1],[0,966,1,1,1,1,1,1,1,1],[0,981,1,1,1,1,1,1,1,1],[0,996,1,1,1,1,1,1,1,1],[0,1011,1,1,1,1,1,1,1,1],[0,1026,1,1,1,1,1,1,1,1],[0,1041,1,1,1,1,1,1,1,1],[0,1056,1,1,1,1,1,1,1,1],[0,1071,1,1,1,1,1,1,1,1],[0,1086,1,1,1,1,1,1,1,1],[0,1101,1,1,1,1,1,1,1,1],[0,1116,1,1,1,1,1,1,1,1],[0,1131,1,1,1,1,1,1,1,1],[0,1146,1,1,1,1,1,1,1,1],[0,1161,1,1,1,1,1,1,1,1],[0,1176,1,1,1,1,1,1,1,1],[0,1191,1,1,1,1,1,1,1,1],[0,1206,1,1,1,1,1,1,1,1],[0,1236,1,1,1,1,1,1,1,1],[0,1266,1,1,1,1,1,1,1,1],[0,1296,1,1,1,1,1,1,1,1],[0,1326,1,1,1,1,1,1,1,1],[0,1356,1,1,1,1]]},{"s":["Hôtel de Ville de Chaillot-Batignolles","Barbès","Gallieni - Raffet","Ernestine","Pont de Batignolles","Maurice Barrès","Marcel Dassault","L’Orme","Parmentier","Narbérale RER"],"c":[[0,370,1,1,1,1,1,1,1,1,1],[0,385,1,1,1,1,1,1,1,1,1],[0,400,1,1,1,1,1,1,1,1,1],[0,415,1,1,1,1,1,1,1,1,1],[0,430,1,1,1,1,1,1,1,1,1],[0,445,1,1,1,1,1,1,1,1,1],[0,460,1,1,1,1,1,1,1,1,1],[0,475,1,1,1,1,1,1,1,1,1],[0,490,1,1,1,1,1,1,1,1,1],[0,505,1,1,1,1,1,1,1,1,1],[0,520,1,1,1,1,1,1,1,1,1],[0,535,1,1,1,1,1,1,1,1,1],[0,550,1,1,1,1,1,1,1,1,1],[0,565,1,1,1,1,1,1,1,1,1],[0,580,1,1,1,1,1,1,1,1,1],[0,610,1,1,1,1,1,1,1,1,1],[0,640,1,1,1,1,1,1,1,1,1],[0,670,1,1,1,1,1,1,1,1,1],[0,700,1,1,1,1,1,1,1,1,1],[0,730,1,1,1,1,1,1,1,1,1],[0,760,1,1,1,1,1,1,1,1,1],[0,790,1,1,1,1,1,1,1,1,1],[0,820,1,1,1,1,1,1,1,1,1],[0,850,1,1,1,1,1,1,1,1,1],[0,880,1,1,1,1,1,1,1,1,1],[0,910,1,1,1,1,1,1,1,1,1],[0,940,1,1,1,1,1,1,1,1,1],[0,970,1,1,1,1,1,1,1,1,1],[0,985,1,1,1,1,1,1,1,1,1],[0,1000,1,1,1,1,1,1,1,1,1],[0,1015,1,1,1,1,1,1,1,1,1],[0,1030,1,1,1,1,1,1,1,1,1],[0,1045,1,1,1,1,1,1,1,1,1],[0,1060,1,1,1,1,1,1,1,1,1],[0,1075,1,1,1,1,1,1,1,1,1],[0,1090,1,1,1,1,1,1,1,1,1],[0,1105,1,1,1,1,1,1,1,1,1],[0,1120,1,1,1,1,1,1,1,1,1],[0,1135,1,1,1,1,1,1,1,1,1],[0,1150,1,1,1,1,1,1,1,1,1],[0,1165,1,1,1,1,1,1,1,1,1],[0,1180,1,1,1,1,1,1,1,1,1],[0,1195,1,1,1,1,1,1,1,1,1],[0,1210,1,1,1,1,1,1,1,1,1],[0,1240,1,1,1,1,1,1,1,1,1],[0,1270,1,1,1,1,1,1,1,1,1],[0,1300,1,1,1,1,1,1,1,1,1],[0,1330,1,1,1,1,1,1,1,1,1],[0,1360,1,1,1,1,1,1,1,1,1]]}],"257":[{"s":["Berthée - Rosenberg","Anquetil","Berthelot","Cramain – Université RER","Ludwig Ahgren","Saint-Siméon","Boulevard National - Mac Mahon","Fédération","Verdier","Maréchal de Lattre de Tassigny","Carrefour Joliot-Curie","Rue de l’Hôtel de Ville","Résistance - Joliot-Curie","Résistance - Sadi Carnot","Port d’Espagne","Notre-Dame de l’Insurrection","Les Clamarts","Pont d’Austerlitz","Maréchal Lyautey","Barbusse - Pont d’Arlande","Jauneau","Pasteur","Cimetière - Floquet","Jules Bobillot","Hôtel de Ville d’Arlande","Auguste Marin","Pasqua","Les Hauts d’Arlande"],"c":[[3,320,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,350,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,365,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,375,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,385,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,395,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,405,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,415,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,420,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,427,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,434,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,441,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,448,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,455,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,462,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,469,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,476,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,483,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,490,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,497,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,504,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,511,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,518,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,525,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,532,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,539,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,546,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,553,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,560,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,567,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,574,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,581,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,588,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,595,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,604,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,613,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,622,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,631,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,640,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,649,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,658,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,667,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,676,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,685,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,694,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,703,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,712,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,721,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,730,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,739,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,748,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,757,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,766,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,775,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,784,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,793,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,802,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,811,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,820,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,829,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,838,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,847,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,856,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,865,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,874,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,883,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,892,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,901,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,910,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,919,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,928,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,937,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,946,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,955,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[3,964,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,966,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[3,976,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,978,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,984,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,990,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,996,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,1002,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,1008,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,1014,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,1020,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,1026,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,1032,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,1038,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,1044,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,1050,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,1056,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,1062,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,1068,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,1074,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,1080,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,1086,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,1092,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,1098,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,1104,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,1110,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,1116,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,1122,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,1128,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1],[0,1134,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,1143,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,1152,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,1161,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,1170,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,1179,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,1188,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,1197,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,1206,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,1215,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,1224,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,1233,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,1242,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,1251,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1],[0,1260,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,1275,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,1290,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,1305,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,1320,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,1335,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,1350,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,1365,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,1380,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,1395,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,1410,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,1425,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,1440,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,1455,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,1470,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,1485,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],[0,1500,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1],[0,1515,1,1,1,1,1,1]]},{"s":["Les Hauts d’Arlande","Barbara","Pasqua","Auguste Marin","Hôtel de Ville d’Arlande","Cimetière - Floquet","Pasteur","Jauneau","Barbusse - Pont d’Arlande","Maréchal Lyautey","Fabre d’Églantine","Les Clamarts","Notre-Dame de l’Insurrection","Port d’Espagne","Résistance - Sadi Carnot","Résistance - Joliot-Curie","Rue de l’Hôtel de Ville","Carrefour Joliot-Curie","Maréchal de Lattre de Tassigny","Verdier","Fédération","Boulevard National - Mac Mahon","Saint-Siméon","Ludwig Ahgren","Cramain – Université RER","Cramain – Université RER – Berthelot","Berthée - Rosenberg"],"c":[[21,335,1,1,1,1,1],[21,350,1,1,1,1,1],[0,350,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,369,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,378,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[21,381,1,1,1,1,1],[0,387,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,396,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,407,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,417,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,425,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,433,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,440,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,447,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,455,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,467,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,475,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,483,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,489,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,495,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,502,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,508,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,515,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,522,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,529,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,537,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,545,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,553,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,560,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,567,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,575,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,587,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,595,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,609,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,618,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,627,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,636,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,645,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,654,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,663,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,672,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,681,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,690,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,709,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,718,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,727,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,736,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,745,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,754,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,763,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,772,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,781,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,790,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,799,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,808,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,817,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,826,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,835,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,844,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,853,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,862,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,871,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,880,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,889,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,898,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,907,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,916,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,925,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,934,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,943,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,952,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,961,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,966,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,972,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,978,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,984,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,990,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,996,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1002,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1008,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1014,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1020,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1026,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1032,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1038,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1044,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1050,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1056,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1062,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1068,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1074,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1080,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1086,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1092,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1098,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1104,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1110,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1116,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1122,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1128,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1133,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1138,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1147,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1156,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1165,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1174,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1183,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1192,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1201,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1210,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1219,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1228,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1237,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1246,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1255,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1260,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1275,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1290,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1305,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1320,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1335,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1350,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1365,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1380,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1395,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1410,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1425,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1440,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1455,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1470,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1485,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1500,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1515,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]}],"315":[{"s":["Chaillot-Batignolles RER","Pénélope","Pont de Chaillot","Marx Dormoy","La Prairie","Voltaire – Docteur Bauer","Stade Coubertin","Célinaire","Chemin de Fer - Pont Gabrielle","Estivallière","Lycée Christophe Colomb","Houssaye – Alphand","Houssaye – De Gaulle","André Breton","Sainte-Barbe","Félix Faure","Émile Cossonneau","Bougainville","Maurois – Général de Maud’Huy","Hôpital René Laënnec","Château Margaux","Galvani","Bréon – Ville RER","Division Leclerc","Saint-Antoine","Hôtel des Bêtes","Bréon – École Normale"],"c":[[0,378,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,405,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,432,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,447,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,462,1,1,1,1,1,1,1,1,1,1],[0,467,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,469,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,477,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,492,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,507,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,522,1,1,1,1,1,1,1,1,1,1],[0,527,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,537,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,552,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,567,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,582,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,597,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,612,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,632,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,652,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,672,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,692,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,712,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,732,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,752,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,772,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,792,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,812,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,832,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,852,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,872,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,892,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,912,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,932,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,952,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,972,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,987,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1002,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1017,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1032,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1047,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1062,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1077,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1092,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1107,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1122,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1137,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1152,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1172,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1192,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1212,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1232,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1252,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1272,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1305,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1338,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1371,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]},{"s":["Bréon – École Normale","Hôtel des Bêtes","Saint-Antoine","Division Leclerc","Bréon – Saint-Servan RER","Château Margaux","Hôpital René Laënnec","Maurois – Général de Maud’Huy","Bougainville","Émile Cossonneau","Félix Faure","Sainte-Barbe","André Breton","Houssaye – De Gaulle","Houssaye – Alphand","Lycée Christophe Colomb","Estivallière","Chemin de Fer - Pont Gabrielle","Célinaire","Stade Coubertin","Voltaire – Docteur Bauer","La Prairie","Marx Dormoy","Pont de Chaillot","Pénélope","Chaillot-Batignolles RER"],"c":[[4,382,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,411,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,438,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,465,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,480,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,500,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,502,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,510,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,525,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,540,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,560,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,570,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,585,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,600,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,615,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,630,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,645,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,665,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,685,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,705,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,725,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[15,730,1,1,1,1,1,1,1,1,1,1],[0,745,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,765,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,785,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,805,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,825,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,845,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,865,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,885,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,905,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,925,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,945,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,965,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,985,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[15,1005,1,1,1,1,1,1,1,1,1,1],[0,1005,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1020,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1035,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1050,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[15,1060,1,1,1,1,1,1,1,1,1,1],[0,1065,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1080,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1095,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1110,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1125,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1140,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1155,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1170,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1185,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1205,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1225,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1245,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1265,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1285,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1305,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1338,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1371,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1404,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]}],"316":[{"s":["Créteil - Valenton - Métro","Ida Grinspan","XXIe Siècle","Charles Floquet - Halévy","Charlot","Reims - Séverine","Cimetière - Carnot","Hôtel de Ville de Denfert-la-Roche","Noémie","Marronniers","Garibaldi","Saint-Éloi - Dagobert","Les Cloux","Bir-Hakeim","Watteau","Place Nationale","Boulevard National - République","Pyrénées","Gaspard","Cramain - Université RER","Ludwig Ahgren","Boieldieu","Cramain - Stadium","Institut de Scandinavie","Hôtel de Ville de Cramain","Union","Cyrano de Bergerac","Mairie de Narbérale","Carrefour Joliot-Curie","Soufflot","Robert-André Vivien","Pont de Narbérale - Quai Saint-Lazare","Pont de Narbérale - Quai Bourbon","Gambetta","Paul Bert","Les Pommiers","Convention - Courcerin","Henri Barbusse","Saint-Similien","Rue Noire","Brossard - Jean Jaurès","Sidi Bel Abbès","La Miséricorde - Nina Simone","Wilson - Navigation","Dampierre - Nothomb"],"c":[[19,345,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,356,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,386,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,416,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,425,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,436,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,447,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,458,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,469,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,480,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,491,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,502,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,513,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,524,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,535,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,546,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,557,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,568,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,579,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,590,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,607,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,624,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,641,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,658,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,675,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,692,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,709,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,736,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,753,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,770,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,787,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,804,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,821,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,838,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,855,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,872,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,889,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,906,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,923,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,940,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,957,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,966,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,975,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,984,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,993,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1002,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1011,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1020,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1029,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1038,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1047,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1056,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1065,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1074,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1083,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1092,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1101,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1110,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1119,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1128,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1137,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1147,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1157,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1167,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1177,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1187,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1197,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1207,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1217,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1227,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1237,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1247,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1257,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1277,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1297,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1317,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1337,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1357,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1377,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1397,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1417,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1437,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1457,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1477,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1497,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1517,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1537,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]},{"s":["Dampierre - Nothomb","Wilson - Navigation","La Miséricorde - Nina Simone","Sidi Bel Abbès","Brossard - Jean Jaurès","Rue Noire","Saint-Similien","Henri Barbusse","Convention - Courcerin","Les Pommiers","Paul Bert","Gambetta","Pont de Narbérale - Quai Bourbon","Robert-André Vivien","Rue de Cherbourg","Les Bergères","Soufflot","Puvis de Chavanne","Carrefour Joliot-Curie","Mairie de Narbérale","Cyrano de Bergerac","Union","Hôtel de Ville de Cramain","Cramain - Stadium","Boieldieu","Ludwig Ahgren","Cramain - Université RER","Gaspard","Pyrénées","Place Nationale","Watteau","Bir-Hakeim","Les Cloux","Saint-Éloi - Dagobert","Garibaldi","Marronniers","Noémie","Hôtel de Ville de Denfert-la-Roche","Cimetière - Carnot","Reims - Séverine","Charlot","Charles Floquet - Halévy","XXIe Siècle","Ida Grinspan","Théâtre de Valenton","Créteil - Valenton - Métro"],"c":[[26,330,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,333,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,363,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,393,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,423,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,434,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,445,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,456,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,467,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,478,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,489,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,500,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,511,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,522,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,533,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,544,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,555,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,566,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,577,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,588,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,600,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,617,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,634,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,646,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,657,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,674,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,691,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,708,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,725,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,742,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,759,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,776,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,793,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,810,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,827,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,844,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,861,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,878,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,895,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,912,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,929,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,946,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,963,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,972,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,981,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,990,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,999,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1008,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1017,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1026,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1035,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1044,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1053,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1062,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1071,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1080,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1089,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1098,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1107,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1116,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1125,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1134,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[22,1166,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[22,1176,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[22,1186,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[22,1196,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[22,1206,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[22,1216,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[22,1226,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[22,1236,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[22,1246,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[22,1256,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[22,1266,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[22,1276,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[22,1296,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[22,1316,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[22,1336,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[22,1356,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[22,1376,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[22,1396,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[22,1416,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[22,1436,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[22,1456,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[22,1476,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[22,1496,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[22,1516,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[22,1536,1,1,1,1]]}],"433":[{"s":["Sarazel Place d’Armes","Alma Cité Jardins","Le Parc","Rue de Sarazel","Berthée - Duvernet Métro","Clément Ader","Henri Becquerel","Stalingrad","Buffon","Berthée - Cramain RER","Édouard Manet","Hôpital Saint-Marceau","8 Mai 1945","Paul Bert","Petit Cramain","Mirabeau","Général Duval","Lamy","Escadrille Normandie Niémen","Clemenceau","Louison Bobet","Bastion","Résistance (Lénine)","Rue de l’Hôtel de Ville","Carrefour Joliot-Curie","Les Mordacs","Klaver","Alma","Narbérale RER"],"c":[[9,324,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,339,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,363,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,385,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,408,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,432,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,454,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,461,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,468,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,475,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,482,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,489,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,496,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,503,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,510,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,517,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,524,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,531,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,538,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,545,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,552,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,559,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,566,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,573,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,580,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,587,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,594,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,601,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,608,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,615,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,622,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,629,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,636,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,651,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,666,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,681,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,696,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,711,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,726,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,741,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,756,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,771,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,786,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,801,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,816,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,831,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,846,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,861,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,876,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,891,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,906,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,921,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,936,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,951,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,966,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,981,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,996,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1003,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1010,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1017,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1024,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1031,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1038,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1045,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1052,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1059,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1066,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1073,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1080,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1087,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1094,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1101,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1108,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1115,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1122,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1129,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1136,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1143,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1150,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1157,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1164,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1171,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1178,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1193,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1217,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1238,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1253,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1268,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1283,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1318,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1358,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1378,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1398,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1418,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1438,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1458,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1478,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1498,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[9,1507,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]},{"s":["Narbérale RER","Alma","Klaver","Les Mordacs","Carrefour Joliot-Curie","Rue de l’Hôtel de Ville","Résistance (Joliot-Curie)","Résistance","Bastion","Louison Bobet","Clemenceau","Escadrille Normandie Niémen","Lamy","Général Duval","Mirabeau","Petit Cramain","Paul Bert","8 Mai 1945","Hôpital Saint-Marceau","Édouard Manet","Berthée - Cramain RER","Buffon","Stalingrad","Henri Becquerel","Clément Ader","Berthée - Duvernet Métro","Rue de Sarazel","Le Parc","Alma Cité Jardins","Sarazel Place d’Armes"],"c":[[0,328,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,350,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,373,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,397,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,419,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,426,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,433,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,440,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,447,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,454,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,461,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,468,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,475,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,482,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,489,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,496,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,503,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,510,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,517,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,524,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,531,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,538,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,545,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,552,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,559,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,566,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,573,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,580,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,587,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,594,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,601,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,616,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,631,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,646,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,661,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,676,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,691,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,706,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,721,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,736,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,751,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,766,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,781,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,796,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,811,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,826,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,841,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,856,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,871,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,886,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,901,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,916,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,931,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,946,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,961,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,968,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,975,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,982,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,989,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,996,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1003,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1010,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1017,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1024,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1031,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1038,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1045,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1052,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1059,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1066,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1073,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1080,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1087,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1094,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1101,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1108,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1115,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1122,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1129,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1136,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1143,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1158,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1173,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1188,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1203,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1218,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1233,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1248,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1263,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1283,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1303,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1323,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1343,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1363,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1383,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1403,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1423,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1443,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1463,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1486,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1509,1,1,1,1,1,1]]}],"242":[{"s":["Gare de Cramain - Université","Gaspard","Pyrénées","Camélinat","Saint-Siméon","Ludwig Ahgren","Boieldieu","Cramain - Stadium","Institut de Scandinavie","Hôtel de Ville de Cramain","Les Évangiles","Poudre à Canon","Louison Bobet","Clemenceau","Escadrille Normandie-Niémen","Église de Cramain","Allée Marcel","Pierre Sémard","Place Galbrun","Nel Ariès","Latour du Moulin","Fraternité","Maurice Barrès","Port-Perret – Village"],"c":[[0,373,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,395,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,418,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,438,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,458,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,478,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,498,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,518,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,538,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,558,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,578,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,598,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,618,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,653,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,688,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,723,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,758,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,793,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,828,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,863,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,898,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,933,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,968,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,988,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1008,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1028,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1048,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1068,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1088,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1108,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1128,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1148,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1183,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1218,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1253,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1288,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1341,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1394,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]},{"s":["Port-Perret – Village","Maurice Barrès","Fraternité","Latour du Moulin","Place Galbrun","Pierre Sémard","Allée Marcel","Église de Cramain","Escadrille Normandie-Niémen","Clemenceau","Louison Bobet","Poudre à Canon","Les Évangiles","Hôtel de Ville de Cramain","Institut de Scandinavie","Cramain - Stadium","Boieldieu","Ludwig Ahgren","Saint-Siméon","Camélinat","Pyrénées","Gaspard","Gare de Cramain - Université"],"c":[[0,403,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,425,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,448,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,468,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,488,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,508,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,528,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,548,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,568,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,588,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,608,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,628,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,648,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,683,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,718,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,753,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,788,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,823,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,858,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,893,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,928,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,963,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,998,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1018,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1038,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1058,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1078,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1098,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1118,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1138,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1158,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1178,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1213,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1248,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1283,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1318,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1371,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1424,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]}],"N76":[{"s":["Gare de Boissy-Saint-Léger","Bretagne","Rue de l’Industrie","Camélias","Les Fontaines","Gare de Sarazel","Arago","Clément Ader - Charcot","Mail Salengro","Bel Air","Place d’Armes","Alma - Cité Jardins","Gallieni - Carnot","Pierre et Marie Curie","Métro - Coeur de Berthée","Thérèse","Gracieuse - Les Irlandais","Hôtel de Ville de Berthée","Broca - Juline","Rue de Provence","Anquetil","Berthelot","Cramain - Université RER - République","Sophie Barat","Maillol","Rubens - Banquier","Clemenceau","Louison Bobet","Bastion","Résistance","Rue de l’Hôtel de Ville","Carrefour Joliot-Curie","Les Mordacs","Klaver","Alma","Gare de Narbérale","Cité des Érables","Pépinière","Stalingrad","Marx Dormoy","Pont de Chaillot","Pénélope","Chaillot-Batignolles RER","Lagarde","Rue Rataud","Campagne Première","Bourdelle - Moisant","Gisèle Halimi","Malar","La Roseraie - Saint-Exupéry","Aquitaine","Le Canal","Florian - Duffour","Division Leclerc","Gare de Bréon - Ville - Saint-Servan","Château Margaux","Hôpital René Laënnec","Aturéen - Général de Maud’Huy","Docteur Armand Brillard","Lamartine","18 Juin 1940","Rue des Martyrs de Châteaubriand","République","Trait d’Union","Meyer","Général Leclerc","Gare du Plessin-Mendinel - Val de Seine"],"c":[[35,1405,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[35,1435,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1460,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[35,1465,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1490,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1520,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1550,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1580,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1610,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1640,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1670,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1700,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1730,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1760,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1790,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]},{"s":["Gare du Plessin-Mendinel - Val de Seine","Général Leclerc","Meyer","Trait d’Union","République","Rue des Martyrs de Châteaubriand","Les Platanes","Lamartine","Docteur Armand Brillard","Aturéen - Général de Maud’Huy","Hôpital René Laënnec","Château Margaux","Galvani","Bréon - Ville RER","Moulin de la Tour","Florian - Duffour","Le Canal","Aquitaine","La Roseraie - Saint-Exupéry","Malar","Gisèle Halimi","Bourdelle - Moisant","Campagne Première","Rue Rataud","Lagarde","Chaillot-Batignolles RER","Pénélope","Pont de Chaillot","Marx Dormoy","Stalingrad","Pépinière","Cité des Érables","Narbérale RER","Alma","Klaver","Les Mordacs","Carrefour Joliot-Curie","Rue de l’Hôtel de Ville","Résistance - Joliot-Curie","Résistance","Bastion","Louison Bobet","Clemenceau","Rubens - Banquier","Maillol","Sophie Barat","Cramain - Université RER - République","Rosenberg","Rue de Provence","Broca - Juline","Hôtel de Ville de Berthée","Gracieuse - Les Irlandais","Lacépède","Métro - Coeur de Berthée","Pierre et Marie Curie","Gallieni - Carnot","Alma - Cité Jardins","Place d’Armes","Bel Air","Mail Salengro","Clément Ader - Charcot","Arago","Sarazel RER","Les Fontaines","Camélias","Rue de l’Industrie","Bretagne","Gare de Boissy-Saint-Léger"],"c":[[25,1410,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[25,1440,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1445,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1475,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1505,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1535,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1565,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1595,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1625,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1655,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1685,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1715,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1745,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1775,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,1805,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]}]};

const N="https://image.noelshack.com/fichiers/2026/47/5/";
const IMG={"257":"1795185323-257.png","134":"1795185378-257-1.png","135":"1795185417-257-2.png","142":"1795185461-257-3.png","149":"1795185536-257-4.png","233":"1795185595-257-5.png","315":"1795185634-257-6.png","316":"1795185670-257-7.png","433":"1795185714-257-8.png","N76":"1795185809-257-9.png","242":"1795185846-257-10.png"};
const BSZ={"l-ico":"m","lg":"xl","btn-idl":"s","f-ico":"l","hlp-lg":"m"};
/* Indices de ligne — charte : cadre 14 × 9 unités.
   1–2 caractères : texte de 10 × 7 u (2 u de vide à gauche/droite, 1 u en haut/bas)
   3 caractères et plus : texte de 11 × 5 u (1,5 u à gauche/droite, 2 u en haut/bas)
   Le texte remplit exactement la zone (largeur ajustée), centré dans le cadre. */
const IXFAM="Parisine,'Trebuchet MS',system-ui,sans-serif",IXC={},IXCTX=document.createElement("canvas").getContext("2d");
function ixLay(n){
  if(IXC[n])return IXC[n];
  const ch=[...n],len=ch.length,W=len>=3?11:10,H=len>=3?5:7,c=IXCTX;
  c.font="700 100px "+IXFAM;
  const wh=c.measureText(n),inkH=(wh.actualBoundingBoxAscent+wh.actualBoundingBoxDescent)||1,u=H/inkH;
  const g=ch.map((x,i)=>{const m=c.measureText(x);return{ch:x,pos:c.measureText(ch.slice(0,i).join("")).width,l:m.actualBoundingBoxLeft,r:m.actualBoundingBoxRight}});
  const nat=(g[len-1].pos+g[len-1].r-(g[0].pos-g[0].l))*u,sx=len===1?1:W/nat;
  const left=-g[0].l*u*sx,right=g[len-1].pos*u*sx+g[len-1].r*u*sx,sh=(14-(right-left))/2-left;
  const y=(9-H)/2+wh.actualBoundingBoxAscent*u;
  return IXC[n]={size:100*u,t:g.map(q=>`<text transform="translate(${(q.pos*u*sx+sh).toFixed(3)} ${y.toFixed(3)}) scale(${sx.toFixed(4)} 1)">${q.ch.replace(/[&<>]/g,"")}</text>`).join("")};
}
const ixIn=n=>{const L=ixLay(n);return `<g font-family="${IXFAM}" font-weight="700" font-size="${L.size.toFixed(3)}" fill="currentColor">${L.t}</g>`};
const ix=n=>{n=String(n);return `<svg class="ixs" viewBox="0 0 14 9" data-n="${n.replace(/[&<>"]/g,"")}" aria-hidden="true">${ixIn(n)}</svg>`};
const ixRefit=()=>{for(const k in IXC)delete IXC[k];document.querySelectorAll("svg.ixs").forEach(e=>{e.innerHTML=ixIn(e.dataset.n)})};
if(document.fonts){document.fonts.load("700 100px Parisine").catch(()=>{}).then(()=>document.fonts.ready).then(ixRefit)}
const img=(n,c)=>{const col=LINE_COLOR[n]||"#0b6f86";const v=parseInt(col.slice(1),16);const dk=(((v>>16)*299+((v>>8)&255)*587+(v&255)*114)/1000>150);return `<span class="lbg ${BSZ[c]||"m"}" style="--lc:${col};--li:${LTXT[n]||(dk?"#000":"#fff")}" role="img" aria-label="Ligne ${n}">${ix(n)}</span>`};
const DATA={};
const dec=(r,len)=>{const t=new Array(len).fill(null);let a=r[0],x=r[1];t[a]=x;for(let k=2;k<r.length;k++){x+=r[k];t[a+k-1]=x}return{o:a,e:a+r.length-2,t}};
Object.entries(TT).forEach(([n,dirs])=>{DATA[n]={j:"",s:dirs.map(x=>x.s),C:dirs.map(x=>x.c.map(r=>dec(r,x.s.length))),c:LINE_COLOR[n]||"#0b6f86",night:n==="N76"}});
const normS=t=>t.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
const B="https://image.noelshack.com/fichiers/2026/47/6/";
const BUS_IMG={
  "Solaris Urbino 18 GNV":B+"1795266525-prendre-mon-service-3.png",
  "Citelis 12 Hybride":B+"1795266662-prendre-mon-service-4.png",
  "Volvo 7900E":B+"1795266699-prendre-mon-service-5.png",
  "Alstom Aptis":B+"1795266727-prendre-mon-service-6.png",
  "Volvo 7800E":B+"1795266754-prendre-mon-service-7.png",
  "Citelis 12 Diesel":B+"1795266817-prendre-mon-service-8.png",
  "Heuliez GX337 Electrique":B+"1795266981-prendre-mon-service-9.png",
  "Heuliez GX337 GNV":B+"1795270064-prendre-mon-service-10.png",
  "MAN A37 Hybride":B+"1795270701-prendre-mon-service-11.png",
  "MAN A37 Diesel":B+"1795270980-prendre-mon-service-12.png",
  "MAN A21 GNV":B+"1795271382-prendre-mon-service-13.png",
  "Urbanway 12 GNV":B+"1795271650-prendre-mon-service-15.png",
  "Urbanway 12 Hybride":B+"1795271958-prendre-mon-service-16.png",
  "Urbanway 12 Diesel":B+"1795272202-prendre-mon-service-17.png"
};
const busImg=(n,c="bus-ph")=>BUS_IMG[n]?`<img class="${c}" src="${BUS_IMG[n]}" alt="${n}" loading="lazy">`:"";
const PAID_BUSES=[
  "Solaris Urbino 18 GNV",
  "Heuliez GX337 Electrique",
  "Heuliez GX337 GNV",
  "Urbanway 12 Diesel",
  "Urbanway 12 Hybride",
  "Urbanway 12 GNV",
  "MAN A37 Hybride",
  "MAN A37 Diesel",
  "MAN A21 GNV",
  "Volvo 7800E"
];
const FREE_BUSES=[
  "Alstom Aptis",
  "Citelis 12 Hybride",
  "Citelis 12 Diesel",
  "Volvo 7900E"
];
const NVI="https://image.noelshack.com/fichiers/2026/48/1/";
const COCHE=NVI+"1795471622-coche.png";
const BUS_META={
  "Volvo 7800E":{b:"volvo",t:"Volvo 7800E 18m",f:"Électrique",img:NVI+"1795471622-volvo7800e.jpg"},
  "Volvo 7900E":{b:"volvo",t:"Volvo 7900E 12m",f:"Électrique",img:NVI+"1795471622-volvo7900e.png"},
  "Solaris Urbino 18 GNV":{b:"solaris",t:"Solaris Urbino 18m",f:"GNV",img:NVI+"1795471622-solarisurbino.jpg"},
  "Alstom Aptis":{b:"alstom",t:"Alstom Aptis 12m",f:"Électrique",img:NVI+"1795471625-alstomaptis.jpg"},
  "Citelis 12 Hybride":{b:"irisbus",t:"Irisbus Citelis 12m",f:"Hybride",img:NVI+"1795471622-irisbuscitelishybride.jpg"},
  "Citelis 12 Diesel":{b:"irisbus",t:"Irisbus Citelis 12m",f:"Diesel",img:NVI+"1795471622-irisbuscitelisdiesel.jpg"},
  "Heuliez GX337 Electrique":{b:"heuliez",t:"Heuliez GX337",f:"Électrique",img:"https://image.noelshack.com/fichiers/2026/48/2/1795556800-heuliezgx337elec.jpg"},
  "Heuliez GX337 GNV":{b:"heuliez",t:"Heuliez GX337",f:"GNV",img:"https://image.noelshack.com/fichiers/2026/48/2/1795556800-heuliezgx337gnv.png"},
  "MAN A37 Hybride":{b:"man",t:"MAN A37",f:"Hybride",img:"https://image.noelshack.com/fichiers/2026/48/2/1795556799-manlionscitya37hybride.jpg"},
  "MAN A37 Diesel":{b:"man",t:"MAN A37",f:"Diesel",img:"https://image.noelshack.com/fichiers/2026/48/2/1795556800-manlionscitya37diesel.jpg"},
  "MAN A21 GNV":{b:"man",t:"MAN A21",f:"GNV",img:"https://image.noelshack.com/fichiers/2026/48/2/1795556800-manlionscitya21gnv.jpg"},
  "Urbanway 12 GNV":{b:"iveco",t:"Iveco Urbanway 12m",f:"GNV",img:"https://image.noelshack.com/fichiers/2026/48/2/1795556802-ivecourbanwaygnv.jpg"},
  "Urbanway 12 Hybride":{b:"iveco",t:"Iveco Urbanway 12m",f:"Hybride",img:"https://image.noelshack.com/fichiers/2026/48/2/1795556800-ivecourbanwayhybride.png"},
  "Urbanway 12 Diesel":{b:"iveco",t:"Iveco Urbanway 12m",f:"Diesel",img:"https://image.noelshack.com/fichiers/2026/48/2/1795556802-ivecourbanwaydiesel.png"}
};
Object.entries(BUS_META).forEach(([k,m])=>{if(!m.img)m.img=BUS_IMG[k]});
const NV_BRANDS=[["man","MAN","https://image.noelshack.com/fichiers/2026/48/2/1795556945-manlogopropre.png"],["iveco","IVECO","https://image.noelshack.com/fichiers/2026/48/2/1795556945-ivecologopropre.png"],["heuliez","Heuliez","https://image.noelshack.com/fichiers/2026/48/2/1795556944-heuliezlogopropre.png"],["solaris","Solaris","https://image.noelshack.com/fichiers/2026/48/2/1795556944-solaris-logo-propre.png"],["irisbus","Irisbus","https://image.noelshack.com/fichiers/2026/48/2/1795556944-irisbuslogopropre.png"],["volvo","Volvo","https://image.noelshack.com/fichiers/2026/48/2/1795556944-volvologopropre.png"],["alstom","Alstom","https://image.noelshack.com/fichiers/2026/48/2/1795556944-alstomlogopropre.png"]];
const LINE_TILE={
  "134":{i:"1795471635-bus134icone.png",a:"Chaillot-Batignolles RER",b:"Sous-Préfecture – Champagne"},
  "135":{i:"1795471635-bus135icone.png",a:"Chaillot-Batignolles RER",b:"Bismarck – Courboules §T"},
  "142":{i:"1795471634-bus142icone.png",a:"Chaillot-Batignolles RER",b:"Port-Perret – Village"},
  "149":{i:"1795471635-bus149icone.png",a:"Chaillot-Batignolles RER",b:"Pasteur"},
  "233":{i:"1795471634-bus233icone.png",a:"Narbérale RER",b:"Hôtel de Ville de Chaillot-Batignolles"},
  "242":{i:"1795471626-bus242icone.png",a:"Gare de Cramain - Université",b:"Port-Perret – Village"},
  "257":{i:"1795471625-bus257icone.png",a:"Les Hauts d’Arlande",b:"Berthée – Rosenberg"},
  "315":{i:"1795471626-bus315icone.png",a:"Chaillot-Batignolles RER",b:"Houssaye – De Gaulle"},
  "316":{i:"1795471626-bus316icone.png",a:"Narbérale - Rue de Cherbourg",b:"Hôtel de Ville de Denfert-la-Roche"},
  "433":{i:"1795471626-bus433icone.png",a:"Narbérale RER",b:"Clemenceau"},
  "N76":{i:"1795471627-busn76icone.png",a:"Chaillot-Batignolles RER",b:"Berthée - Rosenberg"}
};
const NV_LINE_ORDER=["134","135","142","149","233","242","257","315","316","433","N76"];

const DEPOTS={
  berthee:{
    name:"Centre Bus de Berthée",
    keywords:["narbérale","cramain","fédération","la vallée","boulevard national","berthée"]
  },
  courcelles:{
    name:"Dépôt de Courcelles",
    keywords:["chaillot-batignolles","courcelles"]
  }
};

const A=document.getElementById("app"),sid=Math.random().toString(36).slice(2,10);
const $=q=>document.querySelector(q);
let line=null,dir=null,i=0,dl=0,startIdx=0,end=0;
const F_PREF_KEY="regulation_fiches_pref_v6";
let fStep=1;
let fState=JSON.parse(localStorage.getItem(F_PREF_KEY)||"null")||{
  selectedPaid:[],
  lineCount:2,
  prefLines:[],
  generated:null
};
if(fState.generated&&fState.generated.v!==4)fState.generated=null;
fState.selectedPaid=(fState.selectedPaid||[]).filter(b=>PAID_BUSES.includes(b));
function saveFState(){
  try{localStorage.setItem(F_PREF_KEY,JSON.stringify({
    selectedPaid:fState.selectedPaid,
    lineCount:fState.lineCount,
    prefLines:fState.prefLines,
    generated:fState.generated
  }))}catch(_){}
}
const STOP_MIN=1,LAYOVER=4,MIN=60000;
Object.values(DATA).forEach(d=>{d.j=d.night?"nuit · tous les jours":"tous les jours"});
const fmt=ts=>new Date(ts).toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"});
const dayMid=o=>{const b=new Date();b.setHours(0,0,0,0);b.setDate(b.getDate()+o);return b.getTime()};
let _bk=null,_bs=null;
function bases(){const k=new Date().toDateString();if(k!==_bk){_bk=k;_bs=[-1,0,1,2].map(dayMid)}return _bs}
function tOf(c,idx){
  const t=c.t;if(t[idx]!=null)return t[idx];
  let p=idx-1;while(p>=0&&t[p]==null)p--;
  let q=idx+1;while(q<t.length&&t[q]==null)q++;
  if(p>=0&&q<t.length)return Math.round(t[p]+(t[q]-t[p])*(idx-p)/(q-p));
  if(p>=0)return t[p]+(idx-p)*STOP_MIN;
  if(q<t.length)return t[q]-(q-idx)*STOP_MIN;
  return 0}
function nextCourse(n,k,a,e,from){
  let best=null;
  for(const base of bases())for(const c of DATA[n].C[k]){
    const m=c.t[a];if(m==null)continue;
    if(e!=null&&c.t[e]==null)continue;
    const ts=base+m*MIN;
    if(ts>=from-1e-6&&(!best||ts<best.ts))best={c,base,ts}}
  return best}
function nextExact(n,k,a,b,from){
  let best=null;
  for(const base of bases())for(const c of DATA[n].C[k]){
    if(c.o!==a||c.e!==b)continue;
    const ts=base+c.t[a]*MIN;
    if(ts>=from-1e-6&&(!best||ts<best.ts))best={c,base,ts}}
  return best}
function nearestCourse(n,k,a,e,ts){
  const pass=(ee)=>{let best=null;
    for(const base of bases())for(const c of DATA[n].C[k]){
      if(c.t[a]==null||(ee!=null&&c.t[ee]==null))continue;
      const x=base+c.t[a]*MIN,dd=Math.abs(x-ts);
      if(!best||dd<best.dd)best={c,base,ts:x,dd}}
    return best};
  return pass(e)||pass(null)||pass(undefined)}
function pickCourse(n,k,a,e,from){
  return nextCourse(n,k,a,e,from)||nextCourse(n,k,a,null,from)||nextCourse(n,k,0,null,from)}

function isActive(n,now=Date.now()){
  for(const base of bases())for(const k of [0,1])for(const c of DATA[n].C[k])
    if(now>=base+c.t[c.o]*MIN-25*MIN&&now<=base+c.t[c.e]*MIN)return true;
  return false}
function nextDep(n,now=Date.now()){
  let best=null;
  for(const base of bases())for(const k of [0,1])for(const c of DATA[n].C[k]){
    const ts=base+c.t[c.o]*MIN;if(ts>=now&&(best==null||ts<best))best=ts}
  return best}
function nextStart(){
  let best=null;
  for(const n in DATA){if(!lineOn(n))continue;const ts=nextDep(n);if(ts!=null&&(!best||ts<best.ts))best={ts,n}}
  return best}

const dur=ms=>{const a=Math.abs(Math.round(ms/1000)),m=Math.floor(a/60),r=a%60;return m?`${m} min ${String(r).padStart(2,"0")} s`:`${r} s`};
const nowRound=()=>Math.ceil(Date.now()/60000)*60000;
let cur=null,lastSig="";
const sTs=idx=>cur.base+tOf(cur.c,idx)*MIN+cur.off;

function setLineTheme(n){
  const col=n&&DATA[n]?DATA[n].c:"#0b6f86";
  document.documentElement.style.setProperty("--lc",col);
}

const PH=h=>h>=5&&h<12?["Bonjour","m"]:h>=12&&h<18?["Bon après-midi","a"]:h>=18&&h<22?["Bonsoir","s"]:["Bonne nuit","n"];
function clock(){
  const hg=$("#hg");if(!hg)return;
  const d=new Date(),[g]=PH(d.getHours());
  if(hg.textContent!==g)hg.textContent=g;
  $("#hc").textContent=d.toLocaleTimeString("fr-FR");
  $("#hd").textContent=d.toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"});
}
let pm=0;
function tick(){
  const now=Date.now();
  document.querySelectorAll(".mn[data-ts]").forEach(e=>{const ts=+e.dataset.ts,d=ts-now,c=d>=36e5;e.classList.toggle("clk",c);e.textContent=c?fmt(ts):Math.max(0,Math.floor(d/6e4))});
  clock();
  const kc=document.getElementById("nvc"),ct=fmt(now);if(kc&&kc.textContent!==ct){kc.textContent=ct;anim(kc,[{opacity:.3},{opacity:1}],{duration:450})}
  if(document.getElementById("nv-cons"))nvRenderCons();
  document.querySelectorAll(".nv-eta[data-ts]").forEach(e=>{const v=String(Math.max(0,Math.ceil((+e.dataset.ts-now)/6e4)));if(e.textContent!==v){const had=e.textContent!=="";e.textContent=v;if(had)anim(e,[{opacity:.2,transform:"translateY(-6px)"},{opacity:1,transform:"none"}],{duration:280,easing:EASE})}});
  const m=Math.floor(now/6e4);
  if(m!==pm){pm=m;if($("#ch"))paint()}
  const r=$("#rm");if(!r||line==null||dir===null)return;
  const ts=sTs(i)+dl*60000,d=ts-now;
  r.textContent=`${i>startIdx?"Arrivée":"Départ"} prévu ${fmt(ts)} · ${d>=0?"dans "+dur(d):"dépassé de "+dur(d)}`;
}
setInterval(tick,1000);
setInterval(()=>{if(tab==="d"&&line==null)home(true)},15000);


const R=()=>DATA[line].s[dir].slice(startIdx,end+1);
function push(){if(!line||dir===null)return;try{window.SRV&&window.SRV.pub&&window.SRV.pub()}catch(_){}fetch(`${DB}/live/${line}/${sid}.json`,{method:"PUT",body:JSON.stringify({dir,dest:R().at(-1),stop:R()[i-startIdx],delta:dl,dep:sTs(startIdx),t:Date.now()})}).catch(()=>{})}
function leave(){try{nvUnpres()}catch(_){}try{window.SRV&&window.SRV.unpub&&window.SRV.unpub()}catch(_){}fetch(`${DB}/live/${line}/${sid}.json`,{method:"DELETE"}).catch(()=>{})}
if(location.hash==="#seed")fetch(DB+"/lines.json",{method:"PUT",body:JSON.stringify(Object.fromEntries(Object.entries(DATA).map(([k,v])=>[k,{jours:v.j,couleur:v.c,sens1:v.s[0],sens2:v.s[1]}])))});
addEventListener("pagehide",()=>{if(line)leave()});

const LTXT={"134":"#FFFFFF","135":"#000000","136":"#FFFFFF","142":"#17072C","149":"#FFFFFF","218":"#FFFFFF","222":"#000000","224":"#FFFFFF","233":"#FFFFFF","236":"#000000","242":"#FFFFFF","257":"#000000","265":"#17072C","285":"#FFFFFF","286":"#FFFFFF","293":"#17072C","293a":"#17072C","293b":"#17072C","313":"#000000","314":"#000000","315":"#000000","316":"#FFFFFF","342":"#FFFFFF","344":"#FFFFFF","345":"#000000","349":"#000000","371":"#000000","376":"#000000","411":"#000000","415":"#FFFFFF","429":"#FFFFFF","430":"#17072C","431":"#000000","433":"#FFFFFF","458":"#FFFFFF"};
let INKMAP=null;
const ink=h=>{if(!INKMAP){INKMAP={};const all={...LINE_COLOR,...NEWCOL};for(const k in all)if(LTXT[k])INKMAP[String(all[k]).toLowerCase()]=LTXT[k]}
  const m=INKMAP[String(h).toLowerCase()];if(m)return m;
  const n=parseInt(h.slice(1),16);return(((n>>16)*299+((n>>8)&255)*587+(n&255)*114)/1000>150)?"#000":"#fff"};
const SVC={"134":[[0,25],[7,33]],"135":[[4,31],[0,27]],"142":[[0,19],[14,33]],"149":[[0,15],[6,19]],"315":[[0,12],[13,25]],"316":[[7,30,"Narbérale - Rue de Cherbourg"],[14,37]],"433":[[19,28],[0,10]],"N76":[[21,42],[25,47,"Berthée - Rosenberg"]]};
const PTK={"134":[0],"135":[1],"142":[0],"149":[0],"315":[0],"316":[0,1],"433":[1],"N76":[0,1]};
["233","242","257"].forEach(n=>{SVC[n]=DATA[n].s.map(s=>[0,s.length-1])});
const svc=(n,k)=>ovGet(n,k)||(SVC[n]?SVC[n][k]:[0,DATA[n].s[k].length-1]);
/* bornes du service (partiel) d'un sens : c'est lui qui fait office de « ligne entière » */
const svR=(n,k)=>{const v=svc(n,k);return[v[0],v[1]]};
const isFullRun=(n,k,a,e)=>{const[x,y]=svR(n,k);return a===x&&e===y};
const svLab=(n,k)=>{const v=svc(n,k);return v[2]||DATA[n].s[k][v[1]]};
function deps(n,k,c=2){const[a,e]=svc(n,k),p=!!SVC[n]||!!ovGet(n,k),now=Date.now(),o=[];for(const b of bases())for(const x of DATA[n].C[k]){if(x.t[a]==null||(p&&x.t[e]==null))continue;const ts=b+x.t[a]*MIN;if(ts>=now-3e4)o.push(ts)}return o.sort((q,w)=>q-w).slice(0,c)}
const RER="https://image.noelshack.com/fichiers/2026/48/1/1795444285-design-sans-titre.png";
const RER_ON="https://image.noelshack.com/fichiers/2026/48/7/1795986299-ajouter-un-sous-titre-2.png",RER_OFF="https://image.noelshack.com/fichiers/2026/48/7/1795986432-ajouter-un-sous-titre-3.png";
const rer=s=>/ RER$/.test(s)?`<img class="rer r-on" src="${RER_ON}" alt="RER"><img class="rer r-gr" src="${RER_OFF}" alt="" aria-hidden="true"><img class="rer r-old" src="${RER}" alt="" aria-hidden="true">`:"";
const short=s=>s.replace(/ RER$/,"");
const sn=s=>/ RER$/.test(s)?`<span class="sn">${short(s)}${rer(s)}</span>`:short(s);
const PLI=`<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="18" r="2.6"/><circle cx="18" cy="6" r="2.6"/><path d="M6 15.4V11a3 3 0 0 1 3-3h6.4"/></svg>`;
const HORIZON=120*MIN;


/* ---------- Catégories de lignes (Bus / RER / Tramway) ---------- */
const CI="https://image.noelshack.com/fichiers/2026/48/7/";
const CATIMG={bus:CI+"1795980101-design-sans-titre-12.png",rer:CI+"1795980457-design-sans-titre-14.png",tram:CI+"1795980537-design-sans-titre-15.png"};
const CATLAB={bus:"Bus",rer:"RER",tram:"Tramway"};
let CATSHUT={};try{CATSHUT=JSON.parse(localStorage.getItem("sse_catshut")||"{}")||{}}catch(_){}
/* Lignes ajoutées : informations indisponibles, affichage seul (ni jouables, ni cliquables) */
const NEWL=[
  ["136","Les Hauts d’Arlande","Néville - Centre","#4B2D1E"],
  ["218","Chaillot-Batignolles RER","Calvire-et-Cuire - Métro","#372798"],
  ["224","Gare d’Andoire","Maseval - Boulevard Militaire","#0264FF"],
  ["236","Circulaire - Marigny - Jardins d’Europe",null,"#A4CE49"],
  ["265","Chaillot-Batignolles RER","Saint-Firmin - Le Breuil RER","#73C2FC"],
  ["293","Marigny – Jardins d’Europe","Le Petit-Passy – Rose Bertin / Andoire – Liberté","#FEBCCE"],
  ["313","Athis-sur-Orge - Général Leclerc","Simonville RER","#41F5BF"],
  ["314","Basse-Haie - Saverne - Strasbourg","Salerne-le-Roi RER","#FFD802"],
  ["342","Salerne-le-Roi RER","Le Plessin-Mendinel - Val de Seine RER","#847B3E"],
  ["344","Neuilly-aux-Roses - Les Pincevents","Mirancourt RER","#4A2C1D"],
  ["345","Narbérale - Louison Bobet","Lycée de Mandres-les-Roses","#FFD804"],
  ["349","Berthée - Cramain RER","Brévannes - Beauséjour","#EB7202"],
  ["371","Simonville - Portvaillant","Alises - Houdan","#A5CE4E"],
  ["376","Cramain - Université RER","Le Plessin-Mendinel - Val de Seine RER","#A7CE4A"],
  ["411","Sous-Préfecture - Champagne","Sénia - Métro","#EE7100"],
  ["415","Le Plessin-Mendinel - Val de Seine RER","Chaillot-Batignolles RER","#0366FD"],
  ["429","Coeur de Berthée","Sarazel RER - Madeleine","#4B2D1E"],
  ["458","Chaillot-Batignolles RER","Le Petit-Passy - Place des Victoires","#4B2D1E"]
];
const NEWCOL=Object.fromEntries(NEWL.map(x=>[x[0],x[3]]));
const RERL=[{n:"A",img:CI+"1795980408-image-2026-11-29-202646746.png",a:null,b:null,dirs:["Branche de Chaillot-Batignolles","Branche de Marne la Vallée Chessy","Branche Cergy","Branche Poissy"]}];
const TRAML=[{n:"T14",img:CI+"1795981798-design-sans-titre-17.png",a:"Cramain – Université",b:"Gare de Joinville-le-Pont"}];
const NA='<b class="end na">informations indisponibles</b>';
/* une ligne par direction (destination = terminus du sens), comme les autres lignes */
const dirsOf=x=>x.dirs?x.dirs:x.b?[x.b,x.a]:x.a?[x.a]:["Sens 1","Sens 2"];
function rowNA(x,dest,i){
  const c=x.c||"#162343",lb=x.img?`<span class="lb im"><img src="${x.img}" alt="${esc(x.n)}" draggable="false"></span>`:`<span class="lb" style="color:${ink(c)}">${esc(x.n)}</span>`;
  return `<div class="rowx off" style="--i:${i}"><div class="row off" style="--lc:${c}">${lb}<span class="dn${dest.length>38?" lg":""}">${sn(dest)}</span><span class="tb">${NA}</span></div><button class="more" disabled tabindex="-1" aria-hidden="true">${PLI}</button></div>`;
}
function rowsNA(x,i){return dirsOf(x).map((d,j)=>rowNA(x,d,i+j)).join("")}
function catH(k,rows,n){
  const shut=!!CATSHUT[k];
  return `<section class="cat${shut?" shut hid":""}"><button type="button" class="cathd" data-c="${k}" aria-expanded="${!shut}" aria-label="${CATLAB[k]}"><img class="ci" src="${CATIMG[k]}" alt="" draggable="false"><span class="cn">${n} ligne${n>1?"s":""}</span><img class="chev" src="${ARR.bas}" alt="" draggable="false"${shut?' style="transform:rotate(-90deg)"':""}></button><div class="catbd"><div class="catin">${rows}</div></div></section>`;
}
/* repli animé : la flèche pivote, la liste "s'enroule" vers le haut sous l'en-tête (et se déroule à l'ouverture) */
function catToggle(c){
  const body=c.querySelector(".catbd"),inn=c.querySelector(".catin"),shut=!c.classList.contains("shut");
  [body,inn].forEach(e=>e.getAnimations().forEach(x=>x.cancel()));
  const hdr=c.querySelector(".chev");
  hdr.style.transform=shut?"rotate(-90deg)":"rotate(0deg)";
  c.classList.toggle("shut",shut);
  if(!body.animate){c.classList.toggle("hid",shut);return}
  const rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
  c.classList.remove("hid");
  const h=body.scrollHeight,dur=Math.round(Math.min(950,Math.max(420,380+h/11))),ez="cubic-bezier(.65,0,.35,1)";
  const hs=shut?[{height:h+"px",paddingTop:"12px"},{height:"0px",paddingTop:"0px"}]:[{height:"0px",paddingTop:"0px"},{height:h+"px",paddingTop:"12px"}];
  const ts=shut?[{transform:"translateY(0)",opacity:1},{transform:`translateY(${-h}px)`,opacity:0}]:[{transform:`translateY(${-h}px)`,opacity:0},{transform:"translateY(0)",opacity:1}];
  if(rm)ts.forEach(k=>k.transform="none");
  body.style.overflow="hidden";
  const a=body.animate(hs,{duration:dur,easing:ez,fill:"both"});
  inn.animate(ts,{duration:dur,easing:shut?"cubic-bezier(.65,0,.35,1)":ez,fill:"both"});
  a.onfinish=()=>{[body,inn].forEach(e=>e.getAnimations().forEach(x=>x.cancel()));body.style.overflow="";if(c.classList.contains("shut"))c.classList.add("hid")};
}
function catsH(list){
  let i=list.length+1;
  const bus=list.map(rowH).join("")+NEWL.map(x=>{const r=rowsNA({n:x[0],a:x[1],b:x[2],c:x[3]},i);i+=2;return r}).join("");
  const rer=RERL.map(x=>{const r=rowsNA(x,i);i+=dirsOf(x).length;return r}).join("");
  const tram=TRAML.map(x=>{const r=rowsNA(x,i);i+=2;return r}).join("");
  return catH("bus",bus,Object.keys(DATA).length+NEWL.length)+catH("rer",rer,RERL.length)+catH("tram",tram,TRAML.length);
}

/* ---------- Exploitation : effectifs ---------- */
/* [numéro, constructeur, modèle, immatriculation, lignes[], dépôt, en service] — export citineo-grand-paris-confluens-vehicules.json */
const FLEET=[["1677","Irisbus","Citelis 18",null,["257"],"Berthée",0],["1900","Heuliez Bus","GX337 ELEC","GE - 156 - GU",["134"],"Brévannes-lès-Roses",1],["1901","Heuliez Bus","GX337 ELEC","GE - 984 - SZ",["134"],"Brévannes-lès-Roses",1],["1902","Heuliez Bus","GX337 ELEC","GE - 237 - HP",["134"],"Brévannes-lès-Roses",1],["1903","Heuliez Bus","GX337 ELEC","GD - 494 - KY",["134"],"Brévannes-lès-Roses",1],["1904","Heuliez Bus","GX337 ELEC","GG - 384 - RP",["134"],"Brévannes-lès-Roses",1],["1905","Heuliez Bus","GX337 ELEC","GF - 302 - BY",["134"],"Brévannes-lès-Roses",1],["1906","Heuliez Bus","GX337 ELEC","GE - 089 - VA",["134"],"Brévannes-lès-Roses",1],["1907","Heuliez Bus","GX337 ELEC","GC - 851 - JD",["134"],"Brévannes-lès-Roses",1],["1908","Heuliez Bus","GX337 ELEC","GG - 774 - KV",["134"],"Brévannes-lès-Roses",1],["1909","Heuliez Bus","GX337 ELEC","GC - 396 - BK",["134"],"Brévannes-lès-Roses",1],["1910","Heuliez Bus","GX337 ELEC","GF - 725 - ZZ",["224"],"Brévannes-lès-Roses",1],["1911","Heuliez Bus","GX337 ELEC","GF - 620 - FW",["224"],"Brévannes-lès-Roses",1],["1912","Heuliez Bus","GX337 ELEC","GE - 328 - AN",["224"],"Brévannes-lès-Roses",1],["1913","Heuliez Bus","GX337 ELEC","GG - 781 - BK",["224"],"Brévannes-lès-Roses",1],["1914","Heuliez Bus","GX337 ELEC","GF - 942 - GT",["224"],"Brévannes-lès-Roses",1],["1915","Heuliez Bus","GX337 ELEC","GF - 245 - HR",["224"],"Brévannes-lès-Roses",1],["1916","Heuliez Bus","GX337 ELEC","GC - 323 - YO",["224"],"Brévannes-lès-Roses",1],["1917","Heuliez Bus","GX337 ELEC","GC - 424 - XE",["224"],"Brévannes-lès-Roses",1],["1918","Heuliez Bus","GX337 ELEC","GF - 925 - IM",["224"],"Brévannes-lès-Roses",1],["1919","Heuliez Bus","GX337 ELEC","GE - 512 - BY",["224"],"Brévannes-lès-Roses",1],["1920","Heuliez Bus","GX337 ELEC","GA - 822 - IK",["224"],"Brévannes-lès-Roses",1],["1921","Heuliez Bus","GX337 ELEC","GA - 492 - FG",["224"],"Brévannes-lès-Roses",1],["1922","Heuliez Bus","GX337 ELEC","GG - 862 - DH",["224"],"Brévannes-lès-Roses",1],["1923","Heuliez Bus","GX337 ELEC","GE - 842 - JY",["224"],"Brévannes-lès-Roses",1],["1924","Heuliez Bus","GX337 ELEC","GE - 754 - SS",["224"],"Brévannes-lès-Roses",1],["1925","Heuliez Bus","GX337 ELEC","GC - 319 - MB",["224"],"Brévannes-lès-Roses",1],["1926","Heuliez Bus","GX337 ELEC","GA - 980 - LF",["224"],"Brévannes-lès-Roses",1],["2902","Heuliez Bus","GX337 GNV",null,["GMR"],"VOO",1],["3001","Bolloré","Bluebus 12","GF - 852 - DG",["136","236"],"Brévannes-lès-Roses",0],["3002","Bolloré","Bluebus 12","GF - 200 - RV",["136","236"],"Brévannes-lès-Roses",0],["3003","Bolloré","Bluebus 12","GG - 959 - NJ",["136","236"],"Brévannes-lès-Roses",0],["3004","Bolloré","Bluebus 12","GD - 723 - SQ",["136","236"],"Brévannes-lès-Roses",0],["3005","Bolloré","Bluebus 12","GE - 804 - ID",["136","236"],"Brévannes-lès-Roses",0],["3006","Bolloré","Bluebus 12","GG - 295 - XL",["136","236"],"Brévannes-lès-Roses",0],["3007","Bolloré","Bluebus 12","GC - 128 - MB",["136","236"],"Brévannes-lès-Roses",0],["3008","Bolloré","Bluebus 12","GB - 732 - OD",["136","236"],"Brévannes-lès-Roses",0],["3009","Bolloré","Bluebus 12","GG - 996 - ET",["136","236"],"Brévannes-lès-Roses",0],["3010","Bolloré","Bluebus 12","GA - 310 - RB",["136","236"],"Brévannes-lès-Roses",0],["3011","Bolloré","Bluebus 12","GG - 660 - GN",["136","236"],"Brévannes-lès-Roses",0],["3012","Bolloré","Bluebus 12","GB - 397 - MO",["136","236"],"Brévannes-lès-Roses",0],["3013","Bolloré","Bluebus 12","GE - 759 - LY",["136","236"],"Brévannes-lès-Roses",0],["3014","Bolloré","Bluebus 12","GA - 254 - VZ",["136","236"],"Brévannes-lès-Roses",0],["3015","Bolloré","Bluebus 12","GC - 953 - DU",["136","236"],"Brévannes-lès-Roses",0],["3016","Bolloré","Bluebus 12","GD - 783 - FC",["136","236"],"Brévannes-lès-Roses",0],["3016","Bolloré","Bluebus 12","GD - 783 - FC",["136","236"],"Brévannes-lès-Roses",0],["3017","Bolloré","Bluebus 12","GB - 693 - LM",["136","236"],"Brévannes-lès-Roses",0],["3018","Bolloré","Bluebus 12","GD - 298 - KM",["136","236"],"Brévannes-lès-Roses",0],["4179","MAN","Lion’s City A37 Hybride",null,["GMR"],"VOO",1],["4463","Heuliez Bus","GX437 Hybride",null,["GMR"],"VOO",0],["4951","Iveco","Urbanway 12 Hybride",null,["149"],"Brévannes-lès-Roses",1],["5003","MAN","Lion’s City 12G EfficientHybrid","GB - 368 - JF",["142"],"Berthée",0],["5004","MAN","Lion’s City 12G EfficientHybrid","GB - 857 - QB",["142"],"Berthée",0],["5005","MAN","Lion’s City 12G EfficientHybrid","GB - 582 - HZ",["142"],"Berthée",0],["5006","MAN","Lion’s City 12G EfficientHybrid","GB - 186 - ZO",["142"],"Berthée",0],["5007","MAN","Lion’s City 12G EfficientHybrid","GB - 798 - VH",["142"],"Berthée",0],["5008","MAN","Lion’s City 12G EfficientHybrid","GB - 168 - WF",["142"],"Berthée",0],["5009","MAN","Lion’s City 12G EfficientHybrid","GB - 836 - UF",["142"],"Berthée",0],["5010","MAN","Lion’s City 12G EfficientHybrid","GB - 653 - GR",["142"],"Berthée",0],["5011","MAN","Lion’s City 12G EfficientHybrid","GB - 235 - SG",["142"],"Berthée",0],["5012","MAN","Lion’s City 12G EfficientHybrid","GB - 745 - RB",["142"],"Berthée",0],["5013","MAN","Lion’s City 12G EfficientHybrid","GB - 057 - VY",["142"],"Berthée",0],["5014","MAN","Lion’s City 12G EfficientHybrid","GB - 943 - BZ",["142"],"Berthée",0],["5015","MAN","Lion’s City 12G EfficientHybrid","GB - 840 - UQ",["142"],"Berthée",0],["5016","MAN","Lion’s City 12G EfficientHybrid","GB - 169 - LG",["142"],"Berthée",0],["5017","MAN","Lion’s City 12G EfficientHybrid","GB - 389 - YR",["142"],"Berthée",0],["5018","MAN","Lion’s City 12G EfficientHybrid","GB - 297 - VF",["142"],"Berthée",0],["5019","MAN","Lion’s City 12G EfficientHybrid","GB - 276 - PB",["142"],"Berthée",0],["5020","MAN","Lion’s City 12G EfficientHybrid","GB - 198 - VR",["142"],"Berthée",0],["5021","MAN","Lion’s City 12G EfficientHybrid","GB - 486 - AE",["142"],"Berthée",0],["5022","MAN","Lion’s City 12G EfficientHybrid","GB - 106 - WX",["142"],"Berthée",0],["5023","MAN","Lion’s City 12G EfficientHybrid","GB - 145 - MD",["142"],"Berthée",0],["5024","MAN","Lion’s City 12G EfficientHybrid","GA - 922 - ZA",["142"],"Berthée",0],["5025","MAN","Lion’s City 12G EfficientHybrid","GB - 480 - HO",["142"],"Berthée",0],["5026","MAN","Lion’s City 12G EfficientHybrid","GB - 571 - PN",["142"],"Berthée",0],["5027","MAN","Lion’s City 12G EfficientHybrid","GB - 053 - AB",["142"],"Berthée",0],["5028","MAN","Lion’s City 12G EfficientHybrid","GA - 832 - XI",["142"],"Berthée",0],["5029","MAN","Lion’s City 12G EfficientHybrid","GB - 336 - XU",["142"],"Berthée",0],["5030","MAN","Lion’s City 12G EfficientHybrid","GB - 822 - OJ",["142"],"Berthée",0],["5031","MAN","Lion’s City 12G EfficientHybrid","GC - 776 - DB",["142"],"Berthée",0],["5032","MAN","Lion’s City 12G EfficientHybrid","GC - 178 - HM",["142"],"Berthée",0],["5033","MAN","Lion’s City 12G EfficientHybrid","GB - 979 - DF",["142"],"Berthée",0],["5034","MAN","Lion’s City 12G EfficientHybrid","GA - 750 - VA",["142"],"Berthée",0],["5035","MAN","Lion’s City 12G EfficientHybrid","GB - 085 - NJ",["142"],"Berthée",0],["5036","MAN","Lion’s City 12G EfficientHybrid","GB - 017 - ZH",["142"],"Berthée",0],["5037","MAN","Lion’s City 12G EfficientHybrid","GA - 390 - WH",["142"],"Berthée",0],["5037","MAN","Lion’s City 12G EfficientHybrid",null,["142"],"Berthée",0],["5038","MAN","Lion’s City 12G EfficientHybrid","GA - 866 - PU",["142"],"Berthée",0],["5039","MAN","Lion’s City 12G EfficientHybrid","GA - 999 - GW",["142"],"Berthée",0],["5040","MAN","Lion’s City 12G EfficientHybrid","GA - 610 - XN",["142"],"Berthée",0],["5041","MAN","Lion’s City 12G EfficientHybrid","GA - 496 - WP",["142"],"Berthée",0],["5042","MAN","Lion’s City 12G EfficientHybrid","GB - 381 - KI",["142"],"Berthée",0],["5957","Irisbus","Citelis 12 Hybride",null,["GMR"],"VOO",1],["6256","Iveco","Urbanway 12 Hybride",null,["149"],"Brévannes-lès-Roses",1],["7133","Iveco","Urbanway 18 Hybride","FN - 570 - DF",["293"],"Brévannes-lès-Roses",0],["7134","Iveco","Urbanway 18 Hybride","FP - 351 - GE",["293"],"Brévannes-lès-Roses",0],["7135","Iveco","Urbanway 18 Hybride","FN - 461 - YM",["293"],"Brévannes-lès-Roses",0],["7136","Iveco","Urbanway 18 Hybride","FP - 622 - UV",["293"],"Brévannes-lès-Roses",0],["7137","Iveco","Urbanway 18 Hybride","FO - 646 - PW",["293"],"Brévannes-lès-Roses",0],["7138","Iveco","Urbanway 18 Hybride","FN - 502 - MQ",["293"],"Brévannes-lès-Roses",0],["7139","Iveco","Urbanway 18 Hybride","FN - 602 - JP",["293"],"Brévannes-lès-Roses",0],["7140","Iveco","Urbanway 18 Hybride","FP - 521 - CM",["293"],"Brévannes-lès-Roses",0],["7141","Iveco","Urbanway 18 Hybride","FO - 760 - AZ",["293"],"Brévannes-lès-Roses",0],["7142","Iveco","Urbanway 18 Hybride","FP - 219 - VE",["293"],"Brévannes-lès-Roses",0],["7143","Iveco","Urbanway 18 Hybride","FP - 783 - ZE",["293"],"Brévannes-lès-Roses",0],["7144","Iveco","Urbanway 18 Hybride","FO - 758 - EE",["293"],"Brévannes-lès-Roses",0],["7145","Iveco","Urbanway 18 Hybride","FO - 970 - GP",["293"],"Brévannes-lès-Roses",0],["7146","Iveco","Urbanway 18 Hybride","FP - 980 - RX",["293"],"Brévannes-lès-Roses",0],["7147","Iveco","Urbanway 18 Hybride","FP - 240 - NF",["293"],"Brévannes-lès-Roses",0],["7148","Iveco","Urbanway 18 Hybride","FN - 998 - JC",["293"],"Brévannes-lès-Roses",0],["7149","Iveco","Urbanway 18 Hybride","FP - 412 - LO",["293"],"Brévannes-lès-Roses",0],["7150","Iveco","Urbanway 18 Hybride","FN - 649 - OK",["293"],"Brévannes-lès-Roses",0],["7151","Iveco","Urbanway 18 Hybride","FO - 721 - EZ",["293"],"Brévannes-lès-Roses",0],["7152","Iveco","Urbanway 18 Hybride","FO - 387 - RQ",["293"],"Brévannes-lès-Roses",0],["7153","Iveco","Urbanway 18 Hybride","FP - 802 - WO",["293"],"Brévannes-lès-Roses",0],["7154","Iveco","Urbanway 18 Hybride","FO - 455 - JW",["293"],"Brévannes-lès-Roses",0],["7155","Iveco","Urbanway 18 Hybride","FN - 575 - IF",["293"],"Brévannes-lès-Roses",0],["7156","Iveco","Urbanway 18 Hybride","FO - 419 - GI",["293"],"Brévannes-lès-Roses",0],["7157","Iveco","Urbanway 18 Hybride","FP - 750 - HV",["293"],"Brévannes-lès-Roses",0],["7158","Iveco","Urbanway 18 Hybride","FO - 386 - LF",["293"],"Brévannes-lès-Roses",0],["7159","Iveco","Urbanway 18 Hybride","FP - 908 - ED",["293"],"Brévannes-lès-Roses",0],["7160","Iveco","Urbanway 18 Hybride","FP - 494 - EM",["293"],"Brévannes-lès-Roses",0],["7161","Iveco","Urbanway 18 Hybride","FN - 364 - RM",["293"],"Brévannes-lès-Roses",0],["7162","Iveco","Urbanway 18 Hybride","FO - 516 - EF",["293"],"Brévannes-lès-Roses",0],["7163","Iveco","Urbanway 18 Hybride","FN - 271 - ET",["293"],"Brévannes-lès-Roses",0],["7201","Iveco","Urbanway 12 GNV","GB-677-KK",["135","316","N76"],"Berthée",1],["7202","Iveco","Urbanway 12 GNV","GB - 366 - UH",["135","316","N76"],"Berthée",1],["7203","Iveco","Urbanway 12 GNV","GC - 158 - UT",["135","316","N76"],"Berthée",1],["7204","Iveco","Urbanway 12 GNV","GA - 957 - EJ",["135","316","N76"],"Berthée",1],["7205","Iveco","Urbanway 12 GNV","GA - 310 - VS",["135","316","N76"],"Berthée",1],["7206","Iveco","Urbanway 12 GNV","GC - 033 - JQ",["135","316","N76"],"Berthée",1],["7207","Iveco","Urbanway 12 GNV","GB - 838 - GE",["135","316","N76"],"Berthée",1],["7208","Iveco","Urbanway 12 GNV","GB - 707 - NZ",["135","316","N76"],"Berthée",1],["7209","Iveco","Urbanway 12 GNV","GC - 533 - DF",["135","316","N76"],"Berthée",1],["7210","Iveco","Urbanway 12 GNV","GA - 998 - VU",["135","316","N76"],"Berthée",1],["7211","Iveco","Urbanway 12 GNV","GC - 756 - ST",["135","316","N76"],"Berthée",1],["7212","Iveco","Urbanway 12 GNV","GB - 706 - AB",["135","316","N76"],"Berthée",1],["7213","Iveco","Urbanway 12 GNV","GA - 566 - WN",["135","316","N76"],"Berthée",1],["7214","Iveco","Urbanway 12 GNV","GB - 028 - LL",["135","316","N76"],"Berthée",1],["7408","Alstom","Aptis","GA - 543 - UT",["149"],"Brévannes-lès-Roses",1],["7409","Alstom","Aptis","GA - 425 - SU",["149"],"Brévannes-lès-Roses",1],["7410","Alstom","Aptis","GC - 496 - AI",["149"],"Brévannes-lès-Roses",1],["7411","Alstom","Aptis","GE - 683 - PV",["149"],"Brévannes-lès-Roses",1],["7412","Alstom","Aptis","GE - 945 - VT",["149"],"Brévannes-lès-Roses",1],["7413","Alstom","Aptis","GB - 185 - HK",["149"],"Brévannes-lès-Roses",1],["7414","Alstom","Aptis","GG - 236 - QP",["149"],"Brévannes-lès-Roses",1],["7415","Alstom","Aptis","GB - 625 - RR",["149"],"Brévannes-lès-Roses",1],["7416","Alstom","Aptis","GG - 887 - GB",["149"],"Brévannes-lès-Roses",1],["7417","Alstom","Aptis","GB - 162 - AT",["149"],"Brévannes-lès-Roses",1],["7418","Alstom","Aptis","GG - 207 - IS",["149"],"Brévannes-lès-Roses",1],["7419","Alstom","Aptis","GD - 216 - TB",["149"],"Brévannes-lès-Roses",1],["7463","MAN","Lion’s City A21 GNV",null,["GMR"],"VOO",1],["8805","Irisbus","Citelis 12",null,["GMR"],"VOO",1],["8932","Iveco","Urbanway 12",null,["GMR"],"VOO",1],["9600","Solaris","Urbino 18 IV GNV","FK - 011 - VA",["376"],"Berthée",1],["9601","Solaris","Urbino 18 IV GNV","FL - 639 - QO",["376"],"Berthée",1],["9602","Solaris","Urbino 18 IV GNV","FN - 837 - KF",["376"],"Berthée",1],["9603","Solaris","Urbino 18 IV GNV","FA - 945 - CU",["376"],"Berthée",1],["9604","Solaris","Urbino 18 IV GNV","FL - 046 - FI",["376"],"Berthée",1],["9605","Solaris","Urbino 18 IV GNV","FM - 592 - HG",["376"],"Berthée",1],["9606","Solaris","Urbino 18 IV GNV","FN - 740 - HO",["376"],"Berthée",1],["9607","Solaris","Urbino 18 IV GNV","FK - 193 - UQ",["376"],"Berthée",1],["9608","Solaris","Urbino 18 IV GNV","FK - 386 - VJ",["376"],"Berthée",1],["9609","Solaris","Urbino 18 IV GNV","FO - 043 - FK",["376"],"Berthée",1],["9610","Solaris","Urbino 18 IV GNV","FM - 194 - LM",["376"],"Berthée",1],["9611","Solaris","Urbino 18 IV GNV","FK - 099 - IO",["376"],"Berthée",1],["9612","Solaris","Urbino 18 IV GNV","FO - 677 - KL",["376"],"Berthée",1],["9613","Solaris","Urbino 18 IV GNV","FW - 358 - MW",["376"],"Berthée",1],["9614","Solaris","Urbino 18 IV GNV","FM - 345 - OW",["376"],"Berthée",1],["9615","Solaris","Urbino 18 IV GNV","FK - 230 - DJ",["376"],"Berthée",1],["9616","Solaris","Urbino 18 IV GNV","FN - 666 - RN",["376"],"Berthée",1],["9617","Solaris","Urbino 18 IV GNV","FK - 284 - GF",["376"],"Berthée",1],["9951","MAN","Lion’s City A37",null,["GMR"],"VOO",1],["Pas de numéro","Volvo","7900E",null,["345"],"Brévannes-lès-Roses",1],["Pas de numéro","Volvo","7900AE",null,["GMR"],"VOO",1]].map(r=>({n:r[0],c:r[1],m:r[2],im:r[3],L:r[4],d:r[5],s:!!r[6]}));
const EXBY=[["ligne","Ligne"],["constructeur","Constructeur"],["materiel","Matériel"],["depot","Dépôt"],["statut","Statut"]];
const EX={by:"ligne",q:""};
const expCol=n=>LINE_COLOR[n]||NEWCOL[n]||"#6b7280";
const expPill=n=>{const c=expCol(n);return `<span class="lbg s" style="--lc:${c};--li:${ink(c)}">${ix(n)}</span>`};
const exNum=v=>parseInt(v.n,10);
const exKey=v=>EX.by==="ligne"?v.L.join("|"):EX.by==="constructeur"?v.c:EX.by==="materiel"?v.c+" "+v.m:EX.by==="depot"?v.d:(v.s?"En service":"Hors service");
const exCmp=(a,b)=>a.localeCompare(b,"fr",{numeric:true});
function exMatch(v,q){
  if(!q)return true;
  const h=normS([v.n,v.c,v.m,v.im||"",v.L.join(" "),v.d,v.s?"en service":"hors service"].join(" "));
  return q.split(" ").every(w=>h.includes(w));
}
function exCard(v){
  const num=isNaN(exNum(v))?"—":esc(v.n);
  return `<article class="exv${v.s?"":" off"}"><span class="num" title="${esc(v.n)}">${num}</span><div class="mod"><b>${esc(v.c)} ${esc(v.m)}</b><small>${v.im?esc(v.im):"Immatriculation inconnue"}</small></div><div class="ln">${v.L.map(expPill).join("")}</div><span class="dp">${esc(v.d)}</span><span class="st">${v.s?"En service":"Hors service"}</span></article>`;
}
function exList(){
  const q=normS(EX.q),list=FLEET.filter(v=>exMatch(v,q)),g=new Map();
  for(const v of list){const k=exKey(v);(g.get(k)||g.set(k,[]).get(k)).push(v)}
  const ent=[...g.entries()].sort((a,b)=>EX.by==="statut"?(a[0]==="En service"?-1:1):exCmp(a[0],b[0]));
  const out=ent.map(([k,vs])=>{
    vs.sort((a,b)=>(isNaN(exNum(a))?1e9:exNum(a))-(isNaN(exNum(b))?1e9:exNum(b))||exCmp(a.n,b.n));
    const on=vs.filter(v=>v.s).length;
    const t=EX.by==="ligne"?vs[0].L.map(expPill).join(""):esc(k);
    return `<div class="ex-g"><h3>${t}</h3><span class="gn"><b>${on}</b> en service · ${vs.length} véhicule${vs.length>1?"s":""}</span></div><div class="ex-l">${vs.map(exCard).join("")}</div>`;
  }).join("");
  $("#ex-r").innerHTML=out||`<p class="ex-none">Aucun véhicule ne correspond à la recherche.</p>`;
  $("#ex-c").textContent=`${list.length} véhicule${list.length>1?"s":""}`;
}
function expView(){
  tab="x";mark();line=null;dir=null;nvHide();setLineTheme(null);A.classList.remove("pop");
  const on=FLEET.filter(v=>v.s).length;
  A.innerHTML=`<div class="hero v"><h2>Exploitation</h2><p class="hint">Effectifs du parc de véhicules du réseau.</p></div>
  <div class="ex-stats v"><div class="ex-st"><b>${FLEET.length}</b><small>Véhicules</small></div><div class="ex-st ok"><b>${on}</b><small>En service</small></div><div class="ex-st ko"><b>${FLEET.length-on}</b><small>Hors service</small></div></div>
  <section class="card ex-ctl v"><label class="srch"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></svg><input id="ex-q" type="search" placeholder="Rechercher un numéro, une immatriculation…" autocomplete="off" value="${esc(EX.q)}"></label>
  <div><span class="lab2">Trier par</span><div class="ex-chips" id="ex-b" style="margin-top:8px">${EXBY.map(([k,l])=>`<button type="button" class="btn g sm${EX.by===k?" on":""}" data-by="${k}">${l}</button>`).join("")}</div></div>
  <span class="lab2" id="ex-c"></span></section>
  <div id="ex-r"></div>`;
  $("#ex-q").oninput=e=>{EX.q=e.target.value;exList()};
  A.querySelectorAll("#ex-b .btn").forEach(b=>b.onclick=()=>{EX.by=b.dataset.by;A.querySelectorAll("#ex-b .btn").forEach(x=>x.classList.toggle("on",x===b));exList()});
  exList();
}

function rowH(r){
  const d=DATA[r.n],[ia,ie,lab]=svc(r.n,r.k),s=lab||d.s[r.k][ie],off=!r.t.length,tg=off?"div":"button";
  const attrs=off?"":` data-l="${r.n}" data-k="${r.k}"`;
  const box=off?(r.susp?`<b class="end na">informations indisponibles</b>`:`<b class="end">service terminé</b>`):r.t.map(ts=>`<b class="mn" data-ts="${ts}"></b>`).join("");
  const more=`<button class="more"${off?" disabled":` data-m="${r.n}" data-k="${r.k}"`} title="Partiel libre" aria-label="Partiel libre">${PLI}</button>`;
  return `<div class="rowx${off?" off":""}" style="--i:${r.i}"><${tg} class="row${off?" off":""}"${attrs} style="--lc:${d.c}"><span class="lb${isPart(r.n,r.k)?" tri":""}" style="color:${ink(d.c)}">${r.n}</span><span class="dn">${sn(s)}${d.room?`<small class="rtag">${esc(d.room)}</small>`:""}</span><span class="tb">${box}</span></${tg}>${more}</div>`;
}
function home(refresh){
  tab="d";mark();origin="home";nvHide();
  const on=[],off=[];let c=0;
  for(const n in DATA)for(const k of[0,1]){
    if(!lineOn(n)){off.push({n,k,t:[],i:c++,susp:true});continue}
    const t=deps(n,k).filter(ts=>ts-Date.now()<=HORIZON);
    (t.length?on:off).push({n,k,t,i:c++});
  }
  const sig=[...on,...off].map(r=>r.n+r.k+r.t.join()).join()+JSON.stringify([CFG.lines,CFG.svc]);
  if(refresh&&sig===lastSig)return;
  lastSig=sig;line=null;dir=null;setLineTheme(null);
  const nx=on.length?null:nextStart();
  A.classList.toggle("pop",!refresh);
  const hint=nx?`Reprise du service à <b>${fmt(nx.ts)}</b> · ligne <b>${nx.n}</b>.`:"";
  A.innerHTML=`<div class="hero v"><h2>${on.length?"Prochains départs":"Plus de départ pour le moment"}</h2>${nx?`<p class="hint">${hint}</p>`:""}</div>`
    +(on.length||off.length?`<div class="bd">${on.length?`<div class="wait-hd"><img src="https://image.noelshack.com/fichiers/2026/48/2/1795549179-temps-dattente.png" alt="Temps d’attente en minutes" draggable="false"></div>`:""}${catsH([...on,...off])}</div>`:"");
  A.querySelectorAll(".cathd").forEach(b=>b.onclick=()=>{const c=b.closest(".cat");catToggle(c);const s=c.classList.contains("shut");b.setAttribute("aria-expanded",s?"false":"true");CATSHUT[b.dataset.c]=s;try{localStorage.setItem("sse_catshut",JSON.stringify(CATSHUT))}catch(_){}});
  A.querySelectorAll(".row[data-l]").forEach(b=>b.onclick=()=>{line=b.dataset.l;const k=+b.dataset.k,[a,e]=svc(line,k);go(k,a,e);if(dir===null)line=null});
  A.querySelectorAll(".lb.tri").forEach(e=>e.style.animationDelay=-(Date.now()%2000)/1000+"s");
  A.querySelectorAll(".more").forEach(b=>b.onclick=()=>{line=b.dataset.m;dest(+b.dataset.k)});
  tick();
}

let pl={k:0,a:null,b:null};
const plS=()=>DATA[line].s[pl.k],plL=()=>svc(line,pl.k)[1],plF=()=>svc(line,pl.k)[0];
function upc(n,k,a,b,cnt){
  const now=Date.now(),o=[];
  for(const base of bases())for(const c of DATA[n].C[k]){
    if(c.t[a]==null||c.t[b]==null)continue;
    const ts=base+c.t[a]*MIN;if(ts>=now-3e4)o.push({ts,c});
  }
  return o.sort((x,y)=>x.ts-y.ts).slice(0,cnt);
}
function paint(){
  const s=plS(),a=pl.a,e=pl.b??plL(),q=normS($("#q").value);
  A.querySelectorAll("#rl li").forEach(li=>{const j=+li.dataset.i;
    li.className=a==null?"":j===a?"a":j===e?"b"+(pl.b==null?" dflt":""):j>a&&j<e?"lit":"out";
    li.hidden=!!q&&!normS(s[j]).includes(q)&&j!==a&&j!==e;
  });
  const ok=a!=null,n=e-a,up=ok?upc(line,pl.k,a,e,5):[];
  $("#sa").innerHTML=ok?sn(s[a]):"<em>Choisis ton départ</em>";
  $("#sb").innerHTML=ok?sn(s[e])+(pl.b==null?"<em>terminus</em>":""):"<em>Terminus par défaut</em>";
  $("#m1").textContent=ok?`${n} arrêt${n>1?"s":""}`:"— arrêts";
  $("#m2").textContent=ok&&up.length?`≈ ${up[0].c.t[e]-up[0].c.t[a]} min`:"≈ — min";
  $("#ch").innerHTML=up.length?up.map(u=>{
    const m=Math.max(0,Math.round((u.ts-Date.now())/6e4));
    const lb=m<1?"imminent":m>=60?`dans ${Math.floor(m/60)} h ${String(m%60).padStart(2,"0")}`:`dans ${m} min`;
    return `<button type="button" class="ck" data-ts="${u.ts}">${fmt(u.ts)}<small>${lb}</small></button>`;
  }).join(""):`<span class="lab">${ok?"Aucun départ à venir":"Les horaires apparaissent ici"}</span>`;
  $("#go").disabled=!ok;
}
function dest(k0){
  origin="dest";nvHide();
  if(dir!==null)leave();
  const d=DATA[line];
  pl={k:typeof k0==="number"?k0:(dir??0),a:null,b:null};
  dir=null;startIdx=0;dl=0;setLineTheme(line);
  A.classList.remove("pop");
  A.innerHTML=`<div class="top"><button class="btn g" id="bk">${ic("g")} Lignes</button>${img(line,"lg")}</div>
  <div class="hero v"><h1>Où vas-tu&nbsp;?</h1></div>
  <div class="seg v" id="sg">${d.s.map((x,k)=>`<button type="button" data-k="${k}"><small>Sens ${k+1}</small><b>${ic("d")} ${sn(svLab(line,k))}</b></button>`).join("")}</div>
  <div class="pl v"><section class="card"><label class="srch"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></svg><input id="q" type="search" placeholder="Rechercher un arrêt…" autocomplete="off"></label><ol class="rl" id="rl"></ol></section>
  <aside class="card sum"><div class="route"><div class="pt"><i class="pn">A</i><span id="sa"></span></div><div class="pt"><i class="pn b">B</i><span id="sb"></span></div></div>
  <div class="mt"><span class="badge" id="m1"></span><span class="badge" id="m2"></span></div>
  <div class="lab h">Prochains départs · touche pour choisir</div><div class="chips" id="ch"></div>
  <div class="act"><button type="button" class="btn" id="go">Démarrer le partiel ${ic("d")}</button></div>
  <div class="two"><button type="button" class="btn g" id="full">Ligne entière</button><button type="button" class="btn g" id="swp">Inverser</button><button type="button" class="btn g" id="rst">Effacer</button></div></aside></div>`;
  const build=()=>{
    $("#rl").innerHTML=plS().map((s,j)=>j<plF()||j>plL()?"":`<li data-i="${j}"><button type="button"><span class="pin"><i></i></span><span class="nm">${sn(s)}</span></button></li>`).join("");
    $("#sg").querySelectorAll("button").forEach(b=>b.classList.toggle("on",+b.dataset.k===pl.k));
    paint();
  };
  $("#bk").onclick=()=>home();
  $("#q").oninput=paint;
  $("#rl").onclick=ev=>{
    const li=ev.target.closest("li");if(!li)return;
    const j=+li.dataset.i;
    if(pl.a==null){
      if(j===plL()){li.animate([{transform:"translateX(-5px)"},{transform:"translateX(5px)"},{transform:"none"}],{duration:220});return}
      pl.a=j;
    }else if(j<pl.a)pl.a=j;
    else if(j===pl.a){pl.a=null;pl.b=null}
    else pl.b=j===pl.b?null:j;
    paint();
  };
  $("#sg").onclick=ev=>{const b=ev.target.closest("button");if(!b)return;pl.k=+b.dataset.k;pl.a=pl.b=null;build()};
  $("#ch").onclick=ev=>{const b=ev.target.closest(".ck");if(b&&pl.a!=null)go(pl.k,pl.a,pl.b??plL(),+b.dataset.ts)};
  $("#go").onclick=()=>{if(pl.a!=null)go(pl.k,pl.a,pl.b??plL())};
  $("#full").onclick=()=>go(pl.k,plF(),plL());
  $("#rst").onclick=()=>{pl.a=pl.b=null;$("#q").value="";paint()};
  $("#swp").onclick=()=>{
    const o=plS(),nk=1-pl.k,n=DATA[line].s[nk];
    let a=null,b=null;
    if(pl.a!=null){a=n.indexOf(o[pl.b??plL()]);b=n.indexOf(o[pl.a]);const[sa,se]=svR(line,nk);if(a<0||b<0||a>=b||a<sa||b>se)a=b=null}
    pl.k=nk;pl.a=a;pl.b=b;build();
  };
  build();
}
function go(k,aIdx,eIdx,customDep=null){
  /* serveur : il faut l’accord d’un régulateur pour conduire une ligne (hors serveur : toujours autorisé) */
  try{const L0=line;if(window.SRV&&window.SRV.canDrive&&!window.SRV.canDrive(L0,()=>{line=L0;go(k,aIdx,eIdx,customDep)}))return}catch(_){}
  dir=k;startIdx=aIdx;end=eIdx;i=aIdx;
  const p=customDep?nearestCourse(line,k,aIdx,eIdx,customDep):pickCourse(line,k,aIdx,eIdx,Date.now());
  cur={c:p.c,base:p.base,off:0};
  view();push();
}

function flip(){
  const k=1-dir,[a0,last]=svR(line,k);
  const calc=sTs(end)+LAYOVER*MIN;
  const p=nextCourse(line,k,a0,last,calc)||pickCourse(line,k,a0,last,calc);
  cur={c:p.c,base:p.base,off:0};
  dir=k;startIdx=a0;end=last;i=a0;
  view();push();
}

function next(){if(line==null||dir===null)return;if(i<end){nvAnc={i:i,t:Date.now(),dl:dl};i++;upd();push()}else if(isFullRun(line,dir,startIdx,end))flip();else quit()}
function prev(){if(line==null||dir===null)return;if(i>startIdx){i--;nvAnc=i>startIdx?{i:i-1,t:Date.now(),dl:dl}:null;upd();push()}}
function ecart(v){dl+=v;upd();push()}
addEventListener("keydown",e=>{if(line==null||dir===null||!$("#nv-ns")||/^(INPUT|TEXTAREA)$/.test(e.target.tagName))return;const m={PageDown:next,PageUp:prev,ArrowUp:()=>ecart(1),ArrowDown:()=>ecart(-1)}[e.key];if(m){e.preventDefault();m()}});

const BUS18=["Solaris Urbino 18 GNV","Volvo 7800E"];
function pickBus(lineCodes){
  const pool=[...fState.selectedPaid,...FREE_BUSES];
  const heavy=lineCodes.some(l=>l==="257"||l==="135");
  const w=pool.map(b=>BUS18.includes(b)?(heavy?3:0.5):1);
  let r=Math.random()*w.reduce((x,y)=>x+y,0);
  for(let k=0;k<pool.length;k++){r-=w[k];if(r<=0)return pool[k]}
  return pool[0];
}

function canonStop(t){const n=normS(t);
  if(n.includes("chaillot batignolles rer"))return"chaillot";
  if(n.includes("rosenberg"))return"rosenberg";
  if(n==="gare de narberale")return"narberale";
  if(n.includes("narberale rer")&&!n.includes("pont"))return"narberale";
  if(n.includes("cramain universite")&&!n.includes("republique")&&!n.includes("berthelot"))return"cramain";
  if(n.includes("boulevard national")&&n.includes("mac mahon"))return"macmahon";
  if(n.includes("federation"))return"federation";
  if(n.includes("la vallee"))return"vallee";
  return n}
const DEPOT_HLP={
  berthee:{vallee:3,macmahon:5,federation:6,narberale:5,cramain:8,chaillot:15},
  courcelles:{chaillot:4}
};
/* =========================================================
   FICHES DE SERVICE v2
   - une fiche = N lignes DIFFÉRENTES (1 à 5), un trajet par ligne
   - chaque ligne disponible a exactement la même chance à chaque tirage
     (1/10 en journée, 1/11 le soir avec la N76…), quel que soit N
   - ligne préférée : +2/10 de chance (ex. 1/10 -> 3/10)
   - entre deux lignes : pause sur place, ou haut-le-pied calculé sur le réseau réel
   ========================================================= */
const PREF_BONUS=0.2;
const FS_HZ=60;          /* une ligne est « disponible » si un départ est possible dans l'heure */
const FS_LAYOVER=4;      /* battement (min) quand on enchaîne sur le même arrêt */
const FS_REPEAT=0.1;     /* une ligne déjà tirée peut revenir (en aller-retour) avec 1/10 de sa chance normale */
const FS_SPEED=1.15;     /* haut-le-pied = temps théorique du réseau x 1,15 */
const stopKey=t=>canonStop(String(t).replace(/ §T/,""));
let FS_GRAPH=null;
function fsGraph(){
  if(FS_GRAPH)return FS_GRAPH;
  const E={};
  const add=(u,v,w)=>{if(u===v)return;(E[u]||(E[u]={}));(E[v]||(E[v]={}));
    if(E[u][v]==null||w<E[u][v])E[u][v]=w;if(E[v][u]==null||w<E[v][u])E[v][u]=w};
  for(const L in DATA)for(const d of [0,1]){
    const st=DATA[L].s[d];
    for(let i=0;i<st.length-1;i++){
      const ds=[];for(const c of DATA[L].C[d])if(c.t[i]!=null&&c.t[i+1]!=null)ds.push(c.t[i+1]-c.t[i]);
      if(!ds.length)continue;ds.sort((x,y)=>x-y);
      add(stopKey(st[i]),stopKey(st[i+1]),Math.max(.5,ds[ds.length>>1])*FS_SPEED)}}
  return FS_GRAPH=E}
/* plus courts temps (min) depuis un ou plusieurs points de départ {arrêt:coût initial} */
function fsDist(src){
  const E=fsGraph(),D={},Q=new Set(Object.keys(E));
  for(const k in src)if(E[k])D[k]=src[k];
  while(Q.size){let u=null;for(const n of Q)if(D[n]!=null&&(u==null||D[n]<D[u]))u=n;
    if(u==null)break;Q.delete(u);
    for(const v in E[u]){const nd=D[u]+E[u][v];if(D[v]==null||nd<D[v])D[v]=nd}}
  return D}
let FS_DEPOT=null,FS_DC=new Map();
const fsDepots=()=>FS_DEPOT||(FS_DEPOT={berthee:fsDist(DEPOT_HLP.berthee),courcelles:fsDist(DEPOT_HLP.courcelles)});
const fsFrom=p=>{let d=FS_DC.get(p);if(!d){d=fsDist({[p]:0});FS_DC.set(p,d)}return d};
const fsEndName=(L,d)=>{const v=svc(L,d);return v[2]||DATA[L].s[d][v[1]]};

/* un trajet de la ligne L dans le sens d, depuis la position pos (null = dépôt) à partir de ts */
function fsLeg(L,d,pos,ts,hz){
  const [a,b]=svc(L,d),o=stopKey(DATA[L].s[d][a]);let hl,depot=null;
  if(pos===null){const dd=fsDepots(),x=dd.berthee[o]??Infinity,y=dd.courcelles[o]??Infinity;
    if(!isFinite(Math.min(x,y)))return null;depot=x<=y?"berthee":"courcelles";hl=Math.round(Math.min(x,y))}
  else{const x=fsFrom(pos)[o];if(x==null)return null;hl=o===pos?0:Math.max(1,Math.round(x))}
  const lead=pos===null?hl:(o===pos?FS_LAYOVER:hl+1);
  const ready=ts+lead*MIN,p=nextCourse(L,d,a,b,ready);
  if(!p||(p.ts-ready)/MIN>hz)return null;
  return{L,d,a,b,hl,depot,o,dep:p.ts,end:p.base+p.c.t[b]*MIN}}
/* lignes pouvant partir maintenant (au moins un sens possible) */
function fsAvail(ts,hz){return Object.keys(DATA).filter(L=>!DATA[L].custom&&lineOn(L)&&[0,1].some(d=>fsLeg(L,d,null,ts,hz)))}
/* même chance pour chaque ligne ; +2/10 pour une ligne préférée */
function lineWeights(Ls,prefs){
  const N=Ls.length,P=Ls.filter(l=>prefs.includes(l)),Q=N-P.length;
  if(!P.length||!Q)return Ls.map(()=>1);
  const tp=Math.min(.95,P.length*(1/N+PREF_BONUS));
  return Ls.map(l=>P.includes(l)?tp/P.length:(1-tp)/Q)}
/* 1) tirage des lignes : chance égale ; une ligne déjà tirée ne peut revenir que rarement, en aller-retour */
function fsDrawSet(count,prefs,av){
  const w0=lineWeights(av,prefs),items=[];let legs=0;
  while(legs<count){
    const w=av.map((L,i)=>{const it=items.find(x=>x.L===L);
      if(!it)return w0[i];
      return(!it.double&&legs+1<=count)?w0[i]*FS_REPEAT:0});
    const tot=w.reduce((x,y)=>x+y,0);if(tot<=0)break;
    let r=Math.random()*tot,k=0;while(k<av.length-1&&(r-=w[k])>0)k++;
    const it=items.find(x=>x.L===av[k]);
    if(it){it.double=true;legs+=1}else{items.push({L:av[k],double:false});legs+=1}}
  return items}
/* 2) optimisation : meilleur ordre et meilleurs sens (fin de fiche la plus tôt = moins de pause et de haut-le-pied) */
function fsOptimize(items,ts0,hz){
  let best=null,bestEnd=Infinity;
  const go=(rest,pos,ts,acc)=>{
    if(ts>=bestEnd)return;
    if(!rest.length){bestEnd=ts;best=acc;return}
    for(let i=0;i<rest.length;i++){
      const it=rest[i],others=rest.filter((_,j)=>j!==i);
      const variants=it.double?[[0,1],[1,0]]:[[0],[1]];
      for(const dirs of variants){
        let p=pos,t=ts;const legs=[];let ok=true;
        for(const d of dirs){const lg=fsLeg(it.L,d,p,t,hz);if(!lg){ok=false;break}legs.push(lg);p=stopKey(DATA[it.L].s[d][lg.b]);t=lg.end}
        if(ok)go(others,p,t,acc.concat(legs))}}};
  go(items.slice().sort(()=>Math.random()-.5),null,ts0,[]);
  return best}
function fsBuild(count,prefs,hz){
  FS_DC=new Map();const ts0=nowRound(),av=fsAvail(ts0,hz);
  if(!av.length)return[];
  for(let need=count;need>=1;need--)
    for(let t=0;t<40;t++){const ch=fsOptimize(fsDrawSet(need,prefs,av),ts0,hz);if(ch)return ch}
  return[]}

function generateDaySheet(){
  const count=Math.min(5,Math.max(1,fState.lineCount||2));
  const prefs=(fState.prefLines||[]).filter(l=>DATA[l]);
  let chain=[];
  for(const hz of [FS_HZ,180,720]){chain=fsBuild(count,prefs,hz);if(chain.length)break}
  if(!chain.length){fState.generated=null;saveFState();return}
  const bus=pickBus(chain.map(n=>n.L));
  const firstDepot=DEPOTS[chain[0].depot];
  const segments=[{type:"walk",bus,depot:firstDepot.name,startTime:fmt(nowRound())}];
  let prevEnd=0,prevName="",prevKey="";
  chain.forEach((n,idx)=>{
    const L=n.L,d=DATA[L],st=d.s[n.d],originStop=st[n.a],destStop=fsEndName(L,n.d);
    if(idx===0){
      segments.push({type:"hlp",line:L,color:d.c,depot:firstDepot.name,to:originStop,vers:destStop,mins:n.hl,depTime:fmt(n.dep-n.hl*MIN),arrTime:fmt(n.dep)});
    }else if(prevKey===n.o){
      segments.push({type:"break",line:L,color:d.c,at:originStop,startTime:fmt(prevEnd),endTime:fmt(n.dep),mins:Math.max(1,Math.round((n.dep-prevEnd)/MIN))});
    }else{
      const hs=n.dep-n.hl*MIN;
      if(hs-prevEnd>=MIN)segments.push({type:"break",line:L,color:d.c,at:prevName,startTime:fmt(prevEnd),endTime:fmt(hs),mins:Math.max(1,Math.round((hs-prevEnd)/MIN))});
      segments.push({type:"hlp",line:L,color:d.c,depot:prevName,to:originStop,vers:destStop,mins:n.hl,depTime:fmt(hs),arrTime:fmt(n.dep)});
    }
    segments.push({type:"run",line:L,color:d.c,dirIdx:n.d,startIdx:n.a,endIdx:n.b,depTs:n.dep,from:originStop,to:destStop,startTime:fmt(n.dep),endTime:fmt(n.end),mins:Math.max(1,Math.round((n.end-n.dep)/MIN))});
    prevEnd=n.end;prevName=destStop;prevKey=stopKey(st[n.b]);
  });
  fState.generated={v:4,createdAt:Date.now(),bus,depot:firstDepot,lineCount:chain.length,lines:chain.map(n=>n.L),segments};
  saveFState();
}


/* =========================================================
   ÉCRANS NV (JS)
   ========================================================= */
let origin="home";
const NVH=document.createElement("div");NVH.id="nv";NVH.hidden=true;document.body.appendChild(NVH);
let nvT=null;
const nvShow=h=>{NVH.hidden=false;NVH.innerHTML=h;document.documentElement.classList.add("nv-open")};
let NVSNAP=null;
function nvHide(){if(NVH.hidden)return;if(NVH.firstElementChild)NVSNAP={el:NVH.cloneNode(true),t:performance.now()};NVH.hidden=true;NVH.innerHTML="";document.documentElement.classList.remove("nv-open");clearInterval(nvT);nvT=null}
const esc=t=>String(t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const BUSIMG=NVI+"1795474293-true.png",RERIMG=NVI+"1795474387-true.png";
const RERB=`<img class="nv-rerimg" src="${RERIMG}" alt="RER">`;
const nvN=s=>/ RER$/.test(s)?`<span class="nv-sn">${esc(short(s))}${RERB}</span>`:esc(s);
const TRAM='<svg class="nv-tr" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><rect x="3" y="1.5" width="10" height="10" rx="2"/><path d="M3 7h10M5 14l-1.5 1.5M11 14l1.5 1.5"/></svg>';
const nvLineN=s=>nvN(s.replace(" §T","")) + (/§T/.test(s)?TRAM:"");
const nvBusLogo=n=>n==="N76"?'<span class="nv-bus n">N<sup>*</sup></span>':`<img class="nv-busimg" src="${BUSIMG}" alt="BUS">`;
const nvPill=n=>{const c=LINE_COLOR[n]||"#0b6f86";return `<i class="nv-pill" style="--lc:${c};--li:${ink(c)}">${ix(n)}</i>`};

/* ---------- Écran 1 : véhicules ---------- */
let nvBrand="man";
function nvBuses(){
  const own=b=>FREE_BUSES.includes(b)||fState.selectedPaid.includes(b);
  nvShow(`<div class="nv-sc">
    <div class="nv-top"><div><h1>${ic("d")} Mes véhicules</h1><p>Coche les véhicules que tu possèdes.</p></div>${nvSteps(1)}</div>
    <div class="nv-mid"><div class="nv-pan">
      <div class="nv-tabs" id="nv-tabs"></div>
      <div class="nv-cards" id="nv-cards"></div>
    </div></div>
    <div class="nv-bot">
      <button type="button" class="nv-red" id="nv-back">${ic("g")} Retour</button>
      <div class="nv-mini"><button type="button" id="nv-all">Tout cocher</button><button type="button" id="nv-none">Tout décocher</button></div>
      <button type="button" class="nv-gray" id="nv-next"><span>Suivant</span>${ic("d")}</button>
    </div></div>`);
  const draw=(anim)=>{
    $("#nv-tabs").innerHTML=NV_BRANDS.map(([k,n,f])=>`<button type="button" class="nv-tab${k===nvBrand?" on":""}" data-k="${k}" title="${n}"><img src="${f}" alt="${n}" draggable="false"></button>`).join("");
    const list=Object.entries(BUS_META).filter(([,m])=>m.b===nvBrand);
    $("#nv-cards").innerHTML=list.length?list.map(([name,m],j)=>`<button type="button" class="nv-bc${own(name)?" on":""}" data-b="${esc(name)}" title="${esc(name)}" style="animation-delay:${anim?j*45:0}ms${anim?"":";animation:none"}"><span class="nv-bw"><img src="${m.img}" alt="${esc(m.t)}"></span><img class="nv-ck" src="${COCHE}" alt=""></button>`).join(""):`<div class="nv-empty">Aucun véhicule pour ce constructeur.</div>`;
  };
  const paint=()=>$("#nv-cards").querySelectorAll(".nv-bc").forEach(c=>c.classList.toggle("on",own(c.dataset.b)));
  draw(true);
  $("#nv-tabs").onclick=e=>{const b=e.target.closest(".nv-tab");if(!b||b.dataset.k===nvBrand)return;nvBrand=b.dataset.k;draw(true)};
  $("#nv-cards").onclick=e=>{const c=e.target.closest(".nv-bc");if(!c)return;const n=c.dataset.b;if(FREE_BUSES.includes(n))return;
    fState.selectedPaid=fState.selectedPaid.includes(n)?fState.selectedPaid.filter(x=>x!==n):[...fState.selectedPaid,n];saveFState();paint()};
  $("#nv-all").onclick=()=>{fState.selectedPaid=[...PAID_BUSES];saveFState();paint()};
  $("#nv-none").onclick=()=>{fState.selectedPaid=[];saveFState();paint()};
  $("#nv-back").onclick=()=>{nvHide();home()};
  $("#nv-next").onclick=()=>{fStep=2;fichesMenu()};
}

/* ---------- Écran 2 : lignes du réseau ---------- */
const NV_TERM={"134":[["Chaillot-Batignolles RER",0],["Sous-Préfecture – Champagne",1]],"135":[["Chaillot-Batignolles RER",0],["Bismarck – Courboules §T",1]],"142":[["Chaillot-Batignolles RER",0],["Port-Perret - Village",1]],"149":[["Chaillot-Batignolles RER",0],["Pasteur",1]],"233":[["Narbérale RER",0],["Hôtel de Ville de Chaillot-Batignolles",0]],"242":[["Gare de Cramain - Université",0],["Port-Perret – Village",0]],"257":[["Les Hauts d’Arlande",0],["Berthée - Rosenberg",0]],"315":[["Chaillot-Batignolles RER",0],["Houssaye – De Gaulle",1]],"316":[["Narbérale - Rue de Cherbourg",1],["Hôtel de Ville de Denfert-la-Roche",1]],"433":[["Narbérale RER",0],["Clemenceau",1]],"N76":[["Chaillot-Batignolles RER",1],["Berthée - Rosenberg",1]]};
const nvSteps=()=>"";
const nvTx=([t,p])=>`<span class="nv-tx">${nvLineN(t)}${p?'<i class="nv-par" title="Partiel"></i>':""}</span>`;
function nvLines(){
  const codes=NV_LINE_ORDER.filter(c=>DATA[c]);
  nvShow(`<div class="nv-sc">
    <div class="nv-top"><div><h1>${ic("d")} Les lignes du réseau</h1><p>Choisis les lignes que tu préfères conduire.</p></div>${nvSteps(2)}</div>
    <div class="nv-mid"><div class="nv-grid" id="nv-grid">${codes.map((c,j)=>{const t=LINE_TILE[c];const on=(fState.prefLines||[]).includes(c);
      return `<button type="button" class="nv-lt${on?" on":""}" data-l="${c}" style="animation-delay:${j*30}ms"><span class="nv-lw"><img src="${NVI}${t.i}" alt="Ligne ${c}" draggable="false"></span><img class="nv-ck" src="${COCHE}" alt=""></button>`}).join("")}</div></div>
    <div class="nv-bot">
      <button type="button" class="nv-red" id="nv-back">${ic("g")} Retour</button>
      <button type="button" class="nv-gray" id="nv-gen"><span>Suivant</span>${ic("d")}</button>
    </div></div>`);
  $("#nv-grid").onclick=e=>{const t=e.target.closest(".nv-lt");if(!t)return;const l=t.dataset.l;
    if(!Array.isArray(fState.prefLines))fState.prefLines=[];
    fState.prefLines=fState.prefLines.includes(l)?fState.prefLines.filter(x=>x!==l):[...fState.prefLines,l];saveFState();t.classList.toggle("on")};
  $("#nv-back").onclick=()=>{fStep=1;fichesMenu()};
  $("#nv-gen").onclick=()=>{fStep=3;fichesMenu()};
}

/* ---------- Écran 3 : nombre de lignes ---------- */
function nvCount(){
  const cur=Math.min(5,Math.max(1,fState.lineCount||2));
  nvShow(`<div class="nv-sc">
    <div class="nv-top"><div><h1>${ic("d")} Nombre de lignes</h1><p>Sur combien de lignes veux-tu rouler pendant ton service ?</p></div>${nvSteps(3)}</div>
    <div class="nv-mid nv-cmid"><div class="nv-nums" id="nv-nums">${[1,2,3,4,5].map((n,j)=>`<button type="button" class="nv-num${n===cur?" on":""}" data-n="${n}" style="animation-delay:${j*70}ms"><b>${n}</b><span>${n>1?"lignes":"ligne"}</span></button>`).join("")}</div><p class="nv-cnote" id="nv-cnote"></p></div>
    <div class="nv-bot">
      <button type="button" class="nv-red" id="nv-back">${ic("g")} Retour</button>
      <button type="button" class="nv-gray" id="nv-gen"><span>Générer ma fiche de service</span>${ic("d")}</button>
    </div></div>`);
  const note=()=>{const n=Math.min(5,Math.max(1,fState.lineCount||2));$("#nv-cnote").textContent=n===1?"Une seule ligne pour toute ta journée.":`Tu enchaîneras ${n} lignes.`};
  note();
  $("#nv-nums").onclick=e=>{const b=e.target.closest(".nv-num");if(!b)return;fState.lineCount=+b.dataset.n;saveFState();$("#nv-nums").querySelectorAll(".nv-num").forEach(x=>x.classList.toggle("on",x===b));note()};
  $("#nv-back").onclick=()=>{fStep=2;fichesMenu()};
  $("#nv-gen").onclick=()=>{generateDaySheet();renderSheetView()};
}

function fichesMenu(){
  tab="f";mark();setLineTheme(null);
  if(fState.generated){nvHide();renderSheetView();return}
  fStep===1?nvBuses():fStep===2?nvLines():nvCount();
}

/* ---------- Écran 3 : régulation ---------- */
let nvCons=[],nvMsgs=[],nvLocal=[],nvChatSig="";
const nvFlat=v=>v==null?[]:typeof v==="string"?[v]:typeof v==="object"?Object.values(v).map(x=>typeof x==="string"?x:x&&x.texte).filter(Boolean):[];
function nvAuto(){
  const s=R(),rel=i-startIdx,now=Date.now(),last=s.length-1,o=[];
  if(rel===0){
    const dep=sTs(i)+dl*60000;
    o.push(now<dep-3e4?`Départ prévu à ${fmt(dep)} depuis ${short(s[0])}. Patiente jusqu’à l’heure indiquée avant de partir.`:`C’est l’heure : tu peux partir, bonne route !`);
  }
  if(rel<last){
    if(dl<0)o.push(`Tu as ${-dl} min d’avance : patiente à l’arrêt ${short(s[rel])} jusqu’à ${fmt(sTs(i))}.`);
    else if(dl>=8)o.push(`Gros retard (${dl} min) : raccourcis les temps d’arrêt et préviens les autres dans les discussions.`);
    else if(dl>=3)o.push(`Tu as ${dl} min de retard : reste efficace à chaque arrêt pour rattraper le temps.`);
    else if(rel>0)o.push(`Tu es à l’heure : continue comme ça !`);
  }else{
    if(isFullRun(line,dir,startIdx,end)){
      const k=1-dir,[a0,lastO]=svR(line,k),calc=sTs(end)+LAYOVER*MIN;
      const p=nextCourse(line,k,a0,lastO,calc)||pickCourse(line,k,a0,lastO,calc);
      if(p)o.push(`Terminus : fais descendre les voyageurs. Prochain départ à ${fmt(p.base+tOf(p.c,a0)*MIN)} vers ${short(svLab(line,k))}.`);
    }else o.push(`Fin du partiel : ton service est terminé, bien joué !`);
  }
  return o;
}
const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
const anim=(el,kf,o)=>(RM||!el||!el.animate)?null:el.animate(kf,o);
const EASE="cubic-bezier(.2,.8,.2,1)";
function nvSwap(el,html,dn){if(!el||el.innerHTML===html)return;const had=el.innerHTML!=="";el.innerHTML=html;if(had)anim(el,[{opacity:0,transform:`translateY(${22*dn}px)`},{opacity:1,transform:"none"}],{duration:460,easing:"cubic-bezier(.45,0,.2,1)"})}
let nvConsSig="",nvKeys=[],nvPrevI=null,nvShown=0,nvTw=0,nvR2a=null,nvAnc=null;
/* Estimation : dès qu’on valide un arrêt, le bus est considéré à cet arrêt « maintenant » ;
   l’arrivée = maintenant + temps de parcours théorique des arrêts restants (+ écart réglé). */
function nvEta(k){const t0=sTs(k);if(!nvAnc)return t0+dl*6e4;return Math.max(Date.now(),nvAnc.t+(t0-sTs(nvAnc.i))+(dl-nvAnc.dl)*6e4)}
function nvRenderCons(){
  const e=$("#nv-cons");if(!e||line==null||dir===null)return;
  let items=[];try{items=window.SRV&&window.SRV.cons?window.SRV.cons():[]}catch(_){items=[]}
  const sig=JSON.stringify(items);if(sig===nvConsSig)return;nvConsSig=sig;
  const prev=new Set([...e.children].map(p=>p.textContent));
  e.innerHTML=items.map(([t,f])=>`<p${f?' class="f"':""}>${esc(t)}</p>`).join("");
  [...e.children].forEach((p,j)=>{if(!prev.has(p.textContent))anim(p,[{opacity:0,transform:"translateX(-12px)"},{opacity:1,transform:"none"}],{duration:380,delay:j*60,easing:EASE,fill:"backwards"})});
}
const nvKey=m=>m.t+"|"+m.a+"|"+m.m;
let nvPresT=0,nvPresSig="",nvPresPth="";
const nvScope=()=>window.SVROOM||"g";
const nvChatPath=()=>nvScope()==="g"?`discussions/${encodeURIComponent(line)}`:`svx/${nvScope()}/chat/${encodeURIComponent(line)}`;
const nvPresPathOf=()=>`presence/${nvScope()}/${encodeURIComponent(line)}`;
const nvMine=m=>!!(acct&&((m.u&&m.u===acct.uid)||(!m.u&&m.a===acct.pseudo)));
const nvMsgHtml=m=>`<div class="nv3-msg${nvMine(m)?" me":""}">${dcAvHtml(m.av,m.a,"nv3-av")}<div class="nv3-bub"><div class="nv3-mh"><b>${esc(m.a)}</b><em>${fmt(m.t)}</em></div><p>${esc(m.m)}</p></div></div>`;
const nvEmpty=()=>`<div class="nv3-empty">Personne n’a encore écrit ici.<br>Dis bonjour aux conducteurs de la ligne ${esc(line)}${window.SVROOM?" de ton serveur":""} !</div>`;
/* présence : qui est sur la ligne en ce moment */
function nvBeat(){
  if(!acct||line==null||dir===null||lockRec)return;
  const p=nvPresPathOf(),n=Date.now();
  if(nvPresPth&&nvPresPth!==p)nvUnpres();
  if(n-nvPresT<12000&&nvPresPth===p)return;
  nvPresT=n;nvPresPth=p;
  fetch(`${DB}/${p}/${acct.uid}.json`,{method:"PUT",body:JSON.stringify({n:acct.pseudo,av:okAv(acct.av),k:dir,t:rn()})}).catch(()=>{});
}
function nvUnpres(){
  if(!nvPresPth||!acct)return;
  try{fetch(`${DB}/${nvPresPth}/${acct.uid}.json`,{method:"DELETE",keepalive:true}).catch(()=>{})}catch(_){}
  nvPresPth="";nvPresT=0;
}
function nvRenderWho(list){
  const e=$("#nv-who");if(!e)return;
  const sig=JSON.stringify(list.map(x=>[x.id,x.n,x.av]));if(sig===nvPresSig)return;nvPresSig=sig;
  e.innerHTML=`<span class="nv3-wc">${list.length} sur la ligne</span>`+list.map(x=>x.id===(acct&&acct.uid)
    ?`<span class="nv3-w me on">${dcAvHtml(x.av,x.n,"nv3-av")}<span>Toi</span></span>`
    :`<button type="button" class="nv3-w on" data-n="${esc(x.n)}" title="Mentionner ${esc(x.n)}">${dcAvHtml(x.av,x.n,"nv3-av")}<span>${esc(x.n)}</span></button>`).join("");
  e.querySelectorAll("button[data-n]").forEach(b=>b.onclick=()=>{const i=$("#nv-in");if(!i)return;i.value=(i.value&&!/\s$/.test(i.value)?i.value+" ":i.value)+"@"+b.dataset.n+" ";i.focus()});
}
function nvRenderChat(force){
  const e=$("#nv-msgs");if(!e)return;
  const all=[...nvMsgs];
  nvLocal.forEach(l=>{if(!all.some(m=>m.t===l.t&&m.a===l.a&&m.m===l.m))all.push(l)});
  all.sort((a,b)=>a.t-b.t);
  const keys=all.map(nvKey);
  if(!force&&keys.join("¦")===nvKeys.join("¦"))return;
  const stick=e.scrollHeight-e.scrollTop-e.clientHeight<40;
  const me=nvPseudo();
  const prefix=nvKeys.length<=keys.length&&nvKeys.every((k,j)=>k===keys[j]);
  if(!all.length){e.innerHTML=nvEmpty();nvKeys=[];return}
  if(!prefix||!nvKeys.length){e.innerHTML=all.map(m=>nvMsgHtml(m)).join("")}
  else for(let j=nvKeys.length;j<all.length;j++){
    const t=document.createElement("div");t.innerHTML=nvMsgHtml(all[j]);const d=t.firstChild;e.appendChild(d);
    anim(d,[{opacity:0,transform:"translateY(12px) scale(.97)"},{opacity:1,transform:"none"}],{duration:340,easing:EASE});
  }
  nvKeys=keys;
  if(stick||force)e.scrollTo({top:e.scrollHeight,behavior:RM?"auto":"smooth"});
}
const nvPseudo=()=>acct?acct.pseudo:"";
async function nvPoll(){
  if(NVH.hidden||line==null||dir===null)return;
  const L=encodeURIComponent(line),ch=line;
  try{const[a,b]=await Promise.all([fetch(`${DB}/consignes/${L}.json`).then(r=>r.json()),fetch(`${DB}/consignes/all.json`).then(r=>r.json()),genPoll()]);
    const n=[...nvFlat(b),...nvFlat(a),...genLines()];if(n.join("|")!==nvCons.join("|")){nvCons=n;nvRenderCons()}}catch(_){}
  nvBeat();
  try{const j=await fetch(`${DB}/${nvChatPath()}.json?orderBy="$key"&limitToLast=60`).then(r=>r.json());
    if(ch!==line)return;
    if(j&&!j.error){nvMsgs=Object.values(j).filter(m=>m&&m.m);nvRenderChat()}
    else if(!j){nvRenderChat()}}catch(_){}
  try{const pr=await fetch(`${DB}/${nvPresPathOf()}.json`).then(r=>r.json());
    if(ch!==line)return;
    const now=rn(),list=Object.entries(pr&&!pr.error?pr:{}).filter(([,v])=>v&&v.n&&now-(v.t||0)<40000).map(([id,v])=>({id,n:String(v.n),av:v.av||""})).sort((a,b)=>(a.id===(acct&&acct.uid)?-1:b.id===(acct&&acct.uid)?1:a.n.localeCompare(b.n)));
    nvRenderWho(list)}catch(_){}
}
function nvSend(){
  const inp=$("#nv-in"),txt=inp.value.trim();if(!txt)return;
  let p=nvPseudo();
  if(!p||lockRec)return;
  const m={a:p,u:acct&&acct.uid,av:okAv(acct&&acct.av),m:txt.slice(0,300),t:Date.now()};
  nvLocal.push(m);inp.value="";nvRenderChat(true);
  fetch(`${DB}/${nvChatPath()}.json`,{method:"POST",body:JSON.stringify(m)}).catch(()=>{});
}
function nvSetDeparture(){
  const v=prompt("À quelle heure démarres-tu ? (HH:MM)",fmt(sTs(startIdx)));if(!v)return;
  const m=/^(\d{1,2})\s*[:h]\s*(\d{2})$/.exec(v.trim());if(!m)return;
  const x=new Date();x.setHours(+m[1],+m[2],0,0);
  let t=x.getTime();if(t<Date.now()-12*36e5)t+=864e5;
  const p=nearestCourse(line,dir,startIdx,end,t);
  cur={c:p.c,base:p.base,off:t-p.ts};nvAnc=null;upd();push();
}
function quit(){
  const o=origin,k=dir;leave();
  if(o==="sheet"){line=null;dir=null;tab="f";mark();renderSheetView()}
  else if(o==="dest"){dest(k??0)}
  else{dir=null;home()}
}
const termLab=s=>{const v=svc(line,dir);return v&&v[2]&&end===v[1]?v[2]:s.at(-1)};
let CORR=null;
function corrOf(st){
  if(!CORR){CORR={};for(const L in DATA){if(!lineOn(L))continue;for(const d of DATA[L].s)for(const x of d){const k=canonStop(x.replace(/ §T/,""));(CORR[k]||(CORR[k]=new Set())).add(L)}}}
  const o=CORR[canonStop(st.replace(/ §T/,""))];
  return o?NV_LINE_ORDER.filter(l=>l!==line&&o.has(l)):[]}
const nvCorrInner=st=>{const c=corrOf(st);return c.length?`<span class="nv3-bl"><img class="nv3-busl" src="${BUSIMG}" alt="BUS"></span>`+c.map(n=>{const col=LINE_COLOR[n]||"#0b6f86";return `<i class="nv3-p" style="--pc:${col};--pi:${ink(col)}">${ix(n)}</i>`}).join(""):""};
const nvCorrRow=st=>{const h=nvCorrInner(st);return h?`<div class="nv3-cr">${h}</div>`:""};
const NV_CR_H=20;
const nvImp=n=>/\bRER\b|\bGare\b|Métro|Tramway|\bTram\b|\bT[0-9]{1,2}\b|Transilien|Pôle d.échanges|Aéroport/i.test(n);
function view(){
  const d=DATA[line],s=R(),col=d.c;
  setLineTheme(line);CORR=null;nvChatSig="";nvCons=[];nvMsgs=[];nvLocal=[];nvConsSig="";nvKeys=[];nvPresT=0;nvPresSig="";nvPrevI=null;nvAnc=null;nvShown=0;cancelAnimationFrame(nvTw);nvR2a=null;
  nvShow(`<div class="nv3" style="--lc:${col};--li:${ink(col)}">
    <header class="nv3-h">
      <button type="button" class="nv3-home" id="nv-home" title="Retour à l’accueil" aria-label="Accueil"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v10h13V10"/><path d="M10 20v-6h4v6"/></svg></button>
      <button type="button" class="nv3-logo" id="nv-quit" title="Quitter la ligne">${nvBusLogo(line)}${nvPill(line)}</button>
      <div class="nv3-dir"><small>direction</small><b id="nv-dest">${nvN(termLab(s))}</b></div>
      <div class="nv3-clk" id="nvc" title="Régler l’heure de départ">${fmt(Date.now())}</div>
    </header>
    <div class="nv3-b">
      <section class="nv3-c nv3-l" style="--d:0s">
        <span class="nv3-lab">Prochain arrêt / Next stop / Proxima parada</span>
        <div class="nv3-ns"><span id="nv-ns"></span><em id="nv-nt"></em></div>
        <div class="nv3-cr" id="nv-nc"></div>
        <ul class="nv3-ls" id="nv-ls"></ul>
      </section>
      <div class="nv3-bar"></div>
      <div class="nv3-m">
        <section class="nv3-c nv3-cons" style="--d:.08s"><span class="nv3-lab">Consignes de régulation</span><div id="nv-cons"></div></section>
        <section class="nv3-c" style="--d:.16s">
          <span class="nv3-lab">Outils de régulation</span>
          <div class="nv3-tools">
            <div class="nv3-dlt">
              <div class="nv3-dbox"><b id="nv-d">0</b><small>min</small></div>
              <div class="nv3-mini"><button type="button" data-v="5">+5</button><button type="button" data-v="1">+1</button><i></i><button type="button" data-v="-1">-1</button><button type="button" data-v="-5">-5</button></div>
            </div>
            <div class="nv3-nav">
              <button type="button" class="nv3-nb nx" id="nv-next"><span id="nv-nl">Arrêt suivant</span>${ic("d")}</button>
              <button type="button" class="nv3-nb pv" id="nv-prev">${ic("g")}<span>Arrêt précédent</span></button>
            </div>
          </div>
        </section>
        <section class="nv3-c" style="--d:.24s"><div class="nv3-ar-h"><span>Arrivée à :</span><span>dans:</span></div>
          <div id="nv-ar">
            <div class="nv3-ar-r"><span class="n" id="ar1n"></span><span class="t"><span class="nv-eta" id="ar1t"></span><small>min</small></span></div>
            <div class="nv3-ar-r" id="ar2" hidden><span class="n" id="ar2n"></span><span class="t"><span class="nv-eta" id="ar2t"></span><small>min</small></span></div>
          </div></section>
      </div>
      <section class="nv3-c nv3-r" style="--d:.32s">
        <span class="nv3-lab">Discussions${window.SVROOM?" · ton serveur":""}</span>
        <div class="nv3-who" id="nv-who"></div>
        <div class="nv3-msgs" id="nv-msgs"></div>
        <div class="nv3-in"><input id="nv-in" type="text" maxlength="300" placeholder="Écrire aux conducteurs de la ligne ${esc(line)}…" autocomplete="off"><button type="button" id="nv-send">Envoyer</button></div>
      </section>
    </div></div>`);
  $("#nv-quit").onclick=quit;
  $("#nv-home").onclick=()=>{leave();line=null;dir=null;home()};
  $("#nv-next").onclick=next;$("#nv-prev").onclick=prev;
  NVH.querySelectorAll(".nv3-mini button").forEach(b=>b.onclick=()=>ecart(+b.dataset.v));
  $("#nvc").onclick=nvSetDeparture;
  $("#nv-send").onclick=nvSend;{const m0=$("#nv-msgs");if(m0)m0.innerHTML=nvEmpty()}
  $("#nv-in").onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();nvSend()}};
  if(window.ResizeObserver){const ro=new ResizeObserver(()=>{if(line!=null&&dir!==null&&$("#nv-ls"))nvList(i-startIdx,dl*60000,1,true)});ro.observe($("#nv-ls"))}
  clearInterval(nvT);nvT=setInterval(nvPoll,4000);nvPoll();
  upd();
}
function nvList(rel,dm,dn,quiet){
  const ul=$("#nv-ls"),s=R(),last=s.length-1;
  if(!ul)return;
  const rh=Math.max(36,Math.min(46,Math.floor(ul.clientHeight/8)||40));
  const rhChanged=ul.style.getPropertyValue("--rh")!==rh+"px";
  ul.style.setProperty("--rh",rh+"px");
  /* 1 pastille = 1 arrêt restant après le prochain (terminus inclus), 9 au maximum */
  const want=[];{const avail=ul.clientHeight||rh*8,fade=rh*.8;let used=0,fit=0;
    for(let k=rel+1;k<=last&&k-rel<=14;k++){used+=rh+(corrOf(s[k]).length?NV_CR_H:0);if(used+(k<last?fade:0)<=avail)fit=k-rel}
    for(let k=rel+1;k<=rel+Math.max(1,fit)&&k<=last;k++)want.push(k)}
  let trk=ul.querySelector(".nv3-trk");
  if(!trk){trk=document.createElement("i");trk.className="nv3-trk";ul.prepend(trk)}
  const setTrk=n=>{trk.style.height=Math.max(0,n-1)*rh+"px"};
  const rows=[...ul.children].filter(li=>li.dataset&&li.dataset.k!==undefined&&!li.classList.contains("gh"));
  const old=new Map(rows.map(li=>[+li.dataset.k,li]));
  const same=old.size===want.length&&want.every(k=>old.has(k));
  const stamp=li=>{
    const em=li.querySelector("em"),t=fmt(sTs(startIdx+(+li.dataset.k))+dm);
    if(em.textContent===t)return;
    const had=em.textContent!=="";em.textContent=t;
    if(had)anim(em,[{opacity:.2,transform:"translateY(-4px)"},{opacity:1,transform:"none"}],{duration:260,easing:EASE});
  };
  if(same){
    rows.forEach(stamp);
    if(quiet){if(rhChanged){trk.style.transition="none";setTrk(want.length);void trk.offsetHeight;trk.style.transition=""}return}
  }
  const tops=new Map();old.forEach((li,k)=>tops.set(k,li.getBoundingClientRect().top));
  const ulTop=ul.getBoundingClientRect().top;
  /* sortie : l'arrêt disparaît en glissant, sans trait ni double pastille durable */
  old.forEach((li,k)=>{if(!want.includes(k)){
    const r=li.getBoundingClientRect(),g=li.cloneNode(true);
    g.classList.add("gh");g.setAttribute("aria-hidden","true");
    g.style.cssText=`position:absolute;left:0;right:0;top:${r.top-ulTop}px;height:${r.height}px;margin:0;pointer-events:none`;
    ul.appendChild(g);li.remove();
    const a=anim(g,[{opacity:1,transform:"none"},{opacity:0,transform:`translateY(${-rh*1.2*dn}px)`}],{duration:460,easing:"cubic-bezier(.45,0,.2,1)",fill:"forwards"});
    if(a)a.onfinish=()=>g.remove();else g.remove();
  }});
  const first=old.size===0;
  want.forEach((k,j)=>{
    let li=old.get(k);
    if(!li){li=document.createElement("li");li.dataset.k=k;li.innerHTML=`<i class="nv-dot"></i><div class="tx"><b title="${esc(short(s[k]))}">${nvN(s[k])}</b>${nvCorrRow(s[k])}</div><em></em>`}
    const isEnd=j===want.length-1;
    li.className=isEnd?(k===last?"l":"cut"):"";
    stamp(li);
    ul.appendChild(li);
  });
  /* trait : se dessine à l'ouverture, puis suit exactement le nombre de pastilles */
  if(first){
    trk.style.transition="none";trk.style.height="0px";void trk.offsetHeight;trk.style.transition="";
    trk.style.setProperty("--td",(300+want.length*50)+"ms");
  }else trk.style.setProperty("--td",".4s");
  setTrk(want.length);
  /* fin de course : plus de pastille, un simple message */
  const note=ul.querySelector(".nv3-endn");
  if(!want.length){
    if(!note){const n=document.createElement("li");n.className="nv3-endn";n.textContent="Dernier arrêt de la course";ul.appendChild(n);
      anim(n,[{opacity:0,transform:"translateY(8px)"},{opacity:.7,transform:"none"}],{duration:380,delay:200,easing:EASE,fill:"backwards"})}
  }else if(note)note.remove();
  want.forEach((k,j)=>{
    const li=ul.querySelector(`li[data-k="${k}"]:not(.gh)`);
    if(old.has(k)){const dy=tops.get(k)-li.getBoundingClientRect().top;if(Math.abs(dy)>1)anim(li,[{transform:`translateY(${dy}px)`},{transform:"none"}],{duration:560,delay:j*30,easing:"cubic-bezier(.45,0,.2,1)",fill:"backwards"})}
    else{
      anim(li,[{opacity:0,transform:`translateY(${rh*(first?.6:1.2)*dn}px)`},{opacity:1,transform:"none"}],{duration:first?400:560,delay:first?j*45:want.length*30,easing:first?EASE:"cubic-bezier(.45,0,.2,1)",fill:"backwards"});
      anim(li.firstChild,[{transform:"scale(.2)"},{transform:"scale(1)"}],{duration:440,delay:first?j*45+60:60,easing:"cubic-bezier(.3,1.6,.5,1)",fill:"backwards"});
    }
  });
}
function nvDelta(){
  const el=$("#nv-d"),box=el.parentNode,to=dl,from=nvShown;
  const paint=v=>{const t=(v>0?"+":"")+v;el.textContent=t;el.style.fontSize=(t.length<=2?52:t.length===3?38:30)+"px"};
  el.style.color=to>0?"#ff7b6e":to<0?"#6fe39a":"#fff";
  cancelAnimationFrame(nvTw);
  if(RM||from===to){nvShown=to;paint(to);return}
  const t0=performance.now();
  const step=t=>{const p=Math.min(1,(t-t0)/300),e=1-Math.pow(1-p,3);nvShown=p<1?Math.round(from+(to-from)*e):to;paint(nvShown);if(p<1)nvTw=requestAnimationFrame(step)};
  nvTw=requestAnimationFrame(step);
  anim(box,[{transform:"scale(1)"},{transform:"scale(1.07)"},{transform:"scale(1)"}],{duration:320,easing:EASE});
}
function upd(){
  const s=R(),rel=i-startIdx,dm=dl*60000,last=s.length-1;
  const ns=$("#nv-ns");if(!ns)return;
  const dn=nvPrevI==null||i>=nvPrevI?1:-1;nvPrevI=i;
  nvSwap(ns,nvN(s[rel]),dn);
  nvSwap($("#nv-nt"),fmt(sTs(i)+dm),dn);
  nvSwap($("#nv-nc"),nvCorrInner(s[rel]),dn);
  nvList(rel,dm,dn);
  nvDelta();
  const full=isFullRun(line,dir,startIdx,end);
  $("#nv-prev").disabled=i<=startIdx;
  nvSwap($("#nv-nl"),i<end?"Arrêt suivant":(full?"Changer de sens":"Fin du partiel"),1);
  nvSwap($("#ar1n"),nvN(termLab(s)),1);$("#ar1t").dataset.ts=nvEta(end);
  const r2=$("#ar2");
  let imp=-1;for(let q=rel;q<last;q++)if(nvImp(s[q])){imp=q;break}
  if(imp>=0){
    if(nvR2a){nvR2a.onfinish=null;nvR2a.cancel();nvR2a=null}
    $("#ar2t").dataset.ts=nvEta(startIdx+imp);nvSwap($("#ar2n"),nvN(s[imp]),dn);
    if(r2.hidden){r2.hidden=false;anim(r2,[{opacity:0,transform:"translateY(10px)"},{opacity:1,transform:"none"}],{duration:340,easing:EASE})}
  }else if(!r2.hidden){
    const a2=anim(r2,[{opacity:1,transform:"none"},{opacity:0,transform:"translateY(10px)"}],{duration:260,easing:EASE,fill:"forwards"});
    nvR2a=a2;
    if(a2)a2.onfinish=()=>{r2.hidden=true;a2.cancel();if(nvR2a===a2)nvR2a=null};else r2.hidden=true;
  }
  nvRenderCons();
  tick();
}

function launchLineRegulation(seg){
  if(!seg||!DATA[seg.line])return;
  origin="sheet";
  line=seg.line;
  dl=0;
  const dIdx=+(seg.dirIdx||0);
  const maxIdx=DATA[line].s[dIdx].length-1;
  let aIdx=Math.min(maxIdx,Math.max(0,+(seg.startIdx||0)));
  let eIdx=Math.min(maxIdx,Math.max(aIdx,+(seg.endIdx??maxIdx)));
  go(dIdx,aIdx,eIdx,seg.depTs||null);
}

function alignRailToCards(){
  const sheet=$("#f-sheet-wrap");
  const rail=$("#f-rail");
  if(!sheet||!rail)return;
  const cards=[...sheet.querySelectorAll(".f-card")];
  const nodes=[...rail.querySelectorAll(".f-node")];
  const lineEl=rail.querySelector(".f-rail-line");
  if(!cards.length||nodes.length!==cards.length)return;
  const railRect=rail.getBoundingClientRect();
  const centers=cards.map(c=>{
    const r=c.getBoundingClientRect();
    return (r.top-railRect.top)+(r.height/2);
  });
  nodes.forEach((n,idx)=>{n.style.top=`${centers[idx]}px`});
  if(lineEl&&centers.length){
    const firstY=centers[0];
    const lastY=centers[centers.length-1];
    lineEl.style.top=`${firstY}px`;
    lineEl.style.height=`${Math.max(0,lastY-firstY)}px`;
  }
}

function renderSheetView(){
  nvHide();
  const g=fState.generated;
  if(!g){fichesMenu();return;}
  setLineTheme(g.lines[0]||null);

  const runSegments=g.segments.filter(s=>s.type==="run");
  const launchButtonsHtml=runSegments.map((s,idx)=>`<button type="button" class="btn sheet-go sm" data-run-idx="${idx}">Commencer la ligne ${img(s.line,"btn-idl")} ${icB()}</button>`).join("");

  const nodesHtml=g.segments.map((sg,idx)=>`<div class="f-node" data-n-idx="${idx}"${sg.color?` style="--lc:${sg.color}"`:""}></div>`).join("");

  const cardsHtml=g.segments.map((seg,idx)=>{
    if(seg.type==="walk"){
      return `<div class="f-card walk" style="animation-delay:${idx*50}ms">
        <div class="f-row">
          <img class="f-ico" src="${ARR.walk}" alt="À pied">
          <div>
            <div class="f-title">Rejoins ton véhicule</div>
            <div class="f-sub">${icB()} <span>${seg.bus}</span></div>
          </div>
        </div>
      </div>`;
    }
    if(seg.type==="hlp"){
      return `<div class="f-card hlp ${ink(seg.color)==="#000"?"lt":""}" style="animation-delay:${idx*50}ms;--lc:${seg.color};--li:${ink(seg.color)}">
        <div class="f-row">
          <img class="f-ico" src="${ARR.bus}" alt="Bus">
          <div>
            <div class="f-title">Haut-le-pied</div>
            <div class="f-sub">${icB()} <span>${seg.to}</span></div>
          </div>
        </div>
        <div class="f-route" style="--lc:${seg.color}">
          <div class="f-pt"><span class="o"></span><span>${seg.depot}</span><small class="tm">${seg.depTime}</small></div>
          <div class="f-line-tag" style="--lc:${seg.color}">${img(seg.line,"hlp-lg")} <em>vers</em> <strong>${seg.vers}</strong></div>
          <div class="f-pt"><span class="o"></span><span>${seg.to} · ${seg.mins} min.</span><small class="tm">${seg.arrTime}</small></div>
        </div>
      </div>`;
    }
    if(seg.type==="break"){
      return `<div class="f-card brk" style="animation-delay:${idx*50}ms;--lc:${seg.color}">
        <div class="f-row">
          <div>
            <div class="f-title">Pause · ${seg.mins} min</div>
            <div class="lab" style="margin-top:4px">${seg.at} · ${seg.startTime} → ${seg.endTime}</div>
          </div>
        </div>
      </div>`;
    }
    const rIdx=runSegments.indexOf(seg);
    return `<div class="f-card run ${ink(seg.color)==="#000"?"lt":""}" style="animation-delay:${idx*50}ms;--lc:${seg.color};--li:${ink(seg.color)}">
      <div class="f-top">
        ${img(seg.line,"f-ico")}
        <div class="f-title">${sn(seg.from)} ${icB()} ${sn(seg.to)}</div>
        <span class="f-time f-end">${seg.startTime} → ${seg.endTime}</span>
      </div>
      <div class="f-times">
        <button type="button" class="btn sm sheet-go" data-direct-run="${rIdx}">Commencer la ligne ${img(seg.line,"btn-idl")} ${ic("d")}</button>
      </div>
      <div class="f-endpoints">
        <div><b>Point de départ</b>${seg.from} (${seg.startTime})</div>
        <div><b>Point d’arrivée</b>${seg.to} (${seg.endTime})</div>
      </div>
    </div>`;
  }).join("");

  A.innerHTML=`<div id="f-view">
    <div class="top">
      <button type="button" class="btn g" id="f-retour">${ic("g")} Retour</button>
      <button type="button" class="btn" id="f-reset-zero">Nouveau service <svg viewBox="0 0 24 24" width="1.1em" height="1.1em" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-.18em;margin-left:5px;pointer-events:none" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5"/></svg></button>
    </div>
    <div class="v"><h1 style="font-size:clamp(36px,7.5vw,78px)">ma journée</h1></div>

    <div class="card" style="margin-bottom:18px">
      <div class="f-head">
        <div>
          <div class="lab">Véhicule assigné</div>
          <div class="f-bus">${g.bus}</div>
        </div>
        <div class="f-meta">
          <span class="badge">${g.depot.name}</span>
          <span class="badge">${g.lineCount} ligne${g.lineCount>1?"s":""}</span>
        </div>
      </div>
      <div class="f-launch-bar">${launchButtonsHtml}</div>
    </div>

    <div class="f-sheet" id="f-sheet-wrap">
      <div class="f-rail" id="f-rail"><div class="f-rail-line"></div>${nodesHtml}</div>
      <div class="f-blocks">${cardsHtml}</div>
    </div>
  </div>`;

  requestAnimationFrame(()=>{alignRailToCards();setTimeout(alignRailToCards,120)});
  window.addEventListener("resize",alignRailToCards,{passive:true});

  $("#f-retour").onclick=()=>{
    fState.generated=null;
    saveFState();
    fichesMenu();
  };
  $("#f-reset-zero").onclick=()=>{
    fState.generated=null;
    fState.prefLines=[];
    saveFState();
    fichesMenu();
  };
  const fView=$("#f-view");
  fView.addEventListener("click",e=>{
    const btn=e.target.closest("[data-run-idx],[data-direct-run]");
    if(!btn)return;
    const rIdx=+(btn.dataset.runIdx??btn.dataset.directRun);
    const targetSeg=runSegments[rIdx];
    if(targetSeg)launchLineRegulation(targetSeg);
  });
}

let tab="d";
function mark(){document.querySelectorAll("#hdr nav button").forEach(b=>b.classList.toggle("on",b.dataset.t===tab));clock()}
document.querySelectorAll("#hdr nav button").forEach(b=>b.onclick=()=>{if(line!=null&&dir!==null)leave();line=null;dir=null;b.dataset.t==="f"?fichesMenu():b.dataset.t==="x"?expView():b.dataset.t==="s"?openSrv():home()});
/* ---------- serveurs privés : chargement à la demande de serveur.js ---------- */
const SRV_V=22;let _srvP=null;
function loadSrv(){
  if(window.SRV)return Promise.resolve(true);if(_srvP)return _srvP;
  _srvP=new Promise(res=>{const sc=document.createElement("script");sc.src="serveur.js?v="+SRV_V;sc.onload=()=>res(!!window.SRV);sc.onerror=()=>{_srvP=null;res(false)};document.head.appendChild(sc)});
  return _srvP}
async function openSrv(){
  const ok=await loadSrv();
  if(!ok){toast("Les serveurs sont indisponibles pour le moment.");home();return}
  try{window.SRV.view()}catch(_){toast("Les serveurs sont indisponibles pour le moment.");home()}}
/* =========================================================
   COMPTES · MODÉRATION · CONFIG
   ========================================================= */
const WEBHOOK_URL="";   /* ← colle ici l’URL de ton webhook (format Discord : {content}) */
const AK="reg_account_v1";
const ls={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(_){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(_){}},del(k){try{localStorage.removeItem(k)}catch(_){}}};
const jget=async p=>{const r=await fetch(`${DB}/${p}.json`);if(!r.ok)throw new Error(r.status);return r.json()};
const jsend=(m,p,b)=>fetch(`${DB}/${p}.json`,{method:m,body:b===undefined?undefined:JSON.stringify(b)});
const ipKey=ip=>String(ip).replace(/[.:]/g,"_");
/* L’appli décale l’horloge (GAME_OFFSET) : toute date stockée pour les comptes, sanctions et messages généraux est en heure RÉELLE. */
const rn=()=>Date.now()-GAME_OFFSET;
const gt=t=>fmt(t+GAME_OFFSET);
const live=r=>!!r&&(r.until===0||r.until>rn());

let toastT=null;
function toast(t){let e=document.getElementById("toast");if(!e){e=document.createElement("div");e.id="toast";e.className="toast";e.setAttribute("role","status");document.body.appendChild(e)}e.textContent=t;e.classList.add("on");clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove("on"),3600)}

/* ---------- configuration pilotée par l’administration ---------- */
async function cfgLoad(){try{const c=await jget("config")||{};CFG={lines:c.lines||{},svc:c.svc||{},bad:Object.values(c.bad||{}),custom:c.custom||{},banners:c.banners||{}};try{bnrDraw()}catch(_){}syncCustom()}catch(_){}}
function lineOn(n){return!(CFG.lines[n]&&CFG.lines[n].on===false)}
function ovGet(n,k){
  const o=CFG.svc&&CFG.svc[n]&&CFG.svc[n][k];if(!o||!DATA[n])return null;
  const st=DATA[n].s[k],a=st[o.a]===o.from?o.a:st.indexOf(o.from),e=st[o.e]===o.to?o.e:st.lastIndexOf(o.to);
  return a>=0&&e>a?[a,e]:null;
}
function isPart(n,k){const o=ovGet(n,k);return o?(o[0]>0||o[1]<DATA[n].s[k].length-1):(PTK[n]||[]).includes(k)}
function cfgApply(){
  if(line!=null&&!lineOn(line)){toast("Cette ligne vient d’être désactivée.");leave();line=null;dir=null;nvHide();home();return}
  if(tab==="d"&&line==null&&!lockRec)home(true);
}

/* ---------- lignes personnalisées (créées par l’administration) ---------- */
function cusCourses(st,sc){const n=st.length,f=sc.first,l=sc.last<f?sc.last+1440:sc.last,dur=Math.max(n-1,sc.dur),o=[];
  for(let d=f;d<=l&&o.length<500;d+=Math.max(1,sc.freq)){const t=[];for(let k=0;k<n;k++)t.push(d+Math.round(k*dur/(n-1)));o.push({o:0,e:n-1,t})}return o}
function cusBuild(r,room,src){
  const s0=Object.values(r.s[0]).map(cl).filter(Boolean),s1=r.s[1]&&Object.values(r.s[1]).length>1?Object.values(r.s[1]).map(cl).filter(Boolean):[...s0].reverse(),
    sc={first:+r.sch.first,last:+r.sch.last,freq:+r.sch.freq||15,dur:+r.sch.dur||30};
  if(s0.length<2||s1.length<2||!(sc.first>=0))throw 0;
  return{j:sc.last<sc.first?"nuit · tous les jours":"tous les jours",s:[s0,s1],C:[cusCourses(s0,sc),cusCourses(s1,sc)],c:/^#[0-9a-f]{6}$/i.test(r.c)?r.c:"#2458c4",night:sc.last<sc.first,custom:true,room,src}}
let cusSig="";
function syncCustom(){
  const want={};
  for(const[k,r]of Object.entries(CFG.custom||{}))if(r&&r.s&&r.sch&&/^[A-Z0-9]{1,5}$/.test(k))want[k]={r,room:null,src:"admin"};
  /* lignes locales du serveur courant (injectées par serveur.js) : l’administration et les lignes de base restent prioritaires */
  for(const[k,r]of Object.entries(window.SVLINES||{}))if(!want[k]&&r&&r.s&&r.sch&&/^[A-Z0-9]{1,5}$/.test(k)&&!(DATA[k]&&!DATA[k].custom))want[k]={r,room:window.SVROOM||"srv",src:"server"};
  const sig=JSON.stringify(Object.entries(want).map(([k,v])=>[k,v.r,v.room]));
  if(sig===cusSig)return;cusSig=sig;
  for(const k of Object.keys(DATA))if(DATA[k].custom&&!want[k]){delete DATA[k];delete LINE_COLOR[k]}
  for(const[k,v]of Object.entries(want)){if(DATA[k]&&!DATA[k].custom)continue;try{DATA[k]=cusBuild(v.r,v.room,v.src);LINE_COLOR[k]=DATA[k].c}catch(_){}}
  lastSig="";
  if(line!=null&&!DATA[line]){toast("Cette ligne n’existe plus.");leave();line=null;dir=null;nvHide();home();return}
  if(tab==="d"&&line==null&&!lockRec)home(true);
}
const cl=x=>String(x).replace(/[<>&"`]/g,"").replace(/'/g,"’").replace(/\s+/g," ").trim().slice(0,60);

/* ---------- compte & webhook ---------- */
async function getIp(){try{const c=new AbortController(),t=setTimeout(()=>c.abort(),2500);const r=await fetch("https://api.ipify.org?format=json",{signal:c.signal});clearTimeout(t);myIp=(await r.json()).ip||null}catch(_){myIp=null}}
function hook(p,uid){
  if(!WEBHOOK_URL)return;
  const safe=p.replace(/[@`*_~|>]/g,"");
  fetch(WEBHOOK_URL,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({username:"Régulation Bus",content:`Nouveau compte : ${safe} (id ${uid})`,allowed_mentions:{parse:[]}})}).catch(()=>{});
}
function pseudoCheck(p){
  if(p.length<3)return"Au moins 3 caractères.";
  if(p.length>20)return"20 caractères maximum.";
  if(!/^[\p{L}\p{N} ._-]+$/u.test(p))return"Utilise seulement des lettres, chiffres, espaces, points, tirets ou underscores.";
  const k=normS(p);
  if(CFG.bad.some(w=>{const x=normS(String(w||""));return x&&k.includes(x)}))return"Ce pseudo n’est pas autorisé.";
  return"";
}
/* ---------- connexion Discord (remplace le choix d’un pseudo) ---------- */
const DC_ID="1575157600050216970",DC_K="reg_discord_v1",DC_S="reg_dc_st",DC_F="reg_dc_from";
let DCU=ls.get(DC_K);
const dcOK=()=>!!(DCU&&DCU.id&&DCU.exp>Date.now());
const okAv=u=>/^https:\/\/cdn\.discordapp\.com\//.test(String(u||""))?String(u):"";
const dcAvHtml=(u,n,cls)=>{const v=okAv(u);return`<span class="${cls}">${v?`<img src="${esc(v)}" alt="" referrerpolicy="no-referrer" onerror="this.remove()">`:""}<i>${esc((n||"?")[0].toUpperCase())}</i></span>`};
const DCI='<rect x="3" y="8" width="18" height="9" rx="4"/><path d="M8 11v3M6.5 12.5h3M16 12h.01M18 13.5h.01"/>';
const DC_LOGO="https://static.vecteezy.com/system/resources/thumbnails/065/386/541/small/discord-white-icon-logo-app-transparent-background-premium-social-media-design-for-digital-download-free-png.png";
const dcSvg=s=>{const e=document.createElement("span");e.innerHTML=`<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${DCI}</svg>`;return e.firstChild};
const dcLogoImg=s=>`<img class="dc-ic" src="${DC_LOGO}" width="${s}" height="${s}" alt="" referrerpolicy="no-referrer" onerror="this.replaceWith(dcSvg(${s}))">`;
function dcLogin(from){
  const s=Math.random().toString(36).slice(2)+Date.now().toString(36);
  try{sessionStorage.setItem(DC_S,s);sessionStorage.setItem(DC_F,from||"")}catch(_){}
  location.href="https://discord.com/oauth2/authorize?client_id="+DC_ID+"&response_type=token&scope=identify&redirect_uri="+encodeURIComponent(location.origin+location.pathname)+"&state="+encodeURIComponent(s);
}
async function dcReturn(){
  const h=new URLSearchParams(location.hash.slice(1));
  history.replaceState(null,"",location.pathname+location.search);
  let from="";try{from=sessionStorage.getItem(DC_F)||"";sessionStorage.removeItem(DC_F)}catch(_){}
  if(h.get("error")){toast("Connexion Discord annulée.");return}
  const tok=h.get("access_token");let ok=false;
  try{ok=!!h.get("state")&&h.get("state")===sessionStorage.getItem(DC_S);sessionStorage.removeItem(DC_S)}catch(_){}
  if(!tok||!ok){toast("Connexion Discord invalide, réessaie.");return}
  try{
    const r=await fetch("https://discord.com/api/v10/users/@me",{headers:{Authorization:"Bearer "+tok}});if(!r.ok)throw 0;const u=await r.json();
    const img=u.avatar?`https://cdn.discordapp.com/avatars/${u.id}/${u.avatar}.png?size=64`:`https://cdn.discordapp.com/embed/avatars/${Number((BigInt(u.id)>>22n)%6n)}.png`;
    DCU={id:String(u.id),name:String(u.global_name||u.username||"Joueur").replace(/[<>&"`]/g,"").replace(/\s+/g," ").trim().slice(0,20)||"Joueur",avatar:img,exp:Date.now()+(+h.get("expires_in")||604800)*1000};
    ls.set(DC_K,DCU);window.__dcBack=from==="srv";
    await dcAccount();toast("Connecté avec Discord");
  }catch(_){toast("Discord injoignable, réessaie.")}
}
/* crée (ou retrouve) le compte lié à l’identifiant Discord : un compte = un Discord */
async function dcAccount(){
  const id=DCU.id,av=DCU.avatar,old=await jget("accounts/"+id);
  if(old){
    await jsend("PATCH","accounts/"+id,{seen:rn(),av,did:id,...(myIp?{ip:myIp}:{})});
    acct={uid:id,pseudo:old.pseudo||DCU.name,av};
  }else{
    let p=DCU.name.replace(/[^\p{L}\p{N} ._-]/gu,"").replace(/\s+/g," ").trim();
    if(p.length<3||pseudoCheck(p))p="Joueur-"+id.slice(-4);
    const r=await jsend("PUT","accounts/"+id,{pseudo:p,key:normS(p),created:rn(),seen:rn(),ip:myIp||null,av,did:id});
    if(!r.ok)throw new Error("put");
    acct={uid:id,pseudo:p,av};hook(p,id);
  }
  ls.set(AK,acct);
}
function dcLogout(){
  try{if(line!=null)leave()}catch(_){}
  ls.del(AK);ls.del(DC_K);ls.del("reg_sv_cur");location.reload();
}
function accDraw(){
  const b=document.getElementById("acc");if(!b)return;
  if(!acct){b.hidden=true;return}
  b.hidden=false;b.title="Mon compte Discord";b.onclick=accMenu;
  b.innerHTML=dcAvHtml(acct.av,acct.pseudo,"acc-av")+`<b>${esc(acct.pseudo)}</b>`;
}
function accMenu(){
  if(!acct||document.getElementById("acc-m"))return;
  const o=document.createElement("div");o.className="ovl";o.id="acc-m";
  o.innerHTML=`<div class="card dc-gate" role="dialog" aria-label="Mon compte"><div class="dc-me">${dcAvHtml(acct.av,acct.pseudo,"dc-av")}<div><b>${esc(acct.pseudo)}</b><small>Connecté avec Discord</small></div></div>
  <p>Ce pseudo et cet avatar apparaissent dans les discussions de ligne et sur tes serveurs.</p>
  <button type="button" class="btn" data-o="out">Se déconnecter</button><button type="button" class="btn g" data-o="x">Fermer</button></div>`;
  document.body.appendChild(o);
  o.addEventListener("mousedown",e=>{if(e.target===o)o.remove()});
  o.querySelector('[data-o="x"]').onclick=()=>o.remove();
  o.querySelector('[data-o="out"]').onclick=dcLogout;
}
function signup(){
  return new Promise(async res=>{
    if(document.getElementById("signup"))return;
    if(dcOK()){try{await dcAccount();accDraw();return res()}catch(_){}}   /* déjà connecté à Discord : compte créé sans rien demander */
    const o=document.createElement("div");o.className="ovl";o.id="signup";
    o.innerHTML=`<div class="card dc-gate" role="dialog" aria-label="Connexion">
      <span class="dc-logo">${dcLogoImg(44)}</span>
      <h2>Bienvenue</h2>
      <p>Connecte-toi avec Discord pour entrer. Un compte Discord = un joueur : plus de pseudo à choisir.</p>
      <ul class="dc-pts"><li><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>Ton pseudo et ton avatar Discord sont repris dans les discussions.</li><li><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>Tu retrouves tes serveurs privés sur tous tes appareils.</li><li><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>Nous ne recevons ni ton mot de passe ni ton e-mail.</li></ul>
      <button type="button" class="btn dc-btn" id="dc-go">${dcLogoImg(24)}Se connecter avec Discord</button>
      <p class="rm-err" id="su-e" role="alert"></p></div>`;
    document.body.appendChild(o);
    o.querySelector("#dc-go").onclick=()=>{o.querySelector("#su-e").textContent="Redirection vers Discord…";dcLogin("")};
  });
}
function beat(){if(!acct||lockRec)return;const b={seen:rn()};if(myIp)b.ip=myIp;jsend("PATCH",`accounts/${acct.uid}`,b).catch(()=>{})}

/* ---------- modération : exclusion, bannissement compte / IP ---------- */
async function modCheck(){
  let u=null,ip=null,a=true;
  try{[u,ip,a]=await Promise.all([acct?jget(`mod/users/${acct.uid}`):null,myIp?jget(`mod/ips/${ipKey(myIp)}`):null,acct?jget(`accounts/${acct.uid}`):true])}catch(_){return}
  if(acct&&a===null){
    ls.del(AK);acct=null;if(line!=null){leave();line=null;dir=null}nvHide();
    toast("Ton compte a été supprimé.");await signup();home();return;
  }
  if(acct&&a&&a!==true&&a.pseudo&&a.pseudo!==acct.pseudo){acct.pseudo=a.pseudo;ls.set(AK,acct);toast(`Ton pseudo est maintenant « ${a.pseudo} »`);accDraw()}
  setLock(live(u)?{...u}:live(ip)?{...ip,type:"ban",ipban:true}:null);
}
function setLock(rec){
  let el=document.getElementById("lock");
  if(!rec){lockRec=null;if(el)el.remove();return}
  const fresh=!lockRec;lockRec=rec;
  if(fresh){if(line!=null){leave();line=null;dir=null}nvHide();home()}
  if(!el){el=document.createElement("div");el.id="lock";el.className="ovl";document.body.appendChild(el)}
  const kind=rec.ipban?"Adresse IP bannie":rec.type==="kick"?"Exclusion temporaire":"Compte banni";
  const title=rec.type==="kick"&&!rec.ipban?"Tu as été exclu":"Accès bloqué";
  el.innerHTML=`<div class="card" role="alertdialog" aria-live="assertive"><span class="badge">${kind}</span><h2>${title}</h2>${rec.reason?`<p>Motif : ${esc(rec.reason)}</p>`:""}<div class="lk-t" id="lk-t"></div></div>`;
  lockTick();
}
function lockTick(){
  if(!lockRec)return;
  const t=document.getElementById("lk-t");
  if(lockRec.until===0){if(t)t.textContent="Définitif";return}
  const d=lockRec.until-rn();
  if(d<=0){setLock(null);modCheck();return}
  if(t)t.textContent="Retour dans "+dur(d);
}

/* ---------- messages généraux (administration) ---------- */
async function genPoll(){
  try{const bc=await fetch(`${DB}/broadcast.json?orderBy="$key"&limitToLast=20`).then(r=>r.json());GEN.bc=bc&&!bc.error?Object.entries(bc).map(([id,v])=>({id,...v})):[]}catch(_){}
}
function genLines(){
  const now=rn();
  return GEN.bc.filter(x=>x&&x.m&&x.pub&&(!x.exp||x.exp>now)).sort((a,b)=>a.t-b.t).map(x=>x.m);
}

/* ---------- bandeaux d’information (administration) ---------- */
const BNP={info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',warn:'<path d="M12 3 2.5 20h19z"/><path d="M12 10v5M12 17.5h.01"/>',stop:'<circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/>',bus:'<rect x="4" y="3" width="16" height="14" rx="3"/><path d="M4 11h16M8 21v-4M16 21v-4M8 14h.01M16 14h.01"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',detour:'<path d="M5 20V10a4 4 0 0 1 4-4h9"/><path d="m14 2 4 4-4 4"/>',works:'<path d="M3 20h18M5 20l2-9h10l2 9M9 11V7h6v4"/>',rain:'<path d="M7 16a4 4 0 0 1-.5-8A5.5 5.5 0 0 1 17 9a3.5 3.5 0 0 1 .5 7H7z"/><path d="M9 19l-1 2M13 19l-1 2M17 19l-1 2"/>',mega:'<path d="M3 10v4h3l8 5V5L6 10z"/><path d="M18 9a4 4 0 0 1 0 6"/>',check:'<circle cx="12" cy="12" r="9"/><path d="m8 12.5 3 3 5-6"/>',event:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>'};
const bnSvg=(n,s)=>`<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${BNP[n]||BNP.info}</svg>`;
const bnDis=()=>{try{return JSON.parse(sessionStorage.getItem("reg_bn_x"))||[]}catch(_){return[]}};
function bnrDraw(){
  const box=document.getElementById("bnr");if(!box)return;
  const now=rn(),dis=bnDis();
  const html=window.SVNOBN?"":Object.entries(CFG.banners||{}).filter(([id,b])=>b&&b.x&&b.on!==false&&(!b.exp||b.exp>now)&&!dis.includes(id))
    .sort((a,b)=>(a[1].t||0)-(b[1].t||0))
    .map(([id,b])=>`<div class="bn k-${["info","warn","alert","ok"].includes(b.k)?b.k:"info"}" role="status"><span class="bn-i">${bnSvg(b.ic,22)}</span><span class="bn-x">${esc(b.x)}</span><button type="button" class="bn-c" data-id="${esc(id)}" aria-label="Fermer ce bandeau"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>`).join("");
  if(box.dataset.h!==html){box.innerHTML=html;box.dataset.h=html}
}
document.addEventListener("click",e=>{const b=e.target.closest("#bnr .bn-c");if(!b)return;const d=bnDis();d.push(b.dataset.id);try{sessionStorage.setItem("reg_bn_x",JSON.stringify(d.slice(-50)))}catch(_){}bnrDraw()});

/* ---------- démarrage ---------- */
async function boot(){
  try{localStorage.removeItem("reg_rooms_v1")}catch(_){}
  acct=ls.get(AK);
  await Promise.all([getIp(),cfgLoad()]);
  if(/access_token=|error=/.test(location.hash))await dcReturn();
  if(acct&&(!/^\d{15,25}$/.test(String(acct.uid))||!dcOK())){ls.del(AK);acct=null}   /* ancien compte à pseudo ou session Discord expirée : reconnexion */
  await modCheck();
  if(!acct)await signup();
  accDraw();
  await genPoll();home();
  try{if(window.__dcBack||(ls.get("reg_discord_v1")&&ls.get("reg_sv_cur")))loadSrv().then(ok=>{if(ok){try{window.SRV.boot()}catch(_){}}})}catch(_){}
  setInterval(modCheck,6000);setInterval(()=>{if(acct&&!lockRec)genPoll()},15000);
  setInterval(()=>cfgLoad().then(cfgApply),15000);setInterval(bnrDraw,20000);
  setInterval(beat,60000);setInterval(lockTick,1000);beat();
}

boot();

/* ==== Abréviations officielles RATP (norme 2.06) — à utiliser avec parcimonie : écrire en entier de préférence ==== */
const ABBR_RATP={
  voirie:{"Allée":"al.","Avenue":"av","Boulevard":"bd","Carrefour":"carr.","Centre Commercial":"Centre cial","Château":"Chât.","Chemin":"che.","Cimetière":"Cim.","Collège":"Coll.","Cité":"cité","Cour":"cour","Cours":"cours","École":"Éc.","Église":"Égl.","Esplanade":"espl.","Faculté":"Fac.","Faubourg":"fg.","Galerie":"Gal","Hameau":"hameau","Hôtel":"Hôt.","Île":"Île","Impasse":"imp.","Jardin":"jardin","Lycée":"lyc.","Musée":"mus.","Parc":"parc","Parvis":"parv.","Passage":"pass.","Place":"pl.","Pont":"pont","Port":"port","Porte":"pte","Promenade":"prom.","Quai":"quai","Sentier":"sent.","Rond-Point":"rd-pt","Rue":"r.","Square":"sq.","Théâtre":"Th.","Université":"Univ.","Villa":"villa","Voie":"voie","Zone":"z.","Zone artisanale":"Z.A.","Zone industrielle":"Z.I."},
  titres:{"Abbé":"Abbé","Adjudant":"Adjt","Amiral":"Am.","Capitaine":"Cap.","Colonel":"Col.","Commandant":"Cdt","Docteur":"Dr","Général":"Gén.","Maréchal":"Mar.","Monseigneur":"Mgr","Président":"Pdt","Professeur":"Prof.","Sergent":"Sgt"},
  prenoms:{"Paul-Louis Cour":"P-L. Cour","Philippe-Auguste":"Ph.-Auguste","Robert Schuman":"R. Schuman"},
  divers:{"Saint":"St","Sainte":"Ste","Grand":"Gd","Grande":"Gde","Petit":"Pt","Petite":"Pte","Haut":"Ht","Haute":"Hte","Hauts":"Hts","Hautes":"Htes"}
};
/* abrev("Place du Général Leclerc",["Général"]) → "Place du Gén. Leclerc" : n'abrège QUE les mots demandés */
const abrev=(t,mots=[])=>{const all={...ABBR_RATP.voirie,...ABBR_RATP.titres,...ABBR_RATP.divers};let o=String(t);mots.forEach(m=>{if(all[m])o=o.replace(new RegExp("(^|[\\s-])"+m+"(?=$|[\\s-])","g"),(_,p)=>p+all[m])});return o};

/* ==== Transitions de pages : glissement droite / gauche ==== */
const PAGE_RANK={home:0,dest:1,go:2,nvBuses:10,nvLines:11,nvCount:12,renderSheetView:13,launchLineRegulation:14};
let curRank=0;
function slidePage(name,fn,args,self){
  const rank=PAGE_RANK[name];
  if(rank===curRank||!document.body.animate){curRank=rank;return fn.apply(self,args)}
  curRank=rank;
  const oldNv=(!NVH.hidden&&NVH.firstElementChild)?NVH:(NVSNAP&&performance.now()-NVSNAP.t<200?NVSNAP.el:null);
  NVSNAP=null;
  let ghost=null;
  try{
    if(oldNv){ghost=oldNv.cloneNode(true);ghost.hidden=false;ghost.className="pg-ghost";ghost.id="nv";}
    else{const r=A.getBoundingClientRect();ghost=document.createElement("div");ghost.className="pg-ghost";ghost.style.cssText=`left:${r.left}px;top:${Math.max(r.top,0)}px;width:${r.width}px;height:${Math.min(innerHeight,r.height)}px`;const c=A.cloneNode(true);c.removeAttribute("id");c.style.margin="0";ghost.appendChild(c)}
    ghost.querySelectorAll("[id]").forEach(e=>e.removeAttribute("id"));
    ghost.querySelectorAll("*").forEach(e=>{e.style.animation="none"});
    document.body.appendChild(ghost);
  }catch(_){ghost=null}
  NVH.style.animation="none";
  const res=fn.apply(self,args);
  const toNv=!NVH.hidden&&NVH.firstElementChild;
  const tgt=toNv?NVH.firstElementChild:A;
  const o={duration:260,easing:"cubic-bezier(.3,0,.2,1)",fill:"backwards"};
  if(ghost){
    if(toNv&&oldNv){ghost.style.cssText="position:fixed;inset:0;z-index:199;pointer-events:none;animation:none";}
    else if(toNv){ghost.remove();ghost=null}
    else{ghost.style.zIndex="300"}
  }
  tgt.animate(toNv?[{opacity:0,transform:"translateY(14px)"},{opacity:1,transform:"none"}]:[{transform:"translateY(10px)"},{transform:"none"}],o);
  if(ghost){
    const fade=!(toNv&&oldNv);
    if(fade){const a=ghost.animate([{opacity:1},{opacity:0}],{duration:220,easing:"ease-out",fill:"forwards"});a.onfinish=()=>ghost.remove()}
    else setTimeout(()=>ghost.remove(),300);
    setTimeout(()=>ghost&&ghost.remove(),700)
  }
  return res;
}
Object.keys(PAGE_RANK).forEach(n=>{const f=window[n];if(typeof f!=="function")return;
  window[n]=function(...a){if(n==="home"&&a[0])return f.apply(this,a);return slidePage(n,f,a,this)}});


/* ==== Préchargement de toutes les images ==== */
(()=>{
  const set=new Set((document.scripts[document.scripts.length-1].textContent.match(/https:\/\/image\.noelshack\.com\/[^"'`\s)\\]+/g)||[]));
  const add=u=>{if(typeof u==="string"&&/^https?:/.test(u))set.add(u)};
  try{Object.values(BUS_META).forEach(m=>add(m.img));NV_BRANDS.forEach(x=>add(x[2]));NV_LINE_ORDER.forEach(c=>LINE_TILE[c]&&add(NVI+LINE_TILE[c].i));Object.values(IMG).forEach(f=>add(N+f));Object.values(BUS_IMG).forEach(add);Object.values(ARR).forEach(add);[COCHE,RER,BUSIMG,RERIMG].forEach(add)}catch(_){}
  const urls=[...set],tot=urls.length||1;let n=0,fin=false;
  window.__imgs=[];
  const bar=document.getElementById("pre-b"),pre=document.getElementById("pre"),txt=document.getElementById("pre-t");
  const done=()=>{if(fin)return;fin=true;if(bar)bar.style.width="100%";setTimeout(()=>pre&&pre.classList.add("out"),150);setTimeout(()=>pre&&pre.remove(),900)};
  const step=()=>{n++;if(bar)bar.style.width=Math.round(n/tot*100)+"%";if(txt)txt.textContent="Chargement… "+Math.round(n/tot*100)+" %";if(n>=urls.length)done()};
  if(!urls.length)return done();
  urls.forEach(u=>{const im=new Image();im.onload=im.onerror=step;im.src=u;window.__imgs.push(im)});
  setTimeout(done,10000);
})();

/* ==== Protection anti-inspection (dissuasive : un navigateur reçoit toujours le code) ==== */
(()=>{
  if(!PROD)return;
  let done=false;
  const kill=()=>{if(done)return;done=true;try{document.documentElement.innerHTML='<body style="margin:0;background:#0e1628;color:#fff;font:600 18px system-ui;display:grid;place-items:center;height:100vh;text-align:center;padding:24px">Outils de développement détectés.<br>Fermez-les puis rechargez la page.</body>'}catch(_){}};
  const key=e=>{const k=(e.key||"").toLowerCase(),c=e.ctrlKey||e.metaKey;
    if(e.keyCode===123||k==="f12"||(c&&e.shiftKey&&["i","j","c","k"].includes(k))||(c&&["u","s","p"].includes(k))||(e.metaKey&&e.altKey&&["i","j","c","u"].includes(k))){e.preventDefault();e.stopPropagation();return false}};
  addEventListener("keydown",key,true);addEventListener("keyup",key,true);
  addEventListener("contextmenu",e=>e.preventDefault(),true);
  addEventListener("copy",e=>{if(!/^(INPUT|TEXTAREA)$/.test((e.target&&e.target.tagName)||""))e.preventDefault()});
  addEventListener("dragstart",e=>e.preventDefault(),true);
  const probe=()=>{
    const t=performance.now();(function(){debugger})();if(performance.now()-t>120)return kill();
    const el=new Image();let hit=false;Object.defineProperty(el,"id",{get(){hit=true;return""}});console.debug(el);if(hit)kill();
  };
  setInterval(probe,1500);
  document.querySelectorAll("img").forEach(i=>i.setAttribute("draggable","false"));
  try{console.log=console.info=console.warn=()=>{}}catch(_){}
})();

/* ==== Tutoriel de première utilisation (une seule fois par appareil) ==== */
;(()=>{
  const K="reg_tour_";
  const got=id=>{try{return!!localStorage.getItem(K+id)}catch(_){return true}};
  const remember=id=>{try{localStorage.setItem(K+id,"1")}catch(_){}};
  const q=x=>typeof x==="function"?x():(x?document.querySelector(x):null);
  let cur=null;
  const busy=()=>!!document.getElementById("pre")||!!document.querySelector(".ovl")||!!cur;
  function run(id,steps){
    if(cur||got(id))return;
    remember(id);
    let i=0,raf=0,first=true;
    const root=document.createElement("div");root.id="tr";
    root.innerHTML='<div class="tr-hole"></div><div class="tr-card" role="dialog" aria-live="polite"><small class="tr-n"></small><h3 class="tr-t"></h3><p class="tr-p"></p><div class="tr-b"><button type="button" class="tr-skip">Passer</button><button type="button" class="tr-prev">Précédent</button><button type="button" class="tr-next"></button></div></div>';
    document.body.appendChild(root);
    const $q=c=>root.querySelector(c),hole=$q(".tr-hole"),card=$q(".tr-card"),n=$q(".tr-n"),t=$q(".tr-t"),p=$q(".tr-p"),prev=$q(".tr-prev"),next=$q(".tr-next");
    const show=()=>{
      const s=steps[i];
      n.textContent=(i+1)+" / "+steps.length;t.textContent=s.t;p.textContent=s.p;
      prev.hidden=i===0;next.textContent=i===steps.length-1?"Terminer":"Suivant";
      const el=q(s.el);if(el&&el.scrollIntoView)el.scrollIntoView({block:"nearest"});
    };
    const place=()=>{
      const s=steps[i],el=q(s.el),vw=innerWidth,vh=innerHeight,pad=s.pad==null?6:s.pad;
      let r=el?el.getBoundingClientRect():null;
      if(r&&(r.width<2||r.height<2||r.bottom<0||r.top>vh))r=null;
      root.classList.toggle("nohole",!r);
      const cw=card.offsetWidth,ch=card.offsetHeight;
      let cx,cy;
      if(r){
        const x=Math.max(0,r.left-pad),y=Math.max(0,r.top-pad),w=Math.min(vw,r.right+pad)-x,h=Math.min(vh,r.bottom+pad)-y;
        hole.style.cssText="left:"+x+"px;top:"+y+"px;width:"+w+"px;height:"+h+"px";
        if(vh-(y+h)>=ch+20)cy=y+h+12;
        else if(y>=ch+20)cy=y-ch-12;
        else{
          cy=Math.max(12,Math.min(vh-ch-12,y+h/2-ch/2));
          if(x+w+12+cw<=vw-8)cx=x+w+12;
          else if(x-cw-12>=8)cx=x-cw-12;
          else cy=vh-ch-12;
        }
        if(cx==null)cx=Math.max(12,Math.min(vw-cw-12,x+w/2-cw/2));
      }else{
        hole.style.cssText="left:"+vw/2+"px;top:"+vh/2+"px;width:0;height:0";
        cx=(vw-cw)/2;cy=(vh-ch)/2;
      }
      card.style.left=Math.round(cx)+"px";card.style.top=Math.round(cy)+"px";
    };
    const loop=()=>{place();if(first){first=false;requestAnimationFrame(()=>root.classList.add("go"))}raf=requestAnimationFrame(loop)};
    const end=()=>{cancelAnimationFrame(raf);removeEventListener("keydown",key,true);root.remove();cur=null};
    const go=d=>{const j=i+d;if(j<0)return;if(j>=steps.length)return end();i=j;show()};
    const key=e=>{
      e.stopPropagation();
      if(e.key==="Escape"){e.preventDefault();end()}
      else if(e.key==="ArrowRight"||e.key==="Enter"||e.key===" "){e.preventDefault();go(1)}
      else if(e.key==="ArrowLeft"){e.preventDefault();go(-1)}
    };
    addEventListener("keydown",key,true);
    $q(".tr-skip").onclick=end;prev.onclick=()=>go(-1);next.onclick=()=>go(1);
    cur={end};show();loop();
  }

  const HOME=[
    {t:"Bienvenue sur SSE+",p:"Ce site t’accompagne pendant ton service : horaires, arrêts, écart avec l’horaire théorique et consignes. Voici un tour rapide, il ne s’affichera qu’une seule fois."},
    {el:"#hc",t:"L’horloge",p:"Elle sert de référence pour tous les horaires du site."},
    {el:"#hdr nav",t:"Départs et Fiches",p:"« Départs » liste les lignes en service avec leur prochain départ. « Fiches » prépare ton service : tes véhicules, tes lignes préférées et le nombre de courses."},
    {el:".rowx .row",t:"Une ligne, un sens",p:"Chaque tuile indique l’indice de la ligne, son terminus et le temps avant le prochain départ. Touche-la pour choisir ton arrêt de départ, puis ta destination."},
    {el:".rowx .more",t:"Partiel libre",p:"Ce bouton permet de ne faire qu’une partie de la ligne, en choisissant toi-même l’arrêt de départ et l’arrêt d’arrivée."},
    {t:"À toi de jouer",p:"Choisis une ligne pour lancer la régulation. Un second tour rapide t’expliquera l’écran de régulation."}
  ];
  const REG=[
    {el:".nv3-l",pad:4,t:"Prochain arrêt",p:"Le nom et l’heure théorique du prochain arrêt. En dessous, les arrêts suivants : la liste remonte à chaque arrêt validé."},
    {el:".nv3-nav",t:"Valider un arrêt",p:"Touche « Arrêt suivant » quand le bus quitte l’arrêt. « Arrêt précédent » corrige une erreur."},
    {el:".nv3-dlt",t:"Écart horaire",p:"Règle ton avance ou ton retard avec +5, +1, -1 et -5 minutes : les heures de passage s’ajustent."},
    {el:".nv3-cons",pad:4,t:"Consignes de régulation",p:"Les consignes automatiques (attendre, limiter les arrêts…) et celles envoyées pour ta ligne s’affichent ici."},
    {el:()=>{const e=document.querySelector("#ar1n");return e&&e.closest(".nv3-c")},pad:4,t:"Arrivée",p:"Le terminus et le temps estimé avant d’y arriver, mis à jour selon ton écart."},
    {el:".nv3-r",pad:4,t:"Discussions",p:"Écris aux autres conducteurs de la même ligne (de ton serveur si tu en as rejoint un). Touche un nom pour le mentionner."},
    {el:"#nvc",t:"Heure de départ",p:"Touche l’horloge pour régler l’heure de départ de ton service."},
    {el:"#nv-home",t:"Retour à l’accueil",p:"Ce bouton te ramène à l’accueil. Le bouton avec l’indice de ligne te ramène à l’écran précédent."}
  ];

  /* accueil : dès que le chargement est fini et que les lignes sont affichées */
  let tries=0;
  const wait=setInterval(()=>{
    if(got("home")||++tries>100)return clearInterval(wait);
    if(busy()||!NVH.hidden||!document.querySelector(".rowx"))return;
    clearInterval(wait);setTimeout(()=>{if(!busy()&&NVH.hidden)run("home",HOME)},500);
  },300);

  /* écran de régulation : la première fois qu'il s'ouvre */
  const v0=window.view;
  window.view=function(...a){
    const r=v0.apply(this,a);
    if(!got("reg"))setTimeout(()=>{if(!NVH.hidden&&document.querySelector(".nv3-l")&&!busy())run("reg",REG)},1100);
    return r;
  };
})();
</script></body></html>

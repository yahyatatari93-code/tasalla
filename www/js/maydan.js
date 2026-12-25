/* لوحة الميدان — من ألعاب «تسلّى غو» */
/* ============================================================
   ميدان: «لوحة الميدان»
   لوحة مربعات مقلوبة: كل عمود لعبة مختلفة، وكل صف أصعب.
   الفريق الأقل نقاط بيختار. في مربعات مخفية: كنز، قنبلة، سرقة، تجميد.
   كل فريق إلو «مرآة» وحدة بترجّع القنبلة أو السرقة على اللي بعتها.
   جهاز واحد (لابتوب على التلفزيون أو موبايل)، مع شاشة تانية اختيارية (#screen).
   ============================================================ */
(()=>{
"use strict";

/* ---------- ستايل النسخة 3 (محقون هون لحتى ما نلمس ملف CSS) ---------- */
(function(){if(document.getElementById("md3css"))return;const st=document.createElement("style");st.id="md3css";st.textContent=`
/* v3: الحسبة الواضحة والأشواط */
.tbar .ib.led{width:auto;padding:0 12px;gap:6px;display:inline-flex;align-items:center;font-weight:700;font-size:.9rem}
@media(max-width:520px){.tbar .ib.led span{display:none}}
.sbt{overflow:visible}
.pop{position:absolute;inset-inline-start:50%;top:-6px;transform:translate(50%,-100%);display:flex;flex-direction:column;align-items:center;pointer-events:none;z-index:5;animation:popup 2.6s cubic-bezier(.2,1.2,.4,1) forwards;white-space:nowrap}
.pop b{font-family:var(--display);font-weight:800;font-size:1.7rem;line-height:1;padding:.18em .45em;border-radius:12px;background:#22BFA0;color:#06201A;box-shadow:0 10px 30px -8px rgba(34,191,160,.8)}
.pop.dn b{background:#FF4D5E;color:#fff;box-shadow:0 10px 30px -8px rgba(255,77,94,.8)}
.pop small{margin-top:4px;font-size:.72rem;font-weight:700;background:rgba(13,12,29,.85);padding:.15em .6em;border-radius:99px;color:var(--ink)}
@keyframes popup{0%{opacity:0;transform:translate(50%,-40%) scale(.5)}12%{opacity:1;transform:translate(50%,-110%) scale(1.15)}22%{transform:translate(50%,-100%) scale(1)}80%{opacity:1}100%{opacity:0;transform:translate(50%,-150%)}}
.sbx .fire{display:inline-flex;gap:1px;font-style:normal;margin-inline-end:4px}
.sbx .fire b{font-size:.8rem;filter:grayscale(1);opacity:.25}
.sbx .fire b.on{filter:none;opacity:1;animation:flick .8s ease-in-out infinite alternate}
@keyframes flick{to{transform:scale(1.25) rotate(-6deg)}}
.rbar{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px 12px;margin:0 auto 6px;font-size:.92rem}
.rsteps{display:inline-flex;gap:4px}
.rsteps i{font-style:normal;width:30px;height:30px;display:grid;place-items:center;border-radius:10px;background:var(--surface2);opacity:.45;font-size:.95rem}
.rsteps i.done{opacity:.8;box-shadow:inset 0 -3px 0 var(--rc)}
.rsteps i.on{opacity:1;background:color-mix(in srgb,var(--rc) 30%,var(--surface2));box-shadow:0 0 0 2px var(--rc)}
.rchip{padding:.35em .9em;border-radius:99px;background:color-mix(in srgb,var(--rc) 18%,var(--surface));color:var(--ink);font-weight:700;box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--rc) 50%,transparent)}
.rleft{color:var(--muted);font-weight:600}
.tile.lockd{opacity:.28;filter:saturate(.3)}
.tile.lockd small{display:block;font-size:.7rem;margin-top:2px}
.round-st .play,.roundx{display:flex;flex-direction:column;align-items:center;text-align:center}
.roundx{flex:1;justify-content:center;gap:10px;padding:14px 16px;width:min(760px,100%);margin:0 auto;overflow:auto}
.roundx .rbig{font-size:clamp(64px,12vh,110px);line-height:1;animation:rpop .7s cubic-bezier(.2,1.5,.4,1)}
@keyframes rpop{from{transform:scale(.2) rotate(-20deg);opacity:0}}
.roundx h1{margin:0;font-family:var(--display);font-weight:800;font-size:clamp(34px,6vh,56px);line-height:1.05;color:var(--rc)}
.rvals{margin:0;color:var(--muted);font-weight:700}
.rlaw{list-style:none;margin:6px 0 0;padding:0;display:flex;flex-direction:column;gap:8px;width:min(560px,100%)}
.rlaw li{display:flex;align-items:center;gap:12px;text-align:start;padding:.7em 1em;border-radius:16px;background:var(--surface);font-weight:700;font-size:1.08rem;box-shadow:inset 3px 0 0 var(--rc);opacity:0;animation:lawin .5s ease forwards;animation-delay:var(--d)}
.rlaw li i{flex:none;font-style:normal;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:var(--rc);color:#1A1030;font-weight:800}
@keyframes lawin{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
.rfire{margin:4px 0 0;font-size:.9rem;color:var(--muted)}
.sth{margin:8px 0 0;font-size:1rem}
.stand{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px;width:min(560px,100%)}
.stand li{display:grid;grid-template-columns:auto auto 1fr auto;grid-template-rows:auto auto;align-items:center;gap:0 10px;padding:.5em .9em;border-radius:14px;background:var(--surface);box-shadow:inset 3px 0 0 var(--tc);text-align:start}
.stand .pos{grid-row:1/3;font-family:var(--display);font-weight:800;font-size:1.3rem;color:var(--muted)}
.stand li:first-child .pos{color:var(--gold)}
.stand svg{grid-row:1/3}
.stand b{grid-column:3}
.stand em{grid-row:1/3;grid-column:4;font-style:normal;font-family:var(--display);font-weight:800;font-size:1.4rem}
.stand small{grid-column:3;color:var(--muted);font-size:.8rem}
.contract{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin:4px 0 10px}
.cc{padding:.35em .8em;border-radius:12px;font-weight:700;font-size:.92rem;background:var(--surface2)}
.cc.ok{background:rgba(34,191,160,.18);color:#7FF0D6}
.cc.st{background:rgba(111,141,240,.18);color:#BFCBFF}
.cc.no{background:rgba(255,255,255,.06);color:var(--muted)}
.cc.du{background:rgba(255,107,87,.2);color:#FFB3A8}
.cc.bid{background:rgba(255,183,43,.2);color:#FFD98A}
.cc.fire{background:rgba(255,107,87,.25);color:#FFD0C8;animation:flick .9s ease-in-out infinite alternate}
.auctx{display:flex;flex-direction:column;align-items:center;text-align:center;gap:8px;width:min(860px,100%)}
.auctx h2{margin:0;font-family:var(--display);font-size:clamp(26px,4vh,40px)}
.auctx p{margin:0;max-width:60ch;color:var(--muted)}
.auctx .adj .all{white-space:nowrap}
.auctx .bet.top{box-shadow:0 0 0 2px var(--gold),0 14px 40px -14px rgba(255,183,43,.7)}
.duelx .spbig,.auctx .spbig{font-size:clamp(54px,10vh,90px);line-height:1}
.road{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px;margin:6px 0 4px}
.road div{display:flex;flex-direction:column;align-items:center;min-width:88px;padding:.5em .6em;border-radius:16px;background:color-mix(in srgb,var(--rc) 16%,var(--surface));box-shadow:inset 0 -3px 0 var(--rc)}
.road i{font-style:normal;font-size:1.6rem;line-height:1.2}
.road b{font-size:.8rem;color:var(--muted)}
.road span{font-size:.85rem;font-weight:700}
.road em{font-style:normal;color:var(--muted)}
.note.firex{color:#FFB3A8;font-weight:800}
.menu.ledger .mbox.wide{width:min(620px,94vw);max-height:88vh;overflow:auto;text-align:start}
.lawbox{padding:.8em 1em;border-radius:16px;background:color-mix(in srgb,var(--rc) 14%,var(--surface));box-shadow:inset 3px 0 0 var(--rc);margin-bottom:10px}
.lawbox ul{margin:.4em 0;padding-inline-start:1.2em}
.lawbox p{margin:.3em 0 0;font-size:.85rem;color:var(--muted);line-height:1.7}
.mbox h4{margin:12px 0 6px}
.led{list-style:none;margin:0 0 12px;padding:0;display:flex;flex-direction:column;gap:4px}
.led li{display:grid;grid-template-columns:auto auto 1fr auto;align-items:center;gap:8px;padding:.4em .7em;border-radius:10px;background:var(--surface2);box-shadow:inset 3px 0 0 var(--tc);font-size:.9rem}
.led li.none{display:block;color:var(--muted);box-shadow:none}
.led span small{color:var(--muted)}
.led em{font-style:normal;font-weight:800;font-family:var(--display)}
.led em.up{color:#4FD9B8}.led em.dn{color:#FF7D8A}
.fmts .size b em{font-style:normal;font-size:.72rem;padding:.1em .6em;border-radius:99px;background:rgba(255,183,43,.2);color:var(--gold);margin-inline-start:6px;vertical-align:middle}
.fmts .size span{white-space:normal;line-height:1.6}

.tile.flip{animation:tflip .56s cubic-bezier(.5,0,.3,1) forwards;z-index:3}
@keyframes tflip{0%{transform:none}45%{transform:perspective(700px) rotateY(90deg) scale(1.25);filter:brightness(1.8)}100%{transform:perspective(700px) rotateY(0) scale(1.6);opacity:0;filter:brightness(2.4)}}
.stage.enter .play,.stage.enter .openx,.stage.enter .roundx,.stage.enter .endx{animation:stagein .45s cubic-bezier(.2,1.1,.4,1)}
@keyframes stagein{from{opacity:0;transform:translateY(16px) scale(.98)}}
.sbt.gain{animation:sgain .9s ease}.sbt.loss{animation:sloss .7s ease}
@keyframes sgain{30%{transform:scale(1.07);box-shadow:0 0 0 3px #22BFA0,0 0 40px rgba(34,191,160,.6)}}
@keyframes sloss{20%,60%{transform:translateX(-5px)}40%,80%{transform:translateX(5px)}}
#app.shake{animation:ashake .6s ease}
@keyframes ashake{10%,50%,90%{transform:translate(-8px,3px)}30%,70%{transform:translate(8px,-3px)}}
.confx{position:fixed;inset:0;pointer-events:none;z-index:60;overflow:hidden}
.confx i{position:absolute;top:-20px;left:var(--x);width:10px;height:16px;border-radius:2px;animation:cfall var(--d) cubic-bezier(.3,.6,.5,1) var(--w) forwards}
@keyframes cfall{to{transform:translate(var(--dx),110vh) rotate(var(--r))}}
.tbar .ib.off{opacity:.4}
.btn.story{width:100%;margin-bottom:8px;background:linear-gradient(135deg,#8B7BF2,#FF6B57);color:#fff;font-weight:800}
.story-box{width:min(440px,94vw);max-height:92vh;overflow:auto;text-align:center}
.storyimg{display:block;width:min(300px,70vw);aspect-ratio:9/16;margin:8px auto 12px;border-radius:18px;box-shadow:0 20px 50px -20px rgba(0,0,0,.8)}
.story-box a.btn{text-decoration:none}
@media (prefers-reduced-motion:reduce){.tile.flip,.stage.enter .play,.sbt.gain,.sbt.loss,#app.shake{animation:none}}

/* هوية الفريق: الخلفية كلها بلونه، والباقي حيادي */
body.teamed{background:radial-gradient(120% 70% at 50% -10%,color-mix(in srgb,var(--team) 78%,#0D0C1D),color-mix(in srgb,var(--team) 42%,#0D0C1D) 55%,color-mix(in srgb,var(--team) 24%,#07060E)) fixed!important;transition:background-color .5s}
body.teamed .stage,body.teamed .tile-st,body.teamed .tile-st:has(.sp-bomb),body.teamed .tile-st:has(.tbomb){background:none!important}
body.teamed .tile{background:rgba(255,255,255,.10)!important;box-shadow:inset 0 0 0 1px rgba(255,255,255,.18)!important}
body.teamed .tile:not(:disabled):hover{background:rgba(255,255,255,.2)!important;box-shadow:inset 0 0 0 2px #fff!important}
body.teamed .tile.used{background:color-mix(in srgb,var(--wc,#000) 70%,#0D0C1D)!important;box-shadow:inset 0 0 0 2px rgba(255,255,255,.25)!important}
body.teamed .tile.used .crest path{fill:#fff}
body.teamed .tile.lockd{opacity:.35}
body.teamed .turnbar{background:rgba(0,0,0,.25);color:#fff;font-weight:800}
body.teamed .rchip{background:rgba(0,0,0,.25)!important;box-shadow:none!important}
body.teamed .sbt.turn{box-shadow:0 0 0 3px #fff,0 10px 30px -8px rgba(0,0,0,.5)!important}
.tcard{display:flex;flex-direction:column;gap:6px;padding:8px;border-radius:16px;background:color-mix(in srgb,var(--tc) 16%,transparent);box-shadow:inset 0 0 0 2px var(--tc)}
.cpick{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}
.cdot{width:30px;height:30px;border-radius:50%;border:0;background:var(--cc);cursor:pointer;box-shadow:inset 0 0 0 2px rgba(255,255,255,.35)}
.cdot.on{box-shadow:0 0 0 3px #fff,0 0 0 5px var(--cc)}
.cdot:disabled{opacity:.18;cursor:default}

.emodir{margin:0;font-size:.9rem;opacity:.75;font-weight:700}
.emo.emortl{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:.15em .3em}
.emo.emortl span{position:relative;display:inline-block}
.emon{position:absolute;top:-.35em;inset-inline-start:-.2em;font-style:normal;font-size:.22em;font-weight:800;width:1.6em;height:1.6em;display:grid;place-items:center;border-radius:50%;background:#fff;color:#1A1030;font-family:var(--display)}
.emoar{font-style:normal;font-size:.35em;opacity:.6;font-weight:800}
.emosteps{display:flex;gap:6px;justify-content:center;margin:4px 0}
.emosteps i{font-style:normal;padding:.2em .7em;border-radius:99px;background:rgba(255,255,255,.08);opacity:.35;font-weight:800;font-family:var(--display)}
.emosteps i.on{opacity:1;background:rgba(255,183,43,.25);color:#FFD98A}
.emocats{display:flex;flex-wrap:wrap;gap:8px}
.ecat{padding:.5em .9em;border-radius:99px;border:0;background:rgba(255,255,255,.06);color:var(--ink);font:inherit;font-weight:700;cursor:pointer;opacity:.55;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.12)}
.ecat.on{opacity:1;background:rgba(255,183,43,.18);box-shadow:inset 0 0 0 2px #FFB72B}
.ecat small{opacity:.6;font-weight:600}
.ecatall{margin-top:8px}
.hint.bmsg{font-weight:800;font-size:1.05rem}

.auchigh{font-size:1.15rem;font-weight:700;margin:4px 0}
.auchigh b{font-family:var(--display);font-size:1.6rem;color:#FFD98A}
.auctx .bet output{font-family:var(--display);font-weight:800;font-size:1.4rem}
.auctx .bet.out{opacity:.35}
.auctx .bet.now{box-shadow:0 0 0 3px #fff}
.aucturn{font-size:1.25rem;font-weight:800;padding:.4em 1em;border-radius:99px;background:color-mix(in srgb,var(--tc) 35%,transparent)}
.aucturn small{display:block;font-size:.8rem;font-weight:600;opacity:.8}
.aucbtns{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.aucbtns .btn small{opacity:.7;font-weight:600}

.stages .stg.locked{opacity:.5;filter:grayscale(.6)}
.stages .stg small{display:block;margin-top:4px}
.padd{display:flex;gap:8px}.padd input{flex:1;min-width:0;font:inherit;font-size:16px;padding:.6em .9em;border-radius:12px;border:0;background:rgba(255,255,255,.08);color:var(--ink)}
.pchips2{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0}
.pchips2 span{display:inline-flex;align-items:center;gap:6px;padding:.3em .4em .3em .8em;border-radius:99px;background:rgba(255,255,255,.08);font-weight:700}
.pchips2 button{border:0;background:rgba(255,255,255,.12);color:inherit;width:22px;height:22px;border-radius:50%;cursor:pointer}
.pchips2 em{opacity:.6;font-size:.9rem}
.splitrow{display:flex;flex-wrap:wrap;align-items:center;gap:8px}
.tcnt{width:44px;height:44px;border-radius:12px;border:0;background:rgba(255,255,255,.08);color:inherit;font:inherit;font-weight:800;cursor:pointer}
.tcnt.on{background:#FFB72B;color:#1A1030}
.tmem{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}
.tmem span{display:inline-flex;align-items:center;gap:6px;padding:.2em .7em .2em .25em;border-radius:99px;background:color-mix(in srgb,var(--tc) 22%,transparent);font-weight:700;font-size:.9rem}
.tmem i{font-style:normal;width:24px;height:24px;border-radius:50%;display:grid;place-items:center;background:var(--tc);color:#fff;font-weight:800;font-size:.8rem}
.sbn small.mem{display:block;font-size:.68rem;opacity:.75;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:22ch}
.whoplays{margin:0 0 6px;font-size:1.1rem}
.unlockx{display:flex;flex-direction:column;align-items:center;gap:2px;padding:12px 18px;border-radius:18px;background:rgba(255,183,43,.16);box-shadow:inset 0 0 0 2px #FFB72B;margin:8px 0;animation:rpop .6s cubic-bezier(.2,1.5,.4,1)}
.unlockx b{font-size:1.3rem}
.champm{margin:0;opacity:.85;font-weight:700}
@media (prefers-reduced-motion:reduce){.pop,.rlaw li,.roundx .rbig,.sbx .fire b.on,.cc.fire{animation:none;opacity:1}}
`;document.head.appendChild(st)})();
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const app=$("#app");
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const MIRROR=location.hash==="#screen";
const LS={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};

/* ---------- إيقونات إضافية ---------- */
Object.assign(IC,{
  pencil:'<path class="i-soft" d="M8 40l4-12 22-22a4 4 0 0 1 6 0l2 2a4 4 0 0 1 0 6L20 36z"/><path class="i-main" d="M30 10l8 8-18 18-8-8z"/><path class="i-deep" d="M12 28l8 8-12 4z"/>',
  gift:'<rect class="i-soft" x="7" y="20" width="34" height="22" rx="4"/><rect class="i-main" x="5" y="13" width="38" height="10" rx="3"/><rect class="i-deep" x="21" y="13" width="6" height="29"/><path class="i-main" d="M24 13c-4-8-14-8-12-2 1 3 7 3 12 2zm0 0c4-8 14-8 12-2-1 3-7 3-12 2z"/>',
  mask:'<path class="i-main" d="M4 18c6-4 14-4 20 0 6-4 14-4 20 0-1 10-6 15-12 15-4 0-6-3-8-5-2 2-4 5-8 5-6 0-11-5-12-15z"/><ellipse class="i-deep" cx="15" cy="22" rx="4" ry="3"/><ellipse class="i-deep" cx="33" cy="22" rx="4" ry="3"/>',
  mirror:'<ellipse class="i-soft" cx="24" cy="20" rx="13" ry="16"/><ellipse class="i-main" cx="24" cy="20" rx="9" ry="12"/><path class="i-deep" d="M21 36h6v8h-6z"/><path class="i-white" d="M19 13l4-4M18 19l8-8" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".7"/>'
});
const ico=(k,c)=>`<svg class="icn ic-${k}" viewBox="0 0 48 48" aria-hidden="true" style="--ic:${c||"currentColor"}">${IC[k]||""}</svg>`;

/* ---------- الفرق ---------- */
const TEAM_DEF=[
  {n:"الصقور",c:"#FF6B57",sh:"M12 2l10 10-10 10L2 12z"},
  {n:"النمور",c:"#6F8DF0",sh:"M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20z"},
  {n:"الذئاب",c:"#3CCFAE",sh:"M12 2l10 19H2z"},
  {n:"النسور",c:"#9F91F6",sh:"M3 3h18v18H3z"}];
/* ألوان الفرق: كل فريق بيختار لونه، وهو هويته بكل اللعبة */
const PALETTE=[{c:"#FF4D4D",n:"أحمر"},{c:"#2F7CF6",n:"أزرق"},{c:"#14B87A",n:"أخضر"},{c:"#9B5CF6",n:"بنفسجي"},{c:"#FF8A1F",n:"برتقالي"},{c:"#E8439A",n:"زهري"},{c:"#00B5D8",n:"سماوي"}];
const teamColor=i=>(typeof S!=="undefined"&&S&&S.teams&&S.teams[i]&&S.teams[i].c)||(setup&&setup.colors&&setup.colors[i])||TEAM_DEF[i].c;
const crest=(i,sz=18)=>`<svg class="crest" width="${sz}" height="${sz}" viewBox="0 0 24 24" aria-hidden="true"><path d="${TEAM_DEF[i].sh}" fill="${teamColor(i)}"/></svg>`;
const tname=i=>`<b class="tn" style="--tc:${S.teams[i].c}">${crest(i,16)}${esc(S.teams[i].n)}</b>`;

/* ---------- الصوت ---------- */
let AC=null,muted=LS.get("maydan_mute",false);
function tone(f,d=.12,type="sine",v=.18,when=0){if(muted||MIRROR)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const t=AC.currentTime+when,o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d)}catch(e){}}
const SFX={
  flip(){tone(520,.08,"triangle");tone(780,.12,"triangle",.15,.07)},
  buzz(){tone(180,.25,"square",.16)},
  good(){[660,880,1100].forEach((f,i)=>tone(f,.16,"triangle",.18,i*.09))},
  bad(){tone(220,.18,"sawtooth",.14);tone(160,.3,"sawtooth",.14,.15)},
  tick(){tone(1200,.04,"square",.06)},
  boom(){tone(90,.6,"sawtooth",.3);tone(60,.8,"square",.2,.05)},
  magic(){[523,659,784,1046,1318].forEach((f,i)=>tone(f,.2,"sine",.14,i*.07))},
  fanfare(){[523,523,523,659,784,659,784,1046].forEach((f,i)=>tone(f,.22,"triangle",.17,i*.13))}
};


/* ============================================================
   جو البرنامج التلفزيوني: موسيقى لكل شوط، مقدّم بيعلّق، احتفالات
   ============================================================ */
const MUS={on:LS.get("maydan_music",true),kind:null,timer:null,t:0,step:0,out:null,nb:null};
const MUS_K={
  normal:{bpm:104,v:.55},duel:{bpm:120,v:.6},auction:{bpm:128,v:.6},final:{bpm:84,v:.6}
};
const PROG=[[220,261.6,329.6],[174.6,220,261.6],[130.8,164.8,196],[196,246.9,293.7]];
function mctx(){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume()}catch(e){}return AC}
function mOut(){const c=mctx();if(!c)return null;if(!MUS.out){MUS.out=c.createGain();MUS.out.gain.value=0;MUS.out.connect(c.destination)}return MUS.out}
function mNoise(){const c=mctx();if(!MUS.nb){const n=c.sampleRate*.5,b=c.createBuffer(1,n,c.sampleRate),x=b.getChannelData(0);for(let i=0;i<n;i++)x[i]=Math.random()*2-1;MUS.nb=b}return MUS.nb}
function mNote(f,t,d,type,v,cut){const c=AC,o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0005,t+d);
  if(cut){const fl=c.createBiquadFilter();fl.type="lowpass";fl.frequency.value=cut;o.connect(fl).connect(g)}else o.connect(g);g.connect(MUS.out);o.start(t);o.stop(t+d+.02)}
function mKick(t,v=.9){const c=AC,o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(42,t+.12);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+.32);o.connect(g).connect(MUS.out);o.start(t);o.stop(t+.34)}
function mHit(t,v,freq,dur,type){const c=AC,s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=mNoise();f.type=type||"highpass";f.frequency.value=freq;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(f).connect(g).connect(MUS.out);s.start(t);s.stop(t+dur+.02)}
function mStep(kind,k,t,B){
  const bar=Math.floor(k/16)%4,st=k%16,ch=PROG[bar],root=ch[0]/2;
  if(kind==="normal"){
    if(st%8===0)mKick(t,.55);
    if(st%4===2)mHit(t,.07,7000,.04);
    if(st===4||st===12)mHit(t,.12,1800,.12,"bandpass");
    if(st%2===0)mNote(ch[(st/2)%3]*2,t,.22,"triangle",.07);
    if(st===0||st===10)mNote(root,t,B*1.6,"triangle",.22);
  }else if(kind==="duel"){
    if(st%4===0)mKick(t,.7);
    if(st%2===1)mHit(t,.05,8000,.03);
    mNote(root*(st%8<6?1:1.06),t,B/4*.9,"sawtooth",.07,520);
    if(st===0)mNote(ch[0],t,B*4,"sawtooth",.05,900);
    if(st===14)mHit(t,.18,900,.15,"bandpass");
  }else if(kind==="auction"){
    if(st%4===0)mKick(t,.85);
    if(st===4||st===12){mHit(t,.22,1500,.14,"bandpass");mHit(t+.012,.15,1500,.1,"bandpass")}
    mHit(t,st%2?.04:.07,8000,.03);
    if([0,3,6,10,12].includes(st))ch.forEach(f=>mNote(f*2,t,.16,"sawtooth",.035,2600));
    if(st%2===0)mNote(root*(st%4?2:1),t,B/2*.8,"square",.06,700);
  }else if(kind==="final"){
    if(st===0||st===3)mKick(t,st?.45:.7);
    if(st===0)[ch[0],ch[1]*1.003,ch[2]].forEach(f=>mNote(f,t,B*4.2,"sawtooth",.035,700));
    if(st%4===2)mNote(ch[2]*2,t,.5,"sine",.05);
    if(st===8)mHit(t,.05,300,1.2,"lowpass");
  }
}
function musicWanted(){
  if(!S||MIRROR||muted||!MUS.on||S.lab)return null;
  if(["open","round","board","tile"].includes(S.phase))return S.rounds?curRound().t:"normal";
  if(S.phase==="final")return "final";
  return null;
}
function musicUpdate(){
  const want=musicWanted();
  if(want===MUS.kind)return;
  const c=AC;
  if(MUS.out&&c){MUS.out.gain.cancelScheduledValues(c.currentTime);MUS.out.gain.setTargetAtTime(0,c.currentTime,.25)}
  clearInterval(MUS.timer);MUS.timer=null;MUS.kind=want;
  if(!want||!mctx())return;
  mOut();const K=MUS_K[want],B=60/K.bpm;MUS.step=0;MUS.t=AC.currentTime+.08;
  setTimeout(()=>{if(MUS.kind!==want||!MUS.out)return;MUS.out.gain.cancelScheduledValues(AC.currentTime);MUS.out.gain.setTargetAtTime(K.v*.16,AC.currentTime,.4)},280);
  MUS.timer=setInterval(()=>{if(!AC)return;while(MUS.t<AC.currentTime+.35){try{mStep(want,MUS.step,MUS.t,B)}catch(e){}MUS.t+=B/4;MUS.step++}},90);
}
/* خفّض الموسيقى وقت المقدّم يحكي */
function duck(sec){if(!MUS.out||!AC||!MUS.kind)return;const K=MUS_K[MUS.kind],g=MUS.out.gain,t=AC.currentTime;g.cancelScheduledValues(t);g.setTargetAtTime(K.v*.05,t,.1);g.setTargetAtTime(K.v*.16,t+sec,.5)}

/* المقدّم: جملة وحدة لكل لحظة مهمة */
const HOST={
  win:["{t} جابوها! {p} نقطة","يا سلام! {p} لـ{t}","{t} ما بيرحموا! {p} نقطة"],
  none:["ولا حدا! المربع راح عالفاضي","صعبة هي! ما حدا أخدها"],
  fire:["{t} ولّعوا! تلات مربعات ورا بعض","نار نار! {t} ما حدا بيوقفهن"],
  lead:["في متصدّر جديد! {t} طلعوا عالقمة","انقلبت اللوحة! {t} صاروا أول"],
  bidok:["{t} كسبوا الرهان!","المزاد زبط مع {t}!"],
  bidno:["راح الرهان على {t}!","آخ! {t} خسروا رهانهن"],
  duel:["{t} كسبوا المبارزة!","المبارزة إلها بطل: {t}"],
  boom:["بووووم! انفجرت بإيد {t}"],
  champ:["وبطل الميدان الليلة… {t}!"]
};
function hostSay(k,t,p){
  if(muted||MIRROR||!window.TG||!TG.say||!HOST[k])return;
  const line=rnd(HOST[k]).replace("{t}",t||"").replace("{p}",p||"");
  try{TG.say(line,{rate:1,pitch:.9});duck(Math.min(4,1+line.length*.07))}catch(e){}
}
/* احتفال: قصاصات ملونة */
function confetti(n=90,colors){
  if(MIRROR||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const box=document.createElement("div");box.className="confx";
  const cs=colors||["#FFB72B","#FF6B57","#3CCFAE","#6F8DF0","#9F91F6","#fff"];
  box.innerHTML=Array.from({length:n},(_,i)=>`<i style="--x:${(Math.random()*100).toFixed(1)}vw;--dx:${(Math.random()*40-20).toFixed(1)}vw;--r:${Math.round(Math.random()*720-360)}deg;--d:${(1.6+Math.random()*1.6).toFixed(2)}s;--w:${(Math.random()*.4).toFixed(2)}s;background:${cs[i%cs.length]}"></i>`).join("");
  document.body.appendChild(box);setTimeout(()=>box.remove(),3800);
}
function shakeScreen(){const a=$("#app");if(!a)return;a.classList.remove("shake");void a.offsetWidth;a.classList.add("shake");setTimeout(()=>a.classList.remove("shake"),700)}

/* عدّاد النقاط بيطلع رقم رقم */
const shownScore={};
function countUp(){
  if(!S||!S.teams)return;
  $$(".sbt").forEach(el=>{const i=+el.dataset.buzz,b=el.querySelector(".sbs bdi");if(!b||!S.teams[i])return;
    const to=S.teams[i].score,from=shownScore[i]==null?to:shownScore[i];shownScore[i]=to;
    if(from===to){b.textContent=to;return}
    el.classList.add(to>from?"gain":"loss");setTimeout(()=>el.classList.remove("gain","loss"),900);
    const t0=performance.now(),D=900;b.textContent=from;
    const f=now=>{const k=Math.min(1,(now-t0)/D),e=1-Math.pow(1-k,3);b.textContent=Math.round(from+(to-from)*e);if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f);
  });
}

/* ---------- المحتوى بدون تكرار ---------- */
const seen=LS.get("maydan_seen",{});
function pick(key,list,lv,keyOf){
  const used=new Set(seen[key]||[]);
  let pool=list.filter(x=>x[0]===lv&&!used.has(keyOf(x)));
  if(!pool.length){seen[key]=(seen[key]||[]).filter(k=>!list.some(x=>x[0]===lv&&keyOf(x)===k));pool=list.filter(x=>x[0]===lv)}
  const it=rnd(pool);(seen[key]=seen[key]||[]).push(keyOf(it));LS.set("maydan_seen",seen);return it;
}
function makeData(g,lv,topic){
  if(g==="quiz"){
    /* كل سؤال من موضوع مختلف: منختار الموضوع اللي أقل شي انلعب منه */
    if(!topic||!QUIZ[topic]){const ks=shuffle(Object.keys(QUIZ));ks.sort((a,b)=>(seen["quiz:"+a]||[]).length-(seen["quiz:"+b]||[]).length);
      const recent=(S&&S.recentTopics)||[];topic=ks.find(k=>!recent.includes(k))||ks[0];if(S){S.recentTopics=[topic,...recent].slice(0,4)}}
    const q=pick("quiz:"+topic,QUIZ[topic],lv,x=>x[1]);const order=shuffle([0,1,2,3]);return{topic,q:q[1],opts:order.map(i=>q[2][i]),a:order.indexOf(q[3])}}
  if(g==="reveal"){const r=pick("reveal",REVEAL,lv,x=>x[2]);return{cat:r[1],ans:r[2],clues:r[3]}}
  if(g==="emoji"){
    let pool=emoPool().filter(x=>setup.emoCats.includes(x[1]));if(!pool.length)pool=emoPool();
    const lvs=[...new Set(pool.map(x=>x[0]))];const L=lvs.includes(lv)?lv:lvs.sort((a,b)=>Math.abs(a-lv)-Math.abs(b-lv)||b-a)[0];
    const e=pick("emoji",pool,L,x=>x[3]);return{cat:(EMO_CATS[e[1]]||{n:e[1]}).n,emo:e[2],ans:e[3]}}
  if(g==="closest"){const n=pick("closest",NUM,lv,x=>x[1]);return{q:n[1],ans:n[2],unit:n[3]}}
  if(g==="chain"){const c=pick("chain",CHAIN,lv,x=>x[1]);return{topic:c[1],target:CHAIN_T2[lv]}}
  if(g==="act"){const w=pick("act",ACT,lv,x=>x[1]);return{word:w[1]}}
  if(g==="hum"){const w=pick("hum",HUM,lv,x=>x[1]);return{word:w[1],sub:w[2]}}
  if(g==="draw"){const w=pick("draw",DRAW,lv,x=>x[1]);return{word:w[1]}}
}

/* ---------- الحالة ---------- */
let S=LS.get("maydan_state",null);
const DUR={emoji:30,closest:30,chain:45,act:60,hum:45,draw:60,quiz:20,clue:10,steal:10,final:30};
/* المرآة ومربع السرقة متوقفين هلّق، منرجعهن بعدين */
const MIRROR_ON=false;
/* سلسلة النار أصعب: أرقام أكبر بكل مستوى */
const CHAIN_T2=[0,6,8,10,12,15];
/* ---------- حزّر بالإيموجي: فئات بتختاروها قبل ما تبلّشوا ---------- */
const EMO_CATS={
  egfilm:{n:"أفلام مصرية",e:"🎬"},syser:{n:"مسلسلات سورية",e:"📺"},egser:{n:"مسلسلات مصرية",e:"📡"},
  proverb:{n:"أمثال شعبية",e:"🗣️"},song:{n:"أغاني عربية",e:"🎵"},food:{n:"أكلات",e:"🍲"},
  world:{n:"أفلام ومسلسلات عالمية",e:"🍿"},toon:{n:"كرتون وسبيستون",e:"🧸"},foot:{n:"كرة قدم",e:"⚽"},
  place:{n:"مدن ومعالم",e:"🗺️"},brand:{n:"ماركات",e:"🏷️"},life:{n:"مهن وحياة يومية",e:"🧑‍🔧"},people:{n:"شخصيات مشهورة",e:"⭐"}
};
const EMOJI_X=[
 // أفلام مصرية
 [1,"egfilm","🐘🔵","الفيل الأزرق"],[2,"egfilm","💡😵‍💫","اللمبي"],[2,"egfilm","🍔🍔👕XL","إكس لارج"],[2,"egfilm","🏫👨‍💼😜","الناظر"],
 [3,"egfilm","🔫🥙","الإرهاب والكباب"],[3,"egfilm","👦👦👦👦💰","ولاد رزق"],[3,"egfilm","🍯⚫","عسل إسود"],[4,"egfilm","🌿😵‍💫🎶","الكيف"],
 [4,"egfilm","🧔‍♂️🎓🇺🇸","صعيدي في الجامعة الأمريكية"],[4,"egfilm","🧑🌷🇳🇱","همام في أمستردام"],[5,"egfilm","☀️🤠🔫","شمس الزناتي"],[5,"egfilm","🏢🧓🇪🇬","عمارة يعقوبيان"],
 // مسلسلات سورية
 [1,"syser","🪞🪞","مرايا"],[1,"syser","🚪🏘️","باب الحارة"],[2,"syser","🌸☀️🍂❄️","الفصول الأربعة"],[2,"syser","👨‍👩‍👧‍👦⭐⭐⭐⭐⭐","عيلة خمس نجوم"],
 [2,"syser","🔦⭕","بقعة ضوء"],[3,"syser","🏘️❓🐐","ضيعة ضايعة"],[3,"syser","✅😴","صح النوم"],[3,"syser","🏚️🔨","الخربة"],
 [3,"syser","🕶️🔫👑","الهيبة"],[4,"syser","🦌🌲🐺","غزلان في غابة الذئاب"],[4,"syser","🧳🇵🇸🚶","التغريبة الفلسطينية"],[5,"syser","📅🕌🌹","أيام شامية"],
 // مسلسلات مصرية
 [2,"egser","🧔🔝🔝","الكبير أوي"],[2,"egser","👩👩🔪","ريا وسكينة"],[3,"egser","🕵️🇪🇬","رأفت الهجان"],[3,"egser","🦅🌾","نسر الصعيد"],
 [3,"egser","🌟🔫","الأسطورة"],[3,"egser","🪖☑️","الاختيار"],[4,"egser","🌃🏘️👳","ليالي الحلمية"],[5,"egser","🚫👘👨‍👦","لن أعيش في جلباب أبي"],
 [5,"egser","🗣️🌅🌙","حديث الصباح والمساء"],
 // أمثال
 [2,"proverb","⏰⚔️","الوقت كالسيف"],[2,"proverb","🤥🪢✂️","حبل الكذب قصير"],[3,"proverb","⏳🔑🚪","الصبر مفتاح الفرج"],[3,"proverb","🧑‍🤝‍🧑🏠","الجار قبل الدار"],
 [3,"proverb","🐕🗣️🐪🐪","الكلب بينبح والقافلة بتمشي"],[4,"proverb","🏠🪟🚫🪨","اللي بيته من قزاز ما بيرمي الناس بحجار"],[4,"proverb","🐓🗑️📢","كل ديك على مزبلته صيّاح"],
 [5,"proverb","🏠🤏👥👥👥","بيت الضيق بيساع ألف صديق"],[5,"proverb","👩‍🍳🧑‍💼💸","اطبخي يا جارية، كلّف يا سيدي"],
 // أغاني
 [1,"song","👩‍🦳❤️❤️❤️","ست الحبايب"],[2,"song","❤️💡👁️","حبيبي يا نور العين"],[2,"song","🍯👌","زي العسل"],[3,"song","🔮☕👩","قارئة الفنجان"],
 [3,"song","⏳🫂","تملّي معاك"],[3,"song","🌬️🍃","نسّم علينا الهوا"],[4,"song","🙋‍♀️➡️❤️","أنا لحبيبي"],[4,"song","🚶‍♂️🌍","سوّاح"],
 [4,"song","🏖️🇪🇬","شط إسكندرية"],[5,"song","😴🚫🌙","يا مسهرني"],
 // أكلات
 [1,"food","🌯🔥🍗","شاورما"],[2,"food","🧆🥛","كبة لبنية"],[2,"food","🌿🍅🍋","تبولة"],[2,"food","🧀🍯🔥","كنافة"],[2,"food","🍲🔄🍆","مقلوبة"],
 [3,"food","👴🍆🍚","شيخ المحشي"],[3,"food","🍞🫘🥛","فتّة"],[3,"food","🍚🐑🥛","منسف"],[3,"food","🍝🍚🫘🧅","كشري"],[3,"food","🌿🍲🇪🇬","ملوخية"],
 [4,"food","🥟🥛","شيش برك"],[4,"food","🍚🫘🧅","مجدّرة"],[4,"food","🍬🧀","حلاوة الجبن"],
 // كرتون
 [1,"toon","⚽🧒👨‍✈️","كابتن ماجد"],[1,"toon","🔵🍄","السنافر"],[1,"toon","⚡🐭","بوكيمون"],[2,"toon","🕵️👓🧒","المحقق كونان"],[2,"toon","🏴‍☠️👒🍖","ون بيس"],
 [2,"toon","🍥🦊🥷","ناروتو"],[2,"toon","👦🐺🐻🐍","ماوكلي"],[3,"toon","🧒🎻🐕🐒","ريمي"],[3,"toon","👦👧🏝️","عدنان ولينا"],[3,"toon","🏎️🏎️","سابق ولاحق"],
 [3,"toon","🏝️💰🏴‍☠️","جزيرة الكنز"],[4,"toon","👧🏫💔","سالي"],[5,"toon","🧍‍♂️⬛📏✉️","صاحب الظل الطويل"],
 // كرة قدم
 [1,"foot","🐐🇦🇷🔟","ميسي"],[1,"foot","🇵🇹7️⃣","كريستيانو رونالدو"],[1,"foot","👑⚪🇪🇸","ريال مدريد"],[2,"foot","🇪🇬👑🔴","محمد صلاح"],[2,"foot","😈🔴","مانشستر يونايتد"],
 [2,"foot","🔫🔴⚪","آرسنال"],[2,"foot","🌙🔵🇸🇦","الهلال"],[3,"foot","🦓⚫⚪🇮🇹","يوفنتوس"],[3,"foot","🦅🔴🇪🇬","الأهلي المصري"],[3,"foot","🤖🇳🇴⚽","هالاند"],
 [3,"foot","🇧🇷🤸‍♂️🎭","نيمار"],[4,"foot","👨‍🦲💥🇮🇹","زيدان"],[4,"foot","🦁🔵💰","تشيلسي"],
 // مدن ومعالم
 [1,"place","🗼🇫🇷","برج إيفل"],[1,"place","🏙️⬆️🇦🇪","برج خليفة"],[1,"place","🗽🇺🇸","تمثال الحرية"],[2,"place","🧱🐉🇨🇳","سور الصين العظيم"],
 [2,"place","🗼↘️🇮🇹","برج بيزا المائل"],[2,"place","🎡💂‍♂️🇬🇧","لندن"],[2,"place","🏰🇸🇾","قلعة حلب"],[3,"place","🏛️🐫🏜️🇸🇾","تدمر"],[3,"place","🕌🕊️🇸🇾","الجامع الأموي"],
 [3,"place","🚣‍♂️🏛️💦🇮🇹","البندقية"],[3,"place","🌹🇸🇾🏙️","دمشق"],[4,"place","🏰🧼🇸🇾","حلب"],[4,"place","🛍️🍦🇸🇾","سوق الحميدية"],
 // ماركات
 [1,"brand","🍎📱","أبل"],[1,"brand","✔️👟","نايكي"],[1,"brand","🍔🍟🤡","ماكدونالدز"],[1,"brand","💬📞🟢","واتساب"],[1,"brand","🥤🔴🧊","كوكاكولا"],
 [2,"brand","☕🧜‍♀️","ستاربكس"],[2,"brand","⭐🚗🇩🇪","مرسيدس"],[2,"brand","🐎🔴🏎️","فيراري"],[2,"brand","🐂🐂🥤","ريد بُل"],[2,"brand","🐊👕","لاكوست"],[2,"brand","🐆👟","بوما"],
 [3,"brand","🐂🏎️","لامبورغيني"],[3,"brand","📦😊➡️","أمازون"],[3,"brand","🪑📦🇸🇪","إيكيا"],[3,"brand","🧱🟥🟨","ليغو"],[3,"brand","🐚⛽","شِل"],
 // مهن وحياة يومية
 [1,"life","🦷👨‍⚕️","طبيب أسنان"],[1,"life","💈✂️","حلاق"],[1,"life","👰🤵💍💃","عرس"],[1,"life","🔋📱🔌","شحن الموبايل"],[1,"life","✈️🧑‍✈️","طيّار"],
 [2,"life","🧵🪡✂️👔","خيّاط"],[2,"life","🚗🚗🚗😤","أزمة سير"],[2,"life","💡❌🕯️","انقطاع الكهربا"],[2,"life","💊🧑‍⚕️","صيدلي"],[2,"life","👮🚦🚗","شرطي مرور"],
 [2,"life","👨‍🌾🌾🐄","فلّاح"],[3,"life","🍞🧍🧍🧍","طابور الخبز"],[3,"life","📚😰🎓","امتحان البكالوريا"],[3,"life","📐🏗️🧑‍💼","مهندس معماري"],[3,"life","🎙️📺🗞️","مذيع أخبار"],
 // شخصيات مشهورة
 [2,"people","🚀🚗⚡","إيلون ماسك"],[3,"people","👴🧠⚡","أينشتاين"],[3,"people","🎤🌹🇱🇧","فيروز"],[3,"people","🎤🕶️🧣🇪🇬","أم كلثوم"],[3,"people","😂👴🎬🇪🇬","عادل إمام"],
 [3,"people","👸🐍🇪🇬","كليوباترا"],[3,"people","👤📘","مارك زوكربيرغ"],[4,"people","🎭👒🇸🇾","غوار الطوشة"],[4,"people","🎩🇫🇷⚔️","نابليون"],[4,"people","🖋️🎭💀","شكسبير"],[5,"people","⚔️🐎🏰","صلاح الدين الأيوبي"]
];
/* المحتوى القديم بفئات الأنواع الجديدة */
const EMO_OLDMAP={"فيلم":"world","كرتون":"toon","أكلة":"food","رياضة":"foot","مدينة":"place","مكان":"place","مثل":"proverb","شخصية":"people","أغنية":"song","قصة":"toon"};
function emoPool(){
  const all=EMOJI_X.concat(window.MORE_EMOJI||[]),have=new Set(all.map(x=>x[3]));
  (typeof EMOJI!=="undefined"?EMOJI:[]).forEach(e=>{
    let k=EMO_OLDMAP[e[1]];
    if(e[1]==="مسلسل")k=/باب الحارة|ضيعة/.test(e[3])?"syser":"world";
    if(k&&!have.has(e[3])){all.push([e[0],k,e[2],e[3]]);have.add(e[3])}
  });
  return all;
}

/* ============================================================
   المرحلة التانية: محتوى أصعب (مستوى 6 «جحيم») بكل ألعاب الميدان
   ============================================================ */
try{LVN[6]="جحيم"}catch(e){}
const HARD_QUIZ={
"رياضة":[[6,"مين أكتر لاعب سجّل أهداف بتاريخ كأس العالم؟",["ميروسلاف كلوزه","رونالدو البرازيلي","جيرد مولر","ليونيل ميسي"],0],[6,"أي منتخب ربح أول كأس عالم سنة 1930؟",["البرازيل","الأوروغواي","الأرجنتين","إيطاليا"],1],[6,"كم مرة ربح ريال مدريد دوري أبطال أوروبا لحد 2024؟",["13","14","15","16"],2]],
"تكنولوجيا":[[6,"شو معنى حرف G بكلمة GPT؟",["Generative","General","Global","Graphic"],0],[6,"بأي سنة انطلق أول آيفون؟",["2005","2007","2008","2010"],1],[6,"مين أسّس شركة إنفيديا؟",["جنسن هوانغ","ساتيا ناديلا","تيم كوك","سوندار بيتشاي"],0]],
"طرب وفن":[[6,"مين لحّن أغنية «أنت عمري» لأم كلثوم؟",["محمد عبد الوهاب","بليغ حمدي","رياض السنباطي","محمد الموجي"],0],[6,"صباح فخري من أي مدينة؟",["دمشق","حلب","حمص","حماة"],1],[6,"مين رسم لوحة «ليلة النجوم»؟",["فان غوخ","مونيه","بيكاسو","دالي"],0]],
"جغرافيا":[[6,"شو عاصمة أستراليا؟",["سيدني","ملبورن","كانبرا","بيرث"],2],[6,"أي دولة فيها أكتر عدد بحيرات بالعالم؟",["روسيا","كندا","فنلندا","أمريكا"],1],[6,"شو أطول نهر بأوروبا؟",["الدانوب","الراين","الفولغا","الدنيبر"],2]],
"ثقافة عامة":[[6,"شو اللغة الرسمية بالبرازيل؟",["الإسبانية","البرتغالية","الفرنسية","الإنكليزية"],1],[6,"مين كاتب رواية «مئة عام من العزلة»؟",["غابرييل غارسيا ماركيز","باولو كويلو","خورخي بورخيس","إيزابيل الليندي"],0],[6,"كم سن حليب عند الطفل؟",["16","20","24","28"],1]],
"أفلام ومسلسلات":[[6,"مين أخرج فيلم «تايتانيك»؟",["ستيفن سبيلبرغ","جيمس كاميرون","كريستوفر نولان","ريدلي سكوت"],1],[6,"مين كاتب مسلسل «ضيعة ضايعة»؟",["ممدوح حمادة","ياسر العظمة","حسن سامي يوسف","نهاد قلعي"],0],[6,"شو أول فيلم مو بالإنكليزي ربح أوسكار أفضل فيلم؟",["Parasite","Roma","Amélie","Life Is Beautiful"],0]],
"تاريخ":[[6,"بأي سنة انهار جدار برلين؟",["1987","1989","1991","1993"],1],[6,"مين كان رئيس سوريا وقت الاستقلال سنة 1946؟",["شكري القوتلي","هاشم الأتاسي","أديب الشيشكلي","ناظم القدسي"],0],[6,"بأي سنة صارت معركة حطّين؟",["1099","1187","1260","1291"],1]],
"علوم":[[6,"شو أكتر غاز موجود بالهوا؟",["الأكسجين","النيتروجين","ثاني أكسيد الكربون","الأرغون"],1],[6,"شو رمز الذهب بالجدول الدوري؟",["Go","Gd","Au","Ag"],2],[6,"كم كوكب بالمجموعة الشمسية إلو حلقات؟",["1","2","3","4"],3]],
"ألغاز وأرقام":[[6,"شو الرقم الجاي: 1، 1، 2، 3، 5، 8، …؟",["11","12","13","14"],2],[6,"عمر أبوك ضعف عمرك، وقبل 10 سنين كان 3 أضعاف. قديش عمرك هلّق؟",["15","20","25","30"],1],[6,"كم مربع بلوحة الشطرنج إذا عدّيت كل الأحجام؟",["64","128","204","256"],2]],
"سوريا":[[6,"شو أعلى قمة بسوريا؟",["جبل الشيخ","النبي يونس","قاسيون","جبل الأربعين"],0],[6,"أي نهر بيمرّ بحماة؟",["الفرات","العاصي","بردى","الخابور"],1],[6,"قلعة الحصن بأي محافظة؟",["حمص","طرطوس","حماة","اللاذقية"],0]],
"حيوانات":[[6,"شو أسرع طير بالعالم؟",["النسر الذهبي","الصقر الشاهين","السنونو","النعامة"],1],[6,"كم قلب عند الأخطبوط؟",["1","2","3","4"],2],[6,"شو الحيوان الثديي الوحيد اللي بيطير طيران حقيقي؟",["السنجاب الطائر","الخفاش","الليمور الطائر","البطريق"],1]],
"أكل ومطبخ":[[6,"شو أغلى بهار بالعالم؟",["الفانيلا","الزعفران","الهيل","القرفة"],1],[6,"أي جبنة إيطالية بتنعمل من حليب الجاموس؟",["البارميزان","الموزاريلا","الريكوتا","الغورغونزولا"],1],[6,"شو المكوّن الأساسي بالغواكامولي؟",["الأفوكادو","البندورة","الفليفلة","الذرة"],0]]
};
const HARD_REVEAL=[
 [6,"شخصية","نيكولا تيسلا",["مات فقير بغرفة فندق بنيويورك","كان يحب الحمام ويحكي معه","اسمه اليوم على ماركة سيارات كهربا","التيار المتناوب من أفكاره","مخترع صربي نافس أديسون"]],
 [6,"مكان","ماتشو بيتشو",["العالم عرف فيها سنة 1911","مدينة على جبل فوق 2400 متر","من عجائب الدنيا السبع الجديدة","بنوها الإنكا","موجودة بالبيرو"]],
 [6,"شخصية","ابن بطوطة",["طلع من بلده وعمره 21 سنة","مشي أكتر من 100 ألف كيلومتر","كتابه اسمه «تحفة النظار»","رحّالة من طنجة","في مول مشهور بدبي على اسمه"]],
 [6,"اختراع","المطبعة",["قصتها بلّشت بألمانيا بالقرن الخامسة عشر","أول كتاب كبير طلع منها كان الإنجيل","حروفها معدن بتتحرّك","نشرت الكتب بكل العالم","غوتنبرغ"]],
 [6,"حدث","الهبوط على القمر",["صار سنة 1969","المركبة اسمها «النسر»","في ناس لهلّق بيقولوا إنو كذبة","«خطوة صغيرة لإنسان…»","نيل أرمسترونغ"]],
 [6,"شخصية","ليوناردو دافنشي",["كان يكتب بالمقلوب من اليمين لليسار","رسم تصاميم طيارة قبل 500 سنة","رسم «العشاء الأخير»","رسّام ومخترع من عصر النهضة","الموناليزا"]],
 [6,"شخصية","زنوبيا",["تحدّت روما وخسرت","انأخدت أسيرة بسلاسل دهب حسب الروايات","حكمت مملكة كانت محطة القوافل","صورتها على العملة السورية القديمة","ملكة تدمر"]],
 [6,"شخصية","المتنبي",["قتلته أبياته وهو هارب","عاش ببلاط سيف الدولة بحلب","«الخيل والليل والبيداء تعرفني»","لقبه جاي من إنو ادّعى النبوة","أشهر شاعر عباسي"]],
 [6,"كرة قدم","يوهان كرويف",["حركة مراوغة على اسمه","لعب بالرقم 14","أبو «الكرة الشاملة»","بنى فلسفة برشلونة كمدرب","أسطورة هولندية"]],
 [6,"علوم","الثقب الأسود",["أول صورة إله انلتقطت سنة 2019","حتى الضو ما بيقدر يهرب منه","ستيفن هوكينغ قضّى عمره يدرسه","بيتشكّل لما نجمة ضخمة تنهار","بقلب مجرّتنا في واحد عملاق"]],
 [6,"شخصية","ماري كوري",["دفاترها لهلّق مشعّة","أول شخص ربح نوبل بعلمين مختلفين","اكتشفت البولونيوم","بولندية عاشت بفرنسا","أول امرأة ربحت جائزة نوبل"]],
 [6,"مكان","البحر الميت",["أوطى نقطة على اليابسة","ما فيه ولا سمكة","بتطوف عليه بلا ما تسبح","مالح أكتر من البحر بحوالي 10 مرات","بين الأردن وفلسطين"]],
 [6,"شخصية","نجيب محفوظ",["انطعن برقبته وهو شيخ كبير","كتب «الثلاثية»","حارات القاهرة أبطال رواياته","«أولاد حارتنا»","أول عربي ربح نوبل للأدب"]],
 [6,"حدث","سقوط غرناطة",["آخر ملك بكى وهو طالع","«ابكِ مثل النساء ملكاً مضاعاً»","صار سنة 1492","نفس سنة وصول كولومبس لأمريكا","آخر مملكة عربية بالأندلس"]],
 [6,"ماركة","نوكيا",["بلّشت كمعمل ورق","كانت تعمل جزم مطاط","رنّتها من أشهر الأصوات بالعالم","لعبة الحيّة","موبايلها ما كان ينكسر"]],
 [6,"شخصية","جمال عبد الناصر",["كان مدرّس بكلية الأركان","عاش 52 سنة بس","أمّم قناة السويس","قاد ثورة 1952","رئيس الوحدة بين مصر وسوريا"]],
 [6,"علوم","الحمض النووي",["لو فرطته من جسمك بيوصل للشمس ويرجع مرات","شكله سلّم ملوي","واطسون وكريك","أربع حروف: A وT وC وG","بيورّث صفاتك لولادك"]],
 [6,"مكان","قلعة حلب",["مدخلها جسر طويل فوق خندق","من أقدم وأكبر القلاع بالعالم","مبنية على تل بنص المدينة","فيها مسرح بيستضيف حفلات","رمز أكبر مدينة بالشمال السوري"]]
];
const HARD_CHAIN=[[6,"عواصم آسيوية"],[6,"أنواع سمك"],[6,"لاعبين ربحوا الكرة الذهبية"],[6,"عناصر بالجدول الدوري"],[6,"مسلسلات رمضان السورية"],[6,"أفلام ديزني"],[6,"شخصيات تاريخية عربية"],[6,"آلات موسيقية"],[6,"أعضاء بجسم الإنسان"],[6,"مدن تركية"],[6,"دول بأوروبا"],[6,"أنواع ورود وزهور"],[6,"كلمات بتبلّش وبتخلص بنفس الحرف"],[6,"مطربين سوريين"],[6,"ماركات ساعات وعطور"]];
const HARD_NUM=[[6,"كم كيلومتر قطر الأرض تقريباً؟",12742,"كم"],[6,"بأي سنة بلّش بناء الجامع الأموي بدمشق؟",705,""],[6,"كم منتخب بكأس العالم 2026؟",48,"منتخب"],[6,"كم متر ارتفاع قمة إيفرست؟",8849,"متر"],[6,"كم سنة عاش ليوناردو دافنشي؟",67,"سنة"],[6,"كم كيلومتر بين الأرض والقمر تقريباً؟",384400,"كم"],[6,"بأي سنة تأسّست جامعة دمشق؟",1923,""],[6,"كم عظمة بإيد الإنسان الوحدة مع الرسغ؟",27,"عظمة"],[6,"كم لغة رسمية بالأمم المتحدة؟",6,"لغة"],[6,"كم مرة بيدق قلب الإنسان باليوم تقريباً؟",100000,"دقة"],[6,"بأي سنة انطلق يوتيوب؟",2005,""],[6,"كم كيلومتر طول نهر الفرات تقريباً؟",2800,"كم"],[6,"قديش عمر الهرم الأكبر تقريباً؟",4500,"سنة"],[6,"كم مفتاح بالبيانو العادي؟",88,"مفتاح"],[6,"كم ثانية باليوم الكامل؟",86400,"ثانية"],[6,"كم كيلومتر طول قناة السويس تقريباً؟",193,"كم"]];
const HARD_EMOJI=[[6,"world","🦇🃏🌃","فارس الظلام"],[6,"world","💊🐇🕶️","ماتريكس"],[6,"world","🦈🏖️😱","الفك المفترس"],[6,"world","👴🐟⛵","الشيخ والبحر"],[6,"proverb","🧱👂","الحيطان إلها آدان"],[6,"proverb","🧑‍🌾🌱⏳🌳","اللي بيزرع بيحصد"],[6,"proverb","🔥🛢️","بيصبّ الزيت عالنار"],[6,"place","🗿🏝️","جزيرة الفصح"],[6,"place","⛰️🇳🇵🧗","إيفرست"],[6,"people","🎨👂✂️","فان غوخ"],[6,"people","🧪☢️👩‍🔬","ماري كوري"],[6,"people","🎻🎼🙉","بيتهوفن"],[6,"people","🗺️⛵🌍","كولومبس"],[6,"foot","🔟🇦🇷✋⚽","مارادونا"],[6,"foot","🧤🇮🇹🧱","بوفون"],[6,"brand","🎵🟢","سبوتيفاي"],[6,"brand","👻💛📸","سناب شات"],[6,"food","🍆🔥🧄🫒","بابا غنوج"],[6,"food","🍢🔥🥩🧅","كباب حلبي"],[6,"food","🍚🐟🍋","صيادية"],[6,"life","🎓📄😰💼","مقابلة شغل"],[6,"life","🧳✈️🛂😓","الغربة"]];
try{Object.entries(HARD_QUIZ).forEach(([k,a])=>{if(QUIZ[k])QUIZ[k].push(...a)});REVEAL.push(...HARD_REVEAL);CHAIN.push(...HARD_CHAIN);NUM.push(...HARD_NUM);EMOJI_X.push(...HARD_EMOJI)}catch(e){}

/* المراحل: الأولى أصعب من قبل، والتانية مقفولة لحد ما تخلّصوا لوحة كاملة */
const STAGES={1:{n:"المرحلة الأولى",e:"🔥",d:"من «متوسط» لـ«مستحيل» بكل الألعاب"},2:{n:"المرحلة التانية",e:"💀",d:"أسئلة أشمل وأصعب بكل الألعاب لحد «جحيم»، والقيم دبل"}};
const stageUnlocked=()=>Math.min(2,Math.max(1,+LS.get("maydan_unlock",1)||1));
function SZ(size,stage){const z=SIZES[size];
  if((stage||1)<2)return Object.assign({},z,{lvs:size==="long"?[1,2,3,3,4,5,5]:size==="full"?[2,3,4,5,5]:[2,3,4,5]});
  return Object.assign({},z,{vals:z.vals.map(v=>v*2),lvs:size==="long"?[4,4,5,5,6,6,6]:size==="full"?[4,5,5,6,6]:[4,5,6,6]})}
CHAIN_T2[6]=18;
/* تقسيم اللاعبين على الفرق */
function splitPeople(){const ps=shuffle((setup.people||[]).slice()),n=setup.teams.length;setup.members=setup.teams.map(()=>[]);ps.forEach((p,i)=>setup.members[i%n].push(p))}
const memberOf=i=>(S&&S.teams&&S.teams[i]&&S.teams[i].members)||[];
/* مربع المبارزة المخفي */
try{SPECIALS.duel={n:"مبارزة!",c:"#FF6B57",i:"swords",t:"اختاروا فريق تبارزوه على هالمربع. الربحان بياخد القيمة، والخسران بيدفع نصها."}}catch(e){}
/* الإيموجي: النقاط بتنزل 20% كل شوي: 100% ← 80% ← 60% ← 40% ← 20% */
function emoPct(T){const dur=(T.dur||DUR.emoji)*1000,el=Math.max(0,dur-remaining());return Math.max(.2,1-Math.min(4,Math.floor(el/dur*5))*.2)}
const emoNow=T=>Math.max(10,Math.round(T.v*emoPct(T)/10)*10);
try{GAMES.chain.short="45 ثانية، بالدور، وصلوا لرقم كبير";GAMES.chain.how=GAMES.chain.how.map(h=>h.replace(/40 ثانية/g,"45 ثانية"))}catch(e){}
const SIZES={quick:{n:"سريعة",cols:4,vals:[100,200,300,500],lvs:[1,2,3,5],sp:["kanz","bomb","freeze","duel"],min:"≈ 25 دقيقة"},
             full:{n:"كاملة",cols:5,vals:[100,200,300,400,500],lvs:[1,2,3,4,5],sp:["kanz","kanz","bomb","bomb","freeze","freeze","duel","duel"],min:"≈ 50 دقيقة"},
             long:{n:"طويلة",cols:5,vals:[100,200,300,400,500,600,800],lvs:[1,2,2,3,4,5,5],sp:["kanz","kanz","kanz","bomb","bomb","bomb","freeze","freeze","duel","duel","duel"],min:"≈ 75 دقيقة"}};
window.__tgPlaying=()=>!!S&&!S.lab&&!["setup","end"].includes(S.phase);
let setup=LS.get("maydan_setup",{teams:[TEAM_DEF[0].n,TEAM_DEF[1].n],size:"quick"});
if(!setup.format)setup.format="cup";
if(!Array.isArray(setup.emoCats)||!setup.emoCats.length)setup.emoCats=["egfilm","syser","egser","proverb","song","food","world","toon","foot","place","brand","life","people"];
function fixColors(){setup.colors=(setup.colors||[]).slice(0,setup.teams.length);const used=new Set();
  setup.teams.forEach((t,i)=>{let c=setup.colors[i];if(!c||used.has(c)||!PALETTE.some(p=>p.c===c))c=PALETTE.find(p=>!used.has(p.c)).c;setup.colors[i]=c;used.add(c)})}
fixColors();

/* ---------- نظام السهرة: أشواط واضحة، كل شوط إلو قانون واحد ---------- */
const ROUND_T={
  normal:{n:"الشوط العادي",e:"🎯",c:"#3CCFAE",short:"صح بتاخد قيمة المربع",
    lines:["جواب صح = قيمة المربع كاملة","جواب غلط = صفر، ما في خصم","السرقة = نص القيمة"]},
  duel:{n:"شوط المبارزات",e:"⚔️",c:"#FF6B57",short:"فريقين وجهاً لوجه، والخسران بيدفع",
    lines:["اللي بيختار المربع بيختار خصم يبارزه","بس الفريقين بيلعبوا","الربحان بياخد القيمة، والخسران بيدفع نصها"]},
  auction:{n:"شوط المزاد",e:"💰",c:"#FFB72B",short:"راهنوا من نقاطكن على المربع",
    lines:["قبل كل مربع: مزاد، كل فريق بيراهن من نقاطه","أعلى رهان بيلعب المربع","صح = القيمة + الرهان · غلط = بيخسر الرهان"]}
};
const FORMATS={
  cup:{n:"بطولة بأشواط",tag:"منصوح فيها",d:"السهرة بتمشي على 3 أشواط وكل شوط بيرفع الحماس: عادي، بعدين مبارزات، وبالآخر مزاد. وبين كل شوط وشوط ترتيب الفرق."},
  free:{n:"لوحة حرّة",tag:"كلاسيكي",d:"كل المربعات مفتوحة من أول اللعبة وقانون واحد: صح بتاخد القيمة، غلط صفر."}
};
function buildRounds(size,format){
  const n=SIZES[size].vals.length,all=[...Array(n).keys()];
  if(format!=="cup")return[{t:"normal",rows:all}];
  if(size==="long")return[{t:"normal",rows:[0,1,2]},{t:"duel",rows:[3,4]},{t:"auction",rows:[5,6]}];
  return size==="full"?[{t:"normal",rows:[0,1]},{t:"duel",rows:[2,3]},{t:"auction",rows:[4]}]
                      :[{t:"normal",rows:[0,1]},{t:"duel",rows:[2]},{t:"auction",rows:[3]}];
}
const curRound=()=>(S&&S.rounds&&S.rounds[S.round])||{t:"normal",rows:null};
const inRound=t=>{const r=curRound();return !r.rows||r.rows.includes(t.r)};
const half=v=>Math.round(v/2/10)*10;
const STREAK_N=3,STREAK_BONUS=100;

function save(){if(MIRROR)return;if(S&&S.lab){try{bc&&bc.postMessage(S)}catch(e){}return}LS.set("maydan_state",S);try{bc&&bc.postMessage(S)}catch(e){}}
let bc=null;try{bc=new BroadcastChannel("maydan")}catch(e){}
if(MIRROR){
  document.body.classList.add("mirror");
  if(bc)bc.onmessage=e=>{S=e.data;render()};
  window.addEventListener("storage",e=>{if(e.key==="maydan_state"){S=JSON.parse(e.newValue);render()}});
}

function newGame(){
  if((setup.stage||1)>stageUnlocked())setup.stage=1;
  const sz=SZ(setup.size,setup.stage);
  const games=sz.cols>=GAME_ORDER.length?GAME_ORDER.slice():shuffle(GAME_ORDER).slice(0,sz.cols);
  const topics=shuffle(Object.keys(QUIZ));
  const cols=games.map(g=>({g,topic:g==="quiz"?"منوّع":null}));
  const tiles=[];
  sz.vals.forEach((v,r)=>cols.forEach((c,ci)=>tiles.push({ci,r,v,lv:sz.lvs[r],used:false,by:-1,sp:null})));
  /* المربعات المخفية: ما بتكون بالصف الأول */
  const slots=shuffle(tiles.filter(t=>t.r>0));
  sz.sp.forEach((k,i)=>{if(slots[i])slots[i].sp=k});
  const teams=setup.teams.map((n,i)=>({n:n.trim()||TEAM_DEF[i].n,c:setup.colors[i]||TEAM_DEF[i].c,score:0,mirror:MIRROR_ON,frozen:false,picks:0,won:0}));
  teams.forEach(t=>{t.fire=0;t.fires=0});
  teams.forEach((t,i)=>{t.members=(setup.members&&setup.members[i])||[];t.pi=0});
  S={v:3,phase:"open",stage:setup.stage||1,size:setup.size,format:setup.format,rounds:buildRounds(setup.size,setup.format),round:0,cols,tiles,teams,turn:Math.floor(Math.random()*teams.length),T:null,F:null,log:[],pops:[],popId:0,finalTopic:topics[1]};
  save();render();
}

/* ---------- الدور: الأقل نقاط بيختار ---------- */
function nextTurn(){
  const n=S.teams.length;let cand=S.teams.map((t,i)=>i).filter(i=>!S.teams[i].frozen);
  S.teams.forEach(t=>t.frozen=false);
  if(!cand.length)cand=S.teams.map((t,i)=>i);
  cand.sort((a,b)=>S.teams[a].score-S.teams[b].score||S.teams[a].picks-S.teams[b].picks||((a-S.turn+n)%n)-((b-S.turn+n)%n));
  S.turn=cand[0];
}
function award(i,pts,why,kind){
  S.teams[i].score+=pts;
  const r={i,pts,why,kind:kind||"play",tile:S.T?S.T.v:null,round:S.round||0};
  S.T&&(S.T.res=S.T.res||[]).push(r);
  S.log.push(r);
  if(pts){S.pops=S.pops||[];S.popId=(S.popId||0)+1;S.pops.push({id:S.popId,i,pts,why});S.pops=S.pops.slice(-8)}
}

/* ---------- المؤقّت ---------- */
let tickH=null,lastSec=-1;
function setTimer(sec){S.T.until=Date.now()+sec*1000;S.T.dur=sec;S.T.left=null}
function stopTimer(){if(S.T){S.T.until=0;S.T.left=null}}
function pauseTimer(){if(S.T&&S.T.until){S.T.left=Math.max(0,S.T.until-Date.now());S.T.until=0}}
function resumeTimer(){if(S.T&&S.T.left!=null){S.T.until=Date.now()+S.T.left;S.T.left=null}}
function remaining(){const T=S&&S.T;if(!T)return 0;if(T.left!=null)return T.left;return T.until?Math.max(0,T.until-Date.now()):0}
let nextTick=0;
function loop(){
  const T=S&&(S.T||S.F);const ring=$("#ring");
  if(T&&T.step==="tbomb"&&T.until){
    const ms=remaining(),now=Date.now();
    if(now>=nextTick){SFX.tick();nextTick=now+Math.max(120,Math.min(900,ms/12))}
    const f=$("#fuse");if(f)f.style.setProperty("--burn",(Date.now()%600)/600);
    if(!MIRROR&&ms<=0){T.until=0;onTimeout()}
  }
  else if(T&&!ring&&!MIRROR&&T.until&&remaining()<=0&&S.phase!=="final"){T.until=0;onTimeout()}
  if(T&&T.g==="emoji"&&T.step==="play"&&T.until){const ev=$("#emoval");if(ev){const v=emoNow(T);if(ev.textContent!==String(v)){ev.textContent=v;const p=emoPct(T);$$("#emosteps i").forEach((x,k)=>x.classList.toggle("on",[1,.8,.6,.4,.2][k]<=p+1e-9));SFX.tick()}}}
  if(T&&ring){
    const ms=S.phase==="final"?finalRemaining():remaining(),sec=Math.ceil(ms/1000),dur=(T.dur||30)*1000;
    ring.style.setProperty("--p",T.until||T.left!=null?Math.max(0,ms/dur):0);
    ring.querySelector("b").textContent=T.until||T.left!=null?sec:"";
    ring.classList.toggle("hot",!!T.until&&sec<=5);
    if(T.until&&sec!==lastSec&&sec<=5&&sec>0)SFX.tick();
    lastSec=sec;
    if(!MIRROR&&T.until&&ms<=0){T.until=0;onTimeout()}
  }
  requestAnimationFrame(loop);
}

/* ---------- الإجراءات ---------- */
function openTile(idx){
  const t=S.tiles[idx];if(t.used)return;
  const col=S.cols[t.ci];
  S.teams[S.turn].picks++;
  const tm0=S.teams[S.turn];const player=tm0.members&&tm0.members.length?tm0.members[(tm0.pi++)%tm0.members.length]:null;
  const mode=S.lab?"normal":curRound().t;
  S.T={idx,g:col.g,v:t.v,lv:t.lv,sp:t.sp,team:S.turn,picker:S.turn,mode,step:"intro",data:makeData(col.g,t.lv,col.topic),locked:[],clue:0,count:0,until:0,left:null,res:[],target:null,pickedOpt:null,stealer:null,duel:null,bid:0,bids:null};
  if(t.sp==="kanz")S.T.v=t.v*2;
  S.T.lead0=S.lab?-1:leaderIdx();S.T.player=player;
  if(t.sp)S.T.step="special";else gate(S.T);
  S.phase="tile";SFX.flip();if(t.sp)setTimeout(()=>t.sp==="bomb"?SFX.boom():SFX.magic(),350);
  save();render();
}
/* قبل اللعبة: مبارزة أو مزاد حسب الشوط */
function gate(T){
  if((T.mode==="duel"||T.sp==="duel")&&!T.duel&&T.sp!=="bomb"&&T.sp!=="steal"){
    const others=S.teams.map((x,i)=>i).filter(i=>i!==T.team);
    if(others.length===1){T.duel=[T.team,others[0]];T.step="intro"}else T.step="duelpick";return}
  if(T.mode==="auction"&&!T.auc&&T.sp!=="bomb"&&T.sp!=="steal"){
    /* كل مزاد بيبلّش من فريق غير اللي قبله */
    const n=S.teams.length,st=(S.aucStart||0)%n;S.aucStart=(S.aucStart||0)+1;
    T.auc={start:st,turn:st,high:0,holder:-1,passed:[],log:[]};T.bids=S.teams.map(()=>0);T.step="auction";return}
  T.step="intro";
}
function bidCap(i){return Math.max(100,S.teams[i].score)}
/* المزاد بالدور: كل فريق لازم يزيد عالأعلى أو يبطّل، فما في تعادل أبداً */
function canRaise(i,to){return to<=bidCap(i)}
function aucNext(){
  const T=S.T,A=T.auc,n=S.teams.length;
  const live=S.teams.map((x,i)=>i).filter(i=>!A.passed.includes(i));
  if(A.holder>=0&&live.length===1&&live[0]===A.holder)return closeAuction();
  if(A.holder<0&&!live.length)return closeAuction();
  for(let k=1;k<=n;k++){const j=(A.turn+k)%n;if(!A.passed.includes(j)&&j!==A.holder){A.turn=j;
    /* إذا ما معهم يزيدوا، بيبطّلوا لحالهم */
    if(!canRaise(j,A.high+50)){A.passed.push(j);A.log.push(`${S.teams[j].n} ما معهم كفاية`);return aucNext()}
    return}}
  closeAuction();
}
function aucRaise(step){
  const T=S.T,A=T.auc,i=A.turn,to=step==="all"?bidCap(i):A.high+step;
  if(to<=A.high||!canRaise(i,to))return;
  A.high=to;A.holder=i;T.bids[i]=to;A.log.push(`${S.teams[i].n} رفعوا لـ${to}`);tone(500+to/3,.07,"triangle");aucNext();
}
function aucPass(){const T=S.T,A=T.auc;A.passed.push(A.turn);A.log.push(`${S.teams[A.turn].n} بطّلوا`);tone(260,.08,"sine");aucNext()}
function closeAuction(){
  const T=S.T,A=T.auc;
  if(A&&A.holder>=0){T.team=A.holder;T.bid=A.high}
  else if(!A){const b=T.bids,max=Math.max(...b);if(max>0){T.team=b.indexOf(max);T.bid=max}}
  T.step="intro";SFX.magic();
}
/* مين مسموحلو يكبس */
function canBuzz(T,i,steal){
  if(T.duel&&!T.duel.includes(i))return false;
  if(!steal&&T.mode==="auction"&&T.bid>0&&!T.locked.includes(T.team)&&i!==T.team)return false;
  return true;
}
const players=T=>S.teams.map((x,i)=>i).filter(i=>!T.duel||T.duel.includes(i));
function startGame(){
  const T=S.T;
  if(T.g==="quiz"){T.step="ask";setTimer(DUR.quiz)}
  else if(T.g==="reveal"){T.step="play";T.clue=1;setTimer(DUR.clue)}
  else if(T.g==="chain"){T.step="ready"}
  else if(T.g==="emoji"){T.step="play";setTimer(DUR.emoji)}
  else if(T.g==="closest"){T.step="guess";T.guesses=S.teams.map((x,i)=>players(T).includes(i)?"":"-");setTimer(DUR.closest)}
  else {T.step="secret"}
  save();render();
}
function tileWinner(T){return (T.res||[]).filter(r=>r.pts>0&&r.kind==="play").sort((a,b)=>b.pts-a.pts)[0]}
/* تسوية المربع: المبارزة، المزاد، والنار — كل سطر بيطلع باسمه */
function leaderIdx(){const m=Math.max(...S.teams.map(t=>t.score));const l=S.teams.map((t,i)=>i).filter(i=>S.teams[i].score===m);return l.length===1&&m>0?l[0]:-1}
function settle(T){
  if(S.lab)return;
  const lead0=T.lead0!=null?T.lead0:leaderIdx();
  settle0(T);
  const n=i=>S.teams[i].n,win=tileWinner(T),lead1=leaderIdx();
  if(T.fired!=null){hostSay("fire",n(T.fired));confetti(110,["#FF6B57","#FFB72B","#FFD98A","#fff"]);return}
  if(lead1>=0&&lead1!==lead0&&S.log.length>2){hostSay("lead",n(lead1));confetti(70,[S.teams[lead1].c,"#FFB72B","#fff"]);return}
  if(T.exploded){shakeScreen();hostSay("boom",n(T.holder));return}
  if(T.bid>0){hostSay(win&&win.i===T.team?"bidok":"bidno",n(T.team));return}
  if(T.duel&&win){hostSay("duel",n(win.i));return}
  if(win)hostSay("win",n(win.i),win.pts);else if(T.sp!=="bomb"&&T.sp!=="steal")hostSay("none");
}
function settle0(T){
  let win=tileWinner(T);
  if(T.duel){
    const [a,b]=T.duel;
    if(!win&&T.g==="chain"&&!T.sp){award(b,T.v,"ما كمّلوا السلسلة، الخصم أخدها ⚔️");win=tileWinner(T)}
    if(win&&T.duel.includes(win.i)){const l=win.i===a?b:a;award(l,-half(T.v),"خسروا المبارزة ⚔️","duel")}
  }
  if(T.bid>0){
    if(win&&win.i===T.team)award(T.team,T.bid,"ربحوا الرهان 💰","bid");
    else award(T.team,-T.bid,"خسروا الرهان 💸","bid");
  }
  /* النار: 3 مربعات ورا بعض لنفس الفريق */
  S.teams.forEach((x,i)=>{if(!win||win.i!==i)x.fire=0});
  if(win){const x=S.teams[win.i];x.fire=(x.fire||0)+1;
    if(x.fire>=STREAK_N){award(win.i,STREAK_BONUS,`🔥 ولّعوا! ${STREAK_N} مربعات ورا بعض`,"fire");x.fire=0;x.fires=(x.fires||0)+1;T.fired=win.i;SFX.fanfare()}}
}
function finishTile(){
  const T=S.T,t=S.tiles[T.idx];
  stopTimer();T.step="done";
  settle(T);
  const win=tileWinner(T);
  t.used=true;t.by=win?win.i:-1;if(win)S.teams[win.i].won++;
  save();render();
}
/* ---------- مختبر الألعاب: جرّب أي لعبة لحالها وقيّمها ---------- */
let labLv=LS.get("maydan_lablv",2);
function startLab(g,sp){
  const topic=rnd(Object.keys(QUIZ));
  const names=setup.teams.length>=2?setup.teams:[TEAM_DEF[0].n,TEAM_DEF[1].n];
  const teams=names.map((n,i)=>({n:(n||"").trim()||TEAM_DEF[i].n,c:(setup.colors&&setup.colors[i])||TEAM_DEF[i].c,score:sp?500:0,mirror:MIRROR_ON,frozen:false,picks:0,won:0}));
  S={v:2,lab:{g,sp:sp||null,lv:labLv},phase:"tile",size:"quick",cols:[{g,topic:g==="quiz"?"منوّع":null}],
     tiles:[{ci:0,r:0,v:labLv*100,lv:labLv,used:false,by:-1,sp:sp||null}],teams,turn:0,T:null,F:null,log:[],finalTopic:topic};
  openTile(0);
}
function ratings(){return LS.get("maydan_ratings",[])}
function ratingsText(){
  const r=ratings();if(!r.length)return "";
  return "تقييم ألعاب ميدان:\n"+r.map(x=>`${x.ok?"👍":"👎"} ${GAMES[x.g].n}${x.sp?" + "+SPECIALS[x.sp].n:""} (مستوى ${x.lv})${x.note?": "+x.note:""}`).join("\n");
}
function renderRate(){
  const L=S.lab,G=GAMES[L.g];
  app.innerHTML=`<div class="stage rate-st" style="--gc:${G.c}">${topbar("مختبر الألعاب")}
   <div class="play"><div class="ratex">
     ${ico(L.sp?SPECIALS[L.sp].i:G.i,L.sp?SPECIALS[L.sp].c:G.c)}
     <span class="lbl">جرّبت</span><h2>${G.n}${L.sp?` <small>مع ${SPECIALS[L.sp].n}</small>`:""}</h2>
     <p>شو رأيك؟ كانت حلوة وحماسية ولا بدها شغل؟</p>
     <div class="row2 thumbs"><button class="btn thumb${S.lab.ok===true?" on":""}" data-rate="1">👍 حلوة</button><button class="btn thumb no${S.lab.ok===false?" on":""}" data-rate="0">👎 بدها شغل</button></div>
     <label class="notex" for="labnote">ملاحظة (شو عجبك أو شو بدك يتغيّر)</label>
     <textarea id="labnote" rows="3" placeholder="مثلاً: الوقت قصير، الأسئلة سهلة، بدي عقوبة أقوى…">${esc(S.lab.note||"")}</textarea>
   </div></div>
   ${ctl(`<button class="btn go" data-a="labsave" ${S.lab.ok==null?"disabled":""}>احفظ التقييم</button><div class="row2"><button class="btn" data-a="labagain">جرّبها كمان مرة</button><button class="btn ghost" data-a="labhome">رجوع للمختبر</button></div>`)}
   </div>`;
  bind();
  $$("[data-rate]").forEach(b=>b.onclick=()=>{S.lab.ok=b.dataset.rate==="1";$$("[data-rate]").forEach(x=>x.classList.toggle("on",x===b));const sv=$('[data-a="labsave"]');if(sv)sv.disabled=false;(S.lab.ok?SFX.good:SFX.bad)()});
  $("#labnote").oninput=e=>{S.lab.note=e.target.value};
}
function backToBoard(){
  if(S.lab){S.T=null;S.phase="rate";render();return}
  S.T=null;
  if(S.tiles.every(t=>t.used)){startFinal();return}
  if(S.rounds&&S.tiles.filter(inRound).every(t=>t.used)){S.round++;S.phase="round";nextTurn();save();render();announceRound();return}
  nextTurn();S.phase="board";save();render();
}
function onTimeout(){
  const T=S.T;
  if(S.phase==="final"){S.F.until=0;S.F.step="judge";SFX.bad();save();render();return}
  if(!T)return;
  if(T.g==="quiz"&&T.step==="ask"){SFX.bad();T.timedOut=true;T.step="steal";T.stealer=null;save();render();return}
  if(T.g==="quiz"&&T.step==="steal"){SFX.bad();T.step="reveal";finishTile();return}
  if(T.step==="tbomb"){SFX.boom();award(T.holder,-T.v,"انفجرت القنبلة بإيدهم 💥");T.exploded=true;finishTile();return}
  if(T.g==="emoji"&&T.step==="play"){SFX.bad();T.reveal=true;finishTile();return}
  if(T.g==="closest"&&T.step==="guess"){SFX.bad();save();render();return}
  if(T.g==="reveal"&&T.step==="play"){
    if(T.clue<T.data.clues.length){T.clue++;SFX.flip();setTimer(DUR.clue);save();render()}
    else{T.reveal=true;SFX.bad();finishTile()}
    return}
  if(T.g==="chain"&&T.step==="run"){SFX.bad();T.reveal=true;finishTile();return}
  if(["act","hum","draw"].includes(T.g)&&T.step==="run"){SFX.bad();T.step="steal";T.stealer=null;save();render();return}
  if(["act","hum","draw"].includes(T.g)&&T.step==="stealjudge"){SFX.bad();T.reveal=true;finishTile();return}
}
function buzz(i){
  const T=S.T;if(!T||S.phase!=="tile")return;
  if((T.step==="play"&&!canBuzz(T,i))||(T.step==="steal"&&!canBuzz(T,i,true)))return;
  if(T.g==="emoji"&&T.step==="play"&&!T.locked.includes(i)){T.bv=emoNow(T);pauseTimer();T.step="judge";T.buzzer=i;SFX.buzz();save();render();return}
  if(T.g==="reveal"&&T.step==="play"&&!T.locked.includes(i)){pauseTimer();T.step="judge";T.buzzer=i;SFX.buzz();save();render();return}
  if(T.step==="steal"&&i!==T.team&&T.stealer==null){T.stealer=i;SFX.buzz();
    if(T.g==="quiz"){setTimer(DUR.steal)}else{T.step="stealjudge";setTimer(DUR.steal)}
    save();render();}
}
function revealValue(T){const n=T.data.clues.length;return Math.round(T.v*(n+1-T.clue)/n/10)*10}

/* المربعات الخاصة: اختيار الهدف ومرآة */
function chooseTarget(i){
  const T=S.T;T.target=i;
  if(S.teams[i].mirror&&(T.sp==="bomb"||T.sp==="steal")){T.step="mirror";save();render();return}
  applySpecial(false);
}
function applySpecial(reflect){
  const T=S.T,from=T.team;let to=T.target;
  if(reflect){S.teams[to].mirror=false;T.reflected=true;SFX.magic();[to]=[from]}
  if(T.sp==="bomb"){shakeScreen();award(to,-T.v,reflect?"القنبلة رجعت عليهم 🪞":"انرمت عليهم القنبلة 💣");SFX.boom();if(reflect)award(T.target,0,"استخدموا المرآة");finishTile();return}
  if(T.sp==="steal"){
    if(reflect){award(from,-T.v,"المرآة قلبت السرقة عليهم 🪞");award(T.target,T.v,"رجعت السرقة لإلهم")}
    else{award(to,-T.v,"انسرقوا 🦹");award(from,T.v,"سرقة")}
    SFX.good();finishTile();return}
  if(T.sp==="freeze"){S.teams[to].frozen=true;gate(T);save();render();return}
}

/* ---------- الجولة الأخيرة: الرهان ---------- */
function startFinal(){
  const topic=rnd(Object.keys(QUIZ));const q=QUIZ[topic].filter(x=>x[0]===5);const it=rnd(q);const order=shuffle([0,1,2,3]);
  S.phase="final";S.F={step:"bet",bets:S.teams.map(()=>0),ok:S.teams.map(()=>null),topic,q:it[1],opts:order.map(i=>it[2][i]),a:order.indexOf(it[3]),until:0,dur:DUR.final};
  SFX.fanfare();save();render();
}
function finalRemaining(){const F=S.F;return F&&F.until?Math.max(0,F.until-Date.now()):0}

/* ============================================================
   العرض
   ============================================================ */
function scoreboard(){
  const max=Math.max(...S.teams.map(t=>t.score));
  return `<div class="sb">${S.teams.map((t,i)=>`<div class="sbt${S.phase==="board"&&S.turn===i?" turn":""}${t.frozen?" frozen":""}${t.score===max&&max>0?" lead":""}" style="--tc:${t.c}" data-buzz="${i}">
    <span class="sbn">${crest(i,18)}${esc(t.n)}${t.members&&t.members.length?`<small class="mem">${t.members.map(esc).join("، ")}</small>`:""}</span>
    <span class="sbs"><bdi>${t.score}</bdi></span>${popHTML(i)}
    <span class="sbx">${t.mirror?`<i title="المرآة جاهزة">${ico("mirror","#C9C4FF")}</i>`:""}${t.frozen?`<i title="مجمّد">${ico("snow","#45C3E3")}</i>`:""}${S.rounds&&!S.lab?`<i class="fire" title="النار">${[0,1].map(k=>`<b class="${(t.fire||0)>k?"on":""}">🔥</b>`).join("")}</i>`:""}<kbd>${i+1}</kbd></span>
  </div>`).join("")}</div>`;
}
let shownPop=-1;
function popHTML(i){
  if(!S.pops)return "";
  if(shownPop<0){shownPop=S.popId||0;return ""}
  const p=S.pops.filter(x=>x.i===i&&x.id>shownPop);if(!p.length)return "";
  const sum=p.reduce((a,x)=>a+x.pts,0);
  return `<span class="pop ${sum>0?"up":"dn"}"><b dir="ltr">${sum>0?"+":""}${sum}</b><small>${esc(p[p.length-1].why)}</small></span>`;
}
function ringHTML(){return `<div class="ring" id="ring"><b></b></div>`}

let lastKey="";
function render(){
  render0();
  if(S&&S.pops)shownPop=Math.max(shownPop,S.popId||0);
  const key=S?[S.phase,S.round,S.T&&S.T.idx,S.T&&S.T.step,S.F&&S.F.step].join("|"):"setup";
  if(key!==lastKey){const st=app.firstElementChild;if(st&&st.classList)st.classList.add("enter");lastKey=key}
  countUp();musicUpdate();teamTheme();
}
/* الخلفية كلها بلون الفريق اللي دوره */
function teamTheme(){
  const b=document.body;let i=-1;
  if(S&&S.teams&&!(S.phase==="setup")){
    if(S.phase==="tile"&&S.T)i=S.T.step==="auction"?-1:S.T.team;
    else if(S.phase==="board")i=S.turn;
    else if(S.phase==="end")i=S.teams.map((t,k)=>k).sort((a,c)=>S.teams[c].score-S.teams[a].score)[0];
  }
  if(i>=0&&S.teams[i]){b.classList.add("teamed");b.style.setProperty("--team",S.teams[i].c)}
  else{b.classList.remove("teamed");b.style.removeProperty("--team")}
}
function render0(){
  if(!S||S.phase==="setup"){MIRROR?renderWaiting():renderSetup();return}
  document.body.classList.add("md-full");const top=$(".top");if(top)top.hidden=true;
  if(S.phase==="open")renderOpen();
  else if(S.phase==="board")renderBoard();
  else if(S.phase==="round")renderRound();
  else if(S.phase==="tile")renderTile();
  else if(S.phase==="final")renderFinal();
  else if(S.phase==="end")renderEnd();
  else if(S.phase==="rate")renderRate();
}
function renderWaiting(){app.innerHTML=`<div class="stage wait"><div class="logo-x">${ico("crown","#FFB72B")}<h1>ميدان</h1><p>شاشة العرض جاهزة. ابدؤوا اللعبة من الجهاز التاني.</p></div></div>`}

/* الإعداد */
function renderSetup(){
  document.body.classList.remove("md-full");const top=$(".top");if(top)top.hidden=false;
  const saved=LS.get("maydan_state",null),canResume=saved&&!saved.lab&&saved.phase&&saved.phase!=="end"&&saved.phase!=="setup";
  app.innerHTML=`<section class="setup">
  <header class="hero">
    <span class="kick">${ico("crown","#FFB72B")} نسخة الفرق</span>
    <h1>لوحة <em>الميدان</em></h1>
    <p>لوحة مربعات مقلوبة: كل عمود لعبة مختلفة، وكل صف أصعب. الفريق الأخسر بيختار أول، وبين المربعات في كنز، وقنبلة، وتجميد.</p>
  </header>
  <div class="blockx lab"><h3>${ico("eye","#3CCFAE")} مختبر الألعاب <small>جرّب أي لعبة لحالها وقيّمها</small></h3>
    <div class="lvsel"><span>المستوى:</span>${[1,2,3,4,5].map(l=>`<button class="lv${labLv===l?" on":""}" data-lv="${l}">${l*100}<small>${LVN[l]}</small></button>`).join("")}</div>
    <div class="labgrid">${GAME_ORDER.map(g=>{const r=ratings().filter(x=>x.g===g&&!x.sp);const last=r[r.length-1];
      return `<button class="labbtn" data-lab="${g}" style="--gc:${GAMES[g].c}">${ico(GAMES[g].i,GAMES[g].c)}<b>${GAMES[g].n}</b>${last?`<em>${last.ok?"👍":"👎"}</em>`:""}</button>`}).join("")}</div>
    <p class="labsub">المربعات المخفية (بتنفتح على لعبة عشوائية):</p>
    <div class="labgrid sp">${Object.keys(SPECIALS).filter(k=>MIRROR_ON||k!=="steal").map(k=>{const r=ratings().filter(x=>x.sp===k);const last=r[r.length-1];
      return `<button class="labbtn" data-labsp="${k}" style="--gc:${SPECIALS[k].c}">${ico(SPECIALS[k].i,SPECIALS[k].c)}<b>${SPECIALS[k].n}</b>${last?`<em>${last.ok?"👍":"👎"}</em>`:""}</button>`}).join("")}</div>
    ${ratings().length?`<div class="ratesum"><pre id="rtxt">${esc(ratingsText())}</pre><div class="row2"><button class="btn" id="copyR">انسخ التقييمات وابعتلي ياها</button><button class="btn ghost" id="clrR">امسح التقييمات</button></div></div>`:""}
  </div>
  ${canResume?`<button class="btn resume" id="resume">${ico("swords","#1A1030")} كمّلوا السهرة اللي وقفت <small>${saved.teams.map(t=>esc(t.n)+" "+t.score).join(" · ")}</small></button>`:""}
  <div class="blockx stagex"><h3>المرحلة</h3>
    <div class="sizes stages">${[1,2].map(k=>{const lk=k>stageUnlocked();return `<button class="size stg${(setup.stage||1)===k?" on":""}${lk?" locked":""}" data-stage="${k}" ${lk?"disabled":""}><b>${lk?"🔒":STAGES[k].e} ${STAGES[k].n}</b><span>${STAGES[k].d}</span>${lk?`<small>بتنفتح لما تخلّصوا لوحة كاملة بالمرحلة الأولى للآخر</small>`:""}</button>`}).join("")}</div></div>
  <div class="blockx peoplex"><h3>اللاعبين <small>اكتبوا الأسماء، والتطبيق بيقسّمكن</small></h3>
    <div class="padd"><input id="pIn" maxlength="16" placeholder="اسم اللاعب" autocomplete="off"><button class="btn" id="pAdd">ضيف</button></div>
    <div class="pchips2">${(setup.people||[]).map((p,i)=>`<span>${esc(p)}<button data-prm="${i}" aria-label="شيل">×</button></span>`).join("")||`<em>لسّا ما في أسماء. فيكن تلعبوا بأسماء الفرق بس.</em>`}</div>
    ${(setup.people||[]).length>=2?`<div class="splitrow"><span>كم فريق؟</span>${[2,3,4].map(n=>`<button class="tcnt${setup.teams.length===n?" on":""}" data-tcnt="${n}">${n}</button>`).join("")}<button class="btn go" id="doSplit">🎲 قسّموهم عالفرق</button></div>`:""}</div>
  <div class="blockx"><h3>الفرق</h3>
    <p class="hint" style="margin:0 0 8px">كل فريق بيختار لونه. الشاشة كلها بتتلوّن بلون الفريق اللي دوره.</p>
    <div class="teamsin">${setup.teams.map((n,i)=>`<div class="tcard" style="--tc:${setup.colors[i]}"><label class="tin" style="--tc:${setup.colors[i]}">${crest(i,22)}<input data-t="${i}" value="${esc(n)}" maxlength="16" aria-label="اسم الفريق ${i+1}">${setup.teams.length>2?`<button class="x" data-rm="${i}" aria-label="شيل الفريق">×</button>`:""}</label>
      ${setup.members&&setup.members[i]&&setup.members[i].length?`<div class="tmem">${setup.members[i].map(m=>`<span style="--tc:${setup.colors[i]}"><i>${esc(m.slice(0,1))}</i>${esc(m)}</span>`).join("")}</div>`:""}
      <div class="cpick">${PALETTE.map(p=>{const taken=setup.colors.some((c,k)=>k!==i&&c===p.c);return `<button class="cdot${setup.colors[i]===p.c?" on":""}" style="--cc:${p.c}" data-col="${i}" data-c="${p.c}" ${taken?"disabled":""} aria-label="${p.n}" title="${p.n}"></button>`}).join("")}</div></div>`).join("")}
    ${setup.teams.length<4?`<button class="tin add" id="addT">+ فريق</button>`:""}</div></div>
  <div class="blockx"><h3>${ico("smile","#FFB72B")} فئات حزّر بالإيموجي <small>اختاروها حسب اللي عم يلعبوا معكن</small></h3>
    <div class="emocats">${Object.entries(EMO_CATS).map(([k,c])=>`<button class="ecat${setup.emoCats.includes(k)?" on":""}" data-ecat="${k}">${c.e} ${c.n} <small>${emoPool().filter(x=>x[1]===k).length}</small></button>`).join("")}</div>
    <div class="row2 ecatall"><button class="btn ghost" data-ecatall="1">كلهن</button><button class="btn ghost" data-ecatall="0">شيل الكل</button></div></div>
  <div class="blockx"><h3>نظام السهرة</h3>
    <div class="sizes fmts">${Object.entries(FORMATS).map(([k,f])=>`<button class="size${setup.format===k?" on":""}" data-fmt="${k}"><b>${f.n} <em>${f.tag}</em></b><span>${f.d}</span>${k==="cup"?`<small>${buildRounds(setup.size,"cup").map(r=>ROUND_T[r.t].e+" "+ROUND_T[r.t].n).join(" ← ")} ← 👑 الحسم</small>`:""}</button>`).join("")}</div></div>
  <div class="blockx"><h3>حجم اللوحة</h3>
    <div class="sizes">${Object.entries(SIZES).map(([k,z])=>`<button class="size${setup.size===k?" on":""}" data-size="${k}"><b>${z.n}</b><span>${z.cols} ألعاب × ${z.vals.length} صفوف</span><small>${z.min} · ${z.sp.length} مربعات مخفية</small></button>`).join("")}</div></div>
  <div class="blockx"><h3>الألعاب باللوحة</h3>
    <div class="glist">${GAME_ORDER.map(g=>`<div class="gi" style="--gc:${GAMES[g].c}">${ico(GAMES[g].i,GAMES[g].c)}<b>${GAMES[g].n}</b><span>${GAMES[g].short}</span></div>`).join("")}</div>
    <div class="splist">${Object.entries(SPECIALS).map(([k,s])=>`<div class="spi" style="--gc:${s.c}">${ico(s.i,s.c)}<b>${s.n}</b><span>${s.t}</span></div>`).join("")}
      ${MIRROR_ON?`<div class="spi" style="--gc:#C9C4FF">${ico("mirror","#C9C4FF")}<b>المرآة</b><span>مع كل فريق مرآة وحدة: بترجّع القنبلة أو السرقة على اللي بعتها</span></div>`:""}</div></div>
  <div class="blockx tips"><h3>الكبس</h3><p>كل فريق بيكبس على لونه بالشاشة، أو على رقمه بالكيبورد <kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd> <kbd>4</kbd> (أو أزرار أركيد USB). بدكن تلفزيون؟ وصّلوا اللابتوب، أو افتحوا <a href="#screen" target="_blank" rel="noopener">شاشة عرض تانية</a> بنفس المتصفح.</p></div>
  <button class="btn go" id="start">${ico("swords","#1A1030")} افتحوا اللوحة</button>
  </section>`;
  $$("[data-t]").forEach(el=>el.oninput=()=>{setup.teams[+el.dataset.t]=el.value;LS.set("maydan_setup",setup)});
  $$("[data-rm]").forEach(el=>el.onclick=()=>{const k=+el.dataset.rm;setup.teams.splice(k,1);setup.colors.splice(k,1);setup.members=null;fixColors();LS.set("maydan_setup",setup);renderSetup()});
  $$("[data-stage]").forEach(el=>el.onclick=()=>{setup.stage=+el.dataset.stage;LS.set("maydan_setup",setup);renderSetup()});
  const pin=$("#pIn"),padd=()=>{const v=(pin.value||"").trim();if(!v)return;setup.people=setup.people||[];if(setup.people.includes(v)){toast("الاسم موجود");return}setup.people.push(v);setup.members=null;LS.set("maydan_setup",setup);renderSetup();setTimeout(()=>{const x=$("#pIn");x&&x.focus()},30)};
  if(pin){$("#pAdd").onclick=padd;pin.onkeydown=e=>{if(e.key==="Enter")padd()}}
  $$("[data-prm]").forEach(el=>el.onclick=()=>{setup.people.splice(+el.dataset.prm,1);setup.members=null;LS.set("maydan_setup",setup);renderSetup()});
  $$("[data-tcnt]").forEach(el=>el.onclick=()=>{const n=+el.dataset.tcnt;while(setup.teams.length<n)setup.teams.push(TEAM_DEF[setup.teams.length].n);setup.teams=setup.teams.slice(0,n);setup.members=null;fixColors();LS.set("maydan_setup",setup);renderSetup()});
  const ds=$("#doSplit");if(ds)ds.onclick=()=>{splitPeople();SFX.magic&&SFX.magic();LS.set("maydan_setup",setup);renderSetup()};
  $$("[data-ecat]").forEach(el=>el.onclick=()=>{const k=el.dataset.ecat,a=setup.emoCats;const i=a.indexOf(k);if(i>=0){if(a.length>1)a.splice(i,1);else toast("لازم فئة وحدة عالأقل")}else a.push(k);LS.set("maydan_setup",setup);renderSetup()});
  $$("[data-ecatall]").forEach(el=>el.onclick=()=>{setup.emoCats=el.dataset.ecatall==="1"?Object.keys(EMO_CATS):[Object.keys(EMO_CATS)[0]];LS.set("maydan_setup",setup);renderSetup()});
  $$("[data-col]").forEach(el=>el.onclick=()=>{setup.colors[+el.dataset.col]=el.dataset.c;fixColors();LS.set("maydan_setup",setup);renderSetup()});
  const add=$("#addT");if(add)add.onclick=()=>{setup.teams.push(TEAM_DEF[setup.teams.length].n);setup.members=null;LS.set("maydan_setup",setup);fixColors();LS.set("maydan_setup",setup);renderSetup()};
  $$("[data-size]").forEach(el=>el.onclick=()=>{setup.size=el.dataset.size;LS.set("maydan_setup",setup);renderSetup()});
  $$("[data-fmt]").forEach(el=>el.onclick=()=>{setup.format=el.dataset.fmt;LS.set("maydan_setup",setup);renderSetup()});
  $("#start").onclick=()=>{tone(1,.01);newGame()};
  const r=$("#resume");if(r)r.onclick=()=>{S=saved;render()};
  $$("[data-lv]").forEach(b=>b.onclick=()=>{labLv=+b.dataset.lv;LS.set("maydan_lablv",labLv);renderSetup()});
  $$("[data-lab]").forEach(b=>b.onclick=()=>{tone(1,.01);startLab(b.dataset.lab)});
  $$("[data-labsp]").forEach(b=>b.onclick=()=>{tone(1,.01);startLab(rnd(GAME_ORDER),b.dataset.labsp)});
  const cp=$("#copyR");if(cp)cp.onclick=()=>{const t=ratingsText();const done=()=>{cp.textContent="✓ انتسخت، الصقها بالمحادثة"};
    try{navigator.clipboard.writeText(t).then(done,()=>{selectPre();done()})}catch(e){selectPre();done()}};
  const cl=$("#clrR");if(cl)cl.onclick=()=>{if(cl.dataset.sure){LS.set("maydan_ratings",[]);renderSetup()}else{cl.dataset.sure=1;cl.textContent="متأكد؟ اكبس كمان مرة"}};
}
function selectPre(){const el=$("#rtxt");if(!el)return;const r=document.createRange();r.selectNodeContents(el);const sel=getSelection();sel.removeAllRanges();sel.addRange(r)}

/* افتتاح */
function renderOpen(){
  app.innerHTML=`<div class="stage open">${topbar("")}
   <div class="openx">
     <span class="onair"><i></i>على الهوا</span>
     <h1>لوحة الميدان</h1>
     <div class="vs">${S.teams.map((t,i)=>`<div class="vt" style="--tc:${t.c};--d:${i*.12}s">${crest(i,40)}<b>${esc(t.n)}</b></div>`).join(`<span class="vsx">ضد</span>`)}</div>
     ${S.rounds&&S.rounds.length>1?`<div class="road">${S.rounds.map((x,k)=>`<div style="--rc:${ROUND_T[x.t].c}"><i>${ROUND_T[x.t].e}</i><b>الشوط ${k+1}</b><span>${ROUND_T[x.t].n}</span></div>`).join(`<em>←</em>`)}<em>←</em><div style="--rc:#FFB72B"><i>👑</i><b>الحسم</b><span>الرهان الأخير</span></div></div>`:""}
     <ul class="rules"><li>صح = قيمة المربع · غلط = صفر، ما في خصم</li><li>الفريق الأخسر بيختار المربع الجاي</li><li>🔥 ${STREAK_N} مربعات ورا بعض = +${STREAK_BONUS}</li><li>${SIZES[S.size].sp.length} مربعات مخفية بين المربعات</li><li>📋 «الحسبة» فوق بتوريكن كل نقطة من وين إجت</li></ul>
     ${ctl(`<button class="btn go" data-a="toboard">يلّا نبلّش</button>`)}
   </div>${scoreboard()}</div>`;
  bind();
}
function topbar(title){
  return `<div class="tbar"><div class="tl">${ico("crown","#FFB72B")}<b>ميدان</b>${title?`<span class="sep"></span><span class="tt">${title}</span>`:""}</div>
  <div class="tr">${MIRROR||!S||S.lab?"":`<button class="ib led" data-a="ledger" aria-label="الحسبة">📋 <span>الحسبة</span></button>`}${MIRROR?"":`<button class="ib${MUS.on?"":" off"}" data-a="music" aria-label="الموسيقى" title="الموسيقى">🎵</button><button class="ib" data-a="mute" aria-label="الصوت">${muted?"🔇":"🔊"}</button><button class="ib" data-a="menu" aria-label="القائمة">☰</button>`}</div></div>`;
}
const ctl=h=>MIRROR?"":`<div class="ctl">${h}</div>`;

/* اللوحة */
function roundOfRow(r){const k=(S.rounds||[]).find(x=>x.rows.includes(r));return k?k.t:"normal"}
function roundBar(){
  if(!S.rounds||S.rounds.length<2&&S.format!=="cup"){const left=S.tiles.filter(t=>!t.used).length;return `<div class="rbar"><span class="rchip" style="--rc:#3CCFAE">🎯 صح = القيمة · غلط = صفر</span><span class="rleft">باقي ${left} مربع</span></div>`}
  const r=curRound(),R=ROUND_T[r.t],left=S.tiles.filter(t=>inRound(t)&&!t.used).length;
  return `<div class="rbar"><span class="rsteps">${S.rounds.map((x,k)=>`<i class="${k<S.round?"done":k===S.round?"on":""}" style="--rc:${ROUND_T[x.t].c}">${ROUND_T[x.t].e}</i>`).join("")}<i class="${S.phase==="final"?"on":""}" style="--rc:#FFB72B">👑</i></span>
    <span class="rchip" style="--rc:${R.c}">${R.e} ${R.n}: ${R.short}</span><span class="rleft">باقي ${left} مربع بهالشوط</span></div>`;
}
function renderBoard(){
  const sz=SIZES[S.size],t=S.teams[S.turn];
  app.innerHTML=`<div class="stage board-st" style="--tc:${t.c}">${topbar("اللوحة")}
  ${roundBar()}
  <div class="turnbar"><span class="pulse" style="--tc:${t.c}"></span>دور ${tname(S.turn)} يختاروا مربع${t.members&&t.members.length?` · بيلعب: <b>${esc(t.members[(t.pi||0)%t.members.length])}</b>`:""}</div>
  <div class="board" style="--cols:${S.cols.length};--rows:${sz.vals.length}">
    ${S.cols.map(c=>`<div class="bh" style="--gc:${GAMES[c.g].c}">${ico(GAMES[c.g].i,GAMES[c.g].c)}<b>${GAMES[c.g].n}</b>${c.topic?`<small>${esc(c.topic)}</small>`:""}</div>`).join("")}
    ${S.tiles.map((x,i)=>{const lk=!x.used&&!inRound(x);return `<button class="tile${x.used?" used":""}${lk?" lockd":""}" data-tile="${i}" style="--gc:${GAMES[S.cols[x.ci].g].c};${x.by>=0?`--wc:${S.teams[x.by].c}`:""}" ${x.used||lk||MIRROR?"disabled":""} aria-label="${GAMES[S.cols[x.ci].g].n} ${x.v}">
      ${x.used?(x.by>=0?crest(x.by,26):`<span class="nobody">—</span>`):lk?`<b>${x.v}</b><small>🔒 ${ROUND_T[roundOfRow(x.r)].e}</small>`:`<b>${x.v}</b>`}</button>`}).join("")}
  </div>
  ${scoreboard()}</div>`;
  bind();
}

/* شاشة الشوط: قانون واحد كبير + ترتيب الفرق */
function standings(){
  const order=S.teams.map((t,i)=>i).sort((a,b)=>S.teams[b].score-S.teams[a].score),top=S.teams[order[0]].score;
  return `<ol class="stand">${order.map((i,k)=>`<li style="--tc:${S.teams[i].c}"><span class="pos">${k+1}</span>${crest(i,20)}<b>${esc(S.teams[i].n)}</b><em><bdi>${S.teams[i].score}</bdi></em><small>${k===0?"بالصدارة":`ورا الأول بـ${top-S.teams[i].score}`}</small></li>`).join("")}</ol>`;
}
function renderRound(){
  const r=curRound(),R=ROUND_T[r.t],vals=r.rows.map(k=>SZ(S.size,S.stage).vals[k]);
  app.innerHTML=`<div class="stage round-st" style="--rc:${R.c}">${topbar("")}
   <div class="roundx">
     <span class="onair"><i></i>الشوط ${S.round+1} من ${S.rounds.length}</span>
     <div class="rbig">${R.e}</div><h1>${R.n}</h1>
     <p class="rvals">المربعات: ${vals.join(" · ")}</p>
     <ul class="rlaw">${R.lines.map((l,k)=>`<li style="--d:${k*.12+.2}s"><i>${k+1}</i>${l}</li>`).join("")}</ul>
     <p class="rfire">🔥 بكل الأشواط: ${STREAK_N} مربعات ورا بعض لنفس الفريق = +${STREAK_BONUS} مكافأة</p>
     ${S.round>0||S.teams.some(t=>t.score)?`<h3 class="sth">الترتيب هلّق</h3>${standings()}`:""}
     ${ctl(`<button class="btn go" data-a="toround">يلّا على اللوحة</button>`)}
   </div>${scoreboard()}</div>`;
  bind();
}
function announceRound(){
  if(muted||MIRROR||!window.TG||!TG.say)return;
  const r=curRound(),R=ROUND_T[r.t];
  try{TG.say(`الشوط ${["الأول","التاني","التالت","الرابع"][S.round]||""}. ${R.n}. ${R.lines.join(". ")}`)}catch(e){}
}
/* الحسبة: القانون والسجل بأي لحظة */
function showLedger(){
  const m=document.createElement("div");m.className="menu ledger";
  const r=curRound(),R=ROUND_T[r.t];
  const rows=(S.log||[]).slice().reverse().slice(0,40);
  m.innerHTML=`<div class="mbox wide"><h3>📋 الحسبة</h3>
   <div class="lawbox" style="--rc:${R.c}"><b>${R.e} ${S.rounds&&S.rounds.length>1?R.n:"القانون"}</b><ul>${R.lines.map(l=>`<li>${l}</li>`).join("")}</ul>
   <p>🔥 ${STREAK_N} مربعات ورا بعض = +${STREAK_BONUS} · 💎 الكنز دبل · 💣 القنبلة بتخصم قيمتها · 👑 الرهان الأخير صح بينضاف وغلط بينخصم</p></div>
   ${standings()}
   <h4>آخر الحركات</h4>
   <ul class="led">${rows.length?rows.map(x=>`<li style="--tc:${S.teams[x.i].c}">${crest(x.i,16)}<b>${esc(S.teams[x.i].n)}</b><span>${esc(x.why)}${x.tile?` <small>(مربع ${x.tile})</small>`:""}</span><em class="${x.pts>0?"up":x.pts<0?"dn":""}" dir="ltr">${x.pts>0?"+":""}${x.pts}</em></li>`).join(""):`<li class="none">لسّا ما حدا أخد نقاط</li>`}</ul>
   <button class="btn ghost" data-m="x">تمام</button></div>`;
  document.body.appendChild(m);
  m.onclick=e=>{if(e.target===m||(e.target.dataset&&e.target.dataset.m))m.remove()};
}
/* عقد المربع: قبل ما تبلّش، الكل بيعرف شو بيربح وشو بيخسر */
function contract(T){
  const v=T.v,c=[];
  if(T.g==="reveal")c.push(["ok",`✅ أول تلميح +${v}، وبتنزل مع كل تلميح`]);
  else if(T.g==="closest")c.push(["ok",`🎯 الأقرب +${v}`],["ok",`بالضبط +${v*2}`]);
  else if(T.g==="chain")c.push(["ok",`✅ كمّلوا السلسلة +${v}`]);
  else if(T.g==="emoji")c.push(["ok",`✅ صح: من +${v} وبتنزل 20% كل 6 ثواني`]);
  else c.push(["ok",`✅ صح +${v}`]);
  if(T.g==="quiz")c.push(["st",`🦹 سرقة +${half(v)}`]);
  if(T.g==="reveal"||T.g==="emoji")c.push(["st",T.duel?"🔔 بس الفريقين بيكبسوا":"🔔 أول فريق بيكبس"]);
  c.push(["no","❌ غلط = 0"]);
  if(T.duel)c.push(["du",`⚔️ الخسران بيدفع −${half(v)}`]);
  if(T.bid>0)c.push(["bid",`💰 الرهان ${T.bid}: صح +${T.bid} · غلط −${T.bid}`]);
  const f=S.teams[T.team]&&S.teams[T.team].fire||0;
  if(!S.lab&&f===STREAK_N-1)c.push(["fire",`🔥 ${esc(S.teams[T.team].n)} إذا ربحوا: +${STREAK_BONUS}`]);
  return `<div class="contract">${c.map(([k,t])=>`<span class="cc ${k}">${t}</span>`).join("")}</div>`;
}

/* المربع */
function renderTile(){
  const T=S.T,G=GAMES[T.g],tm=S.teams[T.team];
  const bombHead=T.sp==="bomb";
  const head=bombHead?`<div class="th" style="--gc:#FF4D5E">${ico("bomb","#FF4D5E")}<div><b>قنبلة موقوتة</b><small>${LVN[T.lv]} · الوقت مخفي</small></div><span class="val">${T.v}</span></div>`:`<div class="th" style="--gc:${G.c}">${ico(G.i,G.c)}<div><b>${G.n}</b><small>${T.data&&T.data.topic?esc(T.data.topic)+" · ":T.data&&T.data.cat?esc(T.data.cat)+" · ":""}${LVN[T.lv]} · ${T.duel?`⚔️ ${esc(S.teams[T.duel[0]].n)} ضد ${esc(S.teams[T.duel[1]].n)}`:T.bid>0?`💰 ${esc(tm.n)} راهنوا ${T.bid}`:"للفريق "+esc(tm.n)}</small></div><span class="val${T.sp==="kanz"?" x2":""}">${T.v}${T.sp==="kanz"?" <i>×2</i>":""}</span>${ringHTML()}</div>`;
  let body="",c="";
  if(T.step==="special"){
    const sp=SPECIALS[T.sp];
    body=`<div class="special sp-${T.sp}" style="--gc:${sp.c}"><div class="spbig">${ico(sp.i,sp.c)}</div><h2>${sp.n}</h2><p>${sp.t}</p></div>`;
    if(T.sp==="kanz")c=`<button class="btn go" data-a="intro">حلو! شو اللعبة؟</button>`;
    else if(T.sp==="duel")c=`<button class="btn go" data-a="intro">⚔️ اختاروا خصمكن</button>`;
    else if(T.sp==="bomb")c=`<p class="hint">القنبلة بتبلّش بإيد ${tname(T.team)}. ترتيب التمرير: ${S.teams.map(x=>esc(x.n)).join(" ← ")}</p><button class="btn go bombgo" data-a="tbstart">💣 ولّعوا الفتيل</button>`;
    else c=`<p class="hint">${tname(T.team)} اختاروا الفريق:</p><div class="tpick">${S.teams.map((x,i)=>i===T.team?"":`<button class="tb" style="--tc:${x.c}" data-target="${i}">${crest(i,20)}${esc(x.n)} <small>${x.score}</small>${x.mirror?" 🪞":""}</button>`).join("")}</div>`;
  }
  else if(T.step==="tbomb"){
    const q=T.qq,h=S.teams[T.holder];
    body=`<div class="tbomb" style="--tc:${h.c}"><div class="bombx"><div class="fuse" id="fuse"></div>${ico("bomb","#FF4D5E")}</div>
      <p class="holder">القنبلة بإيد ${tname(T.holder)}</p><p class="lbl">${esc(q.topic)}</p><h2 class="q">${esc(q.q)}</h2>
      <div class="opts">${q.opts.map((o,i)=>`<button class="opt${T.wrongOpt===i?" wrong":""}" data-tbo="${i}" ${MIRROR||T.wrongOpt!=null?"disabled":""}><i>${LET[i]}</i>${esc(o)}</button>`).join("")}</div>
      <p class="hint${T.bombMsg?" bmsg":""}">${T.bombMsg?esc(T.bombMsg):"جواب صح = القنبلة بتروح للفريق الجاي. غلط = بتضل معكن وسؤال جديد"}</p></div>`;
  }
  else if(T.step==="mirror"){
    const v=S.teams[T.target];
    body=`<div class="special" style="--gc:#C9C4FF"><div class="spbig">${ico("mirror","#C9C4FF")}</div><h2>${esc(v.n)} معهم مرآة!</h2><p>بيستخدموها هلّق؟ إذا استخدموها ${T.sp==="bomb"?"القنبلة بترجع على":"السرقة بتنقلب على"} ${esc(tm.n)}. المرآة بتنستعمل مرة وحدة بس.</p></div>`;
    c=`<div class="row2"><button class="btn mir" data-a="mirroryes">🪞 استخدموا المرآة</button><button class="btn" data-a="mirrorno">لا، خلّوها لبعدين</button></div>`;
  }
  else if(T.step==="duelpick"){
    body=`<div class="special duelx" style="--gc:#FF6B57"><div class="spbig">⚔️</div><h2>مبارزة!</h2><p>${tname(T.team)} اختاروا مين بدكن تبارزوا. بس انتو وياهن بتلعبوا هالمربع، والربحان بياخد ${T.v} والخسران بيدفع ${half(T.v)}.</p></div>`;
    c=`<div class="tpick">${S.teams.map((x,i)=>i===T.team?"":`<button class="tb" style="--tc:${x.c}" data-duel="${i}">${crest(i,20)}${esc(x.n)} <small>${x.score}</small></button>`).join("")}</div>`;
  }
  else if(T.step==="auction"){
    const A=T.auc,cur=S.teams[A.turn],cap=bidCap(A.turn);
    body=`<div class="auctx"><div class="spbig">💰</div><h2>مزاد على مربع ${T.v}</h2>
      <p>اللعبة: <b>${G.n}</b>${T.data&&(T.data.topic||T.data.cat)?` · ${esc(T.data.topic||T.data.cat)}`:""}. بالدور: كل فريق يا بيزيد عالأعلى يا بيبطّل. آخر واحد بيضل هو اللي بيلعب: صح = ${T.v} + الرهان، غلط = بيخسر الرهان.</p>
      <div class="auchigh">${A.holder>=0?`أعلى رهان: <b>${A.high}</b> لـ${tname(A.holder)}`:`لسّا ما حدا راهن · بلّشوا ${tname(A.start)}`}</div>
      <div class="bets">${S.teams.map((t,i)=>`<div class="bet${i===A.holder?" top":""}${A.passed.includes(i)?" out":""}${i===A.turn?" now":""}" style="--tc:${t.c}">${crest(i,22)}<b>${esc(t.n)}</b><small>${A.passed.includes(i)?"بطّلوا":i===A.holder?"ماسكين الأعلى":i===A.turn?"دورهم هلّق":"معهم "+t.score}</small><output>${T.bids[i]||"—"}</output></div>`).join("")}</div>
      <div class="aucturn" style="--tc:${cur.c}">دور ${tname(A.turn)} <small>أقصى رهان إلهم ${cap}</small></div></div>`;
    c=MIRROR?"":`<div class="aucbtns">${[50,100,200].map(st=>`<button class="btn" data-araise="${st}" ${canRaise(A.turn,A.high+st)?"":"disabled"}>+${st} <small>(${A.high+st})</small></button>`).join("")}<button class="btn" data-araise="all" ${cap>A.high?"":"disabled"}>كل شي (${cap})</button><button class="btn ghost" data-apass="1">بطّلنا ✋</button></div>`;
  }
  else if(T.step==="intro"){
    body=`<div class="intro" style="--gc:${G.c}"><div class="ibig">${ico(G.i,G.c)}</div><h2>${G.n}</h2>${T.player?`<p class="whoplays">🎤 اللي بيقود فريقه هالمربع: <b>${esc(T.player)}</b></p>`:""}${contract(T)}<ol>${G.how.map(h=>`<li>${h}</li>`).join("")}</ol>${T.sp==="freeze"?`<p class="note">❄️ ${esc(S.teams[T.target].n)} مجمّدين وبيضيع دورهم الجاي.</p>`:""}</div>`;
    c=`<button class="btn go" data-a="start">ابدؤوا ${ico("swords","#1A1030")}</button>`;
  }
  else if(T.step==="done"){body=doneHTML(T);c=`<button class="btn go" data-a="back">رجوع للوحة</button>`}
  else ({quiz:quizView,reveal:revealView,chain:chainView,emoji:emojiView,closest:closestView,act:secretView,hum:secretView,draw:secretView})[T.g](T,o=>{body=o.body;c=o.c});
  app.innerHTML=`<div class="stage tile-st" style="--gc:${G.c};--tc:${tm.c}">${topbar(G.n)}${head}<div class="play">${body}</div>${ctl(c)}${scoreboard()}</div>`;
  bind();
  if(T.g==="draw"&&T.step==="run"&&!MIRROR)initCanvas();
}
function doneHTML(T){
  const res=(T.res||[]).filter(r=>r.pts!==0);
  let ans="";
  if(T.g==="quiz")ans=`${LET[T.data.a]}) ${esc(T.data.opts[T.data.a])}`;
  else if(T.g==="reveal"||T.g==="emoji")ans=esc(T.data.ans)+(T.g==="emoji"?` <small dir="ltr">${T.data.emo}</small>`:"");
  else if(T.g==="closest")ans=`${T.data.ans.toLocaleString("en")} <small>${esc(T.data.unit)}</small>`;
  else if(T.g==="chain")ans=`${T.count} من ${T.data.target}`;
  else if(T.data.word)ans=esc(T.data.word)+(T.data.sub?` <small>(${esc(T.data.sub)})</small>`:"");
  const isSp=T.sp==="steal"||(T.sp==="bomb"&&T.exploded);
  const gl=T.g==="closest"&&T.guesses&&!isSp?`<ul class="glist2">${S.teams.map((t,i)=>{if(!players(T).includes(i))return "";const g=toNum(T.guesses[i]),df=Math.abs(g-T.data.ans);return `<li style="--tc:${t.c}">${crest(i,16)}<b>${esc(t.n)}</b><span>${isNaN(g)?"—":g.toLocaleString("en")}</span><em>${isNaN(g)?"":df===0?"بالضبط!":"فرق "+df.toLocaleString("en")}</em></li>`}).join("")}</ul>`:"";
  return `<div class="done">${isSp?"":`<span class="lbl">${T.g==="chain"?"الحصيلة":"الجواب"}</span><h2>${ans}</h2>`}
    ${gl}${T.exploded?`<p class="note boom">💥 بوووم! انفجرت بإيد ${esc(S.teams[T.holder].n)}</p>`:""}
    ${T.reflected?`<p class="note">🪞 المرآة قلبت الطاولة!</p>`:""}
    ${T.fired!=null?`<p class="note firex">🔥 ${esc(S.teams[T.fired].n)} ولّعوا! ${STREAK_N} مربعات ورا بعض</p>`:""}
    <ul class="deltas">${res.length?res.map(r=>`<li style="--tc:${S.teams[r.i].c}">${crest(r.i,18)}<b>${esc(S.teams[r.i].n)}</b><span>${esc(r.why)}</span><em class="${r.pts>0?"up":"dn"}"><bdi dir="ltr">${r.pts>0?"+":""}${r.pts}</bdi></em></li>`).join(""):`<li class="none">ما حدا أخد نقاط من هالمربع</li>`}</ul></div>`;
}
const LET=["أ","ب","ج","د"];
function quizView(T,out){
  const d=T.data,showAns=T.step==="steal"&&T.stealer!=null&&T.pickedOpt2!=null;
  const opt=(i)=>{let cls="opt";if(T.pickedOpt===i)cls+=" wrong";if(T.pickedOpt2===i)cls+=i===d.a?" right":" wrong";return `<button class="${cls}" data-opt="${i}" ${T.pickedOpt===i||MIRROR?"disabled":""}><i>${LET[i]}</i>${esc(d.opts[i])}</button>`};
  let hint="";
  if(T.step==="ask")hint=`${tname(T.team)} جاوبوا: المقدّم بيكبس الخيار اللي قالوه`;
  else if(T.step==="steal")hint=T.stealer==null?`<span class="steal">🦹 سرقة!</span> أول فريق بيكبس على لونه بيجاوب`:`${tname(T.stealer)} عم يسرقوا: شو جوابكن؟`;
  out({body:`<h2 class="q">${esc(d.q)}</h2><div class="opts">${[0,1,2,3].map(opt).join("")}</div><p class="hint">${hint}</p>`,
       c:T.step==="steal"&&T.stealer==null?`${buzzRow(T,[T.team])}<button class="btn ghost" data-a="nosteal">ما حدا بيسرق</button>`:""});
}
function revealView(T,out){
  const d=T.data,val=revealValue(T);
  const clues=d.clues.map((x,i)=>`<li class="${i<T.clue?"on":""}" style="--d:${i}"><i>${i+1}</i><span>${i<T.clue?esc(x):"؟؟؟"}</span>${i<T.clue?"":`<em>${Math.round(T.v*(d.clues.length-i)/d.clues.length/10)*10}</em>`}</li>`).join("");
  let hint,c;
  if(T.step==="play"){hint=`مين عرفها؟ اكبسوا هلّق والجواب بـ<b>${val}</b> نقطة`;c=buzzRow(T,T.locked)+`<button class="btn ghost" data-a="nextclue">التلميح الجاي ←</button>`}
  else{hint=`${tname(T.buzzer)} كبسوا! شو الجواب؟`;c=`<div class="peek" data-hold><span>المقدّم: اضغط مطوّل لتشوف الجواب</span><b>${esc(d.ans)}</b></div><div class="row2"><button class="btn ok" data-a="right">✓ صح (+${val})</button><button class="btn no" data-a="wrong">✗ غلط</button></div>`}
  out({body:`<p class="lbl revcat"><span>الفئة</span><b>${esc(d.cat||"")}</b></p><ol class="clues">${clues}</ol><p class="hint">${hint}</p>${T.locked.length?`<p class="locked">مقفول عليهم: ${T.locked.map(i=>esc(S.teams[i].n)).join("، ")}</p>`:""}`,c});
}
function chainView(T,out){
  const d=T.data;
  const dots=Array.from({length:d.target},(_,i)=>`<i class="${i<T.count?"on":""}"></i>`).join("");
  let c="";
  if(T.step==="ready")c=`<button class="btn go" data-a="chaingo">ابدأ الـ${DUR.chain} ثانية 🔥</button>`;
  else c=`<button class="btn plus" data-a="plus">+1 ✓</button><button class="btn ghost" data-a="minus">تراجع</button>`;
  out({body:`<p class="lbl">${tname(T.team)}: بالدور، كل واحد جواب</p><h2 class="q big">${esc(d.topic)}</h2><div class="chain"><div class="dots">${dots}</div><div class="cnt"><b>${T.count}</b><span>من ${d.target}</span></div></div><p class="hint">ممنوع التكرار، وممنوع حدا يقول جوابين ورا بعض</p>`,c});
}
function secretView(T,out){
  const G=GAMES[T.g],d=T.data;
  const verb=T.g==="act"?"مثّل":T.g==="hum"?"دندن":"ارسم";
  if(T.step==="secret"){
    out({body:`<div class="secret"><p class="lbl">${tname(T.team)}: مين رح ${T.g==="act"?"يمثّل":T.g==="hum"?"يدندن":"يرسم"}؟ يجي لعند الجهاز لحاله</p>
      ${MIRROR?`<div class="hidden-card">🤫 الكلمة سرّية</div>`:`<div class="peek big" data-hold><span>اضغط مطوّل لتشوف ${T.g==="hum"?"الأغنية":"الكلمة"} (لا تخلّي حدا يشوف)</span><b>${esc(d.word)}${d.sub?`<small>${esc(d.sub)}</small>`:""}</b></div>`}</div>`,
      c:`<button class="btn go" data-a="secretgo">جاهز، ابدأ الوقت ⏱</button>`});return}
  if(T.step==="run"){
    out({body:T.g==="draw"?(MIRROR?`<div class="hidden-card">✏️ الرسم عالجهاز الأساسي</div>`:`<div class="canvas-wrap"><canvas id="cv"></canvas><div class="pens">${["#F5F3FF","#FFB72B","#FF6B57","#3CCFAE","#6F8DF0"].map((p,i)=>`<button class="pen${i?"":" on"}" data-pen="${p}" style="background:${p}" aria-label="لون"></button>`).join("")}<button class="pen clear" data-a="clear" aria-label="امسح">🧽</button></div></div>`)
      :`<div class="perform"><div class="pbig">${ico(G.i,G.c)}</div><h2>${verb} لفريقك!</h2><p>${T.g==="act"?"بلا حكي، بلا أصوات، بلا إشارات للحروف":"«ممم» بس، بلا ولا كلمة"}</p></div>`,
      c:`<button class="btn ok" data-a="gotit">✓ حزروها! (+${T.v})</button>`});return}
  if(T.step==="steal"){
    out({body:`<div class="perform"><h2><span class="steal">🦹 فرصة سرقة!</span></h2><p>${tname(T.team)} ما لحقوا. أول فريق تاني بيكبس عنده جواب واحد بـ<b>${Math.round(T.v/2)}</b> نقطة.</p></div>`,
      c:buzzRow(T,[T.team])+`<button class="btn ghost" data-a="nosteal">ما حدا بيسرق</button>`});return}
  if(T.step==="stealjudge"){
    out({body:`<div class="perform"><h2>${tname(T.stealer)} شو جوابكن؟</h2></div>`,
      c:`<div class="peek" data-hold><span>المقدّم: اضغط مطوّل لتشوف الجواب</span><b>${esc(d.word)}</b></div><div class="row2"><button class="btn ok" data-a="stealok">✓ صح (+${Math.round(T.v/2)})</button><button class="btn no" data-a="stealno">✗ غلط</button></div>`});return}
}
function emojiView(T,out){
  const d=T.data;let hint,c;
  if(T.step==="play"){hint=`مين عرفها؟ اكبسوا هلّق: الجواب الصح بـ<b id="emoval">${emoNow(T)}</b> نقطة <small>(بتنزل كل 6 ثواني)</small>`;c=buzzRow(T,T.locked)+`<button class="btn ghost" data-a="nosteal">ما حدا عرفها، اكشفوا</button>`}
  else{const bv=T.bv||T.v;hint=`${tname(T.buzzer)} كبسوا على ${bv}! شو الجواب؟`;c=`<div class="peek" data-hold><span>المقدّم: اضغط مطوّل لتشوف الجواب</span><b>${esc(d.ans)}</b></div><div class="row2"><button class="btn ok" data-a="eok">✓ صح (+${bv})</button><button class="btn no" data-a="eno">✗ غلط</button></div>`}
  const segs=emoSegs(d.emo),pct=emoPct(T);
  out({body:`<p class="lbl revcat"><span>الفئة</span><b>${esc(d.cat)}</b></p><p class="emodir">اقروها من اليمين لليسار ←</p><div class="emo emortl" dir="rtl">${segs.map((x,i)=>`${i?`<em class="emoar">←</em>`:""}<span style="--d:${i*.15}s"><i class="emon">${i+1}</i>${x}</span>`).join("")}</div>
    ${T.step==="play"?`<div class="emosteps" id="emosteps">${[1,.8,.6,.4,.2].map(k=>`<i class="${k<=pct+1e-9?"on":""}">${Math.round(T.v*k/10)*10}</i>`).join("")}</div>`:""}<p class="hint">${hint}</p>${T.locked.length?`<p class="locked">مقفول عليهم: ${T.locked.map(i=>esc(S.teams[i].n)).join("، ")}</p>`:""}`,c});
}
function emoSegs(t){try{if(window.Intl&&Intl.Segmenter)return [...new Intl.Segmenter().segment(t)].map(x=>x.segment)}catch(e){}return [t]}
function closestView(T,out){
  const d=T.data;
  const filled=guessesReady(T),pl=players(T);
  out({body:`<p class="lbl">كل فريق يكتب تخمينه على ورقة</p><h2 class="q">${esc(d.q)}</h2>
    <div class="guesses">${S.teams.map((t,i)=>!pl.includes(i)?"":`<label class="gs" style="--tc:${t.c}">${crest(i,20)}<b>${esc(t.n)}</b>${MIRROR?`<span>✍️</span>`:`<input id="g${i}" data-g="${i}" inputmode="decimal" placeholder="التخمين" value="${esc(T.guesses[i])}">`}</label>`).join("")}</div>
    <p class="hint">${d.unit?`الجواب بـ«${esc(d.unit)}» · `:""}الأقرب بياخد ${T.v}، والجواب بالضبط بياخد ${T.v*2}</p>`,
    c:`<button class="btn go" data-a="closest" ${filled?"":"disabled"}>اكشف الجواب</button>`});
}
const guessesReady=T=>players(T).every(i=>String(T.guesses[i]).trim()!==""&&!isNaN(toNum(T.guesses[i])));
const toNum=v=>parseFloat(String(v).replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/[٬,\s]/g,"").replace("٫","."));
function quickQ(){
  const ks=Object.keys(QUIZ),topic=rnd(ks),pool=QUIZ[topic].filter(x=>x[0]<=((S&&S.stage)===2?4:3)),q=rnd(pool),order=shuffle([0,1,2,3]);
  return{topic,q:q[1],opts:order.map(i=>q[2][i]),a:order.indexOf(q[3])};
}
function buzzRow(T,locked){
  return `<div class="buzzrow">${S.teams.map((x,i)=>locked.includes(i)||!canBuzz(T,i,T.step==="steal")?"":`<button class="bz" style="--tc:${x.c}" data-bz="${i}">${crest(i,22)}<b>${esc(x.n)}</b><kbd>${i+1}</kbd></button>`).join("")}</div>`;
}

/* الجولة الأخيرة */
function renderFinal(){
  const F=S.F;let body="",c="";
  if(F.step==="bet"){
    body=`<div class="finalx"><span class="onair"><i></i>الجولة الأخيرة</span><h1>الرهان الأخير</h1><p>كل فريق بيراهن على قد ما بدو من نقاطه على سؤال واحد صعب من <b>${esc(F.topic)}</b>. صح = بتنضاف. غلط = بتنخصم.</p>
     <div class="bets">${S.teams.map((t,i)=>`<div class="bet" style="--tc:${t.c}">${crest(i,22)}<b>${esc(t.n)}</b><small>معهم ${t.score}</small>
       <div class="adj">${MIRROR?"":`<button data-bet="${i}" data-d="-100">−</button>`}<output>${F.bets[i]}</output>${MIRROR?"":`<button data-bet="${i}" data-d="100">+</button><button class="all" data-bet="${i}" data-d="all">كل شي</button>`}</div></div>`).join("")}</div></div>`;
    c=`<button class="btn go" data-a="finalq">اقفلوا الرهانات واعرضوا السؤال</button>`;
  } else if(F.step==="q"||F.step==="judge"){
    const judging=F.step==="judge";
    body=`<div class="finalx"><p class="lbl">${esc(F.topic)} · كل فريق يكتب جوابه على ورقة</p><h2 class="q">${esc(F.q)}</h2>
      <div class="opts">${F.opts.map((o,i)=>`<div class="opt${judging&&i===F.a?" right":""}"><i>${LET[i]}</i>${esc(o)}</div>`).join("")}</div>
      ${judging?`<div class="bets">${S.teams.map((t,i)=>`<div class="bet j" style="--tc:${t.c}">${crest(i,22)}<b>${esc(t.n)}</b><small>رهان ${F.bets[i]}</small>${MIRROR?(F.ok[i]==null?"":F.ok[i]?"✓":"✗"):`<div class="row2"><button class="mini ok${F.ok[i]===true?" on":""}" data-fok="${i}">✓</button><button class="mini no${F.ok[i]===false?" on":""}" data-fno="${i}">✗</button></div>`}</div>`).join("")}</div>`:""}</div>`;
    c=judging?`<button class="btn go" data-a="finalend" ${F.ok.some(x=>x==null)?"disabled":""}>توّجوا البطل 👑</button>`:`<button class="btn ghost" data-a="finalreveal">اكشف الجواب</button>`;
  }
  app.innerHTML=`<div class="stage final-st">${topbar("الرهان الأخير")}${F.step!=="bet"?`<div class="th" style="--gc:#FFB72B">${ico("dice","#FFB72B")}<div><b>الرهان الأخير</b><small>30 ثانية للكتابة</small></div>${ringHTML()}</div>`:""}<div class="play">${body}</div>${ctl(c)}${scoreboard()}</div>`;
  bind();
}
function renderEnd(){
  const order=S.teams.map((t,i)=>i).sort((a,b)=>S.teams[b].score-S.teams[a].score);
  const w=order[0],W=S.teams[w];
  const stealer=S.teams.map((t,i)=>({i,s:S.log.filter(l=>l.i===i&&/سرقة|رجعت/.test(l.why)&&l.pts>0).length})).sort((a,b)=>b.s-a.s)[0];
  const victim=S.teams.map((t,i)=>({i,s:S.log.filter(l=>l.i===i&&l.pts<0).reduce((a,l)=>a+l.pts,0)})).sort((a,b)=>a.s-b.s)[0];
  const tiles=S.teams.map((t,i)=>({i,s:t.won})).sort((a,b)=>b.s-a.s)[0];
  app.innerHTML=`<div class="stage end-st" style="--tc:${W.c}">${topbar("النهاية")}
   <div class="endx"><div class="trophy">${ico("trophy","#FFB72B")}</div><span class="lbl">بطل الميدان</span><h1 style="color:${W.c}">${crest(w,46)} ${esc(W.n)}</h1><p><bdi>${W.score}</bdi> نقطة</p>
   ${S.unlocked?`<div class="unlockx">🔓 <b>انفتحت المرحلة التانية!</b><span>أسئلة أشمل وأصعب لحد «جحيم»، والقيم دبل. اختاروها من الإعداد.</span></div>`:""}
   ${W.members&&W.members.length?`<p class="champm">${W.members.map(esc).join(" · ")}</p>`:""}
   <div class="awards">
     <div><b>👑 ملوك اللوحة</b><span>${esc(S.teams[tiles.i].n)}: ${tiles.s} مربعات</span></div>
     ${(()=>{const f=S.teams.map((t,i)=>({i,s:t.fires||0})).sort((a,b)=>b.s-a.s)[0];return f.s?`<div><b>🔥 أكتر فريق ولّع</b><span>${esc(S.teams[f.i].n)}: ${f.s} مرات</span></div>`:""})()}
     ${stealer.s?`<div><b>🦹 أكبر حرامية</b><span>${esc(S.teams[stealer.i].n)}</span></div>`:""}
     ${victim.s<0?`<div><b>💣 أكتر فريق انضرب</b><span>${esc(S.teams[victim.i].n)}: <bdi dir="ltr">${victim.s}</bdi></span></div>`:""}
   </div>
   <ol class="final-order">${order.map((i,k)=>`<li style="--tc:${S.teams[i].c}"><span>${k+1}</span>${crest(i,18)}<b>${esc(S.teams[i].n)}</b><em><bdi>${S.teams[i].score}</bdi></em></li>`).join("")}</ol>
   ${ctl(`<button class="btn story" data-a="story">📸 صورة السهرة للستوري</button><div class="row2"><button class="btn go" data-a="again">لوحة جديدة بنفس الفرق</button><button class="btn" data-a="home">الإعداد</button></div>`)}</div></div>`;
  bind();
}

/* ---------- ربط الأزرار ---------- */
function bind(){
  if(MIRROR)return;
  $$("[data-a]").forEach(b=>b.onclick=()=>act(b.dataset.a,b));
  $$("[data-tile]").forEach(b=>b.onclick=()=>{if(document.querySelector(".tile.flip"))return;b.classList.add("flip");SFX.flip();setTimeout(()=>openTile(+b.dataset.tile),560)});
  $$("[data-target]").forEach(b=>b.onclick=()=>chooseTarget(+b.dataset.target));
  $$("[data-duel]").forEach(b=>b.onclick=()=>{const T=S.T;T.duel=[T.team,+b.dataset.duel];T.step="intro";SFX.buzz();save();render()});
  $$("[data-araise]").forEach(b=>b.onclick=()=>{const v=b.dataset.araise;aucRaise(v==="all"?"all":+v);save();render()});
  $$("[data-apass]").forEach(b=>b.onclick=()=>{aucPass();save();render()});
  $$("[data-bid]").forEach(b=>b.onclick=()=>{const T=S.T,i=+b.dataset.bid,cap=bidCap(i);T.bids[i]=b.dataset.d==="all"?cap:Math.max(0,Math.min(cap,T.bids[i]+ +b.dataset.d));tone(500+T.bids[i]/2,.06,"triangle");save();render()});
  $$("[data-bz]").forEach(b=>b.onclick=()=>buzz(+b.dataset.bz));
  $$(".sbt").forEach(b=>b.onclick=()=>buzz(+b.dataset.buzz));
  $$("[data-opt]").forEach(b=>b.onclick=()=>answerOpt(+b.dataset.opt));
  $$("[data-tbo]").forEach(b=>b.onclick=()=>{const T=S.T,i=+b.dataset.tbo;
    if(T.wrongOpt!=null)return;
    if(i===T.qq.a){SFX.good();T.passes=(T.passes||0)+1;const from=T.holder;T.holder=(T.holder+1)%S.teams.length;T.wrongOpt=null;T.qq=quickQ();T.bombMsg=`✓ صح! القنبلة راحت من ${S.teams[from].n} لعند ${S.teams[T.holder].n}`}
    else{SFX.bad();T.wrongOpt=i;T.bombMsg="✗ غلط! القنبلة لسّا بإيدكن 💣 سؤال جديد…";
      setTimeout(()=>{if(S.T===T&&T.step==="tbomb"){T.wrongOpt=null;T.qq=quickQ();save();render()}},1000)}
    save();render()});
  $$("[data-g]").forEach(el=>el.oninput=()=>{S.T.guesses[+el.dataset.g]=el.value;const btn=$('[data-a="closest"]');if(btn)btn.disabled=!guessesReady(S.T)});
  $$("[data-bet]").forEach(b=>b.onclick=()=>{const i=+b.dataset.bet,F=S.F,max=Math.max(0,S.teams[i].score);F.bets[i]=b.dataset.d==="all"?max:Math.max(0,Math.min(max,F.bets[i]+ +b.dataset.d));save();render()});
  $$("[data-fok]").forEach(b=>b.onclick=()=>{S.F.ok[+b.dataset.fok]=true;save();render()});
  $$("[data-fno]").forEach(b=>b.onclick=()=>{S.F.ok[+b.dataset.fno]=false;save();render()});
  $$("[data-hold]").forEach(el=>{
    const on=e=>{e.preventDefault();el.classList.add("show")},off=()=>el.classList.remove("show");
    el.addEventListener("pointerdown",on);["pointerup","pointerleave","pointercancel"].forEach(ev=>el.addEventListener(ev,off));
  });
}
function answerOpt(i){
  const T=S.T;if(!T||T.g!=="quiz")return;
  if(T.step==="ask"){
    stopTimer();
    if(i===T.data.a){SFX.good();award(T.team,T.v,"جاوبوا صح");T.pickedOpt2=i;finishTile()}
    else{SFX.bad();T.pickedOpt=i;T.step="steal";T.stealer=null;save();render()}
  } else if(T.step==="steal"&&T.stealer!=null&&i!==T.pickedOpt){
    stopTimer();T.pickedOpt2=i;
    if(i===T.data.a){SFX.good();award(T.stealer,half(T.v),"سرقوا السؤال 🦹")}else{SFX.bad()}
    finishTile();
  }
}
function act(a){
  const T=S.T;
  switch(a){
    case "toboard":nextTurn();if(S.rounds){S.phase="round";save();render();announceRound();return}S.phase="board";break;
    case "intro":gate(T);break;
    case "closeauction":closeAuction();break;
    case "toround":S.phase="board";break;
    case "ledger":showLedger();return;
    case "start":startGame();return;
    case "back":backToBoard();return;
    case "mirroryes":applySpecial(true);return;
    case "mirrorno":applySpecial(false);return;
    case "nosteal":T.reveal=true;finishTile();return;
    case "nextclue":if(T.clue<T.data.clues.length){T.clue++;SFX.flip();setTimer(DUR.clue)}else{finishTile();return}break;
    case "right":{const v=revealValue(T);SFX.good();award(T.buzzer,v,`عرفوها من التلميح ${T.clue}`);finishTile();return}
    case "wrong":SFX.bad();T.locked.push(T.buzzer);T.buzzer=null;T.step="play";
      if(S.teams.every((x,k)=>T.locked.includes(k)||!canBuzz(T,k))){T.reveal=true;finishTile();return}
      if(T.clue<T.data.clues.length){T.clue++;setTimer(DUR.clue)}else resumeTimer();break;
    case "tbstart":T.step="tbomb";T.holder=T.team;T.qq=quickQ();setTimer(25+Math.floor(Math.random()*26));T.dur=0;SFX.boom();break;
    case "eok":SFX.good();award(T.buzzer,T.bv||T.v,`عرفوها بالإيموجي (${Math.round((T.bv||T.v)/T.v*100)}%)`);finishTile();return;
    case "eno":SFX.bad();T.locked.push(T.buzzer);T.buzzer=null;T.step="play";if(S.teams.every((x,k)=>T.locked.includes(k)||!canBuzz(T,k))){T.reveal=true;finishTile();return}resumeTimer();break;
    case "closest":{stopTimer();const pl=players(T);const ds=T.guesses.map((g,i)=>pl.includes(i)?Math.abs(toNum(g)-T.data.ans):Infinity);const m=Math.min(...ds);
      ds.forEach((d,i)=>{if(d===m)award(i,d===0?T.v*2:T.v,d===0?"جابوها بالضبط! 🎯":"الأقرب")});SFX.good();finishTile();return}
    case "chaingo":T.step="run";setTimer(DUR.chain);break;
    case "plus":if(T.step!=="run")return;T.count++;tone(600+T.count*80,.1,"triangle");
      if(T.count>=T.data.target){SFX.good();award(T.team,T.v,"كمّلوا السلسلة 🔥");finishTile();return}break;
    case "minus":T.count=Math.max(0,T.count-1);break;
    case "secretgo":T.step="run";setTimer(DUR[T.g]);break;
    case "gotit":{SFX.good();const left=Math.ceil(remaining()/1000);award(T.team,T.v,`حزروها وباقي ${left} ثانية`);finishTile();return}
    case "stealok":SFX.good();award(T.stealer,half(T.v),"سرقوها 🦹");finishTile();return;
    case "stealno":SFX.bad();T.reveal=true;finishTile();return;
    case "clear":{const cv=$("#cv");if(cv)cv.getContext("2d").clearRect(0,0,cv.width,cv.height);return}
    case "finalq":S.F.step="q";S.F.until=Date.now()+DUR.final*1000;break;
    case "finalreveal":S.F.until=0;S.F.step="judge";break;
    case "finalend":S.teams.forEach((t,i)=>{const b=S.F.bets[i];t.score+=S.F.ok[i]?b:-b;S.log.push({i,pts:S.F.ok[i]?b:-b,why:"الرهان الأخير",kind:"final",tile:null})});S.phase="end";SFX.fanfare();
      if(!S.lab&&(S.stage||1)>=stageUnlocked()&&stageUnlocked()<2){LS.set("maydan_unlock",2);S.unlocked=2}
      {const w=S.teams.map((t,i)=>i).sort((a,b)=>S.teams[b].score-S.teams[a].score)[0];setTimeout(()=>{confetti(160,[S.teams[w].c,"#FFB72B","#fff","#FF6B57"]);hostSay("champ",S.teams[w].n)},300)}break;
    case "again":setup.teams=S.teams.map(t=>t.n);newGame();return;
    case "labsave":{const L=S.lab;const n=$("#labnote");if(n)L.note=n.value;const r=ratings();r.push({g:L.g,sp:L.sp,lv:L.lv,ok:L.ok,note:(L.note||"").trim(),t:Date.now()});LS.set("maydan_ratings",r);S=null;document.body.classList.remove("md-full");renderSetup();window.scrollTo(0,0);return}
    case "labagain":{const L=S.lab;startLab(L.g,L.sp);return}
    case "labhome":S=null;document.body.classList.remove("md-full");renderSetup();window.scrollTo(0,0);return;
    case "home":S=null;LS.set("maydan_state",null);document.body.classList.remove("md-full");renderSetup();return;
    case "mute":muted=!muted;LS.set("maydan_mute",muted);if(muted&&window.speechSynthesis)speechSynthesis.cancel();break;
    case "music":MUS.on=!MUS.on;LS.set("maydan_music",MUS.on);break;
    case "story":showStory();return;
    case "menu":if(confirmMenu())return;break;
  }
  save();render();
}
function confirmMenu(){
  const m=document.createElement("div");m.className="menu";
  m.innerHTML=`<div class="mbox"><h3>القائمة</h3><button class="btn" data-m="skip" ${S.phase==="tile"?"":"disabled"}>سكّر هالمربع بلا نقاط</button><button class="btn" data-m="final" ${S.phase==="board"?"":"disabled"}>روحوا عالرهان الأخير هلّق</button><button class="btn" data-m="setup">رجوع للإعداد (السهرة بتنحفظ)</button><button class="btn ghost" data-m="x">إغلاق</button></div>`;
  document.body.appendChild(m);
  m.onclick=e=>{const k=e.target.dataset&&e.target.dataset.m;if(!k&&e.target!==m)return;m.remove();
    if(k==="skip"&&S.T){finishTile()}
    else if(k==="final"){S.tiles.forEach(t=>t.used=true);startFinal()}
    else if(k==="setup"){save();S=null;renderSetup()}};
  return true;
}


/* ============================================================
   لقطة السهرة: صورة ستوري 1080×1920 للمشاركة
   ============================================================ */
function storyFacts(){
  const order=S.teams.map((t,i)=>i).sort((a,b)=>S.teams[b].score-S.teams[a].score);
  const facts=[];
  const big=(S.log||[]).filter(l=>l.pts>0).sort((a,b)=>b.pts-a.pts)[0];
  if(big)facts.push(["⚡","أقوى لحظة",`${S.teams[big.i].n} ${big.why.replace(/[🦹💰🔥🎯⚔️🪞💣💸💥]/gu,"").replace(/!/g,"").trim()} (${big.pts} نقطة)`]);
  const tiles=S.teams.map((t,i)=>({i,s:t.won||0})).sort((a,b)=>b.s-a.s)[0];
  if(tiles.s)facts.push(["👑","ملوك اللوحة",`${S.teams[tiles.i].n}: ${tiles.s} مربعات`]);
  const st=S.teams.map((t,i)=>({i,s:S.log.filter(l=>l.i===i&&/سرق|رجعت/.test(l.why)&&l.pts>0).length})).sort((a,b)=>b.s-a.s)[0];
  if(st.s)facts.push(["🦹","أكبر حرامية",S.teams[st.i].n]);
  const f=S.teams.map((t,i)=>({i,s:t.fires||0})).sort((a,b)=>b.s-a.s)[0];
  if(f.s)facts.push(["🔥","ولّعوا",`${S.teams[f.i].n}: ${f.s} مرات`]);
  return{order,facts:facts.slice(0,3)};
}
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
async function drawStory(){
  try{await document.fonts.ready}catch(e){}
  const W=1080,H=1920,cv=document.createElement("canvas");cv.width=W;cv.height=H;const g=cv.getContext("2d");
  const {order,facts}=storyFacts(),w=order[0],T=S.teams[w];
  const bg=g.createLinearGradient(0,0,0,H);bg.addColorStop(0,"#1B1640");bg.addColorStop(.55,"#0D0C1D");bg.addColorStop(1,"#120E24");g.fillStyle=bg;g.fillRect(0,0,W,H);
  let rg=g.createRadialGradient(W/2,560,40,W/2,560,760);rg.addColorStop(0,T.c+"66");rg.addColorStop(1,"transparent");g.fillStyle=rg;g.fillRect(0,0,W,H);
  /* أشعة */
  g.save();g.translate(W/2,560);g.globalAlpha=.08;g.fillStyle="#FFB72B";for(let k=0;k<18;k++){g.rotate(Math.PI/9);g.beginPath();g.moveTo(0,0);g.lineTo(-40,-1100);g.lineTo(40,-1100);g.fill()}g.restore();
  /* قصاصات */
  const cs=["#FFB72B","#FF6B57","#3CCFAE","#6F8DF0","#9F91F6"];for(let k=0;k<70;k++){g.save();g.globalAlpha=.75;g.fillStyle=cs[k%5];g.translate((k*137)%W,(k*251)%900+40);g.rotate(k);g.fillRect(-7,-3,14,7);g.restore()}
  g.direction="rtl";g.textAlign="center";g.textBaseline="alphabetic";
  const F=(w,sz,f)=>`${w} ${sz}px ${f||"Alexandria"},"Readex Pro",sans-serif`;
  g.fillStyle="#FFB72B";g.font=F(800,44);g.fillText("تسلّى غو · لوحة الميدان",W/2,130);
  g.fillStyle="rgba(255,255,255,.65)";g.font=F(600,34,"Readex Pro");g.fillText(new Date().toLocaleDateString("ar-SY",{weekday:"long",day:"numeric",month:"long"}),W/2,186);
  /* كأس */
  g.save();g.translate(W/2,520);g.fillStyle="#FFB72B";g.beginPath();g.moveTo(-150,-190);g.lineTo(150,-190);g.quadraticCurveTo(150,40,0,70);g.quadraticCurveTo(-150,40,-150,-190);g.fill();
  g.lineWidth=26;g.strokeStyle="#FFB72B";g.beginPath();g.arc(-150,-110,62,Math.PI*.5,Math.PI*1.5);g.stroke();g.beginPath();g.arc(150,-110,62,-Math.PI*.5,Math.PI*.5);g.stroke();
  g.fillRect(-26,60,52,90);rr(g,-120,140,240,52,16);g.fill();g.fillStyle="rgba(255,255,255,.35)";g.beginPath();g.ellipse(-70,-110,22,60,-.2,0,Math.PI*2);g.fill();
  g.fillStyle=T.c;g.beginPath();g.arc(0,-70,58,0,Math.PI*2);g.fill();g.restore();
  g.fillStyle="rgba(255,255,255,.75)";g.font=F(700,46);g.fillText("بطل الميدان",W/2,840);
  g.fillStyle=T.c;g.font=F(800,150);g.shadowColor=T.c;g.shadowBlur=40;g.fillText(T.n,W/2,1000);g.shadowBlur=0;
  g.fillStyle="#fff";g.font=F(800,64);g.fillText(`${T.score} نقطة`,W/2,1090);/* أرقام سالبة بالترتيب بتنكتب صح */
  /* الترتيب */
  let y=1170;order.slice(0,4).forEach((i,k)=>{const t=S.teams[i];g.fillStyle="rgba(255,255,255,.07)";rr(g,140,y,800,84,26);g.fill();g.fillStyle=t.c;rr(g,912,y,28,84,14);g.fill();
    g.textAlign="right";g.fillStyle=k?"rgba(255,255,255,.6)":"#FFB72B";g.font=F(800,44);g.fillText(String(k+1),885,y+58);g.fillStyle="#fff";g.font=F(700,42);g.fillText(t.n,830,y+57);
    g.direction="ltr";g.textAlign="left";g.font=F(800,46);g.fillText(String(t.score),180,y+58);g.direction="rtl";g.textAlign="center";y+=100});
  /* نجوم السهرة */
  y=Math.max(y+30,1500);
  const n=facts.length||1,gap=24,bw=(800-(n-1)*gap)/n;
  facts.forEach((f,k)=>{const x=940-bw-(bw+gap)*k;g.fillStyle="rgba(255,183,43,.12)";rr(g,x,y,bw,230,32);g.fill();
    g.fillStyle="#fff";g.font=F(400,64,"sans-serif");g.fillText(f[0],x+bw/2,y+82);g.fillStyle="#FFB72B";g.font=F(800,34);g.fillText(f[1],x+bw/2,y+138);
    g.fillStyle="#fff";g.font=F(600,n>2?26:30,"Readex Pro");wrapText(g,f[2],x+bw/2,y+180,bw-30,36);g.fillStyle="#fff"});
  g.fillStyle="rgba(255,255,255,.55)";g.font=F(600,34,"Readex Pro");g.fillText("مين بيتحدّانا؟ حمّلوا «تسلّى غو» والعبوا بالقعدة الجاي",W/2,1840);
  return cv;
}
function wrapText(g,t,x,y,mw,lh){const ws=String(t).split(" ");let line="",n=0;for(const w of ws){const tst=line?line+" "+w:w;if(g.measureText(tst).width>mw&&line){g.fillText(line,x,y+n*lh);line=w;n++;if(n>=2)break}else line=tst}if(n<2)g.fillText(line,x,y+n*lh)}
async function showStory(){
  const m=document.createElement("div");m.className="menu storym";m.innerHTML=`<div class="mbox story-box"><h3>📸 صورة السهرة</h3><p class="hint">عم نجهّزها…</p></div>`;document.body.appendChild(m);
  let cv;try{cv=await drawStory()}catch(e){m.querySelector(".hint").textContent="ما زبطت الصورة، جرّبوا مرة تانية";return}
  const url=cv.toDataURL("image/png"),name=`maydan-${Date.now()}.png`;
  m.querySelector(".mbox").innerHTML=`<h3>📸 صورة السهرة</h3><img class="storyimg" src="${url}" alt="صورة نتيجة السهرة"><div class="row2"><button class="btn go" data-s="share">شاركوها</button><a class="btn" data-s="save" href="${url}" download="${name}">احفظوها</a></div><p class="hint" id="shint">بتنزل عالستوري أو الواتساب مباشرة</p><button class="btn ghost" data-s="x">إغلاق</button>`;
  const hint=m.querySelector("#shint");
  m.onclick=async e=>{const k=e.target.dataset&&e.target.dataset.s;if(e.target===m||k==="x"){m.remove();return}
    if(k==="share"){const ok=await shareImage(cv,url,name);if(!ok)hint.textContent="المشاركة مو متاحة هون: اكبسوا «احفظوها» أو اضغطوا مطوّل على الصورة"}};
}
async function shareImage(cv,url,name){
  const text="مين بيتحدّانا بلوحة الميدان؟ 👑 #تسلى_غو";
  /* التطبيق (Capacitor) */
  try{const P=window.Capacitor&&window.Capacitor.Plugins;if(P&&P.Share&&P.Filesystem&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform()){
    const r=await P.Filesystem.writeFile({path:name,data:url.split(",")[1],directory:"CACHE"});await P.Share.share({title:"لوحة الميدان",text,files:[r.uri]});return true}}catch(e){}
  /* المتصفح */
  try{const blob=await new Promise(r=>cv.toBlob(r,"image/png"));const file=new File([blob],name,{type:"image/png"});
    if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],text});return true}}catch(e){if(e&&e.name==="AbortError")return true}
  return false;
}

/* لوحة الرسم */
function initCanvas(){
  const cv=$("#cv");if(!cv)return;const box=cv.parentElement.getBoundingClientRect(),dpr=window.devicePixelRatio||1;
  cv.width=box.width*dpr;cv.height=Math.max(260,box.height-56)*dpr;cv.style.height=(cv.height/dpr)+"px";
  const g=cv.getContext("2d");g.scale(dpr,dpr);g.lineCap="round";g.lineJoin="round";g.lineWidth=6;g.strokeStyle="#F5F3FF";
  let down=false;const pt=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
  cv.onpointerdown=e=>{down=true;cv.setPointerCapture(e.pointerId);const[x,y]=pt(e);g.beginPath();g.moveTo(x,y)};
  cv.onpointermove=e=>{if(!down)return;const[x,y]=pt(e);g.lineTo(x,y);g.stroke()};
  cv.onpointerup=cv.onpointercancel=()=>down=false;
  $$("[data-pen]").forEach(p=>p.onclick=()=>{g.strokeStyle=p.dataset.pen;$$(".pen").forEach(x=>x.classList.remove("on"));p.classList.add("on")});
}

/* الكيبورد وأزرار الأركيد */
document.addEventListener("keydown",e=>{
  if(MIRROR||!S||e.target.tagName==="INPUT")return;
  const n=+e.key;if(n>=1&&n<=S.teams.length){buzz(n-1);return}
  if(e.key===" "&&S.T&&S.T.g==="chain"&&S.T.step==="run"){e.preventDefault();act("plus")}
});

if(!MIRROR)S=null;
if(!MIRROR&&window.TG)TG.rules("maydan3",[
  {i:"🧮",t:"حسبة واضحة",d:"صح = قيمة المربع. غلط = صفر. السرقة = نص القيمة. وزر «الحسبة» فوق بيوريكن كل نقطة من وين إجت.",c:"#3CCFAE"},
  {i:"🏆",t:"السهرة أشواط",d:"شوط عادي، بعدين مبارزات ⚔️، وبالآخر مزاد 💰، وبعدها الرهان الأخير. كل شوط إلو قانون واحد بينشرح قبل ما يبلّش.",c:"#FFB72B"},
  {i:"🔥",t:"ولّعوا",d:"3 مربعات ورا بعض لنفس الفريق = +100 مكافأة.",c:"#FF6B57"},
  {i:"🔔",t:"اكبسوا على لونكم",d:"كل فريق بيكبس على لونه بالشاشة، أو على رقمه بالكيبورد أو أزرار الأركيد.",c:"#6F8DF0"}
],{title:"لوحة الميدان"});
if(false)TG.rules("maydan",[
  {i:"🎯",t:"لوحة مربعات مقلوبة",d:"كل عمود لعبة مختلفة، وكل صف أصعب: 100 سهل لـ500 مستحيل.",c:"#FFB72B"},
  {i:"🔻",t:"الأخسر بيختار",d:"الفريق الأقل نقاط بيختار المربع الجاي، فما حدا بيبعد كتير.",c:"#6F8DF0"},
  {i:"🔔",t:"اكبسوا على لونكم",d:"كل فريق بيكبس على لونه بالشاشة، أو على رقمه بالكيبورد أو أزرار الأركيد.",c:"#3CCFAE"},
  {i:"💣",t:"مربعات مخفية",d:"كنز، قنبلة موقوتة، سرقة، تجميد. وكل فريق معه مرآة وحدة بترجّع الضربة.",c:"#FF4D5E"}
],{title:"لوحة الميدان"});
/* واجهة للأونلاين: أجراس الفرق من الموبايلات */
window.MAYDAN_API={buzz:i=>buzz(i),state:()=>{if(!S||!S.teams)return null;const T=S.T;
  const open=!!(T&&S.phase==="tile"&&((T.step==="play"&&["emoji","reveal"].includes(T.g))||(T.step==="steal"&&T.stealer==null)));
  return {phase:S.phase,turn:S.turn,teams:S.teams.map(t=>({n:t.n,c:t.c,score:t.score})),open,
    buzzer:T?(T.stealer!=null?T.stealer:(T.buzzer!=null?T.buzzer:null)):null,
    can:S.teams.map((_,i)=>{try{return open&&canBuzz(T,i,T.step==="steal")&&!(T.locked||[]).includes(i)&&!(T.step==="steal"&&i===T.team)}catch(e){return false}})}}};
render();
requestAnimationFrame(loop);
})();

/* ============================================================
   تسلّى غو — أونلاين: غرفة بكود، كل واحد على موبايلو
   المضيف (اللي فتح السهرة) هو الحَكَم: بيحسب كل شي وبيبعت للباقيين.
   أول لعبة: «برّا السالفة» — الكلمة السرية بتطلع على موبايل كل واحد، والتصويت سري.
   ============================================================ */
(function(){
"use strict";
const $=s=>document.querySelector(s);
const stage=$("#stage");
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const av=(n,sz=48)=>window.TG?TG.initial(n||"؟",sz):"";
const sfx=n=>{try{TG.sfx(n)}catch(e){}};
const AVS=window.TG?TG.AV_KEYS:["mahdoum"];

let room=null;          // TGO.Room
let view="home";        // home | join | account | room
let P=null;             // الحالة العامة اللي بيبعتها المضيف
let V=null;             // سرّي أنا (دوري/كلمتي)
let H=null;             // حالة المضيف (بس عند المضيف)
let peek=false, myVote=null, tick=null, savedRound=0, err="";
const GAMES=[
  {k:"spy",e:"🕵️",n:"برّا السالفة",d:"كل واحد بيشوف الكلمة على موبايلو، والتصويت سري",min:3,max:20,ready:true,grp:"الشلة"},
  {k:"who",e:"👉",n:"مين فينا",d:"كل واحد بيصوّت بالسر خلال 20 ثانية، وبتنكشف النتيجة سوا",min:3,max:30,ready:true,grp:"الشلة"},
  {k:"liar",e:"🤥",n:"مين عم يكذب؟",d:"كلكن بتجاوبو على نفس السؤال… إلا واحد إجاه سؤال تاني. اكشفوه!",min:4,max:30,ready:true,grp:"الشلة",hot:true},
  {k:"maj",e:"🐑",n:"مع الأغلبية",d:"10 ثواني: اختار شو بتتوقع الأغلبية رح تختار. الكل بيلعب سوا، مهما كنتو كتار",min:3,max:40,ready:true,grp:"الشلة",hot:true},
  {k:"know",e:"🧠",n:"مين بيعرفني أكتر؟",d:"لشخصين: كل واحد بيجاوب على موبايلو وبتنكشف الأجوبة سوا",min:2,max:2,ready:true,grp:"الثنائي"},
  {k:"truth",e:"🪜",n:"سلّم الحقيقة",d:"لشخصين: درجة ورا درجة، جاوب أو سلّم",min:2,max:2,ready:true,grp:"الثنائي"},
  {k:"mafia",e:"🌙",n:"مافيا الحارة",d:"دورك السري على موبايلك، الليل والتصويت من الموبايلات",min:5,max:21,ready:true,grp:"الشلة"},
  {k:"maydan",e:"👑",n:"الميدان",d:"اللوحة على جهازك (أو التلفزيون)، وكل فريق إلو جرس على موبايلاتو",min:3,max:21,ready:true,grp:"الشلة"},
  {k:"imp",e:"🔥",n:"مستحيل تكملوا للآخر",d:"لشخصين: 5 مستويات، 3 قلوب وجوكرين. بتقدرو تكملو للآخر؟",min:2,max:2,ready:true,grp:"الثنائي"}
];
const WANT=new URLSearchParams(location.search).get("g");
window.__tgPlaying=()=>!!room&&P&&P.phase&&P.phase!=="lobby";

function toast(t){const d=document.createElement("div");d.className="o-toast";d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),2600)}
function dots(){return '<span class="o-dots" aria-hidden="true"><i></i><i></i><i></i></span>'}
function me(){return TGO.me()}
function nameOf(id){if(P&&P.names&&P.names[id])return P.names[id].n;const p=room&&room.players.find(x=>x.id===id);return p?p.name:"لاعب"}
function avOf(id){return nameOf(id)}

/* ================= الشاشات ================= */
function render(){
  clearInterval(tick);tick=null;
  if(!window.TGO||!TGO.ok){stage.innerHTML=`<div class="o-card o-hero"><div class="o-emo">📡</div><h1 class="o-h">الأونلاين مو شغّال</h1><p class="o-sub">ما قدرنا نحمّل مكتبة الاتصال. تأكد من الإنترنت وجرّب كمان مرة.</p></div>`;return}
  if(view==="account")return renderAccount();
  if(view==="room"&&room)return renderRoom();
  if(view==="join")return renderJoin();
  return renderHome();
}

function nameBlock(){
  const m=me();
  return `<label class="o-k" for="nm">اسمك بالسهرة</label>
  <input class="o-in" id="nm" maxlength="20" autocomplete="nickname" placeholder="مثلاً: أبو صطيف" value="${esc(m.name)}">
  <div class="o-tabs" role="group" aria-label="شب أو صبية"><button type="button" data-gn="m" aria-selected="${m.g!=="f"}">🙋‍♂️ شب</button><button type="button" data-gn="f" aria-selected="${m.g==="f"}">🙋‍♀️ صبية</button></div>
`;
}
function bindName(){
  const nm=$("#nm");if(nm)nm.oninput=()=>TGO.setMe({name:nm.value.trim()});
  document.querySelectorAll("[data-gn]").forEach(b=>b.onclick=()=>{TGO.setMe({g:b.dataset.gn});sfx("tap");document.querySelectorAll("[data-gn]").forEach(x=>x.setAttribute("aria-selected",x===b))});
  document.querySelectorAll("[data-av]").forEach(b=>b.onclick=()=>{TGO.setMe({avatar:b.dataset.av});sfx("tap");
    document.querySelectorAll("[data-av]").forEach(x=>x.setAttribute("aria-pressed",x===b))});
}
function needName(){const m=me();if(!m.name||m.name.length<2){err="اكتب اسمك (حرفين على الأقل)";render();const n=$("#nm");n&&n.focus();return true}return false}

function renderHome(){
  stage.innerHTML=`
  <section class="o-top"><h1 class="o-h1">كل واحد على موبايلو</h1>
    <p class="o-sub">واحد بيفتح السهرة، والباقيين بيدخلو بالكود.</p></section>
  <section class="o-card">${nameBlock()}
    ${err?`<p class="o-err" role="alert">${esc(err)}</p>`:""}
    <button class="o-btn" id="create" type="button">افتح سهرة جديدة</button>
    <button class="o-btn alt" id="toJoin" type="button">ادخل بكود</button>
    <p class="o-note">${me().uid?`داخل بحساب «${esc(me().name)}»، نقاطك بتنحفظ.`:`بتقدر تلعب كضيف. إذا عملت <button class="o-link" id="toAcct" type="button">حساب</button> بتنحفظ نقاطك.`}</p>
  </section>`;
  bindName();
  $("#create").onclick=async()=>{if(needName())return;err="";busy("#create","عم نفتح الغرفة…");
    try{room=await TGO.createRoom();wire();H=newHost();if(WANT&&GAMES.some(g=>g.k===WANT&&g.ready))H.game=WANT;P=pubOf();view="room";TGO.setRoomStatus(room.code,"lobby");sfx("good");render()}
    catch(e){err=e.message;render()}};
  $("#toJoin").onclick=()=>{if(needName())return;err="";view="join";render()};
  const a=$("#toAcct");if(a)a.onclick=()=>{view="account";render()};
}
function busy(sel,t){const b=$(sel);if(b){b.disabled=true;b.innerHTML=`${esc(t)} ${dots()}`}}

function renderJoin(code){
  const pre=code||new URLSearchParams(location.search).get("c")||"";
  stage.innerHTML=`
  <section class="o-card o-hero"><div class="o-emo">🔑</div><h1 class="o-h">ادخل على السهرة</h1>
    <p class="o-sub">اكتب الكود اللي طالع عند اللي فاتح السهرة.</p></section>
  <section class="o-card">
    <label class="o-k" for="code">كود السهرة</label>
    <input class="o-in o-code-in" id="code" maxlength="6" inputmode="text" autocapitalize="characters" autocomplete="off" placeholder="ABCD" value="${esc(TGO.cleanCode(pre))}">
    ${me().name?"":nameBlock()}
    ${err?`<p class="o-err" role="alert">${esc(err)}</p>`:""}
    <button class="o-btn" id="join" type="button">يلا ادخل</button>
    <button class="o-btn ghost" id="back" type="button">رجوع</button>
  </section>`;
  bindName();
  const c=$("#code");c.oninput=()=>{c.value=TGO.cleanCode(c.value)};c.focus();
  c.onkeydown=e=>{if(e.key==="Enter")$("#join").click()};
  $("#back").onclick=()=>{err="";view="home";history.replaceState(null,"","online.html");render()};
  $("#join").onclick=async()=>{if(needName())return;const code=TGO.cleanCode(c.value);err="";busy("#join","عم نفوت…");
    try{room=await TGO.joinRoom(code);wire();P=null;V=null;view="room";room.act("hello",{});sfx("good");render()}
    catch(e){err=e.message;room=null;renderJoin(code)}};
}

/* ---------- الحساب ---------- */
let acctTab="in";
async function renderAccount(){
  const u=await TGO.user();
  if(u){
    const m=me();const st=await TGO.myStats();
    stage.innerHTML=`<section class="o-card"><div class="o-acct-st">${av(m.name,56)}<div><h1 class="o-h">${esc(m.name)}</h1><p class="o-sub">حسابك على تسلّى غو</p></div></div>
      <div class="o-stats"><div><b>${st?st.points:0}</b><small>نقطة</small></div><div><b>${st?st.games:0}</b><small>لعبة</small></div><div><b>${st?st.wins:0}</b><small>فوز</small></div></div>
      <a class="o-btn" id="adminBtn" href="admin.html" hidden style="text-decoration:none">🛠️ لوحة الإدارة</a>
      <button class="o-btn alt" id="lb" type="button">🏆 الترتيب العام</button>
      <div id="lbBox"></div>
      <button class="o-btn ghost" id="out" type="button">تسجيل الخروج</button>
      <button class="o-link" id="del" type="button">حذف حسابي نهائياً</button>
      <button class="o-btn ghost" id="back" type="button">رجوع</button></section>`;
    document.querySelectorAll("[data-av]").forEach(b=>b.onclick=async()=>{await TGO.updateProfile({avatar:b.dataset.av});sfx("tap");
      document.querySelectorAll("[data-av]").forEach(x=>x.setAttribute("aria-pressed",x===b))});
    try{TGO.sb.rpc("is_admin").then(({data})=>{const ab=$("#adminBtn");if(ab&&data)ab.hidden=false})}catch(e){}
    $("#lb").onclick=async()=>{const box=$("#lbBox");box.innerHTML=`<p class="o-wait">${dots()}</p>`;const rows=await TGO.leaderboard(20);
      box.innerHTML=rows.length?`<div class="o-tbl">${rows.map((r,i)=>`<div class="o-tr ${i===0?"first":""}"><span>${i+1}</span>${av(r.username,34)}<span>${esc(r.username)}</span><b>${r.points}</b></div>`).join("")}</div>`:`<p class="o-note">لسّا ما في نتائج.</p>`};
    $("#out").onclick=async()=>{await TGO.signOut();acctTab="in";toast("طلعت من حسابك");view="home";render()};
    $("#del").onclick=()=>TG.confirmExit?confirmDel():null;
    $("#back").onclick=()=>{view=room?"room":"home";render()};
    return;
  }
  const m=me();
  stage.innerHTML=`<section class="o-card o-hero"><div class="o-emo">🪪</div><h1 class="o-h">حسابك على تسلّى غو</h1><p class="o-sub">بيحفظلك نقاطك وفوزاتك بكل السهرات.</p></section>
  <section class="o-card">
    <div class="o-tabs" role="tablist"><button role="tab" aria-selected="${acctTab==="in"}" data-tab="in" type="button">دخول</button><button role="tab" aria-selected="${acctTab==="up"}" data-tab="up" type="button">حساب جديد</button></div>
    <label class="o-k" for="un">اسم المستخدم</label><input class="o-in" id="un" maxlength="24" autocomplete="username" value="${esc(m.name)}">
    <label class="o-k" for="pw">كلمة السر</label><input class="o-in" id="pw" type="password" minlength="6" autocomplete="${acctTab==="in"?"current-password":"new-password"}" placeholder="6 أحرف أو أكتر">
    ${err?`<p class="o-err" role="alert">${esc(err)}</p>`:""}
    <button class="o-btn" id="go" type="button">${acctTab==="in"?"ادخل":"اعمل الحساب"}</button>
    <p class="o-note">ما بنطلب إيميل ولا رقم موبايل. احفظ كلمة السر منيح.</p>
    <button class="o-btn ghost" id="back" type="button">رجوع</button></section>`;
  document.querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>{acctTab=b.dataset.tab;err="";renderAccount()});
  document.querySelectorAll("[data-av]").forEach(b=>b.onclick=()=>{TGO.setMe({avatar:b.dataset.av});sfx("tap");document.querySelectorAll("[data-av]").forEach(x=>x.setAttribute("aria-pressed",x===b))});
  $("#back").onclick=()=>{err="";view=room?"room":"home";render()};
  $("#pw").onkeydown=e=>{if(e.key==="Enter")$("#go").click()};
  $("#go").onclick=async()=>{const un=$("#un").value,pw=$("#pw").value;err="";busy("#go","لحظة…");
    try{acctTab==="in"?await TGO.signIn(un,pw):await TGO.signUp(un,pw,me().avatar);sfx("good");toast("أهلاً "+me().name+" 👋");view=room?"room":"home";render()}
    catch(e){err=e.message;renderAccount()}};
}
function confirmDel(){
  const m=document.createElement("div");m.className="tg-exit";m.innerHTML=`<div class="tg-exitbox"><div class="tg-exiti">🗑️</div><h3>متأكد بدك تحذف حسابك؟</h3><p>رح تنمسح نقاطك وكل نتائجك، وما فينا نرجّعها.</p><button class="tg-exitno" type="button">لا، خلّيه</button><button class="tg-exityes" type="button">إيه، احذفو</button></div>`;
  document.body.appendChild(m);m.querySelector(".tg-exitno").onclick=()=>m.remove();
  m.querySelector(".tg-exityes").onclick=async()=>{m.remove();try{await TGO.deleteAccount();toast("انحذف حسابك");view="home";render()}catch(e){toast(e.message)}};
}

/* ================= الغرفة ================= */
function wire(){
  room.on("players",()=>{
    if(room.host){
      // المضيف بيحدّث الأسماء والحالة العامة
      for(const p of room.players)H.names[p.id]={n:p.name,a:p.avatar};
      if(H.phase==="vote")maybeTally();
      push(true);
    }else{
      if(!room.players.some(p=>p.host)){toast("المضيف طلع من السهرة");}
    }
    if(view==="room")render();
  });
  room.on("join",p=>{if(room.host){H.names[p.id]={n:p.name,a:p.avatar};push(true);privTo(p.id);toast(`${p.name} دخل 👋`)}});
  room.on("leave",({id})=>{if(room.host&&H.names[id])toast(`${H.names[id].n} طلع`)});
  let lastPub="";
  room.on("pub",d=>{const js=JSON.stringify(d);if(js===lastPub)return;lastPub=js;const old=P&&P.phase,oldR=P&&P.round;P=d;
    if(P.round!==oldR){myVote=null;peek=false}
    if(old!==P.phase){sfx(P.phase==="result"||P.phase==="end"?"reveal":P.phase==="vote"?"gong":"whoosh");if(P.phase==="result")saveMine();if(P.phase==="end")saveEnd()}
    xSound(P);if(view==="room")render()});
  room.on("priv",d=>{V=d;if(view==="room")render()});
  room.on("kick",()=>{toast("المضيف سكّر السهرة");leaveRoom(true)});
  room.on("revived",()=>{if(room.host){if(H){push(true);(H.roster||[]).forEach(privTo)}}else room.act("hello",{})});
  if(room.host)room.on("act:x",(d,f)=>xAct(d,f));
  if(room.host){
    room.on("act:hello",(d,f)=>{push(true);privTo(f)});
    room.on("act:seen",(d,f)=>{if(H.phase!=="reveal")return;H.seen[f]=1;push()});
    room.on("act:vote",(d,f)=>{if(H.phase!=="vote"||!H.roster.includes(f)||f===d.id||!H.roster.includes(d.id))return;H.votes[f]=d.id;push();maybeTally()});
  }
}
function online(id){return room.players.some(p=>p.id===id)}

async function leaveRoom(silent){
  const r=room;room=null;P=null;V=null;H=null;view="home";
  if(r){if(r.host){r.send("kick",{});TGO.setRoomStatus(r.code,"ended")}await r.leave()}
  history.replaceState(null,"","online.html");if(!silent)toast("طلعت من السهرة");render();
}

function playersHTML(mark){
  const ids=room.players.map(p=>p.id);
  return `<div class="o-pl">${room.players.map(p=>`<div class="o-p ${p.id===me().id?"me":""} ${mark&&mark(p.id)?"done":""}">${p.host?'<span class="o-badge" title="المضيف">👑</span>':""}${av(p.name,48)}<span>${esc(p.name)}</span>${p.acct?"":"<small>ضيف</small>"}</div>`).join("")}</div>
  <p class="o-note">${ids.length} بالسهرة</p>`;
}

function renderRoom(){
  const ph=P?P.phase:"lobby";
  const hostHere=room.host||room.players.some(p=>p.host);
  if(!P&&hostHere){stage.innerHTML=`<section class="o-card o-hero"><div class="o-emo">📡</div><h1 class="o-h">عم نوصل للسهرة</h1><p class="o-note">إذا طوّل، يمكن المضيف طالع من التطبيق لحظة (عم يبعت الكود). خلّيك هون، أول ما يرجع بتفوت.</p><p class="o-wait">${dots()}</p></section>`;return}
  if(!room.host&&!room.players.some(p=>p.host)){
    stage.innerHTML=`<section class="o-card o-hero"><div class="o-emo">⏳</div><h1 class="o-h">ناطرين المضيف يرجع</h1><p class="o-sub">يمكن طلع من التطبيق لحظة (عم يبعت الكود لحدا) أو قطع عندو النت. أول ما يرجع بتكمّلو من محل ما وقفتو، ما في داعي تطلع.</p><p class="o-note">كود السهرة: <b>${room.code}</b></p><p class="o-wait">${dots()}</p></section>
    <button class="o-btn ghost" id="lv" type="button">اطلع من السهرة</button>`;$("#lv").onclick=()=>leaveRoom();return}
  if(ph==="lobby")return renderLobby();
  if(P.game==="spy")return renderSpy();
  if(P.game==="who")return renderWho();
  if(P.game==="know")return renderKnow();
  if(P.game==="truth")return renderTruth();
  if(P.game==="mafia")return renderMafia();
  if(P.game==="maydan")return renderMaydan();
  if(P.game==="imp")return renderImp();
  if(P.game==="liar")return renderLiar();
  if(P.game==="maj")return renderMaj();
}

function renderLobby(){
  const host=room.host,code=room.code,link=TGO.joinLink(code);
  const n=room.players.length,g=GAMES.find(x=>x.k===(H?H.game:P.game))||GAMES[0];
  const gmin=g.k==="mafia"&&H&&H.mmode!=="auto"?6:g.min;
  stage.innerHTML=`
  <section class="o-card o-code">
    <p class="o-k">كود السهرة</p><b>${code}</b>
    ${host?`<div class="o-qr">${TGO.qrSVG(link,180)}</div><p class="o-note">صوّرو الـ QR أو اكتبو الكود بصفحة «أونلاين»</p>
    <div class="o-share"><button class="o-btn alt" id="cp" type="button">📋 انسخ الرابط</button>${navigator.share?`<button class="o-btn alt" id="sh" type="button">📤 ابعت الرابط</button>`:""}</div>`:`<p class="o-note">${esc(nameOf(room.players.find(p=>p.host)?.id))} فاتح السهرة</p>`}
  </section>
  ${P.totals&&Object.keys(P.totals).length?scoreTable():""}
  <section class="o-card"><p class="o-k">اللي بالسهرة</p>${playersHTML()}</section>
  <section class="o-card">${host?`<p class="o-k">شو بدكن تلعبو؟</p>${["الشلة","الثنائي"].map(grp=>`<p class="o-k">${grp}</p><div class="o-games">${GAMES.filter(x=>x.grp===grp).map(x=>`<button class="o-game" type="button" data-g="${x.k}" aria-pressed="${H.game===x.k}" ${x.ready?"":"disabled"}><span class="ge">${x.e}</span><span><b>${x.n}</b><small>${x.d}</small></span>${x.hot?'<span class="o-new">جديد</span>':""}${x.ready?"":'<span class="o-soon">قريباً</span>'}</button>`).join("")}</div>`).join("")}
    ${H.game==="mafia"?`<div id="mmode"><p class="o-k">مين الراوي؟</p><div class="o-tabs"><button type="button" data-mm="narr" aria-selected="${H.mmode!=="auto"}">🎙️ أنا الراوي</button><button type="button" data-mm="auto" aria-selected="${H.mmode==="auto"}">🤖 التطبيق راوي وأنا بلعب</button></div>
      <p class="o-note">${H.mmode==="auto"?"إنت بتلعب متل الكل، والتطبيق بيدير الليل والتصويت. إنت بس بتكبس «التالي».":"إنت ما بتلعب: بتشوف كل الأدوار وبتدير السهرة. لازم 5 لاعبين غيرك."}</p></div>`:""}
    <button class="o-btn" id="start" type="button" ${n<gmin||n>g.max?"disabled":""}>${n<gmin?(g.min===2?"ناطرين الشخص التاني يدخل…":`لازم ${gmin} ${g.k==="mafia"&&H.mmode!=="auto"?"(5 لاعبين + الراوي)":"لاعبين"} على الأقل`):n>g.max?`هاللعبة لـ ${g.max} بس (هلّق ${n})`:"🚀 يلا نبلّش"}</button>`
    :`<p class="o-wait">ناطرين المضيف يبلّش ${dots()}</p><p class="o-note">اللعبة: <b>${esc(g.n)}</b></p>`}
    <button class="o-btn ghost" id="lv" type="button">${host?"سكّر السهرة":"اطلع من السهرة"}</button></section>`;
  if(host){
    $("#cp").onclick=async()=>{try{await navigator.clipboard.writeText(link);toast("انسخ الرابط ✓")}catch(e){toast(link)}};
    const sh=$("#sh");if(sh)sh.onclick=()=>navigator.share({title:"تسلّى غو",text:`تعا العب معنا! كود السهرة: ${code}`,url:link}).catch(()=>{});
    document.querySelectorAll("[data-g]").forEach(b=>b.onclick=()=>{H.game=b.dataset.g;push();render()});
    $("#start").onclick=()=>{({spy:spyDeal,who:whoStart,know:knowStart,truth:truthStart,mafia:mafiaStart,maydan:maydanStart,imp:impStart,liar:liarStart,maj:majStart})[H.game]()};
    const mm=$("#mmode");if(mm)mm.querySelectorAll("[data-mm]").forEach(b=>b.onclick=()=>{H.mmode=b.dataset.mm;sfx("tap");render()});
  }
  $("#lv").onclick=()=>host?TG.confirmExit(()=>leaveRoom()):leaveRoom();
}

function scoreTable(full){
  const t=P.totals,all=Object.keys(t).sort((a,b)=>t[b]-t[a]);
  // بالعدد الكبير: أول 5 + إنت، والباقي مطوي
  const big=!full&&P.phase!=="end"&&P.phase!=="lobby"&&all.length>8,mi=all.indexOf(me().id);
  const ids=big?all.filter((id,i)=>i<5||id===me().id):all;
  return `<section class="o-card"><p class="o-k">النقاط بهالسهرة${big?` · أول 5${mi>=5?" وإنت ("+(mi+1)+")":""}`:""}</p><div class="o-tbl">${ids.map((id,j)=>{const i=all.indexOf(id);return `<div class="o-tr ${i===0&&t[id]>0?"first":""}">${av(avOf(id),34)}<span>${esc(nameOf(id))}</span>${P.delta&&P.delta[id]?`<span class="plus">+${P.delta[id]}</span>`:""}<b>${t[id]}</b></div>`}).join("")}</div></section>`;
}

/* ================= المضيف ================= */
function newHost(){return {game:"spy",phase:"lobby",round:0,roster:[],names:{[me().id]:{n:me().name,a:me().avatar}},seen:{},votes:{},totals:{},delta:{},cat:"",word:"",spies:[],talkEnd:0,result:null,used:{}}}
function pubOf(){
  return {game:H.game,phase:H.phase,round:H.round,roster:H.roster,names:H.names,cat:H.cat,seen:Object.keys(H.seen),
    voted:Object.keys(H.votes),totals:H.totals,delta:H.phase==="result"?H.delta:{},talkEnd:H.talkEnd,result:H.result,spyN:H.spies.length,x:H.x?pubX():null};
}
function push(silent){if(!room||!room.host)return;try{sessionStorage.setItem("tg_host_"+room.code,JSON.stringify(H))}catch(e){}const old=P&&P.phase;P=pubOf();if(old!==P.phase){sfx(P.phase==="result"||P.phase==="end"?"reveal":P.phase==="vote"?"gong":"whoosh");if(P.phase==="result")saveMine();if(P.phase==="end")saveEnd()}xSound(P);room.send("pub",P);if(!silent&&view==="room")render()}
function privTo(id){if(H&&H.game==="mafia"&&H.x){return mafPriv(id)}
  if(H&&H.game==="liar"&&H.x&&H.phase==="play"){if(!H.roster.includes(id))return;const x=H.x,d={lq:x.liars.includes(id)?x.pair[1]:x.pair[0],i:x.i};if(id===me().id){V=d;if(view==="room")render()}else room.sendTo(id,"priv",d);return}
  if(!H||!H.roster.includes(id)||H.phase==="lobby")return;
  const d=H.spies.includes(id)?{role:"spy",cat:H.cat,round:H.round}:{role:"civ",cat:H.cat,word:H.word,round:H.round};
  if(id===me().id){V=d}else room.sendTo(id,"priv",d)}

function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=crypto.getRandomValues(new Uint32Array(1))[0]%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function spyDeal(){
  const ids=room.players.map(p=>p.id);if(ids.length<3)return;
  const cats=typeof SPY!=="undefined"?SPY:[["أكلة",["منسف","كبة","فلافل","شاورما"]]];
  const flat=cats.flatMap(([c,ws])=>ws.map(w=>[c,w]));
  const [cat,word]=pickFresh(flat,z=>z[0]+"|"+z[1],H.used,"spy");
  const nSpy=Math.max(1,Math.floor(ids.length/3));
  H.roster=ids;H.spies=shuffle(ids).slice(0,nSpy);H.cat=cat;H.word=word;H.seen={};H.votes={};H.result=null;H.delta={};
  for(const id of ids){H.totals[id]=H.totals[id]||0;const p=room.players.find(x=>x.id===id);H.names[id]={n:p.name,a:p.avatar}}
  H.round++;H.phase="reveal";myVote=null;peek=false;
  push();ids.forEach(privTo);TGO.setRoomStatus(room.code,"playing","spy");render();
}
function spyTalk(){H.phase="talk";H.talkEnd=Date.now()+Math.max(90,H.roster.length*30)*1000;push();render()}
function spyVote(){H.phase="vote";H.votes={};push();render()}
function maybeTally(){
  const need=H.roster.filter(online);
  if(need.length&&need.every(id=>H.votes[id]))tally();
}
function tally(){
  const cnt={};for(const v of Object.values(H.votes))cnt[v]=(cnt[v]||0)+1;
  const max=Math.max(0,...Object.values(cnt));const top=Object.keys(cnt).filter(k=>cnt[k]===max);
  const out=top.length===1?top[0]:null;           // تعادل = ما حدا طلع
  const caught=!!out&&H.spies.includes(out);
  const delta={};
  for(const id of H.roster){
    if(H.spies.includes(id)){delta[id]=caught&&out===id?0:3}
    else{delta[id]=H.spies.includes(H.votes[id])?1:0;if(caught)delta[id]+=1}
  }
  for(const id in delta)H.totals[id]=(H.totals[id]||0)+delta[id];
  H.delta=delta;H.result={out,caught,tie:top.length>1,counts:cnt,spies:H.spies,word:H.word,votes:H.votes};
  H.phase="result";push();render();
}
function backToLobby(){clearTimeout(hostT);H.phase="lobby";H.x=null;H.roster=[];H.spies=[];H.result=null;V=null;push();TGO.setRoomStatus(room.code,"lobby");render()}

/* ================= برّا السالفة: الشاشات ================= */
function renderSpy(){
  const ph=P.phase,host=room.host,inRound=P.roster.includes(me().id);
  if(!inRound){stage.innerHTML=`<section class="o-card o-hero"><div class="o-emo">⏳</div><h1 class="o-h">الجولة شغّالة</h1><p class="o-sub">بتدخل معهن من الجولة الجاية.</p><p class="o-wait">${dots()}</p></section>`;return}
  const spyMode=V&&V.role==="spy";
  if(ph==="reveal"){
    const seen=P.seen.includes(me().id),k=P.seen.length,n=P.roster.length;
    stage.innerHTML=`
    <section class="o-card"><p class="o-k">الجولة ${P.round} · برّا السالفة</p><h1 class="o-h">شوف ورقتك بالسر 🤫</h1><p class="o-sub">خبّي الشاشة عن اللي جنبك.</p></section>
    ${V?`<button class="o-secret ${peek?(spyMode?"spy":"civ"):""} ${peek?"flip":""}" id="card" type="button" aria-label="${peek?"خبّي":"اكبس لتشوف ورقتك"}">
      ${peek?(spyMode?`<span>إنت</span><span class="big">🕵️ برّا السالفة</span><span>الفئة: <b>${esc(V.cat)}</b> · حاول تعرف الكلمة من حكيهن</span>`
        :`<span>الكلمة (${esc(V.cat)})</span><span class="big">${esc(V.word)}</span><span>في ${P.spyN>1?P.spyN+" برّا السالفة":"واحد برّا السالفة"} بيناتكن</span>`)
      :`<span class="big">👆</span><span>اكبس لتشوف ورقتك</span>`}</button>`:`<p class="o-wait">عم توصل ورقتك ${dots()}</p>`}
    ${seen?`<p class="o-wait">✓ شفتها. ناطرين الباقيين (${k}/${n}) ${dots()}</p>`:`<button class="o-btn alt" id="seen" type="button" ${peek?"":"disabled"}>✓ شفت ورقتي</button>`}
    <div class="o-progress" aria-hidden="true"><i style="width:${n?k/n*100:0}%"></i></div>
    ${host?`<button class="o-btn" id="next" type="button" ${k<P.roster.filter(online).length?"":""}>${k>=n?"🗣️ يلا نحكي":`يلا نحكي (${k}/${n} شافو)`}</button>`:""}`;
    const c=$("#card");if(c)c.onclick=()=>{peek=!peek;sfx("tap");render()};
    const s=$("#seen");if(s)s.onclick=()=>{peek=false;room.act("seen",{});if(host){}sfx("tap")};
    if(host)$("#next").onclick=spyTalk;
    return;
  }
  if(ph==="talk"){
    stage.innerHTML=`
    <section class="o-card o-hero"><div class="o-emo">🗣️</div><h1 class="o-h">اسألوا بعض</h1>
      <p class="o-sub">الفئة: <b>${esc(P.cat)}</b>. كل واحد بيسأل التاني سؤال عن الكلمة بدون ما يقولها. ${P.spyN>1?"اللي برّا السالفة":"اللي برّا السالفة"} ما بيعرف الكلمة!</p></section>
    <section class="o-card"><div class="o-timer" id="tm">--:--</div><div class="o-progress"><i id="tp" style="width:100%"></i></div></section>
    <button class="o-secret ${peek?(spyMode?"spy":"civ"):""}" id="card" type="button" style="min-height:120px">${peek?(spyMode?`<span class="big">🕵️ إنت برّا السالفة</span>`:`<span class="big">${esc(V&&V.word)}</span>`):`<span>اكبس لتتذكر ورقتك</span>`}</button>
    ${host?`<button class="o-btn" id="next" type="button">🗳️ للتصويت</button>`:`<p class="o-note" style="text-align:center">المضيف بيبلّش التصويت لما تخلصو.</p>`}`;
    const total=P.talkEnd-Date.now();const t0=Math.max(1,total);
    const up=()=>{const ms=Math.max(0,P.talkEnd-Date.now()),s=Math.ceil(ms/1000),el=$("#tm");if(!el)return;
      el.textContent=String(Math.floor(s/60)).padStart(1,"0")+":"+String(s%60).padStart(2,"0");el.classList.toggle("low",s<=15);
      const tp=$("#tp");if(tp)tp.style.width=(ms/t0*100)+"%";
      if(s<=5&&s>0)sfx("tick");
      if(ms<=0){clearInterval(tick);tick=null;sfx("buzz");if(host)spyVote()}};
    up();tick=setInterval(up,1000);
    $("#card").onclick=()=>{peek=!peek;sfx("tap");const c=$("#card");c.className="o-secret "+(peek?(spyMode?"spy":"civ"):"");
      c.innerHTML=peek?(spyMode?`<span class="big">🕵️ إنت برّا السالفة</span>`:`<span class="big">${esc(V&&V.word)}</span>`):`<span>اكبس لتتذكر ورقتك</span>`};
    if(host)$("#next").onclick=spyVote;
    return;
  }
  if(ph==="vote"){
    const voted=P.voted.includes(me().id),others=P.roster.filter(id=>id!==me().id);
    const k=P.voted.length,n=P.roster.length;
    stage.innerHTML=`
    <section class="o-card"><p class="o-k">تصويت سري</p><h1 class="o-h">مين برّا السالفة؟</h1><p class="o-sub">${P.spyN>1?`في ${P.spyN} برّا السالفة. صوّت على واحد منهن.`:"صوّت على اللي شاكك فيه."} ما حدا بيشوف صوتك.</p></section>
    <section class="o-card"><div class="o-votes">${others.map(id=>`<button class="o-vote" type="button" data-v="${id}" aria-pressed="${myVote===id}" ${voted?"disabled":""}>${av(avOf(id),40)}<span>${esc(nameOf(id))}</span></button>`).join("")}</div>
    ${voted?`<p class="o-wait">✓ صوّتت. ناطرين الباقيين (${k}/${n}) ${dots()}</p>`:`<button class="o-btn" id="cast" type="button" ${myVote?"":"disabled"}>ثبّت صوتي</button>`}
    <div class="o-progress"><i style="width:${n?k/n*100:0}%"></i></div></section>
    ${host?`<button class="o-btn ghost" id="force" type="button">اكشف هلّق (${k}/${n} صوّتو)</button>`:""}`;
    document.querySelectorAll("[data-v]").forEach(b=>b.onclick=()=>{myVote=b.dataset.v;sfx("tap");document.querySelectorAll("[data-v]").forEach(x=>x.setAttribute("aria-pressed",x===b));$("#cast").disabled=false});
    const c=$("#cast");if(c)c.onclick=()=>{if(!myVote)return;room.act("vote",{id:myVote});sfx("good")};
    if(host)$("#force").onclick=()=>{if(Object.keys(H.votes).length)tally();else toast("ما حدا صوّت لسّا")};
    return;
  }
  if(ph==="result"){
    const r=P.result,amSpy=r.spies.includes(me().id),won=amSpy?!(r.caught&&r.out===me().id):r.caught;
    const outName=r.out?nameOf(r.out):"";
    stage.innerHTML=`
    <section class="o-card o-result o-hero"><div class="o-emo">${r.caught?"🎯":"😈"}</div>
      <h1 class="o-h">${r.tie?"تعادل! ما حدا طلع":r.caught?`مسكتو ${esc(outName)}!`:`طلّعتو ${esc(outName)}… وهو مو برّا السالفة!`}</h1>
      <p class="o-sub">${r.spies.length>1?"اللي كانو برّا السالفة":"اللي كان برّا السالفة"}: <b>${r.spies.map(id=>esc(nameOf(id))).join("، ")}</b></p>
      <p class="o-sub">الكلمة كانت: <b>${esc(r.word)}</b> (${esc(P.cat)})</p>
      <p class="o-h" style="font-size:1.15rem">${won?"🏆 ربحت هالجولة":"خسرت هالجولة، الجاية إلك"}</p></section>
    <section class="o-card"><p class="o-k">مين صوّت لمين</p><div class="o-tbl">${P.roster.map(id=>`<div class="o-tr">${av(avOf(id),34)}<span>${esc(nameOf(id))}</span><span class="o-note">← ${r.votes[id]?esc(nameOf(r.votes[id])):"ما صوّت"}</span>${r.spies.includes(id)?"<b>🕵️</b>":""}</div>`).join("")}</div></section>
    ${scoreTable()}
    ${host?`<div class="o-row"><button class="o-btn" id="again" type="button">🔁 جولة جديدة</button></div><button class="o-btn alt" id="lobby" type="button">رجوع للغرفة</button>`
      :`<p class="o-wait">ناطرين المضيف ${dots()}</p>`}
    ${me().uid?"":`<p class="o-note" style="text-align:center">بدك تنحفظ نقاطك؟ <button class="o-link" id="toAcct" type="button">اعمل حساب</button></p>`}`;
    if(host){$("#again").onclick=spyDeal;$("#lobby").onclick=backToLobby}
    const a=$("#toAcct");if(a)a.onclick=()=>{view="account";render()};
  }
}
function saveMine(){
  if(!P||!P.result||savedRound===P.round)return;savedRound=P.round;
  const id=me().id;if(!P.roster.includes(id))return;
  const r=P.result,amSpy=r.spies.includes(id),won=amSpy?!(r.caught&&r.out===id):r.caught;
  TGO.saveResult("spy",(P.delta||{})[id]||0,won,room&&room.code);
}

/* ================= ألعاب إضافية (مين فينا · مين بيعرفني · سلّم الحقيقة) ================= */
const PTS=[0,1,2,3,5,7,10];
const rnd=a=>a[Math.floor(Math.random()*a.length)];
function pinfo(id){const p=room.players.find(x=>x.id===id);if(p)return {n:p.name,g:p.g||"m",a:p.avatar};const q=H&&H.names[id];return q?{n:q.n,g:q.g||"m",a:q.a}:{n:"لاعب",g:"m",a:"mahdoum"}}
function gfill(t,X,Y){return String(t).replace(/\{X\}/g,X.n).replace(/\{Y\}/g,Y.n)
  .replace(/\{s:([^|}]*)\|([^}]*)\}/g,(_,m,f)=>X.g==="f"?f:m).replace(/\{o:([^|}]*)\|([^}]*)\}/g,(_,m,f)=>Y.g==="f"?f:m)}
function cqfill(t,S,O){return String(t).replace(/\{O\}/g,O.n).replace(/\{S\}/g,S.n).replace(/\{FIGHT\}/g,"المصاري")
  .replace(/\{o:([^|}]*)\|([^}]*)\}/g,(_,m,f)=>O.g==="f"?f:m).replace(/\{([^|}:]*)\|([^}]*)\}/g,(_,m,f)=>S.g==="f"?f:m)}
/* بلا تكرار أبداً: جهاز المضيف بيتذكر كل سؤال طلع بكل لعبة (حتى بسهرات تانية)، وما بيرجع إلا لما تخلص المكتبة كلها */
const hsh=t=>{let h=5381;t=String(t);for(let i=0;i<t.length;i++)h=((h<<5)+h+t.charCodeAt(i))|0;return (h>>>0).toString(36)};
let OSEEN={};try{OSEEN=JSON.parse(localStorage.getItem("tg_oseen")||"{}")||{}}catch(e){OSEEN={}}
function saveOSeen(){try{localStorage.setItem("tg_oseen",JSON.stringify(OSEEN))}catch(e){}}
function pickFresh(arr,key,used,g){
  g=g||(H&&H.game)||"x";const ps=new Set(OSEEN[g]||[]);
  let f=arr.filter(x=>!used[key(x)]&&!ps.has(hsh(key(x))));
  if(!f.length){OSEEN[g]=[];f=arr.filter(x=>!used[key(x)]);if(arr.length>8)toast("خلصت مكتبة هاللعبة كلها! بلّشنا دورة جديدة 🔄")}
  const x=rnd(f.length?f:arr);used[key(x)]=1;(OSEEN[g]=OSEEN[g]||[]).push(hsh(key(x)));saveOSeen();return x}
function beginGame(ids){
  H.roster=ids;H.round++;H.phase="play";H.delta={};
  for(const id of ids){H.totals[id]=H.totals[id]||0;const i=pinfo(id);H.names[id]={n:i.n,a:i.a,g:i.g}}
  TGO.setRoomStatus(room.code,"playing",H.game);
}
function addPts(id,n){if(!n)return;H.totals[id]=(H.totals[id]||0)+n;H.delta[id]=(H.delta[id]||0)+n}
function pubX(){const x=H.x;if(!x)return null;
  if(H.game==="who")return {i:x.i,len:x.len,q:x.q,st:x.st,voted:Object.keys(x.votes),res:x.res,end:x.end};
  if(H.game==="know")return {i:x.i,len:x.len,subj:x.subj,t:x.t,opts:x.opts,point:x.point,st:x.st,picked:Object.keys(x.picks),picks:x.st==="res"?x.picks:null,match:x.match,matches:x.matches};
  if(H.game==="truth")return {turn:x.turn,total:x.total,lv:x.lv,ans:x.ans,q:x.q,st:x.st,res:x.res};
  if(H.game==="mafia")return mafPub();
  if(H.game==="imp"){const x=H.x;return {k:x.k,total:x.plan.length,lv:x.plan[x.k]&&x.plan[x.k].lv,X:x.X,t:x.t,ty:x.ty,st:x.st,hearts:x.hearts,jokers:x.jokers,done:x.done,refused:x.refused,picked:Object.keys(x.picks||{}),picks:x.st==="res"?x.picks:null,res:x.res,end:x.end}}
  if(H.game==="maydan")return {teams:H.x.teams,teamOf:H.x.teamOf,live:null,board:false};
  if(H.game==="liar")return liarPub();
  if(H.game==="maj")return majPub();
  return null}
function xAct(d,f){
  if(H&&H.game==="mafia"&&H.phase==="play"&&H.x)return mafAct(d,f);
  if(!H||H.phase!=="play"||!H.x||!H.roster.includes(f))return;
  const x=H.x;
  if(d.k==="next"){if(x.st!=="res")return;if(["who","liar","maj"].includes(H.game)&&f!==me().id)return;xNext();return}
  if(H.game==="who"&&d.k==="vote"&&x.st==="vote"&&H.roster.includes(d.id)){x.votes[f]=d.id;push();if(H.roster.filter(online).every(id=>x.votes[id]))whoReveal();return}
  if(H.game==="know"&&d.k==="pick"&&x.st==="pick"){x.picks[f]=d.v;push();if(H.roster.every(id=>x.picks[id]!=null))knowReveal();return}
  if(H.game==="imp")return impAct(d,f);
  if(H.game==="liar")return liarAct(d,f);
  if(H.game==="maj")return majAct(d,f);
  if(H.game==="truth"){
    if(d.k==="ans"&&x.st==="q"&&f===x.ans){if(d.surr){x.res={ok:false,surr:true,pts:0};x.st="res"}else x.st="judge";push();return}
    if(d.k==="judge"&&x.st==="judge"&&f!==x.ans){const pts=d.ok?PTS[x.lv]:0;addPts(x.ans,pts);x.res={ok:!!d.ok,pts};x.st="res";push();return}
  }
}
function xNext(){const x=H.x;H.delta={};
  if(H.game==="who"){if(x.i+1>=x.len)return endGame();x.i++;whoQ()}
  else if(H.game==="know"){if(x.i+1>=x.len)return endGame();x.i++;knowQ()}
  else if(H.game==="truth"){if(x.turn+1>=x.total)return endGame();x.turn++;truthQ()}
  else if(H.game==="imp"){if(x.end)return impFinish();x.k++;if(x.k>=x.plan.length){x.end="win";return impFinish()}impQ()}
  else if(H.game==="liar"){if(x.i+1>=x.len)return endGame();x.i++;liarQ()}
  else if(H.game==="maj"){if(x.i+1>=x.len)return endGame();x.i++;majQ()}
  push();
}
function endGame(){clearTimeout(hostT);H.phase="end";push();}
let lastXs="";
function xSound(P){const x=P&&P.x;if(!x)return;if(P.game==="mafia")return mafSound(x);const k=(x.i!=null?x.i:x.turn)+":"+x.st;if(k===lastXs)return;lastXs=k;
  if(x.st==="res")sfx(x.match===false||(x.res&&x.res.ok===false)?"bad":"good");else if(x.st==="judge")sfx("tick");else sfx("whoosh")}
let savedEnd="";
function saveEnd(){if(!P||!P.totals)return;const key=room&&room.code+":"+P.round;if(savedEnd===key)return;savedEnd=key;
  const id=me().id;if(!P.roster.includes(id))return;const t=P.totals,best=Math.max(...P.roster.map(i=>t[i]||0));
  TGO.saveResult(P.game,t[id]||0,(t[id]||0)===best&&best>0,room&&room.code)}

/* --- مين فينا --- */
function whoStart(){const ids=room.players.map(p=>p.id);if(ids.length<3)return;beginGame(ids);
  H.x={len:Math.min(10,Math.max(6,ids.length*2)),i:0,used:H.wused||(H.wused={})};whoQ();push()}
function whoQ(){const x=H.x;x.q=pickFresh(typeof WHO!=="undefined"?WHO:["مين فينا أكتر واحد بيتأخر؟"],q=>q,x.used,"who");x.votes={};x.st="vote";x.res=null;x.end=Date.now()+20000;hostTimer(x.end,()=>{if(H.x===x&&x.st==="vote"&&Object.keys(x.votes).length)whoReveal()})}
function whoReveal(){const x=H.x,cnt={};for(const v of Object.values(x.votes))cnt[v]=(cnt[v]||0)+1;
  const max=Math.max(...Object.values(cnt));const top=Object.keys(cnt).filter(k=>cnt[k]===max);
  for(const [v,t] of Object.entries(x.votes))if(top.includes(t))addPts(v,1);
  x.res={cnt,top};x.st="res";push()}
function renderWho(){
  if(P.phase==="end")return renderEnd();
  const x=P.x,host=room.host;if(!x)return;
  if(!P.roster.includes(me().id))return waitNext();
  const head=`<section class="o-card o-hero"><p class="o-k">مين فينا · سؤال ${x.i+1} من ${x.len}</p><h1 class="o-h">${esc(x.q)}</h1></section>`;
  if(x.st==="vote"){
    const voted=x.voted.includes(me().id),k=x.voted.length,n=P.roster.length;
    stage.innerHTML=head+`<section class="o-card"><p class="o-k">صوّت بالسر (فيك تصوّت لحالك 😅)</p>
      <div class="o-votes">${P.roster.map(id=>`<button class="o-vote" type="button" data-v="${id}" aria-pressed="${myVote===id}" ${voted?"disabled":""}>${av(avOf(id),40)}<span>${esc(nameOf(id))}${id===me().id?" (أنا)":""}</span></button>`).join("")}</div>
      ${voted?`<p class="o-wait">✓ صوّتت. ناطرين الباقيين (${k}/${n}) ${dots()}</p>`:`<button class="o-btn" id="cast" type="button" ${myVote?"":"disabled"}>ثبّت صوتي</button>`}
      <div class="o-progress"><i style="width:${k/n*100}%"></i></div></section>
      ${host?`<button class="o-btn ghost" id="force" type="button">اكشف هلّق (${k}/${n})</button>`:""}`;
    if(x.end)stage.insertAdjacentHTML("afterbegin",clockHTML());
    document.querySelectorAll("[data-v]").forEach(b=>b.onclick=()=>{myVote=b.dataset.v;sfx("tap");document.querySelectorAll("[data-v]").forEach(z=>z.setAttribute("aria-pressed",z===b));$("#cast").disabled=false});
    const c=$("#cast");if(c)c.onclick=()=>{room.act("x",{k:"vote",id:myVote});sfx("good")};
    if(host)$("#force").onclick=()=>{if(Object.keys(H.x.votes).length)whoReveal();else toast("ما حدا صوّت لسّا")};
    if(x.end)runClock(x.end,20000);
    return;
  }
  myVote=null;
  const cnt=x.res.cnt,ids=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a]),tot=Object.values(cnt).reduce((a,b)=>a+b,0);
  stage.innerHTML=head+`<section class="o-card o-result"><div class="o-emo">👑</div><h2 class="o-h">${x.res.top.map(id=>esc(nameOf(id))).join(" و ")}</h2>
    <p class="o-sub">${x.res.top.length>1?"تعادلو بالأصوات":"أخد أكتر أصوات"}. واللي صوّت معهن أخد نقطة.</p></section>
    <section class="o-card"><div class="o-tbl">${ids.map(id=>`<div class="o-tr ${x.res.top.includes(id)?"first":""}">${av(avOf(id),34)}<span>${esc(nameOf(id))}</span><span class="o-note">${"●".repeat(cnt[id])}</span><b>${cnt[id]}</b></div>`).join("")}</div>
    <p class="o-note">${tot} صوت · ما حدا بيعرف مين صوّت لمين 🤫</p></section>
    ${scoreTable()}
    ${host?`<button class="o-btn" id="nx" type="button">${x.i+1>=x.len?"🏁 النتيجة النهائية":"السؤال الجاي ←"}</button>`:`<p class="o-wait">ناطرين المضيف ${dots()}</p>`}`;
  if(host)$("#nx").onclick=()=>room.act("x",{k:"next"});
}

/* --- مين بيعرفني أكتر --- */
function knowStart(){const ids=room.players.map(p=>p.id);if(ids.length!==2)return;beginGame(ids);
  H.x={len:10,i:0,matches:0,used:H.kused||(H.kused={})};knowQ();push()}
function knowQ(){const x=H.x,[a,b]=H.roster;
  x.subj=H.roster[x.i%2];const other=x.subj===a?b:a;x.picks={};x.st="pick";x.match=null;
  const X=pinfo(x.subj),Y=pinfo(other);
  if(x.i%4===3&&typeof POINT!=="undefined"){x.point=true;x.t=pickFresh(POINT,q=>q,x.used,"kpoint");x.opts=[a,b]}
  else{x.point=false;const F=typeof FING!=="undefined"?FING:[["شو أكتر أكلة {s:بيحبها|بتحبها} {X}؟",["مشاوي","محاشي","بيتزا","كبة"]]];
    const [t,o]=pickFresh(F,q=>q[0],x.used,"know");x.t=gfill(t,X,Y);x.opts=o.map(z=>gfill(z,X,Y))}
}
function knowReveal(){const x=H.x,[a,b]=H.roster;x.match=String(x.picks[a])===String(x.picks[b]);
  if(x.match){x.matches++;addPts(a,1);addPts(b,1)}x.st="res";push()}
function optLabel(x,v){return x.point?nameOf(v):x.opts[v]}
function renderKnow(){
  if(P.phase==="end")return renderEnd();
  const x=P.x;if(!x)return;if(!P.roster.includes(me().id))return waitNext();
  const mine=x.subj===me().id,subjN=nameOf(x.subj);
  const meter=`<div class="o-progress"><i style="width:${(x.i+(x.st==="res"?1:0))/x.len*100}%"></i></div><p class="o-note">التوافق لهلّق: ${x.matches} من ${x.i+(x.st==="res"?1:0)}</p>`;
  if(x.st==="pick"){
    const picked=x.picked.includes(me().id);
    stage.innerHTML=`<section class="o-card o-hero"><p class="o-k">مين بيعرفني أكتر · ${x.i+1} من ${x.len}</p>
      <p class="o-sub">${x.point?"جاوبو سوا: لازم تطلعو نفس الجواب!":mine?"🙋 السؤال عنك: جاوب بصراحة":`🤔 شو بتتوقع جواب ${esc(subjN)}؟`}</p>
      <h1 class="o-h">${esc(x.t)}</h1></section>
      <section class="o-card"><div class="o-votes">${x.opts.map((o,i)=>{const v=x.point?o:i;return `<button class="o-vote" type="button" data-k="${v}" aria-pressed="${String(myVote)===String(v)}" ${picked?"disabled":""}>${x.point?av(avOf(o),40):""}<span>${esc(x.point?nameOf(o):o)}</span></button>`}).join("")}</div>
      ${picked?`<p class="o-wait">✓ جاوبت. ناطرين التاني ${dots()}</p>`:`<button class="o-btn" id="cast" type="button" ${myVote!=null?"":"disabled"}>ثبّت جوابي</button>`}${meter}</section>`;
    document.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{myVote=b.dataset.k;sfx("tap");document.querySelectorAll("[data-k]").forEach(z=>z.setAttribute("aria-pressed",z===b));$("#cast").disabled=false});
    const c=$("#cast");if(c)c.onclick=()=>{room.act("x",{k:"pick",v:myVote});sfx("tap")};
    return;
  }
  myVote=null;const [a,b]=P.roster;
  stage.innerHTML=`<section class="o-card o-result o-hero"><div class="o-emo">${x.match?"💞":"😅"}</div><h1 class="o-h">${x.match?"نفس الجواب!":"مو نفس الجواب"}</h1><p class="o-sub">${esc(x.t)}</p></section>
    <section class="o-card"><div class="o-tbl">${[a,b].map(id=>`<div class="o-tr ${x.match?"first":""}">${av(avOf(id),34)}<span>${esc(nameOf(id))}${id===x.subj&&!x.point?((P.names[id]||{}).g==="f"?" (عن حالها)":" (عن حالو)"):""}</span><b style="font-size:1rem">${esc(optLabel(x,x.picks[id]))}</b></div>`).join("")}</div>${meter}</section>
    <button class="o-btn" id="nx" type="button">${x.i+1>=x.len?"🏁 النتيجة":"السؤال الجاي ←"}</button>`;
  $("#nx").onclick=()=>room.act("x",{k:"next"});
}

/* --- سلّم الحقيقة --- */
function truthStart(){const ids=room.players.map(p=>p.id);if(ids.length!==2)return;beginGame(ids);
  H.x={turn:0,total:12,used:H.tused||(H.tused={})};truthQ();push()}
function truthQ(){const x=H.x;x.ans=H.roster[x.turn%2];const other=H.roster.find(i=>i!==x.ans);x.lv=Math.min(6,1+Math.floor(x.turn/2));
  const pool=(typeof CQ!=="undefined"?CQ:[[1,"","شو أكتر شي {بتحبه|بتحبيه} بـ{O}؟"]]).filter(q=>q[0]===x.lv&&q[1]===""&&!/\{(MET|OMOM|OFRIEND|OZ|OZT|OREL|S)\}/.test(q[2]));
  const q=pickFresh(pool.length?pool:CQ,z=>z[2],x.used,"truth");x.q=cqfill(q[2],pinfo(x.ans),pinfo(other));x.st="q";x.res=null}
function renderTruth(){
  if(P.phase==="end")return renderEnd();
  const x=P.x;if(!x)return;if(!P.roster.includes(me().id))return waitNext();
  const mine=x.ans===me().id,ansN=nameOf(x.ans),LVN=["","☕ دفا","🙂 صراحة","🌶 حامي","🔥 نار","⚠️ خطر","😈 الحقيقة المرّة"];
  const head=`<section class="o-card o-hero"><p class="o-k">سلّم الحقيقة · الدرجة ${x.lv} من 6 · ${LVN[x.lv]} · ${PTS[x.lv]} نقاط</p>
    <p class="o-sub">${mine?"🎤 دورك تجاوب":`🎤 دور ${esc(ansN)} يجاوب`}</p><h1 class="o-h">${esc(x.q)}</h1></section>
    <div class="o-progress"><i style="width:${(x.turn)/x.total*100}%"></i></div>`;
  if(x.st==="q"){
    stage.innerHTML=head+(mine?`<section class="o-card"><p class="o-note">جاوب بصوتك (أو بمكالمة إذا كل واحد بمكان)، وبعدين اكبس «جاوبت». إذا ما بدك، سلّم.</p>
      <button class="o-btn" id="ok" type="button">✅ جاوبت</button><button class="o-btn alt" id="no" type="button">🏳️ بسلّم</button></section>`
      :`<p class="o-wait">ناطرين ${esc(ansN)} يجاوب ${dots()}</p>`)+scoreTable();
    if(mine){$("#ok").onclick=()=>room.act("x",{k:"ans"});$("#no").onclick=()=>room.act("x",{k:"ans",surr:true})}
    return;
  }
  if(x.st==="judge"){
    stage.innerHTML=head+(!mine?`<section class="o-card"><p class="o-k">إنت الحَكَم</p><h2 class="o-h" style="font-size:1.2rem">جواب ${esc(ansN)} كان مقنع؟</h2>
      <div class="o-row"><button class="o-btn" id="y" type="button">👍 مقنع</button><button class="o-btn alt" id="n" type="button">👎 مو مقنع</button></div></section>`
      :`<p class="o-wait">ناطرين حكم ${esc(nameOf(P.roster.find(i=>i!==me().id)))} ${dots()}</p>`)+scoreTable();
    if(!mine){$("#y").onclick=()=>room.act("x",{k:"judge",ok:true});$("#n").onclick=()=>room.act("x",{k:"judge",ok:false})}
    return;
  }
  const r=x.res;
  stage.innerHTML=head+`<section class="o-card o-result"><div class="o-emo">${r.surr?"🏳️":r.ok?"✅":"❌"}</div><h2 class="o-h">${r.surr?`${esc(ansN)} سلّم`:r.ok?`+${r.pts} لـ ${esc(ansN)}`:"الجواب ما أقنع"}</h2></section>
    ${scoreTable()}<button class="o-btn" id="nx" type="button">${x.turn+1>=x.total?"🏁 النتيجة":"الدور الجاي ←"}</button>`;
  $("#nx").onclick=()=>room.act("x",{k:"next"});
}

/* --- مافيا الحارة --- */
const MR={
  killer:{n:"القاتل",t:"m",e:"🔪",c:"#E5383B",d:"كل ليلة بتختار شخص لتقتله."},
  silencer:{n:"المُسكِت",t:"m",e:"🤐",c:"#E5383B",d:"كل ليلة بتختار شخص بيتسكّت بالنهار: ما بيحكي ولا بيصوّت."},
  nurse:{n:"بنت الصالحة",t:"g",e:"🩺",c:"#22BFA0",d:"كل ليلة بتسعفي شخص وبتحميه من الموت. مو نفس الشخص ليلتين ورا بعض، وحالك مرة وحدة بس."},
  sheikh:{n:"شيخ الصالحين",t:"g",e:"🕌",c:"#FFB72B",d:"من النهار التاني بتقدر تكشف حالك مرة وحدة، وبتختار شخص معك للجنة. إذا اتفقتو على حدا بيطلع، وإذا لأ إنت بتقرر بين الاسمين."},
  avenger:{n:"الولد الصالح",t:"g",e:"🔥",c:"#FF8A5B",d:"إذا قتلتك المافيا بالليل، بتاخد معك شخص من اختيارك."},
  citizen:{n:"مواطن صالح",t:"g",e:"🙂",c:"#9F91F6",d:"ما عندك قدرة خاصة. سلاحك عقلك وصوتك."}
};
const isM=r=>r==="killer"||r==="silencer";
function mafiaStart(){
  const narr=H.mmode!=="auto";
  const ids=room.players.map(p=>p.id).filter(id=>!(narr&&id===me().id));
  if(ids.length<5){toast("لازم 5 لاعبين على الأقل"+(narr?" غير الراوي":""));return}
  beginGame(ids);
  const n=ids.length,roles=["killer","silencer","nurse","sheikh"];if(n>=8)roles.push("avenger");while(roles.length<n)roles.push("citizen");
  const sh=shuffle(ids),R={};sh.forEach((id,i)=>R[id]=roles[i]);
  H.x={mode:narr?"narr":"auto",roles:R,alive:Object.fromEntries(ids.map(i=>[i,true])),day:0,st:"deal",seen:{},night:{},lastProt:null,selfProt:false,
    silenced:null,dawn:null,aven:null,sheikhUsed:false,sheikhOut:null,comm:null,votes:{},vres:null,winner:null,log:[]};
  ids.forEach(mafPriv);push();
  sayH("وزّعنا الأدوار. كل واحد يشوف ورقته بالسر.");
}
function sayH(t){if(room&&room.host)try{TG.say(t)}catch(e){}}
function mafPriv(id){const x=H.x;if(!x||!x.roles[id])return;const r=x.roles[id];
  const d={role:r,mates:isM(r)?Object.keys(x.roles).filter(i=>isM(x.roles[i])&&i!==id):[]};
  if(r==="nurse"){d.lastProt=x.lastProt;d.selfProt=x.selfProt}
  if(id===me().id)V=d;else room.sendTo(id,"priv",d)}
function alive(){return Object.keys(H.x.alive).filter(i=>H.x.alive[i])}
function killActor(){const x=H.x;const k=Object.keys(x.roles).find(i=>x.roles[i]==="killer"&&x.alive[i]);if(k)return k;return Object.keys(x.roles).find(i=>x.roles[i]==="silencer"&&x.alive[i])||null}
function nightJobs(){const x=H.x,j={},k=killActor();if(k)j[k]="kill";
  const s=Object.keys(x.roles).find(i=>x.roles[i]==="silencer"&&x.alive[i]);if(s&&s!==k)j[s]="sil";
  const nu=Object.keys(x.roles).find(i=>x.roles[i]==="nurse"&&x.alive[i]);if(nu)j[nu]="prot";return j}
function mafPub(){const x=H.x;const deadRoles={};for(const i in x.alive)if(!x.alive[i])deadRoles[i]=x.roles[i];
  return {mode:x.mode,day:x.day,st:x.st,alive:alive(),deadRoles,seen:Object.keys(x.seen),nightN:Object.keys(x.night).length,nightTot:Object.keys(x.jobs||{}).length,
    dawn:x.dawn,silenced:x.silenced,aven:x.aven?{id:x.aven.id,by:x.aven.by}:null,sheikhOut:x.sheikhOut,sheikhUsed:x.sheikhUsed,
    comm:x.comm?{a:x.comm.a,b:x.comm.b,picked:Object.keys(x.comm.picks),picks:x.st==="sheikhDecide"?x.comm.picks:null}:null,
    voted:Object.keys(x.votes),vres:x.vres,winner:x.winner,roles:x.st==="over"?x.roles:null,jobs:x.st==="night"?x.jobs:null,log:x.log.slice(-8)}}
function mlog(t){H.x.log.push(t)}
function checkWin(){const a=alive(),m=a.filter(i=>isM(H.x.roles[i])).length,g=a.length-m;
  if(m===0)H.x.winner="g";else if(m>=g)H.x.winner="m";
  if(H.x.winner){H.x.st="over";H.phase="play";
    for(const id of H.roster){const mine=isM(H.x.roles[id])?"m":"g";addPts(id,mine===H.x.winner?3:0)}
    sayH(H.x.winner==="g"?"الصالحين ربحو! خلصنا من المافيا.":"المافيا ربحت! سيطرو على الحارة.");return true}return false}
function mafNight(){const x=H.x;x.st="night";x.night={};x.silenced=null;x.dawn=null;x.vres=null;x.votes={};x.jobs=nightJobs();
  Object.keys(x.roles).filter(i=>x.roles[i]==="nurse").forEach(mafPriv);
  sayH("الليل إجا. كل الحارة تنام. المافيا والصالحين اللي عندهن شغل، يختارو من موبايلاتهن.");push()}
function mafDawn(){const x=H.x,N=x.night;x.day++;
  const kill=N.kill,prot=N.prot;let killed=null,saved=false;
  if(kill&&kill!==prot)killed=kill;else if(kill&&kill===prot)saved=true;
  const nu=Object.keys(x.jobs).find(i=>x.jobs[i]==="prot");
  if(nu&&prot){x.lastProt=prot;if(prot===nu)x.selfProt=true}else x.lastProt=null;
  x.silenced=N.sil&&N.sil!==killed?N.sil:null;
  x.dawn={killed,saved};x.jobs={};
  if(killed){x.alive[killed]=false;mlog(`الليلة ${x.day}: انقتل ${nameOf(killed)} (${MR[x.roles[killed]].n})`)}else mlog(`الليلة ${x.day}: ما حدا مات`);
  sayH(killed?`صباح الخير. للأسف انقتل ${nameOf(killed)} الليلة.`:"صباح الخير. الحمد لله، ما حدا مات الليلة.");
  if(killed&&x.roles[killed]==="avenger"){x.aven={id:killed,by:"night"};x.st="avenge";push();return}
  if(checkWin()){push();return}
  x.st="day";push()}
function mafAct(d,f){
  const x=H.x,host=f===me().id&&room.host,narr=x.mode==="narr";
  const ctl=host;   // المضيف بيتحكّم بالانتقالات (راوي أو لاعب)
  const live=id=>x.alive[id];
  switch(d.k){
    case "seen":if(x.st==="deal"&&x.roles[f]){x.seen[f]=1;push()}return;
    case "go":{if(!ctl)return;
      if(d.to==="night"&&["deal","voteRes","day"].includes(x.st)){if(x.st==="day"&&!d.skipVote)return;mafNight();return}
      if(d.to==="dawn"&&x.st==="night"){mafDawn();return}
      if(d.to==="vote"&&x.st==="day"){x.st="vote";x.votes={};sayH("وقت التصويت. كل واحد يصوّت من موبايله مين بدّو يطلع.");push();return}
      if(d.to==="tally"&&x.st==="vote"){mafTally();return}
      if(d.to==="lobby"&&x.st==="over"){backToLobby();return}
      return}
    case "night":{const job=x.jobs&&x.jobs[f];if(x.st!=="night"||!job||!live(d.t))return;
      if(job==="kill"&&isM(x.roles[d.t]))return;
      if(job==="prot"&&(d.t===x.lastProt||(d.t===f&&x.selfProt)))return;
      x.night[job]=d.t;push();
      if(Object.keys(x.jobs).every(i=>x.night[x.jobs[i]]))setTimeout(()=>{if(H&&H.x===x&&x.st==="night")mafDawn()},1800);
      return}
    case "avenge":{if(x.st!=="avenge"||f!==x.aven.id||!live(d.t)||d.t===f)return;
      x.alive[d.t]=false;x.aven.took=d.t;mlog(`${nameOf(f)} (الولد الصالح) أخد معه ${nameOf(d.t)} (${MR[x.roles[d.t]].n})`);
      sayH(`الولد الصالح أخد معه ${nameOf(d.t)}.`);
      if(checkWin()){push();return}x.st=x.aven.by==="vote"?"voteRes":"day";push();return}
    case "sheikh":{if(x.st!=="day"||x.roles[f]!=="sheikh"||!live(f)||x.sheikhUsed||x.day<2||x.silenced===f)return;
      x.sheikhUsed=true;x.sheikhOut=f;x.st="sheikhPick";mlog(`${nameOf(f)} كشف حاله: شيخ الصالحين`);sayH(`${nameOf(f)} كشف ورقته. هو شيخ الصالحين! هلّق بيختار شخص معه للجنة.`);push();return}
    case "partner":{if(x.st!=="sheikhPick"||f!==x.sheikhOut||!live(d.t)||d.t===f)return;
      x.comm={a:f,b:d.t,picks:{}};x.st="committee";sayH(`اللجنة: ${nameOf(f)} و ${nameOf(d.t)}. كل واحد يختار بالسر.`);push();return}
    case "cpick":{if(x.st!=="committee"||![x.comm.a,x.comm.b].includes(f)||!live(d.t))return;
      x.comm.picks[f]=d.t;push();
      const pa=x.comm.picks[x.comm.a],pb=x.comm.picks[x.comm.b];
      if(pa&&pb){if(pa===pb)return mafCommKill(pa,true);x.st="sheikhDecide";push()}
      return}
    case "decide":{if(x.st!=="sheikhDecide"||f!==x.comm.a)return;const ps=[x.comm.picks[x.comm.a],x.comm.picks[x.comm.b]];if(!ps.includes(d.t))return;mafCommKill(d.t,false);return}
    case "vote":{if(x.st!=="vote"||!live(f)||x.silenced===f)return;if(d.t!=="skip"&&(!live(d.t)||d.t===f))return;
      x.votes[f]=d.t;push();
      const voters=alive().filter(i=>i!==x.silenced&&online(i));
      if(voters.every(i=>x.votes[i]))setTimeout(()=>{if(H&&H.x===x&&x.st==="vote")mafTally()},1200);
      return}
  }
}
function mafCommKill(t,agreed){const x=H.x;x.alive[t]=false;x.comm.out=t;x.comm.agreed=agreed;
  mlog(`اللجنة طلّعت ${nameOf(t)} (${MR[x.roles[t]].n})`);sayH(`اللجنة طلّعت ${nameOf(t)}. وكان ${MR[x.roles[t]].n}.`);
  x.vres={out:t,counts:{},comm:true};if(checkWin()){push();return}x.st="voteRes";push()}
function mafTally(){const x=H.x,cnt={};for(const v of Object.values(x.votes))if(v!=="skip")cnt[v]=(cnt[v]||0)+1;
  const max=Math.max(0,...Object.values(cnt)),top=Object.keys(cnt).filter(k=>cnt[k]===max);
  const out=max>0&&top.length===1?top[0]:null;x.vres={out,counts:cnt,tie:top.length>1};
  if(out){x.alive[out]=false;mlog(`النهار ${x.day}: الحارة طلّعت ${nameOf(out)} (${MR[x.roles[out]].n})`);sayH(`الحارة طلّعت ${nameOf(out)}. وكان ${MR[x.roles[out]].n}.`)}
  else{mlog(`النهار ${x.day}: ما حدا طلع`);sayH("ما حدا طلع اليوم.")}
  if(checkWin()){push();return}x.st="voteRes";push()}
let lastMs="";
function mafSound(x){const k=x.day+":"+x.st;if(k===lastMs)return;lastMs=k;myVote=null;peek=false;if(x.st==="over")saveEnd();
  sfx(x.st==="night"?"night":x.st==="day"?"dawn":x.st==="vote"?"gong":x.st==="over"?"reveal":x.st==="voteRes"||x.st==="avenge"?"boom":"whoosh")}

function renderMafia(){
  const x=P.x;if(!x)return;const host=room.host,narr=x.mode==="narr",iAmNarr=host&&narr;
  const mid=me().id,inGame=P.roster.includes(mid),alive_=x.alive.includes(mid),myR=V&&V.role,R_=myR&&MR[myR];
  const nm=id=>esc(nameOf(id)),rn=r=>MR[r]?MR[r].e+" "+MR[r].n:"";
  const chip=id=>`<span class="o-tr" style="display:inline-flex;padding:4px 10px">${av(avOf(id),24)} ${nm(id)}</span>`;
  const deadList=Object.keys(x.deadRoles).length?`<section class="o-card"><p class="o-k">اللي طلعو</p><div class="o-tbl">${Object.keys(x.deadRoles).map(id=>`<div class="o-tr">${av(avOf(id),30)}<span>💀 ${nm(id)}</span><b style="font-size:.9rem">${rn(x.deadRoles[id])}</b></div>`).join("")}</div></section>`:"";
  const logBox=x.log.length?`<section class="o-card"><p class="o-k">شو صار</p>${x.log.map(t=>`<p class="o-note">• ${esc(t)}</p>`).join("")}</section>`:"";
  // لوحة الراوي
  const god=iAmNarr?`<section class="o-card" style="box-shadow:inset 0 0 0 2px var(--saffron)"><p class="o-k">🎙️ لوحة الراوي (إلك بس)</p><div class="o-tbl">${P.roster.map(id=>{const r=H.x.roles[id];const job=H.x.jobs&&H.x.jobs[id];const pick=job&&H.x.night[job];
      return `<div class="o-tr" style="${H.x.alive[id]?"":"opacity:.45"}">${av(avOf(id),30)}<span>${nm(id)}</span><span class="o-note">${rn(r)}</span>${x.st==="night"&&job?`<b style="font-size:.85rem">${pick?"✓ "+nm(pick):"…"}</b>`:""}</div>`}).join("")}</div></section>`:"";
  const ctl=html=>host?html:"";
  let main="";
  if(x.st==="deal"){
    const seen=x.seen.includes(mid);
    main=inGame?`<section class="o-card"><p class="o-k">مافيا الحارة</p><h1 class="o-h">شوف ورقتك بالسر 🤫</h1></section>
      ${V?`<button class="o-secret ${peek?(R_.t==="m"?"spy":"civ"):""}" id="card" type="button">${peek?`<span class="big">${R_.e} ${R_.n}</span><span>${esc(R_.d)}</span>${V.mates.length?`<span>معك بالمافيا: <b>${V.mates.map(nm).join("، ")}</b></span>`:""}`:`<span class="big">👆</span><span>اكبس لتشوف دورك</span>`}</button>`:`<p class="o-wait">عم يوصل دورك ${dots()}</p>`}
      ${seen?`<p class="o-wait">✓ شفتو (${x.seen.length}/${P.roster.length}) ${dots()}</p>`:`<button class="o-btn alt" id="seen" type="button" ${peek?"":"disabled"}>✓ شفت دوري</button>`}`
      :`<section class="o-card o-hero"><div class="o-emo">🃏</div><h1 class="o-h">عم يشوفو أدوارهن</h1><p class="o-sub">${x.seen.length}/${P.roster.length} شافو</p></section>`;
    main+=ctl(`<button class="o-btn" id="toNight" type="button">🌙 يلا الليل ${x.seen.length<P.roster.length?`(${x.seen.length}/${P.roster.length})`:""}</button>`);
  }
  else if(x.st==="night"){
    let myJob=null;if(inGame&&alive_&&V){if(myR==="nurse")myJob="prot";else if(isM(myR)){const k=V.mates.length&&myR==="silencer"&&x.alive.includes(V.mates[0])?"sil":"kill";myJob=myR==="killer"?"kill":k}}
    main=`<section class="o-card o-hero"><div class="o-emo">🌙</div><h1 class="o-h">الليلة ${x.day+1}</h1><p class="o-sub">${myJob?"عندك شغل الليلة. اختار بالسر:":"سكّر عيونك ونام… 😴"}</p></section>`;
    if(myJob){
      const lbl={kill:"🔪 مين بدك تقتل؟",sil:"🤐 مين بدك تسكّت بكرا؟",prot:"🩺 مين بدك تسعفي؟"}[myJob];
      const can=id=>myJob==="kill"?!(V.mates.includes(id)||id===mid):myJob==="prot"?!(id===V.lastProt||(id===mid&&V.selfProt)):id!==mid;
      main+=`<section class="o-card"><p class="o-k">${lbl}</p><div class="o-votes">${x.alive.filter(can).map(id=>`<button class="o-vote" type="button" data-t="${id}" aria-pressed="${myVote===id}">${av(avOf(id),40)}<span>${nm(id)}${id===mid?" (أنا)":""}</span></button>`).join("")}</div>
        ${myJob==="prot"?`<p class="o-note">ما فيكي تسعفي نفس الشخص ليلتين ورا بعض، وحالك مرة وحدة بس.</p>`:""}
        <button class="o-btn" id="nact" type="button" ${myVote?"":"disabled"}>ثبّت</button><p class="o-note" id="nmsg"></p></section>`;
    }
    main+=`<div class="o-progress"><i style="width:${x.nightTot?x.nightN/x.nightTot*100:0}%"></i></div>`;
    main+=ctl(`<button class="o-btn ghost" id="toDawn" type="button">☀️ الصبح هلّق (${x.nightN}/${x.nightTot} خلصو)</button>`);
  }
  else if(x.st==="avenge"){
    const me_=x.aven.id===mid;
    main=`<section class="o-card o-hero" style="--g:#FF8A5B"><div class="o-emo">🔥</div><h1 class="o-h">${nm(x.aven.id)} هو الولد الصالح!</h1><p class="o-sub">${me_?"اختار شخص تاخدو معك:":"ناطرين يختار مين ياخد معه…"}</p></section>`;
    if(me_)main+=`<section class="o-card"><div class="o-votes">${x.alive.map(id=>`<button class="o-vote" type="button" data-t="${id}" aria-pressed="${myVote===id}">${av(avOf(id),40)}<span>${nm(id)}</span></button>`).join("")}</div><button class="o-btn" id="avg" type="button" ${myVote?"":"disabled"}>خدو معي</button></section>`;
  }
  else if(x.st==="day"){
    const d=x.dawn;const sil=x.silenced;
    main=`<section class="o-card o-hero"><div class="o-emo">☀️</div><p class="o-k">النهار ${x.day}</p><h1 class="o-h">${d&&d.killed?`انقتل ${nm(d.killed)} 💀`:"ما حدا مات الليلة 🙏"}</h1>
      ${d&&d.killed?`<p class="o-sub">وكان: <b>${rn(x.deadRoles[d.killed])}</b></p>`:""}
      ${x.aven&&x.aven.by==="night"&&P.x.deadRoles?"":""}
      ${sil?`<p class="o-sub">🤐 ${nm(sil)} متسكّت اليوم: ما بيحكي ولا بيصوّت.</p>`:""}
      ${x.sheikhOut?`<p class="o-sub">🕌 ${nm(x.sheikhOut)} هو شيخ الصالحين (مكشوف)</p>`:""}</section>
      <section class="o-card"><p class="o-sub">احكو مع بعض: مين المافيا؟ ${alive_&&inGame?"":"(إنت برّا اللعبة، فيك تتفرّج بس)"}</p></section>`;
    if(inGame&&alive_&&myR==="sheikh"&&!x.sheikhUsed&&sil!==mid)main+=x.day>=2?`<button class="o-btn alt" id="shk" type="button" style="box-shadow:inset 0 0 0 2px #FFB72B">🕌 اكشف حالي: أنا شيخ الصالحين</button>`:`<p class="o-note" style="text-align:center">🕌 فيك تكشف حالك من النهار التاني.</p>`;
    main+=ctl(`<button class="o-btn" id="toVote" type="button">🗳️ للتصويت</button>`);
  }
  else if(x.st==="sheikhPick"){
    const me_=x.sheikhOut===mid;
    main=`<section class="o-card o-hero" style="--g:#FFB72B"><div class="o-emo">🕌</div><h1 class="o-h">${nm(x.sheikhOut)} شيخ الصالحين!</h1><p class="o-sub">${me_?"اختار شخص يكون معك باللجنة:":"عم يختار شخص للجنة…"}</p></section>`;
    if(me_)main+=`<section class="o-card"><div class="o-votes">${x.alive.filter(i=>i!==mid).map(id=>`<button class="o-vote" type="button" data-t="${id}" aria-pressed="${myVote===id}">${av(avOf(id),40)}<span>${nm(id)}</span></button>`).join("")}</div><button class="o-btn" id="ptn" type="button" ${myVote?"":"disabled"}>هاد معي</button></section>`;
  }
  else if(x.st==="committee"||x.st==="sheikhDecide"){
    const inC=[x.comm.a,x.comm.b].includes(mid),picked=x.comm.picked.includes(mid);
    main=`<section class="o-card o-hero" style="--g:#FFB72B"><div class="o-emo">⚖️</div><h1 class="o-h">اللجنة: ${nm(x.comm.a)} و ${nm(x.comm.b)}</h1><p class="o-sub">${x.st==="committee"?"كل واحد منهن بيختار بالسر مين يطلع. إذا اتفقو بيطلع، وإذا لأ الشيخ بيقرر.":"ما اتفقو! الشيخ هلّق بيختار بين الاسمين."}</p></section>`;
    if(x.st==="committee"&&inC&&!picked)main+=`<section class="o-card"><div class="o-votes">${x.alive.filter(i=>i!==mid).map(id=>`<button class="o-vote" type="button" data-t="${id}" aria-pressed="${myVote===id}">${av(avOf(id),40)}<span>${nm(id)}</span></button>`).join("")}</div><button class="o-btn" id="cpk" type="button" ${myVote?"":"disabled"}>ثبّت اختياري</button></section>`;
    else if(x.st==="committee")main+=`<p class="o-wait">${inC?"✓ اخترت. ":""}ناطرين اللجنة (${x.comm.picked.length}/2) ${dots()}</p>`;
    if(x.st==="sheikhDecide"){const ps=[x.comm.picks[x.comm.a],x.comm.picks[x.comm.b]];
      main+=mid===x.comm.a?`<section class="o-card"><p class="o-k">الشيخ: اختار واحد من الاسمين</p><div class="o-votes">${ps.map(id=>`<button class="o-vote" type="button" data-t="${id}" aria-pressed="${myVote===id}">${av(avOf(id),40)}<span>${nm(id)}</span></button>`).join("")}</div><button class="o-btn" id="dcd" type="button" ${myVote?"":"disabled"}>هاد بيطلع</button></section>`
      :`<p class="o-wait">الاسمين: ${ps.map(nm).join(" و ")}. ناطرين الشيخ ${dots()}</p>`}
  }
  else if(x.st==="vote"){
    const can=inGame&&alive_&&x.silenced!==mid,voted=x.voted.includes(mid);
    main=`<section class="o-card o-hero"><div class="o-emo">🗳️</div><h1 class="o-h">مين بدكن تطلّعو؟</h1><p class="o-sub">${can?"صوّت بالسر من موبايلك.":x.silenced===mid?"🤐 إنت متسكّت اليوم، ما فيك تصوّت.":"إنت برّا اللعبة."}</p></section>`;
    if(can&&!voted)main+=`<section class="o-card"><div class="o-votes">${x.alive.filter(i=>i!==mid).map(id=>`<button class="o-vote" type="button" data-t="${id}" aria-pressed="${myVote===id}">${av(avOf(id),40)}<span>${nm(id)}</span></button>`).join("")}
      <button class="o-vote" type="button" data-t="skip" aria-pressed="${myVote==="skip"}"><span style="font-size:1.6rem">🤷</span><span>ما بدي طلّع حدا</span></button></div><button class="o-btn" id="mv" type="button" ${myVote?"":"disabled"}>ثبّت صوتي</button></section>`;
    main+=`<p class="o-wait">${voted?"✓ صوّتت. ":""}صوّتو ${x.voted.length} ${dots()}</p>`+ctl(`<button class="o-btn ghost" id="tally" type="button">اكشف النتيجة هلّق</button>`);
  }
  else if(x.st==="voteRes"){
    const r=x.vres||{};
    main=`<section class="o-card o-hero o-result"><div class="o-emo">${r.out?"⚰️":"🤷"}</div><h1 class="o-h">${r.out?`${r.comm?"اللجنة":"الحارة"} طلّعت ${nm(r.out)}`:r.tie?"تعادل! ما حدا طلع":"ما حدا طلع"}</h1>
      ${r.out?`<p class="o-sub">وكان: <b>${rn(x.deadRoles[r.out])}</b></p>`:""}</section>
      ${Object.keys(r.counts||{}).length?`<section class="o-card"><div class="o-tbl">${Object.keys(r.counts).sort((a,b)=>r.counts[b]-r.counts[a]).map(id=>`<div class="o-tr">${av(avOf(id),30)}<span>${nm(id)}</span><b>${r.counts[id]}</b></div>`).join("")}</div></section>`:""}`;
    main+=ctl(`<button class="o-btn" id="toNight" type="button">🌙 الليل</button>`);
  }
  else if(x.st==="over"){
    main=`<section class="o-card o-hero o-result" style="--g:${x.winner==="m"?"#E5383B":"#22BFA0"}"><div class="o-emo">${x.winner==="m"?"🔪":"🏆"}</div><h1 class="o-h">${x.winner==="m"?"المافيا ربحت!":"الصالحين ربحو!"}</h1>
      ${inGame&&myR?`<p class="o-sub">${(isM(myR)?"m":"g")===x.winner?"🎉 فريقك ربح (+3)":"فريقك خسر هالمرة"}</p>`:""}</section>
      <section class="o-card"><p class="o-k">كل الأدوار</p><div class="o-tbl">${P.roster.map(id=>`<div class="o-tr" style="${x.alive.includes(id)?"":"opacity:.6"}">${av(avOf(id),30)}<span>${x.alive.includes(id)?"":"💀 "}${nm(id)}</span><b style="font-size:.9rem">${rn(x.roles[id])}</b></div>`).join("")}</div></section>`+logBox+scoreTable()
      +ctl(`<button class="o-btn" id="again" type="button">🔁 جولة جديدة</button><button class="o-btn alt" id="lobbyB" type="button">رجوع للغرفة</button>`);
  }
  const roleBar=inGame&&V&&x.st!=="deal"&&x.st!=="over"?`<button class="o-btn ghost" id="myrole" type="button">${peek?`${R_.e} ${R_.n}${V.mates.length?" · معك: "+V.mates.map(nm).join("، "):""}`:"👁️ تذكّر دوري"}${alive_?"":" · 💀 طلعت"}</button>`:"";
  stage.innerHTML=main+(x.st!=="over"?deadList:"")+roleBar+god+(x.st!=="over"&&iAmNarr?logBox:"");
  // أحداث
  const c=$("#card");if(c)c.onclick=()=>{peek=!peek;sfx("tap");render()};
  const sn=$("#seen");if(sn)sn.onclick=()=>{peek=false;room.act("x",{k:"seen"})};
  const mr=$("#myrole");if(mr)mr.onclick=()=>{peek=!peek;render()};
  document.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>{myVote=b.dataset.t;sfx("tap");document.querySelectorAll("[data-t]").forEach(z=>z.setAttribute("aria-pressed",z===b));document.querySelectorAll("#nact,#avg,#ptn,#cpk,#dcd,#mv").forEach(z=>z.disabled=false)});
  const send=(k)=>{if(!myVote)return;room.act("x",{k,t:myVote});sfx("good");const m=$("#nmsg");if(m)m.textContent="✓ وصل اختيارك. فيك تغيّرو قبل الصبح.";else{myVote=null}};
  const on=(id,f)=>{const e=$(id);if(e)e.onclick=f};
  on("#nact",()=>send("night"));on("#avg",()=>send("avenge"));on("#ptn",()=>send("partner"));on("#cpk",()=>send("cpick"));on("#dcd",()=>send("decide"));on("#mv",()=>send("vote"));
  on("#shk",()=>{room.act("x",{k:"sheikh"});sfx("gong")});
  on("#toNight",()=>{myVote=null;room.act("x",{k:"go",to:"night"})});on("#toDawn",()=>room.act("x",{k:"go",to:"dawn"}));
  on("#toVote",()=>{myVote=null;room.act("x",{k:"go",to:"vote"})});on("#tally",()=>room.act("x",{k:"go",to:"tally"}));
  on("#again",()=>{H.totals=H.totals||{};mafiaStart()});on("#lobbyB",backToLobby);
}

/* --- الميدان: جرس لكل فريق --- */
const MTEAMS=[{n:"الصقور",c:"#FF6B57"},{n:"النمور",c:"#6F8DF0"},{n:"الذئاب",c:"#3CCFAE"},{n:"النسور",c:"#9F91F6"}];
function maydanStart(){
  const ids=shuffle(room.players.map(p=>p.id).filter(id=>id!==me().id));if(ids.length<2){toast("لازم لاعبين اتنين على الأقل غيرك");return}
  const k=ids.length<=5?2:ids.length<=8?3:4,teams=MTEAMS.slice(0,k).map(t=>({n:t.n,c:t.c,members:[]})),teamOf={};
  ids.forEach((id,i)=>{teams[i%k].members.push(id);teamOf[id]=i%k});
  beginGame(ids);H.x={teams,teamOf};
  // تجهيز لوحة الميدان على هالجهاز
  try{const ms=JSON.parse(localStorage.getItem("maydan_setup")||"null")||{size:"quick"};
    ms.teams=teams.map(t=>t.n);ms.people=ids.map(i=>nameOf(i));ms.members=teams.map(t=>t.members.map(i=>nameOf(i)));ms.colors=teams.map(t=>t.c);
    localStorage.setItem("maydan_setup",JSON.stringify(ms));localStorage.removeItem("maydan_state");
    localStorage.setItem("tg_online_maydan",JSON.stringify({code:room.code,teams:teams.map(t=>({n:t.n,c:t.c,members:t.members})),teamOf,roster:ids,names:H.names}));}catch(e){}
  push();
}
function renderMaydan(){
  const x=P.x;if(!x)return;const host=room.host,mid=me().id;
  if(host){
    stage.innerHTML=`<section class="o-card o-hero"><div class="o-emo">👑</div><h1 class="o-h">الفرق جاهزة</h1><p class="o-sub">افتح اللوحة على هالجهاز (أو وصّلو عالتلفزيون). كل فريق بيكبس الجرس من موبايلاتو، وإنت المقدّم.</p></section>
      ${x.teams.map(t=>`<section class="o-card" style="box-shadow:inset 0 0 0 2px ${t.c}"><p class="o-k" style="color:${t.c}">${esc(t.n)}</p><div class="o-pl">${t.members.map(id=>`<div class="o-p">${av(avOf(id),40)}<span>${esc(nameOf(id))}</span></div>`).join("")}</div></section>`).join("")}
      <button class="o-btn" id="board" type="button">🎬 افتح لوحة الميدان</button>
      <button class="o-btn ghost" id="reshuf" type="button">🔀 وزّع الفرق من جديد</button>
      <button class="o-btn ghost" id="lobbyB" type="button">رجوع للغرفة</button>`;
    $("#board").onclick=async()=>{const c=room.code;push(true);await room.leave();room=null;location.href="maydan.html?room="+c};
    $("#reshuf").onclick=maydanStart;$("#lobbyB").onclick=backToLobby;
    return;
  }
  const ti=x.teamOf[mid];
  if(ti==null)return waitNext();
  const live=x.live,T=(live&&live.teams&&live.teams[ti])||x.teams[ti],col=T.c||x.teams[ti].c;
  const can=live&&live.can&&live.can[ti],bz=live?live.buzzer:null,mine=bz===ti;
  const msg=!x.board?"ناطرين المقدّم يفتح اللوحة…":mine?"🔔 فريقكن كبس أول! جاوبو":bz!=null&&live.open===false&&bz!==ti&&live.teams[bz]?`${esc(live.teams[bz].n)} كبسو قبلكن`:can?"اكبس إذا بتعرف الجواب!":"الجرس مسكّر هلّق";
  stage.innerHTML=`<section class="o-card o-hero" style="--g:${col}"><p class="o-k" style="color:${col}">فريقك</p><h1 class="o-h">${esc(T.n)}</h1>
      <p class="o-sub">${x.teams[ti].members.map(id=>esc(nameOf(id))).join("، ")}</p></section>
    <button class="o-buzz ${can?"on":""} ${mine?"won":""}" id="bz" type="button" style="--c:${col}" ${can?"":"disabled"} aria-label="جرس الفريق"><span>🔔</span><b>${can?"اكبس!":mine?"إلكن!":"…"}</b></button>
    <p class="o-wait" style="font-size:1.05rem">${msg}</p>
    ${live&&live.teams?`<section class="o-card"><p class="o-k">النقاط</p><div class="o-tbl">${live.teams.map((t,i)=>`<div class="o-tr ${i===ti?"first":""}"><span style="width:14px;height:14px;border-radius:50%;background:${t.c};display:inline-block"></span><span>${esc(t.n)}</span>${live.turn===i&&live.phase==="board"?'<span class="o-note">دورهن يختارو</span>':""}<b>${t.score}</b></div>`).join("")}</div></section>`:""}`;
  const b=$("#bz");if(b)b.onclick=()=>{room.act("x",{k:"buzz"});sfx("buzz");try{navigator.vibrate&&navigator.vibrate(60)}catch(e){};b.disabled=true};
}

/* --- مستحيل تكملوا للآخر (لشخصين، كل واحد بموبايلو) --- */
function impStart(){const ids=room.players.map(p=>p.id);if(ids.length!==2)return;beginGame(ids);
  const per=[0,2,2,2,2,2],plan=[];
  const pool=(typeof BANK!=="undefined"?BANK:[]).filter(q=>!q[3]&&!/\{(ANNOY|LAST|PROMISE|INL|Z)\}/.test(q[2]));
  const used={};
  for(let lv=1;lv<=5;lv++){const cand=pool.filter(q=>q[0]===lv);for(let i=0;i<per[lv]&&cand.length;i++){const q=pickFresh(cand,z=>z[2],used,"imp"+lv);plan.push({lv,ty:q[1],t:q[2]})}}
  H.x={plan,k:0,hearts:3,jokers:2,done:0,refused:0,picks:{},end:null};impQ();push()}
function impQ(){const x=H.x,q=x.plan[x.k];x.X=H.roster[x.k%2];const Y=H.roster.find(i=>i!==x.X);
  const fight=typeof FIGHTS!=="undefined"?rnd(FIGHTS):"المصاري";
  x.t=gfill(q.t.replace(/\{FIGHT\}/g,fight),pinfo(x.X),pinfo(Y));x.ty=q.ty;x.lv=q.lv;x.st="q";x.picks={};x.res=null}
function impFinish(){const x=H.x;for(const id of H.roster)addPts(id,x.done*2+(x.end==="win"?10:0));x.plan_lv=x.lv;H.phase="end";push()}
function impAct(d,f){const x=H.x;
  if(x.st==="q"&&(x.ty==="conf"||x.ty==="dare")&&f===x.X){
    if(d.k==="did"){x.done++;x.res={ok:true};x.st="res"}
    else if(d.k==="no"){x.refused++;x.hearts--;x.res={ok:false,heart:true};x.st="res";if(x.hearts<=0)x.end="dead"}
    else if(d.k==="joker"&&x.jokers>0){x.jokers--;x.res={joker:true};x.st="res"}
    push();return}
  if(x.st==="q"&&x.ty==="sync"&&d.k==="pick"&&H.roster.includes(d.v)){x.picks[f]=d.v;
    if(H.roster.every(i=>x.picks[i])){const m=x.picks[H.roster[0]]===x.picks[H.roster[1]];x.res={match:m};if(m)x.done++;x.st="res"}
    push();return}
  if(x.st==="res"&&d.k==="next"){if(x.end==="dead"){x.plan_lv=x.lv;return impFinish()}xNext()}
}
function renderImp(){
  if(P.phase==="end")return renderEnd();
  const x=P.x;if(!x)return;if(!P.roster.includes(me().id))return waitNext();
  const mid=me().id,mine=x.X===mid,LVC=["","#FF8FA8","#FF6B8B","#FF5A6E","#FF4D4D","#E0213A"],LVT=["","تسخين","محرج","محرج كتير","خطير","مستحيل"];
  const hearts=[0,1,2].map(k=>k<x.hearts?"❤️":"🤍").join(" ");
  const head=`<section class="o-card o-hero" style="--g:${LVC[x.lv]}"><p class="o-k">المستوى ${x.lv} من 5 · ${LVT[x.lv]} · ${hearts} · 🃏 ${x.jokers}</p>
    <p class="o-sub">${x.ty==="sync"?"⚡ جاوبو سوا بنفس اللحظة":x.ty==="dare"?(mine?"🎯 تحدّي إلك":`🎯 تحدّي لـ ${esc(nameOf(x.X))}`):(mine?"🎤 اعتراف إلك":`🎤 اعتراف لـ ${esc(nameOf(x.X))}`)}</p>
    <h1 class="o-h">${esc(x.t)}</h1></section><div class="o-progress"><i style="width:${x.k/x.total*100}%"></i></div>`;
  if(x.st==="q"){
    if(x.ty==="sync"){const picked=x.picked.includes(mid);
      stage.innerHTML=head+`<section class="o-card"><div class="o-votes">${P.roster.map(id=>`<button class="o-vote" type="button" data-k="${id}" aria-pressed="${myVote===id}" ${picked?"disabled":""}>${av(avOf(id),40)}<span>${esc(nameOf(id))}</span></button>`).join("")}</div>
        ${picked?`<p class="o-wait">✓ اخترت. ناطرين التاني ${dots()}</p>`:`<button class="o-btn" id="cast" type="button" ${myVote?"":"disabled"}>ثبّت</button>`}</section>`;
      document.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{myVote=b.dataset.k;sfx("tap");document.querySelectorAll("[data-k]").forEach(z=>z.setAttribute("aria-pressed",z===b));$("#cast").disabled=false});
      const c=$("#cast");if(c)c.onclick=()=>{room.act("x",{k:"pick",v:myVote});sfx("tap")};return}
    stage.innerHTML=head+(mine?`<section class="o-card"><p class="o-note">${x.ty==="dare"?"اعمل التحدّي (بمكالمة فيديو إذا كل واحد بمكان)":"جاوب بصوتك، بصراحة"}، وبعدين اكبس. إذا رفضت بيروح قلب.</p>
      <button class="o-btn" id="did" type="button">✅ ${x.ty==="dare"?"عملتو":"جاوبت"}</button>
      <button class="o-btn alt" id="no" type="button">💔 بنسحب (بيروح قلب)</button>
      <button class="o-btn ghost" id="jk" type="button" ${x.jokers?"":"disabled"}>🃏 جوكر: تخطّي بلا خسارة (باقي ${x.jokers})</button></section>`
      :`<p class="o-wait">ناطرين ${esc(nameOf(x.X))} ${dots()}</p>`);
    if(mine){$("#did").onclick=()=>room.act("x",{k:"did"});$("#no").onclick=()=>room.act("x",{k:"no"});$("#jk").onclick=()=>room.act("x",{k:"joker"})}
    return}
  myVote=null;const r=x.res||{};
  const emo=r.joker?"🃏":r.heart?"💔":r.match===false?"😅":"✅";
  const ttl=r.joker?"جوكر! تخطّيتو":r.heart?(x.end==="dead"?"راح آخر قلب!":"راح قلب"):r.match===true?"نفس الجواب!":r.match===false?"مو نفس الجواب":`${esc(nameOf(x.X))} ${((P.names[x.X]||{}).g==="f")?(x.ty==="dare"?"عملت التحدّي":"اعترفت"):(x.ty==="dare"?"عمل التحدّي":"اعترف")} 👏`;
  stage.innerHTML=head+`<section class="o-card o-result"><div class="o-emo">${emo}</div><h2 class="o-h">${ttl}</h2>
    ${r.match!=null?`<p class="o-sub">${P.roster.map(id=>`${esc(nameOf(id))} ← ${esc(nameOf(x.picks[id]))}`).join(" · ")}</p>`:""}</section>
    <button class="o-btn" id="nx" type="button">${x.end==="dead"?"🏁 النتيجة":x.k+1>=x.total?"🏁 النتيجة":"الجاي ←"}</button>`;
  $("#nx").onclick=()=>room.act("x",{k:"next"});
}


/* --- مؤقت مشترك (المضيف بيقرر، الكل بيشوف العدّاد) --- */
let hostT=null;
function hostTimer(end,cb){clearTimeout(hostT);hostT=setTimeout(()=>{hostT=null;cb()},Math.max(0,end-Date.now())+250)}
function clockHTML(){return `<section class="o-card o-clock"><div class="o-timer" id="tm">--</div><div class="o-progress"><i id="tp" style="width:100%"></i></div></section>`}
function runClock(end,total){const up=()=>{const ms=Math.max(0,end-Date.now()),s=Math.ceil(ms/1000),el=$("#tm");if(!el){clearInterval(tick);tick=null;return}
  el.textContent=s;el.classList.toggle("low",s<=5);const tp=$("#tp");if(tp)tp.style.width=Math.min(100,ms/total*100)+"%";
  if(s<=3&&s>0&&el.dataset.s!=String(s)){el.dataset.s=s;sfx("tick")}if(ms<=0){clearInterval(tick);tick=null}};
  clearInterval(tick);up();tick=setInterval(up,250)}

/* --- مين عم يكذب؟ كلكن نفس السؤال… إلا واحد (وهو ما بيعرف!) --- */
const LIAR_ANS=35000,LIAR_TALK=45000,LIAR_VOTE=25000;
function liarStart(){const ids=room.players.map(p=>p.id);if(ids.length<4)return;beginGame(ids);
  H.x={len:ids.length>=10?6:5,i:0,used:H.lused||(H.lused={})};liarQ();push();ids.forEach(privTo)}
function liarQ(){const x=H.x,ids=H.roster;
  const bank=typeof LIAR!=="undefined"?LIAR:[["كم ساعة بتنام؟","كم أخ عندك؟"]];
  x.pair=pickFresh(bank,z=>z[0],x.used,"liar");
  const nL=ids.length>=9?2:1;x.liars=shuffle(ids).slice(0,nL);x.ans={};x.votes={};x.res=null;x.st="ans";
  x.end=Date.now()+LIAR_ANS;hostTimer(x.end,()=>{if(H.x===x&&x.st==="ans")liarTalk()});
  ids.forEach(privTo)}
function liarTalk(){const x=H.x;if(x.st!=="ans")return;x.st="talk";x.end=Date.now()+LIAR_TALK;hostTimer(x.end,()=>{if(H.x===x&&x.st==="talk")liarVote()});push()}
function liarVote(){const x=H.x;if(x.st!=="talk")return;x.st="vote";x.end=Date.now()+LIAR_VOTE;hostTimer(x.end,()=>{if(H.x===x&&x.st==="vote")liarTally()});push()}
function liarTally(){const x=H.x;if(x.st!=="vote")return;const cnt={};for(const v of Object.values(x.votes))cnt[v]=(cnt[v]||0)+1;
  const max=Math.max(0,...Object.values(cnt)),top=Object.keys(cnt).filter(k=>cnt[k]===max&&max>0);
  const caught=x.liars.filter(l=>top.includes(l));
  for(const [v,t] of Object.entries(x.votes))if(x.liars.includes(t)&&!x.liars.includes(v))addPts(v,1);
  for(const l of x.liars)if(!caught.includes(l))addPts(l,3);
  x.res={cnt,top,caught};x.st="res";clearTimeout(hostT);push()}
function liarPub(){const x=H.x;const showAns=x.st!=="ans";
  return {i:x.i,len:x.len,st:x.st,end:x.end,nL:x.liars.length,answered:Object.keys(x.ans),voted:Object.keys(x.votes),
    real:showAns?x.pair[0]:null,ans:showAns?x.ans:null,liars:x.st==="res"?x.liars:null,fake:x.st==="res"?x.pair[1]:null,res:x.res}}
function liarAct(d,f){const x=H.x;
  if(d.k==="ans"&&x.st==="ans"){x.ans[f]=String(d.v||"").slice(0,30).trim()||"…";push();if(H.roster.filter(online).every(id=>x.ans[id]!=null))liarTalk();return}
  if(d.k==="vote"&&x.st==="vote"&&H.roster.includes(d.id)&&d.id!==f){x.votes[f]=d.id;push();if(H.roster.filter(online).every(id=>x.votes[id]))liarTally();return}
  if(f!==me().id)return;
  if(d.k==="toVote")return liarVote();
  if(d.k==="tally")return liarTally();
  if(d.k==="toTalk")return liarTalk();
}
function renderLiar(){
  if(P.phase==="end")return renderEnd();
  const x=P.x,host=room.host;if(!x)return;
  if(!P.roster.includes(me().id))return waitNext();
  const n=P.roster.length,head=`<section class="o-card"><p class="o-k">🤥 مين عم يكذب؟ · جولة ${x.i+1} من ${x.len}</p>`;
  if(x.st==="ans"){
    const done=x.answered.includes(me().id),k=x.answered.length,lk=P.round+":"+x.i+":"+(V&&V.lq)+":"+done;
    const ex=$("#la");if(ex&&stage.dataset.lk===lk){const w=stage.querySelector(".o-card .o-progress i");if(w)w.style.width=k/n*100+"%";const sk=$("#skip");if(sk)sk.textContent=`اكشف الأجوبة هلّق (${k}/${n})`;runClock(x.end,LIAR_ANS);return}
    stage.innerHTML=head+`<h1 class="o-h">${V&&V.lq?esc(V.lq):"عم يوصل سؤالك…"}</h1><p class="o-sub">جاوب بكلمة أو رقم، بسرعة وبدون ما تفرجي حدا.</p></section>`+clockHTML()+
      `<section class="o-card">${done?`<p class="o-wait">✓ وصل جوابك. ناطرين الباقيين (${k}/${n}) ${dots()}</p>`:
      `<input class="o-in o-big" id="la" maxlength="30" inputmode="text" autocomplete="off" placeholder="جوابك هون" value="${esc(liarDraft)}"><button class="o-btn" id="send" type="button" ${liarDraft.trim()?"":"disabled"}>ابعت جوابي</button>`}
      <div class="o-progress"><i style="width:${k/n*100}%"></i></div></section>
      ${host?`<button class="o-btn ghost" id="skip" type="button">اكشف الأجوبة هلّق (${k}/${n})</button>`:""}`;
    runClock(x.end,LIAR_ANS);stage.dataset.lk=lk;
    const la=$("#la");if(la){la.oninput=()=>{liarDraft=la.value;$("#send").disabled=!la.value.trim()};la.onkeydown=e=>{if(e.key==="Enter"&&la.value.trim())$("#send").click()}}
    const sb=$("#send");if(sb)sb.onclick=()=>{room.act("x",{k:"ans",v:liarDraft});liarDraft="";sfx("good")};
    if(host)$("#skip").onclick=()=>room.act("x",{k:"toTalk"});
    return}
  liarDraft="";stage.dataset.lk="";
  const ansList=`<div class="o-ans">${P.roster.map(id=>`<div class="o-an ${x.liars&&x.liars.includes(id)?"liar":""}">${av(avOf(id),36)}<span>${esc(nameOf(id))}</span><b>${esc(x.ans&&x.ans[id]!=null?x.ans[id]:"—")}</b></div>`).join("")}</div>`;
  if(x.st==="talk"){
    stage.innerHTML=head+`<p class="o-k">السؤال الحقيقي كان:</p><h1 class="o-h">${esc(x.real)}</h1>
      <p class="o-sub">${x.nL>1?`في ${x.nL} إجاهن سؤال تاني`:"في واحد إجاه سؤال تاني"}… وهو هلّق عم يكتشف! حاكموا الأجوبة الغريبة.</p></section>`+clockHTML()+
      `<section class="o-card">${ansList}</section>
      ${host?`<button class="o-btn" id="tv" type="button">🗳️ للتصويت</button>`:`<p class="o-note" style="text-align:center">احكوا: مين جوابو ما بيركب؟ 🤔</p>`}`;
    runClock(x.end,LIAR_TALK);if(host)$("#tv").onclick=()=>room.act("x",{k:"toVote"});return}
  if(x.st==="vote"){
    const voted=x.voted.includes(me().id),k=x.voted.length;
    stage.innerHTML=head+`<h1 class="o-h">مين الكذاب؟</h1><p class="o-sub">${esc(x.real)}</p></section>`+clockHTML()+
      `<section class="o-card"><div class="o-votes">${P.roster.filter(id=>id!==me().id).map(id=>`<button class="o-vote" type="button" data-v="${id}" aria-pressed="${myVote===id}" ${voted?"disabled":""}>${av(avOf(id),40)}<span>${esc(nameOf(id))}</span><small>${esc(x.ans&&x.ans[id]||"—")}</small></button>`).join("")}</div>
      ${voted?`<p class="o-wait">✓ صوّتت (${k}/${n}) ${dots()}</p>`:`<button class="o-btn" id="cast" type="button" ${myVote?"":"disabled"}>ثبّت صوتي</button>`}
      <div class="o-progress"><i style="width:${k/n*100}%"></i></div></section>
      ${host?`<button class="o-btn ghost" id="force" type="button">اكشف هلّق (${k}/${n})</button>`:""}`;
    runClock(x.end,LIAR_VOTE);
    document.querySelectorAll("[data-v]").forEach(b=>b.onclick=()=>{myVote=b.dataset.v;sfx("tap");document.querySelectorAll("[data-v]").forEach(z=>z.setAttribute("aria-pressed",z===b));$("#cast").disabled=false});
    const c=$("#cast");if(c)c.onclick=()=>{room.act("x",{k:"vote",id:myVote});sfx("good")};
    if(host)$("#force").onclick=()=>room.act("x",{k:"tally"});return}
  myVote=null;
  const r=x.res,amL=x.liars.includes(me().id),allCaught=r.caught.length===x.liars.length;
  stage.innerHTML=`<section class="o-card o-result o-hero"><div class="o-emo">${allCaught?"🎯":"😈"}</div>
    <h1 class="o-h">${x.liars.map(id=>esc(nameOf(id))).join(" و ")} ${x.liars.length>1?"كانو عم يكذبو":"كان عم يكذب"}!</h1>
    <p class="o-sub">${allCaught?"انكشف! واللي صوّت صح أخد نقطة.":r.caught.length?"واحد انكشف وواحد هرب!":"هرب منكن! +3 إلو 😈"}</p>
    <p class="o-sub">سؤالو كان: <b>${esc(x.fake)}</b></p>${amL?`<p class="o-h" style="font-size:1.1rem">${r.caught.includes(me().id)?"انكشفت 😅":"ضحكت عليهن 😎"}</p>`:""}</section>
    <section class="o-card">${ansList}</section>
    ${scoreTable()}
    ${host?`<button class="o-btn" id="nx" type="button">${x.i+1>=x.len?"🏁 النتيجة النهائية":"الجولة الجاية ←"}</button>`:`<p class="o-wait">ناطرين المضيف ${dots()}</p>`}`;
  if(host)$("#nx").onclick=()=>room.act("x",{k:"next"});
}
let liarDraft="";

/* --- مع الأغلبية: 10 ثواني، اختار شو بتتوقع أكتر الناس رح يختارو --- */
const MAJ_T=10000;
function majStart(){const ids=room.players.map(p=>p.id);if(ids.length<3)return;beginGame(ids);
  H.x={len:12,i:0,used:H.mused||(H.mused={}),streak:{}};majQ();push()}
function majQ(){const x=H.x;x.q=pickFresh(typeof MAJ!=="undefined"?MAJ:[["شاي ولا قهوة؟",["شاي","قهوة"]]],z=>z[0],x.used,"maj");
  x.picks={};x.res=null;x.st="pick";x.end=Date.now()+MAJ_T;hostTimer(x.end,()=>{if(H.x===x&&x.st==="pick")majReveal()})}
function majReveal(){const x=H.x;if(x.st!=="pick")return;const cnt=x.q[1].map((_,i)=>0);for(const v of Object.values(x.picks))cnt[v]++;
  const max=Math.max(...cnt),top=cnt.map((c,i)=>c===max&&max>0?i:-1).filter(i=>i>=0);
  const sheep=[];const bonus={};
  for(const id of H.roster){const v=x.picks[id];
    if(v!=null&&top.includes(v)){x.streak[id]=(x.streak[id]||0)+1;addPts(id,1);if(x.streak[id]%3===0){addPts(id,1);bonus[id]=1}}
    else{x.streak[id]=0;if(v!=null&&cnt[v]===1&&H.roster.length>=4)sheep.push(id)}}
  x.res={cnt,top,sheep,bonus};x.st="res";clearTimeout(hostT);push()}
function majPub(){const x=H.x;return {i:x.i,len:x.len,q:x.q,st:x.st,end:x.end,picked:Object.keys(x.picks),picks:x.st==="res"?x.picks:null,res:x.res}}
function majAct(d,f){const x=H.x;
  if(d.k==="pick"&&x.st==="pick"&&Number.isInteger(d.v)&&d.v>=0&&d.v<x.q[1].length){x.picks[f]=d.v;push();if(H.roster.filter(online).every(id=>x.picks[id]!=null))majReveal();return}
  if(d.k==="reveal"&&f===me().id)return majReveal();
}
function renderMaj(){
  if(P.phase==="end")return renderEnd();
  const x=P.x,host=room.host;if(!x)return;
  if(!P.roster.includes(me().id))return waitNext();
  const n=P.roster.length,[q,opts]=x.q;
  const head=`<section class="o-card o-hero"><p class="o-k">🐑 مع الأغلبية · ${x.i+1} من ${x.len}</p><h1 class="o-h">${esc(q)}</h1><p class="o-sub">شو رح تختار <b>الأغلبية</b>؟ مو إنت، الأغلبية!</p></section>`;
  if(x.st==="pick"){
    const mine=majMine[x.i+":"+q],k=x.picked.length;
    stage.innerHTML=head+clockHTML()+`<section class="o-card"><div class="o-opts n${opts.length}">${opts.map((o,i)=>`<button class="o-opt" type="button" data-o="${i}" aria-pressed="${mine===i}">${esc(o)}</button>`).join("")}</div>
      <p class="o-wait">${mine!=null?"✓ ":""}${k}/${n} اختارو ${dots()}</p><div class="o-progress"><i style="width:${k/n*100}%"></i></div></section>
      ${host?`<button class="o-btn ghost" id="rv" type="button">اكشف هلّق</button>`:""}`;
    runClock(x.end,MAJ_T);
    document.querySelectorAll("[data-o]").forEach(b=>b.onclick=()=>{const v=+b.dataset.o;majMine[x.i+":"+q]=v;room.act("x",{k:"pick",v});sfx("tap");try{navigator.vibrate&&navigator.vibrate(25)}catch(e){}
      document.querySelectorAll("[data-o]").forEach(z=>z.setAttribute("aria-pressed",z===b))});
    if(host)$("#rv").onclick=()=>room.act("x",{k:"reveal"});
    return}
  const r=x.res,tot=r.cnt.reduce((a,b)=>a+b,0)||1,my=x.picks?x.picks[me().id]:null,won=my!=null&&r.top.includes(my);
  stage.innerHTML=head+`<section class="o-card o-result"><div class="o-emo">${my==null?"😴":won?"🐑🐑🐑":r.sheep.includes(me().id)?"🐑‍⬛":"🙈"}</div>
    <h2 class="o-h" style="font-size:1.35rem">${my==null?"ما لحقت تختار!":won?"إنت مع الأغلبية! +1":r.sheep.includes(me().id)?"إنت الخروف الأسود! لحالك 😂":"راحت عليك، الأغلبية اختارت غير شي"}</h2>${r.bonus&&r.bonus[me().id]?`<p class="o-sub">🔥 3 مرات ورا بعض: +1 بونص</p>`:""}
    <div class="o-bars">${opts.map((o,i)=>`<div class="o-bar ${r.top.includes(i)?"top":""}"><span>${esc(o)}</span><i style="width:${r.cnt[i]/tot*100}%"></i><b>${r.cnt[i]}</b></div>`).join("")}</div>
    ${r.sheep.length?`<p class="o-note">🐑‍⬛ لحالهن: ${r.sheep.map(id=>esc(nameOf(id))).join("، ")}</p>`:""}</section>
    ${scoreTable()}
    ${host?`<button class="o-btn" id="nx" type="button">${x.i+1>=x.len?"🏁 النتيجة النهائية":"السؤال الجاي ←"}</button>`:`<p class="o-wait">ناطرين المضيف ${dots()}</p>`}`;
  if(host)$("#nx").onclick=()=>room.act("x",{k:"next"});
}
const majMine={};

/* --- مشترك --- */
function waitNext(){stage.innerHTML=`<section class="o-card o-hero"><div class="o-emo">⏳</div><h1 class="o-h">اللعبة شغّالة</h1><p class="o-sub">بتدخل معهن باللعبة الجاية.</p><p class="o-wait">${dots()}</p></section>`}
function renderEnd(){
  const t=P.totals,ids=P.roster.slice().sort((a,b)=>(t[b]||0)-(t[a]||0)),best=t[ids[0]]||0,host=room.host;
  const win=ids.filter(i=>(t[i]||0)===best);
  let extra="";
  if(P.game==="imp"&&P.x){const x=P.x,lvR=Math.min(5,(x.plan_lv||x.lv||1));const hon=Math.round(100*x.done/Math.max(1,x.done+x.refused));
    extra=`<p class="o-h" style="font-size:2rem">${x.end==="win"?"كمّلتو للآخر! 🏆":"وقفتو بالمستوى "+lvR+" من 5 💔"}</p><p class="o-sub">الصراحة: <b>${hon}%</b> · جاوبتو ${x.done} ورفضتو ${x.refused}</p>`}
  if(P.game==="know"&&P.x){const pct=Math.round(P.x.matches/P.x.len*100);
    extra=`<p class="o-h" style="font-size:2.4rem">${pct}%</p><p class="o-sub">${pct>=80?"بتعرفو بعض متل كف الإيد 💞":pct>=50?"منيح! بس لسّا في أشيا لازم تعرفوها 🧐":"لازم تقعدو مع بعض أكتر 😅"}</p>`}
  stage.innerHTML=`<section class="o-card o-result o-hero"><div class="o-emo">🏆</div>
    <h1 class="o-h">${P.game==="imp"?"مستحيل تكملوا للآخر":P.game==="know"?"نسبة التوافق":win.length>1?"تعادل!":`${esc(nameOf(win[0]))} ربح!`}</h1>${extra}</section>
    ${scoreTable()}
    ${host?`<button class="o-btn" id="again" type="button">🔁 العبوها كمان</button><button class="o-btn alt" id="lobby" type="button">رجوع للغرفة (اختاروا لعبة تانية)</button>`:`<p class="o-wait">ناطرين المضيف ${dots()}</p>`}
    ${me().uid?"":`<p class="o-note" style="text-align:center">بدك تنحفظ نقاطك؟ <button class="o-link" id="toAcct" type="button">اعمل حساب</button></p>`}`;
  if(host){$("#again").onclick=()=>{H.totals={};({who:whoStart,know:knowStart,truth:truthStart,imp:impStart,liar:liarStart,maj:majStart})[H.game]()};$("#lobby").onclick=backToLobby}
  const a=$("#toAcct");if(a)a.onclick=()=>{view="account";render()};
}

/* ================= بداية ================= */
$("#acctBtn").onclick=()=>{view="account";err="";render()};
window.addEventListener("beforeunload",()=>{if(room)room.leave()});
const qc=new URLSearchParams(location.search).get("c"),qr=new URLSearchParams(location.search).get("resume");
if(qc){view="join"}
if(new URLSearchParams(location.search).get("acct")){view="account"}
render();
if(qr){(async()=>{let h=null;try{h=JSON.parse(sessionStorage.getItem("tg_host_"+TGO.cleanCode(qr))||"null")}catch(e){}
  if(!h)return;try{room=new TGO.Room(TGO.cleanCode(qr),{host:true});await room.connect();wire();H=h;view="room";push();history.replaceState(null,"","online.html")}catch(e){toast(e.message);room=null;render()}})()}
// المضيف بيعيد إرسال الحالة كل شوي (للي قطع عندو النت ورجع)
setInterval(()=>{if(room&&room.host&&H)push(true)},8000);
})();

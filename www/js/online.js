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
const av=(k,sz=48)=>window.TG?TG.avatar(k||"mahdoum",sz):"";
const sfx=n=>{try{TG.sfx(n)}catch(e){}};
const AVS=window.TG?TG.AV_KEYS:["mahdoum"];

let room=null;          // TGO.Room
let view="home";        // home | join | account | room
let P=null;             // الحالة العامة اللي بيبعتها المضيف
let V=null;             // سرّي أنا (دوري/كلمتي)
let H=null;             // حالة المضيف (بس عند المضيف)
let peek=false, myVote=null, tick=null, savedRound=0, err="";
const GAMES=[
  {k:"spy",e:"🕵️",n:"برّا السالفة",d:"كل واحد بيشوف الكلمة على موبايلو، والتصويت سري",min:3,ready:true},
  {k:"who",e:"👉",n:"مين فينا",d:"تصويت سري من الموبايلات",ready:false},
  {k:"mafia",e:"🌙",n:"مافيا الحارة",d:"الأدوار والتصويت من الموبايلات",ready:false},
  {k:"maydan",e:"👑",n:"الميدان",d:"زر جرس لكل فريق",ready:false}
];
window.__tgPlaying=()=>!!room&&P&&P.phase&&P.phase!=="lobby";

function toast(t){const d=document.createElement("div");d.className="o-toast";d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),2600)}
function dots(){return '<span class="o-dots" aria-hidden="true"><i></i><i></i><i></i></span>'}
function me(){return TGO.me()}
function nameOf(id){if(P&&P.names&&P.names[id])return P.names[id].n;const p=room&&room.players.find(x=>x.id===id);return p?p.name:"لاعب"}
function avOf(id){if(P&&P.names&&P.names[id])return P.names[id].a;const p=room&&room.players.find(x=>x.id===id);return p?p.avatar:"mahdoum"}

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
  <p class="o-k">اختار شخصيتك</p>
  <div class="o-avs">${AVS.map(k=>`<button class="o-av" type="button" data-av="${k}" aria-pressed="${k===m.avatar}" aria-label="${esc(TG.AV[k].n)}">${av(k,56)}</button>`).join("")}</div>`;
}
function bindName(){
  const nm=$("#nm");if(nm)nm.oninput=()=>TGO.setMe({name:nm.value.trim()});
  document.querySelectorAll("[data-av]").forEach(b=>b.onclick=()=>{TGO.setMe({avatar:b.dataset.av});sfx("tap");
    document.querySelectorAll("[data-av]").forEach(x=>x.setAttribute("aria-pressed",x===b))});
}
function needName(){const m=me();if(!m.name||m.name.length<2){err="اكتب اسمك (حرفين على الأقل)";render();const n=$("#nm");n&&n.focus();return true}return false}

function renderHome(){
  stage.innerHTML=`
  <section class="o-card o-hero"><div class="o-emo">📱📱📱</div>
    <h1 class="o-h">كل واحد على موبايلو</h1>
    <p class="o-sub">واحد بيفتح السهرة، والباقيين بيدخلو بالكود أو بالـ QR.</p></section>
  <section class="o-card">${nameBlock()}
    ${err?`<p class="o-err" role="alert">${esc(err)}</p>`:""}
    <button class="o-btn" id="create" type="button">🎉 افتح سهرة جديدة</button>
    <button class="o-btn alt" id="toJoin" type="button">🔑 ادخل بكود</button>
    <p class="o-note">${me().uid?`داخل بحساب «${esc(me().name)}»، نقاطك بتنحفظ.`:`بتقدر تلعب كضيف. إذا عملت <button class="o-link" id="toAcct" type="button">حساب</button> بتنحفظ نقاطك.`}</p>
  </section>`;
  bindName();
  $("#create").onclick=async()=>{if(needName())return;err="";busy("#create","عم نفتح الغرفة…");
    try{room=await TGO.createRoom();wire();H=newHost();P=pubOf();view="room";TGO.setRoomStatus(room.code,"lobby");sfx("good");render()}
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
    stage.innerHTML=`<section class="o-card"><div class="o-acct-st">${av(m.avatar,56)}<div><h1 class="o-h">${esc(m.name)}</h1><p class="o-sub">حسابك على تسلّى غو</p></div></div>
      <div class="o-stats"><div><b>${st?st.points:0}</b><small>نقطة</small></div><div><b>${st?st.games:0}</b><small>لعبة</small></div><div><b>${st?st.wins:0}</b><small>فوز</small></div></div>
      <p class="o-k">غيّر شخصيتك</p><div class="o-avs">${AVS.map(k=>`<button class="o-av" type="button" data-av="${k}" aria-pressed="${k===m.avatar}" aria-label="${esc(TG.AV[k].n)}">${av(k,56)}</button>`).join("")}</div>
      <button class="o-btn alt" id="lb" type="button">🏆 الترتيب العام</button>
      <div id="lbBox"></div>
      <button class="o-btn ghost" id="out" type="button">تسجيل الخروج</button>
      <button class="o-link" id="del" type="button">حذف حسابي نهائياً</button>
      <button class="o-btn ghost" id="back" type="button">رجوع</button></section>`;
    document.querySelectorAll("[data-av]").forEach(b=>b.onclick=async()=>{await TGO.updateProfile({avatar:b.dataset.av});sfx("tap");
      document.querySelectorAll("[data-av]").forEach(x=>x.setAttribute("aria-pressed",x===b))});
    $("#lb").onclick=async()=>{const box=$("#lbBox");box.innerHTML=`<p class="o-wait">${dots()}</p>`;const rows=await TGO.leaderboard(20);
      box.innerHTML=rows.length?`<div class="o-tbl">${rows.map((r,i)=>`<div class="o-tr ${i===0?"first":""}"><span>${i+1}</span>${av(r.avatar,34)}<span>${esc(r.username)}</span><b>${r.points}</b></div>`).join("")}</div>`:`<p class="o-note">لسّا ما في نتائج.</p>`};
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
    ${acctTab==="up"?`<p class="o-k">اختار شخصيتك</p><div class="o-avs">${AVS.map(k=>`<button class="o-av" type="button" data-av="${k}" aria-pressed="${k===m.avatar}" aria-label="${esc(TG.AV[k].n)}">${av(k,56)}</button>`).join("")}</div>`:""}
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
    if(old!==P.phase){sfx(P.phase==="result"?"reveal":P.phase==="vote"?"gong":"whoosh");if(P.phase==="result")saveMine()}
    if(view==="room")render()});
  room.on("priv",d=>{V=d;if(view==="room")render()});
  room.on("kick",()=>{toast("المضيف سكّر السهرة");leaveRoom(true)});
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
  return `<div class="o-pl">${room.players.map(p=>`<div class="o-p ${p.id===me().id?"me":""} ${mark&&mark(p.id)?"done":""}">${p.host?'<span class="o-badge" title="المضيف">👑</span>':""}${av(p.avatar,48)}<span>${esc(p.name)}</span>${p.acct?"":"<small>ضيف</small>"}</div>`).join("")}</div>
  <p class="o-note">${ids.length} بالسهرة</p>`;
}

function renderRoom(){
  const ph=P?P.phase:"lobby";
  if(!P){stage.innerHTML=`<section class="o-card o-hero"><div class="o-emo">📡</div><h1 class="o-h">عم نوصل للسهرة</h1><p class="o-wait">${dots()}</p></section>`;return}
  if(!room.host&&!room.players.some(p=>p.host)){
    stage.innerHTML=`<section class="o-card o-hero"><div class="o-emo">🚪</div><h1 class="o-h">المضيف مو موجود</h1><p class="o-sub">يمكن طلع أو قطع عندو النت. إذا رجع بتكمّلو من محل ما وقفتو.</p><p class="o-wait">${dots()}</p></section>
    <button class="o-btn ghost" id="lv" type="button">اطلع من السهرة</button>`;$("#lv").onclick=()=>leaveRoom();return}
  if(ph==="lobby")return renderLobby();
  if(P.game==="spy")return renderSpy();
}

function renderLobby(){
  const host=room.host,code=room.code,link=TGO.joinLink(code);
  const n=room.players.length,g=GAMES.find(x=>x.k===(H?H.game:P.game))||GAMES[0];
  stage.innerHTML=`
  <section class="o-card o-code">
    <p class="o-k">كود السهرة</p><b>${code}</b>
    ${host?`<div class="o-qr">${TGO.qrSVG(link,180)}</div><p class="o-note">صوّرو الـ QR أو اكتبو الكود بصفحة «أونلاين»</p>
    <div class="o-share"><button class="o-btn alt" id="cp" type="button">📋 انسخ الرابط</button>${navigator.share?`<button class="o-btn alt" id="sh" type="button">📤 ابعت الرابط</button>`:""}</div>`:`<p class="o-note">${esc(nameOf(room.players.find(p=>p.host)?.id))} فاتح السهرة</p>`}
  </section>
  ${P.totals&&Object.keys(P.totals).length?scoreTable():""}
  <section class="o-card"><p class="o-k">اللي بالسهرة</p>${playersHTML()}</section>
  <section class="o-card">${host?`<p class="o-k">شو بدكن تلعبو؟</p><div class="o-games">${GAMES.map(x=>`<button class="o-game" type="button" data-g="${x.k}" aria-pressed="${H.game===x.k}" ${x.ready?"":"disabled"}><span class="ge">${x.e}</span><span><b>${x.n}</b><small>${x.d}</small></span>${x.ready?"":'<span class="o-soon">قريباً</span>'}</button>`).join("")}</div>
    <button class="o-btn" id="start" type="button" ${n<g.min?"disabled":""}>${n<g.min?`لازم ${g.min} لاعبين على الأقل`:"🚀 يلا نبلّش"}</button>`
    :`<p class="o-wait">ناطرين المضيف يبلّش ${dots()}</p><p class="o-note">اللعبة: <b>${esc(g.n)}</b></p>`}
    <button class="o-btn ghost" id="lv" type="button">${host?"سكّر السهرة":"اطلع من السهرة"}</button></section>`;
  if(host){
    $("#cp").onclick=async()=>{try{await navigator.clipboard.writeText(link);toast("انسخ الرابط ✓")}catch(e){toast(link)}};
    const sh=$("#sh");if(sh)sh.onclick=()=>navigator.share({title:"تسلّى غو",text:`تعا العب معنا! كود السهرة: ${code}`,url:link}).catch(()=>{});
    document.querySelectorAll("[data-g]").forEach(b=>b.onclick=()=>{H.game=b.dataset.g;push();render()});
    $("#start").onclick=()=>{if(H.game==="spy")spyDeal()};
  }
  $("#lv").onclick=()=>host?TG.confirmExit(()=>leaveRoom()):leaveRoom();
}

function scoreTable(){
  const t=P.totals,ids=Object.keys(t).sort((a,b)=>t[b]-t[a]);
  return `<section class="o-card"><p class="o-k">النقاط بهالسهرة</p><div class="o-tbl">${ids.map((id,i)=>`<div class="o-tr ${i===0&&t[id]>0?"first":""}">${av(avOf(id),34)}<span>${esc(nameOf(id))}</span>${P.delta&&P.delta[id]?`<span class="plus">+${P.delta[id]}</span>`:""}<b>${t[id]}</b></div>`).join("")}</div></section>`;
}

/* ================= المضيف ================= */
function newHost(){return {game:"spy",phase:"lobby",round:0,roster:[],names:{[me().id]:{n:me().name,a:me().avatar}},seen:{},votes:{},totals:{},delta:{},cat:"",word:"",spies:[],talkEnd:0,result:null,used:{}}}
function pubOf(){
  return {game:H.game,phase:H.phase,round:H.round,roster:H.roster,names:H.names,cat:H.cat,seen:Object.keys(H.seen),
    voted:Object.keys(H.votes),totals:H.totals,delta:H.phase==="result"?H.delta:{},talkEnd:H.talkEnd,result:H.result,spyN:H.spies.length};
}
function push(silent){if(!room||!room.host)return;const old=P&&P.phase;P=pubOf();if(old!==P.phase){sfx(P.phase==="result"?"reveal":P.phase==="vote"?"gong":"whoosh");if(P.phase==="result")saveMine()}room.send("pub",P);if(!silent&&view==="room")render()}
function privTo(id){if(!H||!H.roster.includes(id)||H.phase==="lobby")return;
  const d=H.spies.includes(id)?{role:"spy",cat:H.cat,round:H.round}:{role:"civ",cat:H.cat,word:H.word,round:H.round};
  if(id===me().id){V=d}else room.sendTo(id,"priv",d)}

function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=crypto.getRandomValues(new Uint32Array(1))[0]%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function spyDeal(){
  const ids=room.players.map(p=>p.id);if(ids.length<3)return;
  const cats=typeof SPY!=="undefined"?SPY:[["أكلة",["منسف","كبة","فلافل","شاورما"]]];
  const [cat,words]=cats[Math.floor(Math.random()*cats.length)];
  const fresh=words.filter(w=>!H.used[w]);const word=(fresh.length?fresh:words)[Math.floor(Math.random()*(fresh.length||words.length))];H.used[word]=1;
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
function backToLobby(){H.phase="lobby";H.roster=[];H.spies=[];H.result=null;V=null;push();TGO.setRoomStatus(room.code,"lobby");render()}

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

/* ================= بداية ================= */
$("#acctBtn").onclick=()=>{view="account";err="";render()};
window.addEventListener("beforeunload",()=>{if(room)room.leave()});
const qc=new URLSearchParams(location.search).get("c");
if(qc){view="join"}
render();
// المضيف بيعيد إرسال الحالة كل شوي (للي قطع عندو النت ورجع)
setInterval(()=>{if(room&&room.host&&H)push(true)},8000);
})();

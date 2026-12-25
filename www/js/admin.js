/* ============================================================
   تسلّى غو — صفحة الإدارة: موافقة، إضافة، تعديل، حذف
   ============================================================ */
(function(){
"use strict";
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const app=$("#app");
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const sb=window.TGO&&TGO.sb;
const KINDS=[
  {g:"maydan",k:"quiz",n:"الميدان · سؤال وخيارات",c:"#22BFA0",lv:5},
  {g:"maydan",k:"reveal",n:"الميدان · كشف تدريجي",c:"#22BFA0",lv:5},
  {g:"maydan",k:"num",n:"الميدان · الأقرب بيربح",c:"#22BFA0",lv:5},
  {g:"maydan",k:"chain",n:"الميدان · سلسلة النار",c:"#22BFA0",lv:5},
  {g:"maydan",k:"emoji",n:"الميدان · حزّر بالإيموجي",c:"#22BFA0",lv:5},
  {g:"hot",k:"main",n:"الكرسي الساخن",c:"#FF6B57",lv:6},
  {g:"spy",k:"main",n:"برّا السالفة · كلمة",c:"#4C6FE0",lv:1},
  {g:"who",k:"main",n:"مين فينا",c:"#FFB72B",lv:1},
  {g:"truth",k:"main",n:"سلّم الحقيقة",c:"#FF7AA2",lv:6}
];
const kindOf=(g,k)=>KINDS.find(x=>x.g===g&&x.k===(k||"main"))||KINDS[0];
const TOPICS=["رياضة","تكنولوجيا","طرب وفن","جغرافيا","ثقافة عامة","أفلام ومسلسلات","تاريخ","علوم","ألغاز وأرقام","سوريا","حيوانات","أكل ومطبخ"];
const EMO={egfilm:"أفلام مصرية",syser:"مسلسلات سورية",egser:"مسلسلات مصرية",proverb:"أمثال شعبية",song:"أغاني عربية",food:"أكلات",world:"أفلام عالمية",toon:"كرتون",foot:"كرة قدم",place:"مدن ومعالم",brand:"ماركات",life:"مهن وحياة يومية",people:"شخصيات مشهورة"};
const HOT_T={"":"اعتراف بصوتو","p":"مين من هون (كبسة على اسم)","x":"مهمة مع حدا ({X})"};
const HOT_C={"":"للكل","P":"مرتبط","M":"متزوج","K":"عندو ولاد","S":"مو مرتبط"};
const LVN=["","1 سهل","2","3","4","5 صعب كتير","6 مستحيل"];
let tab="pending",rows=[],filt="",editing=null,msg="";

function toast(t){const d=document.createElement("div");d.className="a-toast";d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),2400)}

/* شكل السؤال للعرض */
function preview(r){
  const d=r.data||{};
  switch(r.game+":"+r.kind){
    case "maydan:quiz":return `<b>${esc(d.q)}</b><ol class="a-opts">${(d.opts||[]).map((o,i)=>`<li class="${i===(d.a|0)?"ok":""}">${esc(o)}</li>`).join("")}</ol><small>${esc(d.topic||"")}</small>`;
    case "maydan:reveal":return `<b>${esc(d.ans)}</b> <small>(${esc(d.cat)})</small><ol class="a-opts">${(d.clues||[]).map(c=>`<li>${esc(c)}</li>`).join("")}</ol>`;
    case "maydan:num":return `<b>${esc(d.q)}</b><small>الجواب: ${esc(d.n)} ${esc(d.unit||"")}</small>`;
    case "maydan:chain":return `<b>${esc(d.topic)}</b>`;
    case "maydan:emoji":return `<b class="a-emo">${esc(d.emo)}</b> ← ${esc(d.ans)} <small>(${esc(EMO[d.cat]||d.cat)})</small>`;
    case "hot:main":return `<b>${esc(d.text)}</b><small>${esc(HOT_T[d.type||""])} · ${esc(HOT_C[d.cond||""])}</small>`;
    case "spy:main":return `<b>${esc(d.word)}</b> <small>(${esc(d.cat)})</small>`;
    default:return `<b>${esc(d.text)}</b>`;
  }
}

/* الفورم حسب النوع */
function fields(g,k,d={},lv=1){
  const K=kindOf(g,k),L=`<label>المستوى<select name="lv">${Array.from({length:K.lv},(_,i)=>i+1).map(v=>`<option value="${v}" ${v==lv?"selected":""}>${LVN[v]||v}</option>`).join("")}</select></label>`;
  const T=(n,l,v,ph="")=>`<label>${l}<input name="${n}" value="${esc(v||"")}" placeholder="${esc(ph)}" required></label>`;
  const A=(n,l,v,ph="")=>`<label>${l}<textarea name="${n}" rows="2" placeholder="${esc(ph)}" required>${esc(v||"")}</textarea></label>`;
  switch(g+":"+k){
    case "maydan:quiz":return `<label>الموضوع<input name="topic" list="topics" value="${esc(d.topic||TOPICS[0])}" required></label><datalist id="topics">${TOPICS.map(t=>`<option value="${t}">`).join("")}</datalist>${L}
      ${A("q","السؤال",d.q)}<div class="a-four">${[0,1,2,3].map(i=>`<label class="a-opt"><input type="radio" name="a" value="${i}" ${(d.a|0)===i?"checked":""} aria-label="هاد الصح"><input name="o${i}" value="${esc((d.opts||[])[i]||"")}" placeholder="خيار ${i+1}" required></label>`).join("")}</div><p class="a-hint">علّم الدائرة جنب الجواب الصح.</p>`;
    case "maydan:reveal":return `${T("cat","الفئة",d.cat,"مثلاً: أكلة")}${T("ans","الجواب",d.ans)}${L}${[0,1,2,3,4].map(i=>T("c"+i,"تلميح "+(i+1)+(i===0?" (الأصعب)":i===4?" (الأسهل)":""),(d.clues||[])[i])).join("")}`;
    case "maydan:num":return `${A("q","السؤال",d.q)}<div class="a-two">${T("n","الرقم الصح",d.n,"مثلاً 1945")}${T("unit","الوحدة (اختياري)",d.unit,"سنة، كم…").replace(" required","")}</div>${L}`;
    case "maydan:chain":return `${T("topic","الموضوع",d.topic,"مثلاً: عواصم عربية")}${L}`;
    case "maydan:emoji":return `<label>الفئة<select name="cat">${Object.entries(EMO).map(([v,n])=>`<option value="${v}" ${d.cat===v?"selected":""}>${n}</option>`).join("")}</select></label>${T("emo","الإيموجي",d.emo,"🦁👑")}${T("ans","الجواب",d.ans)}${L}`;
    case "hot:main":return `${A("text","السؤال",d.text,"استعمل {X} لحدا من القاعدين، و{P} للشريك")}<div class="a-two"><label>النوع<select name="type">${Object.entries(HOT_T).map(([v,n])=>`<option value="${v}" ${(d.type||"")===v?"selected":""}>${n}</option>`).join("")}</select></label><label>لمين<select name="cond">${Object.entries(HOT_C).map(([v,n])=>`<option value="${v}" ${(d.cond||"")===v?"selected":""}>${n}</option>`).join("")}</select></label></div>${L}`;
    case "spy:main":return `<div class="a-two">${T("cat","الفئة",d.cat,"مثلاً: أكلة")}${T("word","الكلمة",d.word)}</div>`;
    case "truth:main":return `${A("text","السؤال",d.text,"استعمل {O} لاسم الشريك")}${L}`;
    default:return A("text","السؤال",d.text,"مين فينا…؟");
  }
}
function readForm(f,g,k){
  const v=n=>(f.elements[n]?f.elements[n].value:"").trim();
  let d;
  switch(g+":"+k){
    case "maydan:quiz":d={topic:v("topic"),q:v("q"),opts:[0,1,2,3].map(i=>v("o"+i)),a:+((f.querySelector("[name=a]:checked")||{}).value||0)};break;
    case "maydan:reveal":d={cat:v("cat"),ans:v("ans"),clues:[0,1,2,3,4].map(i=>v("c"+i))};break;
    case "maydan:num":d={q:v("q"),n:+v("n"),unit:v("unit")};if(!isFinite(d.n))throw new Error("الرقم مو مزبوط");break;
    case "maydan:chain":d={topic:v("topic")};break;
    case "maydan:emoji":d={cat:v("cat"),emo:v("emo"),ans:v("ans")};break;
    case "hot:main":d={text:v("text"),type:v("type"),cond:v("cond")};if(d.type==="x"&&!d.text.includes("{X}"))throw new Error("المهمة لازم يكون فيها {X}");break;
    case "spy:main":d={cat:v("cat"),word:v("word")};break;
    default:d={text:v("text")};
  }
  return {data:d,lv:+(v("lv")||1)};
}

/* ============ الشاشات ============ */
async function render(){
  if(!sb){app.innerHTML=`<p class="a-err">ما قدرنا نحمّل الاتصال. تأكد من النت.</p>`;return}
  const u=await TGO.user();
  if(!u)return renderLogin();
  const {data:isA}=await sb.rpc("is_admin");
  if(!isA){app.innerHTML=`<section class="a-card"><h2>حسابك مو مدير</h2><p>داخل بحساب «${esc(TGO.me().name)}». لتصير مدير، شغّل هالسطر بـ Supabase ← SQL Editor:</p>
    <pre class="a-pre">insert into public.admins (user_id) values ('${u.id}');</pre><button class="a-btn alt" id="out">طلوع</button></section>`;
    $("#out").onclick=async()=>{await TGO.signOut();render()};return}
  await loadRows();draw();
}
function renderLogin(){
  app.innerHTML=`<section class="a-card"><h2>دخول المدير</h2><form id="lf" class="a-form"><label>اسم المستخدم<input name="u" autocomplete="username" required></label><label>كلمة السر<input name="p" type="password" autocomplete="current-password" required></label>
    ${msg?`<p class="a-err">${esc(msg)}</p>`:""}<button class="a-btn">ادخل</button></form></section>`;
  $("#lf").onsubmit=async e=>{e.preventDefault();msg="";try{await TGO.signIn(e.target.u.value,e.target.p.value);render()}catch(x){msg=x.message;renderLogin()}};
}
async function loadRows(){
  const st=tab==="pending"?"pending":"live";
  let q=sb.from("content").select("*").eq("status",st).order("id",{ascending:tab==="pending"}).limit(500);
  if(filt)q=q.eq("game",filt.split(":")[0]).eq("kind",filt.split(":")[1]);
  const {data,error}=await q;rows=error?[]:data;if(error)toast(error.message);
}
async function counts(){
  const r=await sb.from("content").select("status",{count:"exact",head:true}).eq("status","pending");return r.count||0;
}
async function draw(){
  const pend=await counts();
  app.innerHTML=`<nav class="a-tabs" role="tablist">
      <button role="tab" data-tab="pending" aria-selected="${tab==="pending"}">ناطرة موافقتك <i>${pend}</i></button>
      <button role="tab" data-tab="add" aria-selected="${tab==="add"}">أضف</button>
      <button role="tab" data-tab="live" aria-selected="${tab==="live"}">الشغّال</button></nav>
    ${tab==="add"?addView():listView()}`;
  $$("[data-tab]").forEach(b=>b.onclick=async()=>{tab=b.dataset.tab;editing=null;if(tab!=="add")await loadRows();draw()});
  bind();
}
function kindSelect(id,val,all){return `<select id="${id}">${all?`<option value="">كل الأنواع</option>`:""}${KINDS.map(K=>`<option value="${K.g}:${K.k}" ${val===K.g+":"+K.k?"selected":""}>${K.n}</option>`).join("")}</select>`}
function listView(){
  const p=tab==="pending";
  return `<div class="a-bar">${kindSelect("flt",filt,true)}${p&&rows.length?`<button class="a-btn" id="okAll">✅ اقبل كل اللي ظاهر (${rows.length})</button>`:`<span class="a-n">${rows.length} عنصر</span>`}</div>
   ${rows.length?rows.map(r=>{const K=kindOf(r.game,r.kind);return `<article class="a-row" style="--c:${K.c}">
      <header><span class="a-tag">${esc(K.n)}</span><span class="a-lv">مستوى ${r.lv}</span><span class="a-src">${r.source==="auto"?"🤖 تلقائي":r.source==="player"?"🙋 "+esc(r.suggested_by||"لاعب"):"✍️ إنت"}</span></header>
      ${editing===r.id?`<form class="a-form" data-ef="${r.id}">${fields(r.game,r.kind,r.data,r.lv)}<div class="a-acts"><button class="a-btn">احفظ${p?" واقبل":""}</button><button type="button" class="a-btn alt" data-cancel>إلغاء</button></div></form>`
        :`<div class="a-pv">${preview(r)}</div><div class="a-acts">${p?`<button class="a-btn" data-ok="${r.id}">✅ قبول</button>`:""}<button class="a-btn alt" data-ed="${r.id}">✏️ تعديل</button><button class="a-btn bad" data-${p?"rej":"del"}="${r.id}">${p?"❌ رفض":"🗑️ حذف"}</button></div>`}
    </article>`}).join(""):`<p class="a-empty">${p?"ما في شي ناطر. كل شي ماشي 👌":"لسّا ما في شي هون."}</p>`}`;
}
function addView(){
  const cur=filt||"maydan:quiz",[g,k]=cur.split(":");
  return `<section class="a-card"><label>شو بدك تضيف؟${kindSelect("addk",cur,false)}</label>
    <form class="a-form" id="af">${fields(g,k)}<button class="a-btn">➕ ضيف وشغّل فوراً</button></form></section>`;
}
function bind(){
  const fl=$("#flt");if(fl)fl.onchange=async()=>{filt=fl.value;await loadRows();draw()};
  const ak=$("#addk");if(ak)ak.onchange=()=>{filt=ak.value;draw()};
  const af=$("#af");if(af)af.onsubmit=async e=>{e.preventDefault();const [g,k]=(filt||"maydan:quiz").split(":");
    try{const {data,lv}=readForm(af,g,k);const u=await TGO.user();
      const {error}=await sb.from("content").insert({game:g,kind:k,lv,data,status:"live",source:"admin",created_by:u.id,reviewed_at:new Date().toISOString()});
      if(error)throw error;toast("انضاف ✓ وصار بالتطبيق");draw()}catch(x){toast(x.message)}};
  $$("[data-ok]").forEach(b=>b.onclick=()=>setStatus([+b.dataset.ok],"live"));
  $$("[data-rej]").forEach(b=>b.onclick=()=>setStatus([+b.dataset.rej],"rejected"));
  $$("[data-del]").forEach(b=>b.onclick=async()=>{if(!confirmBox("متأكد بدك تحذفو؟"))return;const {error}=await sb.from("content").delete().eq("id",+b.dataset.del);if(error)toast(error.message);else{toast("انحذف");await loadRows();draw()}});
  $$("[data-ed]").forEach(b=>b.onclick=()=>{editing=+b.dataset.ed;draw()});
  $$("[data-cancel]").forEach(b=>b.onclick=()=>{editing=null;draw()});
  $$("[data-ef]").forEach(f=>f.onsubmit=async e=>{e.preventDefault();const r=rows.find(x=>x.id===+f.dataset.ef);
    try{const {data,lv}=readForm(f,r.game,r.kind);const patch={data,lv};if(tab==="pending"){patch.status="live";patch.reviewed_at=new Date().toISOString()}
      const {error}=await sb.from("content").update(patch).eq("id",r.id);if(error)throw error;editing=null;toast(tab==="pending"?"انحفظ وانقبل ✓":"انحفظ ✓");await loadRows();draw()}catch(x){toast(x.message)}});
  const all=$("#okAll");if(all)all.onclick=()=>setStatus(rows.map(r=>r.id),"live");
}
function confirmBox(t){return window.confirm(t)}
async function setStatus(ids,st){
  const {error}=await sb.from("content").update({status:st,reviewed_at:new Date().toISOString()}).in("id",ids);
  if(error){toast(error.message);return}
  toast(st==="live"?`انقبل ${ids.length} ✓`:"انرفض");await loadRows();draw();
}
render();
})();

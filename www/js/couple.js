/* ============================================================
   الثنائي — مكان واحد لتلات ألعاب، ومعيارين بس:
   قدّيش صريحين (مستحيل تكملوا للآخر) وقدّيش متوافقين (مين بيعرفني أكتر)
   ============================================================ */
(function(){
"use strict";
const IN_APP=!!document.querySelector('meta[name="tg-app"]');
const ld=(k,d)=>{try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}};
const sv=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const app=document.getElementById("app");const $=s=>app.querySelector(s),$$=s=>[...app.querySelectorAll(s)];
const LINK={know:IN_APP?"know.html":"#know",imp:IN_APP?"impossible.html":"#imp",truth:IN_APP?"couples.html":"#truth"};

function couple(){return ld("tg_couple_v1",null)}
function key(c){return c.p.map(x=>x.n).sort().join("|")}
function hist(c){return (ld("tg_couple_hist",{})[key(c)])||[]}
function meters(c){
  const h=hist(c);
  const imp=h.filter(x=>x.g==="imp"),know=h.filter(x=>x.g==="know");
  const honestyOf=x=>Math.round(100*Math.min(x.reached,5)/5*(x.done/Math.max(1,x.done+x.refused)));
  const last=a=>a[a.length-1];
  return{
    honesty:imp.length?honestyOf(last(imp)):null,honestyBest:imp.length?Math.max(...imp.map(honestyOf)):null,reached:imp.length?Math.max(...imp.map(x=>Math.min(x.reached,6))):null,impN:imp.length,
    match:know.length?last(know).pct:null,matchAvg:know.length?Math.round(know.reduce((a,x)=>a+x.pct,0)/know.length):null,knowN:know.length
  };
}
function gauge(v,label,sub,color){
  const p=v==null?0:v;
  return `<div class="gauge" style="--c:${color};--p:${p}"><div class="dial"><b>${v==null?"؟":p+"%"}</b></div><h3>${label}</h3><p>${sub}</p></div>`;
}
function verdict(m){
  if(m.honesty==null&&m.match==null)return "لسّا ما في نتيجة. العبوا لعبة من تحت لتعرفوا قدّيش إنتو صريحين ومتوافقين.";
  const h=m.honesty,t=m.match;
  if(h!=null&&t!=null){
    if(h>=70&&t>=70)return "صريحين ومتوافقين: ثنائي نادر 💞";
    if(h>=70)return "صريحين بس لسّا في أشيا ما بتعرفوها عن بعض 🧐";
    if(t>=70)return "بتعرفوا بعض منيح… بس الصراحة لسّا ناقصة 🙈";
    return "في شغل على الصراحة والتوافق، والسهرة لسّا بأولها 😅";
  }
  if(h!=null)return h>=70?"صراحتكم عالية، جرّبوا «مين بيعرفني أكتر» لتعرفوا التوافق.":"الصراحة لسّا ناقصة. بتقدروا توصلوا أبعد؟";
  return t>=70?"متوافقين، بس قدّيش صريحين؟ جرّبوا «مستحيل تكملوا للآخر».":"التوافق لسّا ناقص. العبوا جولة كمان.";
}

function render(){
  const c=couple();
  if(!c)return pick();
  const m=meters(c),[A,B]=c.p;
  app.innerHTML=`<div class="top">${IN_APP?`<a class="ib" href="index.html" aria-label="الرئيسية"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 11l8-6.5 8 6.5V19a1.5 1.5 0 0 1-1.5 1.5H15v-5.5H9v5.5H5.5A1.5 1.5 0 0 1 4 19z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg></a>`:"<span></span>"}<span class="kick">الثنائي</span></div>
  <section class="pair"><div class="avs">${TG.initial(A.n,72)}<span class="hrt">❤</span>${TG.initial(B.n,72)}</div>
    <h1>${esc(A.n)} <i>و</i> ${esc(B.n)}</h1><button class="link" id="chg">غيّر الثنائي</button></section>
  <section class="meters">${gauge(m.honesty,"الصراحة",m.honesty==null?"من «مستحيل تكملوا للآخر»":m.reached>5?"كمّلتوا للآخر 🏆":`وصلتوا للمستوى ${m.reached} من 5`,"#FF4D4D")}
    ${gauge(m.match,"التوافق",m.match==null?"من «مين بيعرفني أكتر»":m.knowN>1?`معدّلكم ${m.matchAvg}% بـ${m.knowN} جولات`:"آخر جولة","#9F91F6")}</section>
  <p class="verdict">${verdict(m)}</p>
  <section class="games">
    <a class="game" href="online.html?g=know" style="--c:#22BFA0"><span class="gi">🌐</span><div><b>كل واحد بمكان (أونلاين)</b><small>التلات ألعاب من موبايلين، حتى لو كنتو ببلدين</small></div><span class="go">‹</span></a>
    <a class="game" href="${LINK.imp}" style="--c:#FF4D4D"><span class="gi">🔥</span><div><b>مستحيل تكملوا للآخر</b><small>بتقيس الصراحة · قدام الشلة · 5 مستويات</small></div><span class="go">‹</span></a>
    <a class="game" href="${LINK.know}" style="--c:#9F91F6"><span class="gi">✋</span><div><b>مين بيعرفني أكتر؟</b><small>بتقيس التوافق · «٣، ٢، ١» وجاوبوا سوا</small></div><span class="go">‹</span></a>
    <a class="game" href="${LINK.truth}" style="--c:#FF6B8B"><span class="gi">🪜</span><div><b>سلّم الحقيقة</b><small>سهرة لحالكم · درجة ورا درجة</small></div><span class="go">‹</span></a>
  </section>`;
  $("#chg").onclick=pick;
}
function pick(){
  const c=couple();
  app.innerHTML=`<div class="top">${IN_APP?`<a class="ib" href="index.html" aria-label="الرئيسية"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 11l8-6.5 8 6.5V19a1.5 1.5 0 0 1-1.5 1.5H15v-5.5H9v5.5H5.5A1.5 1.5 0 0 1 4 19z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg></a>`:"<span></span>"}<span class="kick">الثنائي</span></div>
  <section class="hero"><h1>مين الثنائي؟</h1><p>اختاروا اتنين، والنتايج بتنحفظ إلكن.</p></section>
  <section class="games" style="margin-bottom:14px">
    <a class="game" href="online.html?g=know" style="--c:#22BFA0"><span class="gi">🌐</span><div><b>كل واحد بمكان (أونلاين)</b><small>التلات ألعاب من موبايلين، حتى لو كنتو ببلدين</small></div><span class="go">‹</span></a>
  </section>
  <p style="text-align:center;opacity:.7;margin:0 0 8px">أو العبوا على موبايل واحد:</p>
  <div class="card" id="cp"></div><button class="btn go" id="ok" disabled>يلّا</button>${c?`<button class="btn ghost" id="back">رجوع</button>`:""}`;
  let chosen=[];
  const pre=c?c.p.map(x=>(TG.crew.byName(x.n)||{}).id).filter(Boolean):null;
  TG.crewPicker($("#cp"),{min:2,max:2,title:"اختاروا اتنين",selected:pre&&pre.length===2?pre:[],onChange:ps=>{chosen=ps;const b=$("#ok");if(b)b.disabled=ps.length!==2}});
  $("#ok").onclick=()=>{if(chosen.length!==2)return;sv("tg_couple_v1",{p:chosen.map(p=>({n:p.n,g:p.g,av:p.av,skin:p.skin}))});TG.sfx("good");render()};
  const bk=$("#back");if(bk)bk.onclick=render;
}
TG.rules("couple_hub",[
  {i:"💞",t:"الثنائي بمكان واحد",d:"تلات ألعاب للثنائي، ونتايجكم كلها بتنجمع هون.",c:"#FF6B8B"},
  {i:"🔥",t:"مقياس الصراحة",d:"من «مستحيل تكملوا للآخر»: لوين وصلتوا، وقدّيش جاوبتوا بدل ما ترفضوا.",c:"#FF4D4D"},
  {i:"🧠",t:"مقياس التوافق",d:"من «مين بيعرفني أكتر»: قدّيش جوابكم تطابق لما جاوبتوا بنفس اللحظة.",c:"#9F91F6"}
],{title:"الثنائي"});
render();
})();

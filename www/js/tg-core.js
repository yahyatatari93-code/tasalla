/* ============================================================
   تسلّى غو — النواة المشتركة لكل الألعاب
   - الشلة المحفوظة (أسماء + أفاتارات شخصيات) بتمشي على كل الألعاب
   - الشاشة ما بتطفي طول ما في لعبة شغّالة
   - صوت الحكم والراوي + مؤثرات صوتية
   - شرح مصوّر لكل لعبة (بيطلع أول مرة لحاله)
   ============================================================ */
(function(){
"use strict";
const ld=(k,d)=>{try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}};
const sv=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

/* ---------------- الأفاتارات: شخصيات الشلة ---------------- */
const SKIN=["#F6CBA3","#E8B48A","#C98E66","#9C6B4A"];
const AV={
  zaeem:   {n:"الزعيم",     bg:"#FFB72B"},
  nakadi:  {n:"النكدي",     bg:"#6F8DF0"},
  mahdoum: {n:"المهضوم",    bg:"#3CCFAE"},
  fahlawi: {n:"الفهلوي",    bg:"#FF8A5B"},
  dalloua: {n:"الدلّوعة",   bg:"#F56A8E"},
  hakeem:  {n:"الحكيم",     bg:"#9F91F6"},
  akool:   {n:"الأكول",     bg:"#FFC24A"},
  ghayour: {n:"الغيور",     bg:"#E5383B"},
  muhaqqiq:{n:"المحقّق",    bg:"#45C3E3"},
  naasan:  {n:"النعسان",    bg:"#8A86A8"},
  romansi: {n:"الرومانسي",  bg:"#FF6B8B"},
  asabi:   {n:"العصبي",     bg:"#FF4D4D"}
};
const AV_KEYS=Object.keys(AV);
const INK="#2A1A22";
function eyes(k){
  const L=24,R=40,Y=33;
  switch(k){
    case "zaeem":return `<rect x="15" y="28" width="34" height="9" rx="4" fill="#1B1B22"/><rect x="18" y="29.5" width="9" height="3" rx="1.5" fill="#fff" opacity=".35"/>`;
    case "mahdoum":return `<path d="M${L-4} ${Y+1}q4-5 8 0M${R-4} ${Y+1}q4-5 8 0" stroke="${INK}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
    case "fahlawi":return `<circle cx="${L}" cy="${Y}" r="2.8" fill="${INK}"/><path d="M${R-4} ${Y}h8" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/><path d="M${L-5} ${Y-7}l9 2" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>`;
    case "dalloua":return `<circle cx="${L}" cy="${Y}" r="3" fill="${INK}"/><circle cx="${R}" cy="${Y}" r="3" fill="${INK}"/><path d="M${L-4} ${Y-3}l-2-2M${L} ${Y-4}v-3M${R+4} ${Y-3}l2-2M${R} ${Y-4}v-3" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/>`;
    case "hakeem":return `<circle cx="${L}" cy="${Y}" r="6" fill="none" stroke="${INK}" stroke-width="2"/><circle cx="${R}" cy="${Y}" r="6" fill="none" stroke="${INK}" stroke-width="2"/><path d="M${L+6} ${Y}h4" stroke="${INK}" stroke-width="2"/><circle cx="${L}" cy="${Y}" r="2" fill="${INK}"/><circle cx="${R}" cy="${Y}" r="2" fill="${INK}"/>`;
    case "ghayour":return `<ellipse cx="${L}" cy="${Y}" rx="4.5" ry="3" fill="#fff"/><ellipse cx="${R}" cy="${Y}" rx="4.5" ry="3" fill="#fff"/><circle cx="${L-2}" cy="${Y}" r="2.2" fill="${INK}"/><circle cx="${R-2}" cy="${Y}" r="2.2" fill="${INK}"/><path d="M${L-5} ${Y-6}h9M${R-4} ${Y-6}h9" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>`;
    case "muhaqqiq":return `<circle cx="${L}" cy="${Y}" r="2.8" fill="${INK}"/><circle cx="${R}" cy="${Y}" r="6" fill="#fff" fill-opacity=".5" stroke="#C9A227" stroke-width="2"/><circle cx="${R}" cy="${Y}" r="2.6" fill="${INK}"/><path d="M${R+5} ${Y+4}l3 9" stroke="#C9A227" stroke-width="1.6"/>`;
    case "naasan":return `<path d="M${L-4} ${Y}q4 3 8 0M${R-4} ${Y}q4 3 8 0" stroke="${INK}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
    case "romansi":return `<path d="M${L} ${Y+3}l-4-4a2.5 2.5 0 0 1 4-3a2.5 2.5 0 0 1 4 3z" fill="#E5383B"/><path d="M${R} ${Y+3}l-4-4a2.5 2.5 0 0 1 4-3a2.5 2.5 0 0 1 4 3z" fill="#E5383B"/>`;
    case "asabi":return `<circle cx="${L}" cy="${Y+1}" r="2.6" fill="${INK}"/><circle cx="${R}" cy="${Y+1}" r="2.6" fill="${INK}"/><path d="M${L-5} ${Y-6}l9 3M${R+5} ${Y-6}l-9 3" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>`;
    case "nakadi":return `<circle cx="${L}" cy="${Y+1}" r="2.6" fill="${INK}"/><circle cx="${R}" cy="${Y+1}" r="2.6" fill="${INK}"/><path d="M${L-5} ${Y-4}l9-2M${R+5} ${Y-4}l-9-2" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>`;
    default:return `<circle cx="${L}" cy="${Y}" r="2.8" fill="${INK}"/><circle cx="${R}" cy="${Y}" r="2.8" fill="${INK}"/>`;
  }
}
function mouth(k){
  switch(k){
    case "zaeem":return `<path d="M22 43q5-4 10-1q5-3 10 1q-5 1-10-1q-5 2-10 1z" fill="#3A2A22"/><path d="M27 48q5 3 10 0" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
    case "nakadi":return `<path d="M25 49q7-5 14 0" stroke="${INK}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
    case "mahdoum":return `<path d="M22 42h20q-1 11-10 11t-10-11z" fill="#7A2230"/><path d="M26 49q6 3 12 0" fill="#FF8FA3"/>`;
    case "fahlawi":return `<path d="M26 46q8 3 13-3" stroke="${INK}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
    case "dalloua":return `<path d="M28 45q4 4 8 0q-4 2-8 0z" fill="#E5383B" stroke="#E5383B" stroke-width="2" stroke-linejoin="round"/><circle cx="19" cy="41" r="3.5" fill="#FF8FA3" opacity=".7"/><circle cx="45" cy="41" r="3.5" fill="#FF8FA3" opacity=".7"/>`;
    case "hakeem":return `<path d="M17 40q2 18 15 18t15-18q-6 6-15 6t-15-6z" fill="#EDEDF2"/><path d="M27 45q5 2 10 0" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
    case "akool":return `<circle cx="32" cy="46" r="5" fill="#7A2230"/><path d="M29 48q3 4 6 0" fill="#FF8FA3"/><circle cx="18" cy="40" r="5" fill="#E8907A" opacity=".55"/><circle cx="46" cy="40" r="5" fill="#E8907A" opacity=".55"/><circle cx="44" cy="51" r="1.6" fill="#C98E66"/><circle cx="47" cy="48" r="1.1" fill="#C98E66"/>`;
    case "ghayour":return `<path d="M26 47h12" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/><circle cx="18" cy="41" r="4" fill="#E5383B" opacity=".35"/><circle cx="46" cy="41" r="4" fill="#E5383B" opacity=".35"/>`;
    case "muhaqqiq":return `<path d="M27 46q5 2 10 0" stroke="${INK}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
    case "naasan":return `<ellipse cx="32" cy="47" rx="4" ry="5" fill="#7A2230"/>`;
    case "romansi":return `<path d="M24 44q8 8 16 0" stroke="${INK}" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="18" cy="41" r="3.5" fill="#FF8FA3" opacity=".7"/><circle cx="46" cy="41" r="3.5" fill="#FF8FA3" opacity=".7"/>`;
    case "asabi":return `<path d="M25 47q7-4 14 0z" fill="#7A2230" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`;
    default:return `<path d="M25 45q7 6 14 0" stroke="${INK}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
  }
}
function extra(k){
  switch(k){
    case "dalloua":return `<path d="M32 9l-7-4v9zM32 9l7-4v9z" fill="#E5383B"/><circle cx="32" cy="9" r="2.4" fill="#B3222C"/>`;
    case "muhaqqiq":return `<path d="M12 17h40l-3 3H15z" fill="#5A4632"/><path d="M18 17q2-9 14-9t14 9z" fill="#7A5E43"/><rect x="18" y="14" width="28" height="3" fill="#2A1A22"/>`;
    case "naasan":return `<text x="44" y="18" font-size="10" font-weight="800" fill="#fff" font-family="sans-serif">z</text><text x="50" y="11" font-size="7" font-weight="800" fill="#fff" font-family="sans-serif">z</text>`;
    case "asabi":return `<path d="M10 18q3-4 0-8M14 14q3-4 0-8M50 14q-3-4 0-8M54 18q-3-4 0-8" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" opacity=".85"/>`;
    case "zaeem":return `<path d="M17 20q15-14 30 0q-15-6-30 0z" fill="#2A1A22"/>`;
    case "hakeem":return `<path d="M15 25q17-16 34 0q-4-4-17-4t-17 4z" fill="#EDEDF2"/>`;
    case "akool":return `<path d="M50 54l6 6M53 52l5 5M56 50l3 3" stroke="#B8B8C8" stroke-width="2" stroke-linecap="round"/>`;
    case "romansi":return `<path d="M50 14l-3-3a2 2 0 0 1 3-2a2 2 0 0 1 3 2z" fill="#fff"/>`;
    case "ghayour":return `<path d="M47 12q4 0 4 4" stroke="#fff" stroke-width="2" fill="none"/><text x="49" y="12" font-size="9" font-weight="800" fill="#fff" font-family="sans-serif">!</text>`;
    default:return "";
  }
}
function avatar(k,size=44,skin=0){
  const a=AV[k]||AV.mahdoum,s=SKIN[skin%SKIN.length];
  const face=k==="asabi"?"#F2A68A":s;
  return `<svg class="tg-av" width="${size}" height="${size}" viewBox="0 0 64 64" role="img" aria-label="${a.n}"><rect width="64" height="64" rx="20" fill="${a.bg}"/><circle cx="32" cy="36" r="22" fill="${face}"/>${extra(k)}${eyes(k)}${mouth(k)}</svg>`;
}

/* دائرة فيها أول حرف من الاسم (بدل الشخصيات) */
const INI_C=["#FF6B57","#8B7BF2","#22BFA0","#FFB72B","#FF7AA2","#4FA3F7","#F28C38","#3CCFAE"];
function initial(name,size=44){
  name=String(name||"؟").trim();const ch=[...name.replace(/^(ال)(?=..)/,"")][0]||"؟";
  let h=0;for(const c of name)h=(h*31+c.codePointAt(0))>>>0;const bg=INI_C[h%INI_C.length];
  return `<span class="tg-ini" style="width:${size}px;height:${size}px;background:${bg};font-size:${Math.round(size*.46)}px" role="img" aria-label="${esc(name)}">${esc(ch)}</span>`;
}

/* ---------------- الشلة المحفوظة ---------------- */
const CK="tg_crew_v1";
const crew={
  all(){return ld(CK,{players:[],last:[]}).players},
  last(){return ld(CK,{players:[],last:[]}).last||[]},
  save(players,last){const c=ld(CK,{players:[],last:[]});if(players)c.players=players;if(last)c.last=last;sv(CK,c)},
  add(n,g,av,skin){const ps=crew.all();n=String(n).trim().slice(0,16);if(!n)return null;let p=ps.find(x=>x.n===n);
    if(!p){p={id:Date.now().toString(36)+Math.random().toString(36).slice(2,5),n,g:g||"m",av:av||AV_KEYS[ps.length%AV_KEYS.length],skin:skin||0};ps.push(p);crew.save(ps)}return p},
  update(id,patch){const ps=crew.all();const p=ps.find(x=>x.id===id);if(p){Object.assign(p,patch);crew.save(ps)}return p},
  remove(id){crew.save(crew.all().filter(x=>x.id!==id),crew.last().filter(x=>x!==id))},
  byName(n){return crew.all().find(x=>x.n===n)}
};

/* محرّر شخصية: اسم + جنس + أفاتار + لون بشرة */
function editPlayer(p,onDone){
  p=p||{n:"",g:"m",av:AV_KEYS[crew.all().length%AV_KEYS.length],skin:0};
  const m=document.createElement("div");m.className="tg-modal";
  const draw=()=>{m.innerHTML=`<div class="tg-sheet" role="dialog" aria-label="لاعب">
    <div class="tg-pv">${initial(p.n||"؟",64)}<div><b>${esc(p.n||"لاعب جديد")}</b></div></div>
    <input class="tg-in" id="tgN" maxlength="16" placeholder="الاسم" value="${esc(p.n)}" aria-label="الاسم">
    <div class="tg-seg">${[["m","شب"],["f","صبية"]].map(([g,l])=>`<button data-g="${g}" class="${p.g===g?"on":""}">${l}</button>`).join("")}</div>
    <div class="tg-row">${p.id?`<button class="tg-btn ghost" data-del>شيل من الشلة</button>`:""}<button class="tg-btn go" data-ok>حفظ</button></div>
    <button class="tg-btn ghost" data-x>إلغاء</button></div>`;
    const keep=()=>{p.n=m.querySelector("#tgN").value.trim()};
    m.querySelectorAll("[data-g]").forEach(b=>b.onclick=()=>{keep();p.g=b.dataset.g;draw()});
    m.querySelector("#tgN").oninput=e=>{const pv=m.querySelector(".tg-pv");if(pv){p.n=e.target.value.trim();pv.innerHTML=`${initial(p.n||"؟",64)}<div><b>${esc(p.n||"لاعب جديد")}</b></div>`}};
    m.querySelector("[data-x]").onclick=()=>m.remove();
    const del=m.querySelector("[data-del]");if(del)del.onclick=()=>{crew.remove(p.id);m.remove();onDone&&onDone(null)};
    m.querySelector("[data-ok]").onclick=()=>{keep();if(!p.n){m.querySelector("#tgN").focus();return}
      let r;if(p.id)r=crew.update(p.id,{n:p.n,g:p.g,av:p.av,skin:p.skin});else{const ex=crew.byName(p.n);r=ex?crew.update(ex.id,{g:p.g,av:p.av,skin:p.skin}):crew.add(p.n,p.g,p.av,p.skin)}
      m.remove();onDone&&onDone(r)};
  };
  draw();document.body.appendChild(m);setTimeout(()=>{const i=m.querySelector("#tgN");if(i&&!p.n)i.focus()},50);
}

/* لوحة اختيار اللاعبين من الشلة: بترجع أسماء المختارين بالترتيب */
function crewPicker(el,opt){
  opt=Object.assign({min:2,max:20,selected:null,title:"مين قاعد الليلة؟",onChange:()=>{}},opt||{});
  let sel=opt.selected||crew.last().filter(id=>crew.all().some(p=>p.id===id));
  const draw=()=>{
    const ps=crew.all();sel=sel.filter(id=>ps.some(p=>p.id===id));
    el.innerHTML=`<div class="tg-crew"><div class="tg-ch"><b>${opt.title}</b><span>${sel.length} مختار${ps.length?` · <button class="tg-link" data-all>${sel.length===ps.length?"شيل الكل":"اختار الكل"}</button>`:""}</span></div>
      ${ps.length?"":`<p class="tg-empty">ما في شلة محفوظة لسّا. ضيفوا أسماءكم مرة وحدة، وبتضل محفوظة لكل الألعاب.</p>`}
      <div class="tg-people">${ps.map(p=>{const k=sel.indexOf(p.id);return `<div class="tg-person ${k>=0?"on":""}"><button class="tg-pick" data-id="${p.id}" aria-pressed="${k>=0}">${initial(p.n,48)}<b>${esc(p.n)}</b>${k>=0?`<i>${k+1}</i>`:""}</button><button class="tg-edit" data-ed="${p.id}" aria-label="تعديل ${esc(p.n)}">✎</button></div>`}).join("")}
        <button class="tg-person tg-add" data-add><span>+</span><b>لاعب جديد</b></button></div>
      ${sel.length&&sel.length<opt.min?`<p class="tg-warn">لازم ${opt.min} على الأقل</p>`:""}</div>`;
    el.querySelectorAll("[data-id]").forEach(b=>b.onclick=()=>{const id=b.dataset.id;if(sel.includes(id))sel=sel.filter(x=>x!==id);else if(sel.length<opt.max)sel.push(id);commit()});
    el.querySelectorAll("[data-ed]").forEach(b=>b.onclick=()=>editPlayer({...crew.all().find(p=>p.id===b.dataset.ed)},()=>commit()));
    el.querySelector("[data-add]").onclick=()=>editPlayer(null,p=>{if(p&&!sel.includes(p.id)&&sel.length<opt.max)sel.push(p.id);commit()});
    const all=el.querySelector("[data-all]");if(all)all.onclick=()=>{sel=sel.length===ps.length?[]:ps.map(p=>p.id).slice(0,opt.max);commit()};
  };
  const commit=()=>{crew.save(null,sel);draw();opt.onChange(api.players())};
  const api={players:()=>sel.map(id=>crew.all().find(p=>p.id===id)).filter(Boolean),redraw:draw};
  draw();setTimeout(()=>opt.onChange(api.players()),0);
  return api;
}

/* ---------------- الشاشة ما بتطفي ---------------- */
let lock=null,wantAwake=false;
async function keepAwake(on=true){
  wantAwake=on;
  try{
    if(on){if(!lock&&navigator.wakeLock){lock=await navigator.wakeLock.request("screen");lock.addEventListener("release",()=>{lock=null})}}
    else if(lock){await lock.release();lock=null}
  }catch(e){}
  try{const KA=window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.KeepAwake;if(KA)on?KA.keepAwake():KA.allowSleep()}catch(e){}
}
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&wantAwake)keepAwake(true)});
/* أول لمسة بالصفحة بتشغّل منع الإطفاء (المتصفح بيطلب تفاعل) */
document.addEventListener("pointerdown",function once(){keepAwake(true);document.removeEventListener("pointerdown",once)},{once:true});

/* ---------------- الصوت: الحكم والراوي + المؤثرات ---------------- */
let AC=null,master=null;
const MK="tg_sound";
const sound={on:ld(MK,{on:true,voice:true}).on,voice:ld(MK,{on:true,voice:true}).voice};
function ctx(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)();master=AC.createGain();master.gain.value=.9;master.connect(AC.destination)}catch(e){}}if(AC&&AC.state==="suspended")AC.resume();return AC}
function tone(f,d=.15,type="sine",v=.2,w=0,slide=0){const c=ctx();if(!c||!sound.on)return;const t=c.currentTime+w,o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(30,f+slide),t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(master);o.start(t);o.stop(t+d+.02)}
function noise(d=.3,v=.3,w=0,freq=800,type="lowpass"){const c=ctx();if(!c||!sound.on)return;const t=c.currentTime+w,len=Math.floor(c.sampleRate*d),b=c.createBuffer(1,len,c.sampleRate),x=b.getChannelData(0);for(let i=0;i<len;i++)x[i]=(Math.random()*2-1)*(1-i/len);const s=c.createBufferSource();s.buffer=b;const f=c.createBiquadFilter();f.type=type;f.frequency.value=freq;const g=c.createGain();g.gain.value=v;s.connect(f).connect(g).connect(master);s.start(t)}
const SFX={
  tick(){tone(1100,.05,"square",.08)},
  tap(){tone(700,.06,"triangle",.12)},
  good(){[523,659,784,1047].forEach((f,i)=>tone(f,.18,"triangle",.2,i*.07))},
  bad(){tone(300,.25,"sawtooth",.15,0,-160);tone(200,.35,"sawtooth",.13,.18,-90)},
  buzz(){tone(140,.35,"square",.2)},
  whoosh(){noise(.45,.35,0,1800,"bandpass")},
  drum(){for(let i=0;i<14;i++)noise(.07,.25+i*.02,i*.07,400)},
  reveal(){SFX.drum();[392,523,659,784].forEach((f,i)=>tone(f,.4,"triangle",.22,1.05+i*.06))},
  boom(){noise(1.1,.9,0,240);tone(90,.9,"sine",.6,0,-60)},
  gong(){tone(110,2.2,"sine",.45);tone(220,1.6,"sine",.18);tone(331,1.2,"sine",.08)},
  night(){tone(196,1.4,"sine",.25,0,-40);tone(147,1.8,"sine",.2,.4,-30)},
  dawn(){[392,494,587,784].forEach((f,i)=>tone(f,.9,"sine",.18,i*.18));noise(1.2,.08,0,3000,"highpass")},
  win(){[523,523,523,659,784,659,784,1047].forEach((f,i)=>tone(f,.22,"triangle",.2,i*.12))},
  heart(){tone(70,.12,"sine",.5);tone(70,.12,"sine",.4,.18)},
  suspense(){for(let i=0;i<8;i++)tone(220+i*20,.2,"triangle",.07+i*.01,i*.22)}
};
function sfx(name){try{SFX[name]&&SFX[name]()}catch(e){}}
/* صوت الحكم: صوت عربي قوي وبطيء، وقبله مؤثر */
function pickVoice(){const vs=(window.speechSynthesis&&speechSynthesis.getVoices())||[];return vs.find(v=>/^ar(-|_)(SY|LB|JO)/i.test(v.lang))||vs.find(v=>/^ar(-|_)SA/i.test(v.lang))||vs.find(v=>/^ar/i.test(v.lang))}
function say(text,opt){
  opt=Object.assign({fx:null,rate:.9,pitch:.82},opt||{});
  if(opt.fx)sfx(opt.fx);
  if(!sound.voice||!window.speechSynthesis)return false;
  try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(String(text).replace(/[«»"]/g,""));u.lang="ar-SA";u.rate=opt.rate;u.pitch=opt.pitch;u.volume=1;const v=pickVoice();if(v)u.voice=v;
    setTimeout(()=>speechSynthesis.speak(u),opt.fx?380:0);return !!v||true}catch(e){return false}
}
function hasArabicVoice(){return !!pickVoice()}
if(window.speechSynthesis)speechSynthesis.onvoiceschanged=()=>{};
function soundToggle(){
  const b=document.createElement("button");b.className="tg-snd";b.setAttribute("aria-label","الصوت");
  const upd=()=>{b.textContent=sound.on?(sound.voice?"🔊":"🔉"):"🔇";b.title=sound.on?(sound.voice?"صوت ومؤثرات":"مؤثرات بس"):"صامت"};
  b.onclick=()=>{if(sound.on&&sound.voice){sound.voice=false}else if(sound.on){sound.on=false}else{sound.on=true;sound.voice=true}sv(MK,{on:sound.on,voice:sound.voice});upd();if(sound.on)sfx("tap")};
  upd();return b;
}

/* ---------------- الشرح المصوّر ---------------- */
const RK="tg_rules_seen";
function rules(key,cards,opt){
  opt=Object.assign({force:false,title:"كيف بتنلعب؟",onDone:null},opt||{});
  const seen=ld(RK,{});if(seen[key]&&!opt.force){opt.onDone&&opt.onDone();return}
  let i=0;const m=document.createElement("div");m.className="tg-modal tg-rules";
  const draw=()=>{const c=cards[i];m.innerHTML=`<div class="tg-sheet" role="dialog" aria-label="${esc(opt.title)}">
    <span class="tg-rk">${esc(opt.title)} · ${i+1} من ${cards.length}</span>
    <div class="tg-rc" style="--c:${c.c||"#FFB72B"}"><div class="tg-ri">${c.i||""}</div><h3>${c.t}</h3><p>${c.d}</p></div>
    <div class="tg-dots">${cards.map((x,k)=>`<i class="${k===i?"on":""}"></i>`).join("")}</div>
    <div class="tg-row">${i>0?`<button class="tg-btn ghost" data-p>رجوع</button>`:`<button class="tg-btn ghost" data-s>تخطّي</button>`}<button class="tg-btn go" data-n>${i<cards.length-1?"التالي":"فهمنا، يلّا!"}</button></div></div>`;
    const done=()=>{seen[key]=1;sv(RK,seen);m.remove();opt.onDone&&opt.onDone()};
    m.querySelector("[data-n]").onclick=()=>{sfx("tap");if(i<cards.length-1){i++;draw()}else done()};
    const p=m.querySelector("[data-p]");if(p)p.onclick=()=>{i--;draw()};
    const s=m.querySelector("[data-s]");if(s)s.onclick=done;
  };
  draw();document.body.appendChild(m);
}

/* ---------------- الستايل ---------------- */
const css=`
.tg-av{display:block;flex:none;border-radius:30%}
.av.avimg{background:none!important;padding:0!important;overflow:hidden;display:grid;place-items:center}.av.avimg .tg-av{width:100%;height:100%;border-radius:inherit}
.tg-modal{position:fixed;inset:0;z-index:60;background:rgba(6,4,12,.78);backdrop-filter:blur(6px);display:flex;align-items:flex-end;justify-content:center;padding:12px;padding-bottom:max(12px,env(safe-area-inset-bottom))}
.tg-sheet{width:min(560px,100%);max-height:92vh;overflow:auto;background:#1C1828;color:#F5F3FF;border-radius:24px;padding:18px;display:flex;flex-direction:column;gap:12px;font-family:"Readex Pro",system-ui,sans-serif;box-shadow:0 -20px 60px -20px #000;animation:tgUp .3s cubic-bezier(.2,1.2,.4,1)}
@keyframes tgUp{from{transform:translateY(40px);opacity:0}}
.tg-pv{display:flex;align-items:center;gap:14px}.tg-pv b{display:block;font-family:"Alexandria",system-ui,sans-serif;font-size:1.3rem}.tg-pv span{color:#A9A5CF;font-size:.85rem}
.tg-in{width:100%;background:#28233A;border:0;border-radius:14px;padding:12px 14px;font:inherit;font-size:16px;color:inherit;box-shadow:inset 0 0 0 1.5px #3A3456}
.tg-in:focus{outline:none;box-shadow:inset 0 0 0 2px #FFB72B}
.tg-seg{display:flex;gap:6px}.tg-seg button{flex:1;border:0;border-radius:12px;padding:10px;background:#28233A;color:inherit;font:inherit;font-weight:700}.tg-seg button.on{background:#FFB72B;color:#1B1022}
.tg-lbl{margin:0;color:#A9A5CF;font-size:.85rem;font-weight:700}
.tg-avgrid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
.tg-avgrid button{display:flex;flex-direction:column;align-items:center;gap:4px;border:0;border-radius:16px;padding:8px 4px;background:#28233A;color:inherit;font:inherit}
.tg-avgrid button.on{box-shadow:inset 0 0 0 2.5px #FFB72B;background:#33294A}
.tg-avgrid small{font-size:.7rem;font-weight:600}
.tg-skins{display:flex;gap:10px;justify-content:center}.tg-skins button{width:34px;height:34px;border-radius:50%;border:0}.tg-skins button.on{box-shadow:0 0 0 3px #1C1828,0 0 0 5px #FFB72B}
.tg-row{display:flex;gap:8px}.tg-row>*{flex:1}
.tg-btn{min-height:50px;border:0;border-radius:14px;font:inherit;font-weight:800;background:#28233A;color:inherit}
.tg-btn.go{background:linear-gradient(135deg,#FFB72B,#FF8A5B);color:#1B1022;font-family:"Alexandria",system-ui,sans-serif}
.tg-btn.ghost{background:transparent;box-shadow:inset 0 0 0 1.5px #3A3456;color:#A9A5CF}
.tg-crew{display:flex;flex-direction:column;gap:10px}
.tg-ch{display:flex;justify-content:space-between;align-items:center;gap:8px}.tg-ch b{font-family:"Alexandria",system-ui,sans-serif}.tg-ch span{color:#A9A5CF;font-size:.82rem}
.tg-link{border:0;background:none;color:#FFB72B;font:inherit;font-weight:700;padding:0;cursor:pointer}
.tg-empty{margin:0;color:#A9A5CF;font-size:.88rem}
.tg-people{display:grid;grid-template-columns:repeat(auto-fill,minmax(84px,1fr));gap:8px}
.tg-person{position:relative;display:flex;flex-direction:column;align-items:center;border-radius:16px;background:rgba(255,255,255,.04);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.08)}
.tg-person.on{background:rgba(255,183,43,.12);box-shadow:inset 0 0 0 2px #FFB72B}
.tg-pick{display:flex;flex-direction:column;align-items:center;gap:4px;width:100%;border:0;background:none;color:inherit;font:inherit;padding:10px 4px 8px;cursor:pointer}
.tg-pick b{font-size:.82rem;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tg-person:not(.on) .tg-av{filter:grayscale(.75) brightness(.8)}
.tg-pick i{position:absolute;top:4px;inset-inline-start:6px;font-style:normal;font-size:.68rem;font-weight:800;background:#FFB72B;color:#1B1022;border-radius:99px;min-width:18px;height:18px;display:grid;place-items:center}
.tg-edit{position:absolute;top:2px;inset-inline-end:2px;width:26px;height:26px;border:0;border-radius:8px;background:transparent;color:#A9A5CF;font-size:.8rem;cursor:pointer}
.tg-add{border:0;color:#FFB72B;font:inherit;justify-content:center;gap:4px;padding:10px 4px;min-height:96px;cursor:pointer;box-shadow:inset 0 0 0 1.5px dashed #FFB72B;outline:1.5px dashed rgba(255,183,43,.5);outline-offset:-1.5px;background:transparent}
.tg-add span{font-size:1.8rem;line-height:1}.tg-add b{font-size:.8rem}
.tg-warn{margin:0;color:#FFB3B5;font-size:.85rem}
.tg-snd{width:40px;height:40px;border-radius:12px;border:0;background:rgba(255,255,255,.08);font-size:1.05rem;cursor:pointer}
.tg-rules .tg-sheet{text-align:center}
.tg-rk{color:#A9A5CF;font-size:.8rem;font-weight:700}
.tg-rc{display:flex;flex-direction:column;align-items:center;gap:10px;padding:22px 14px;border-radius:20px;background:radial-gradient(90% 70% at 50% 0%,color-mix(in srgb,var(--c) 28%,transparent),transparent 70%),#232036;animation:tgUp .35s}
.tg-ri{font-size:3.6rem;line-height:1}
.tg-rc h3{margin:0;font-family:"Alexandria",system-ui,sans-serif;font-size:1.35rem;color:var(--c)}
.tg-rc p{margin:0;font-size:1rem;line-height:1.7}
.tg-dots{display:flex;gap:6px;justify-content:center}.tg-dots i{width:8px;height:8px;border-radius:50%;background:#3A3456}.tg-dots i.on{background:#FFB72B;width:20px;border-radius:99px}
`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

/* ---------- حماية الخروج: ما تضيع اللعبة بالغلط ----------
   كل لعبة بتحط window.__tgPlaying = () => true وقت يكون في لعب شغّال */
function isPlaying(){try{return !!(window.__tgPlaying&&window.__tgPlaying())}catch(e){return false}}
let exitOpen=null;
function confirmExit(go){
  if(exitOpen){exitOpen.remove();exitOpen=null;return}
  const m=document.createElement("div");m.className="tg-exit";m.setAttribute("role","dialog");m.setAttribute("aria-modal","true");
  m.innerHTML=`<div class="tg-exitbox"><div class="tg-exiti">🚪</div><h3>بدّك تطلع من اللعبة؟</h3><p>اللعبة لسّا شغّالة. إذا طلعت هلّق ممكن تضيع الجولة اللي عم تلعبوها.</p>
    <button class="tg-exitno" type="button">لا، خلّينا نكمّل</button><button class="tg-exityes" type="button">إيه، اطلع</button></div>`;
  document.body.appendChild(m);exitOpen=m;try{sfx("tap")}catch(e){}
  const close=()=>{m.remove();exitOpen=null};
  m.querySelector(".tg-exitno").onclick=close;
  m.querySelector(".tg-exityes").onclick=()=>{close();go()};
  m.onclick=e=>{if(e.target===m)close()};
  setTimeout(()=>{const b=m.querySelector(".tg-exitno");b&&b.focus()},30);
}
document.addEventListener("click",e=>{
  const a=e.target.closest&&e.target.closest("a[href]");if(!a)return;
  const h=a.getAttribute("href")||"";
  if(!/(^|\/)(index|couple)\.html(#.*)?$/.test(h))return;
  if(!isPlaying())return;
  e.preventDefault();e.stopPropagation();confirmExit(()=>{location.href=h});
},true);
const st2=document.createElement("style");st2.textContent=`
.tg-ini{display:inline-flex;align-items:center;justify-content:center;flex:none;border-radius:50%;color:#14122A!important;font-family:"Alexandria","Readex Pro",sans-serif;font-weight:800;line-height:1;user-select:none}
.tg-exit{position:fixed;inset:0;z-index:9999;display:grid;place-items:center;padding:20px;background:rgba(8,6,18,.72);backdrop-filter:blur(4px);animation:tgfade .2s ease}
.tg-exitbox{width:min(360px,100%);display:flex;flex-direction:column;gap:10px;align-items:stretch;text-align:center;padding:22px 18px 18px;border-radius:22px;background:#1B1730;color:#F4F1FF;box-shadow:0 30px 80px -20px rgba(0,0,0,.7),inset 0 0 0 1px rgba(255,255,255,.08);font-family:"Readex Pro",system-ui,sans-serif}
.tg-exiti{font-size:2.6rem;line-height:1}
.tg-exitbox h3{margin:0;font-family:"Alexandria",system-ui,sans-serif;font-size:1.3rem}
.tg-exitbox p{margin:0 0 6px;color:#B9B4D8;font-size:.95rem;line-height:1.6}
.tg-exitbox button{min-height:48px;border:0;border-radius:14px;font:inherit;font-weight:700;font-size:1rem;cursor:pointer}
.tg-exitno{background:linear-gradient(135deg,#FFB72B,#FF8A5B);color:#1A1030}
.tg-exityes{background:rgba(255,255,255,.07);color:#FFB3B5}
.tg-exitbox button:focus-visible{outline:3px solid #fff;outline-offset:2px}
@keyframes tgfade{from{opacity:0}}`;document.head.appendChild(st2);

setTimeout(()=>document.documentElement.classList.add("settled"),1200);
window.TG={avatar,initial,AV,AV_KEYS,crew,crewPicker,editPlayer,keepAwake,sfx,say,hasArabicVoice,sound,soundToggle,rules,esc,isPlaying,confirmExit};
})();

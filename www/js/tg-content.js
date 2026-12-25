/* ============================================================
   تسلّى غو — داتا الألعاب من قاعدة البيانات
   بيجيب الأسئلة والكلمات الجديدة «الشغّالة» من Supabase، وبيحفظها على الموبايل
   لحتى تشتغل بلا نت، وبيضيفها على بنوك الألعاب. ما بيكرر شي موجود.
   window.TGC: { suggest(game,kind,lv,data,name), merge, refresh, count }
   ============================================================ */
(function(){
"use strict";
const URL_="https://cehezjeoojdmxjqowddj.supabase.co",KEY="sb_publishable_0lkzzRUDDzBAcZNqDbsOEA_wxCBaU7a";
const LSK="tg_content_v1",TTL=10*60*1000;
const H={apikey:KEY,"Content-Type":"application/json"};
const merged=new Set();let added=0;
function norm(t){return String(t||"").replace(/\s+/g," ").trim()}

function mergeRow(r){
  if(!r||merged.has(r.id))return;merged.add(r.id);
  const d=r.data||{},lv=Math.max(1,Math.min(6,r.lv|0||1));
  try{
    if(r.game==="maydan"){
      if(r.kind==="quiz"&&typeof QUIZ!=="undefined"&&d.q&&Array.isArray(d.opts)&&d.opts.length===4){
        const t=d.topic||"منوّعات";if(!QUIZ[t])QUIZ[t]=[];
        if(!QUIZ[t].some(x=>norm(x[1])===norm(d.q))){QUIZ[t].push([lv,d.q,d.opts,d.a|0]);added++}
      }else if(r.kind==="reveal"&&typeof REVEAL!=="undefined"&&d.ans&&Array.isArray(d.clues)&&d.clues.length>=3){
        if(!REVEAL.some(x=>norm(x[2])===norm(d.ans))){REVEAL.push([lv,d.cat||"منوّع",d.ans,d.clues.slice(0,5)]);added++}
      }else if(r.kind==="chain"&&typeof CHAIN!=="undefined"&&d.topic){
        if(!CHAIN.some(x=>norm(x[1])===norm(d.topic))){CHAIN.push([lv,d.topic]);added++}
      }else if(r.kind==="num"&&typeof NUM!=="undefined"&&d.q&&isFinite(+d.n)){
        if(!NUM.some(x=>norm(x[1])===norm(d.q))){NUM.push([lv,d.q,+d.n,d.unit||""]);added++}
      }else if(r.kind==="emoji"&&d.emo&&d.ans){
        window.MORE_EMOJI=window.MORE_EMOJI||[];
        if(!window.MORE_EMOJI.some(x=>norm(x[3])===norm(d.ans))){window.MORE_EMOJI.push([lv,d.cat||"life",d.emo,d.ans]);added++}
      }
    }else if(r.game==="hot"&&typeof HOT_MORE!=="undefined"&&d.text){
      if(!HOT_MORE.some(x=>norm(x[2])===norm(d.text))){HOT_MORE.push([lv,d.cond||"",d.text,d.type||""]);added++}
    }else if(r.game==="spy"&&typeof SPY!=="undefined"&&d.word){
      const cat=d.cat||"منوّع";let c=SPY.find(x=>x[0]===cat);if(!c){c=[cat,[]];SPY.push(c)}
      if(!c[1].includes(d.word)){c[1].push(d.word);if(typeof SPYFLAT!=="undefined")SPYFLAT.push(cat+"|"+d.word);added++}
    }else if(r.game==="who"&&typeof WHO!=="undefined"&&d.text){
      if(!WHO.some(x=>norm(x)===norm(d.text))){WHO.push(d.text);added++}
    }else if(r.game==="truth"&&typeof CQ!=="undefined"&&d.text){
      if(!CQ.some(x=>norm(x[2])===norm(d.text))){CQ.push([lv,"",d.text]);added++}
    }
  }catch(e){}
}
function load(){try{return JSON.parse(localStorage.getItem(LSK))||{t:0,rows:[]}}catch(e){return {t:0,rows:[]}}}
function save(c){try{localStorage.setItem(LSK,JSON.stringify(c))}catch(e){}}

// 1) اللي محفوظ على الموبايل: فوراً، بلا نت
const cache=load();cache.rows.forEach(mergeRow);

// 2) الجديد من قاعدة البيانات
async function refresh(force){
  if(!force&&Date.now()-cache.t<TTL)return 0;
  try{
    const rows=[];let from=0;
    for(;;){
      const r=await fetch(`${URL_}/rest/v1/content?select=id,game,kind,lv,data&status=eq.live&order=id.asc`,{headers:{...H,Range:`${from}-${from+999}`}});
      if(!r.ok)break;const part=await r.json();rows.push(...part);if(part.length<1000)break;from+=1000;
    }
    cache.t=Date.now();cache.rows=rows;save(cache);
    const before=added;rows.forEach(mergeRow);return added-before;
  }catch(e){return 0}
}
refresh();

// 3) اقتراح من لاعب (بيروح ناطر موافقة المدير)
async function suggest(game,kind,lv,data,name){
  const body={game,kind:kind||"main",lv:lv||1,data,status:"pending",source:"player",suggested_by:(name||"").slice(0,40)||null};
  const r=await fetch(`${URL_}/rest/v1/content`,{method:"POST",headers:{...H,Prefer:"return=minimal"},body:JSON.stringify(body)});
  if(!r.ok)throw new Error("ما وصل الاقتراح، جرّب كمان مرة");return true;
}
/* 4) نافذة «اقترح سؤال» */
const SG=[["who","مين فينا…؟","سؤال «مين فينا»"],["hot","الكرسي الساخن","سؤال للكرسي الساخن"],["spy","برّا السالفة","كلمة لبرّا السالفة"],["maydan","الميدان","سؤال بخيارات للميدان"],["truth","سلّم الحقيقة","سؤال صراحة للثنائي"]];
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function open(game){
  let g=game&&SG.some(x=>x[0]===game)?game:"who";let me={};try{me=JSON.parse(localStorage.getItem("tg_me")||"{}")}catch(e){}
  const m=document.createElement("div");m.className="tg-exit tg-sug";m.setAttribute("role","dialog");m.setAttribute("aria-modal","true");
  const draw=()=>{m.innerHTML=`<form class="tg-exitbox tg-sugbox"><h3>اقترح سؤال 💡</h3><p>بيوصل للإدارة، وإذا انقبل بيطلع بالتطبيق للكل.</p>
    <div class="tg-sugg">${SG.map(x=>`<button type="button" data-sg="${x[0]}" aria-pressed="${g===x[0]}">${x[1]}</button>`).join("")}</div>
    ${g==="spy"?`<input name="cat" placeholder="الفئة (مثلاً: أكلة)" required><input name="word" placeholder="الكلمة" required>`
      :g==="maydan"?`<textarea name="q" rows="2" placeholder="السؤال" required></textarea><input name="ok" placeholder="✅ الجواب الصح" required><input name="w1" placeholder="❌ جواب غلط" required><input name="w2" placeholder="❌ جواب غلط" required><input name="w3" placeholder="❌ جواب غلط" required>`
      :`<textarea name="text" rows="3" placeholder="${g==="who"?"مين فينا أكتر واحد…؟":"اكتب السؤال"}" required></textarea>`}
    <input name="nm" placeholder="اسمك (اختياري)" value="${esc(me.name||"")}">
    <p class="tg-sugmsg" aria-live="polite"></p>
    <button class="tg-exitno" type="submit">ابعت الاقتراح</button><button class="tg-exityes" type="button" data-x>إلغاء</button></form>`;
    m.querySelectorAll("[data-sg]").forEach(b=>b.onclick=()=>{g=b.dataset.sg;draw()});
    m.querySelector("[data-x]").onclick=()=>m.remove();
    m.querySelector("form").onsubmit=async e=>{e.preventDefault();const f=e.target,v=n=>(f.elements[n]?f.elements[n].value:"").trim(),out=m.querySelector(".tg-sugmsg");
      let kind="main",data;
      if(g==="spy")data={cat:v("cat"),word:v("word")};
      else if(g==="maydan"){kind="quiz";const opts=[v("ok"),v("w1"),v("w2"),v("w3")];const ord=[0,1,2,3].sort(()=>Math.random()-.5);data={topic:"منوّعات",q:v("q"),opts:ord.map(i=>opts[i]),a:ord.indexOf(0)}}
      else data={text:v("text"),type:""};
      const btn=f.querySelector("[type=submit]");btn.disabled=true;out.textContent="عم يوصل…";
      try{await suggest(g,kind,g==="maydan"?2:g==="hot"||g==="truth"?2:1,data,v("nm"));out.textContent="وصل ✓ شكراً!";setTimeout(()=>m.remove(),1100)}
      catch(x){out.textContent=x.message;btn.disabled=false}};
  };
  draw();document.body.appendChild(m);m.onclick=e=>{if(e.target===m)m.remove()};
}
const st=document.createElement("style");st.textContent=`.tg-sugbox{text-align:start!important;gap:9px!important}.tg-sugbox h3,.tg-sugbox p{text-align:center}
.tg-sugbox input,.tg-sugbox textarea{width:100%;min-height:46px;border-radius:12px;border:1.5px solid #2A2748;background:#0F0E1A;color:#F5F2FF;font:inherit;padding:10px 12px;box-sizing:border-box}
.tg-sugg{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}.tg-sugg button{min-height:36px!important;padding:0 12px;border-radius:99px!important;background:#221F3D!important;color:#A9A3C9!important;font-size:.82rem!important}
.tg-sugg button[aria-pressed=true]{background:#FFB72B!important;color:#0F0E1A!important}.tg-sugmsg{margin:0!important;min-height:1.2em;color:#FFB72B!important;font-size:.85rem!important}
.tg-sugbtn{display:inline-flex;align-items:center;gap:6px;border:0;background:none;color:#FFB72B;font:inherit;font-weight:700;cursor:pointer;padding:8px;margin:0 auto}`;
document.head.appendChild(st);
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-suggest]");if(b){e.preventDefault();open(b.dataset.suggest)}});
window.TGC={suggest,refresh,open,merge:mergeRow,count:()=>added,cached:()=>cache.rows.length};
})();

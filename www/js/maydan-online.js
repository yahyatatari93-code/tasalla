/* الميدان أونلاين: اللوحة على هالجهاز، وكل فريق إلو جرس على موبايلات لاعبينو.
   بيشتغل بس إذا انفتحت الصفحة بـ ?room=CODE من صفحة «أونلاين». */
(function(){
"use strict";
const code=new URLSearchParams(location.search).get("room");
if(!code||!window.TGO||!TGO.ok||!window.MAYDAN_API)return;
let info=null;try{info=JSON.parse(localStorage.getItem("tg_online_maydan")||"null")}catch(e){}
if(!info||info.code!==code)return;

const bar=document.createElement("div");
bar.className="mo-bar";
bar.innerHTML=`<span class="mo-dot"></span><b>أجراس أونلاين</b><span class="mo-code">${code}</span><span class="mo-st">عم نوصل…</span><a class="mo-back" href="online.html?resume=${code}">رجوع للغرفة</a>`;
const st=document.createElement("style");
st.textContent=`.mo-bar{position:fixed;inset-inline:0;bottom:0;z-index:60;display:flex;align-items:center;gap:10px;padding:8px 14px calc(8px + env(safe-area-inset-bottom,0px));
  background:rgba(20,19,39,.92);backdrop-filter:blur(8px);color:#fff;font:600 .85rem "Readex Pro",system-ui,sans-serif;box-shadow:0 -10px 30px -10px #000}
.mo-dot{width:9px;height:9px;border-radius:50%;background:#FFB72B}.mo-bar.on .mo-dot{background:#22BFA0;box-shadow:0 0 0 4px rgba(34,191,160,.25)}
.mo-code{letter-spacing:.15em;font-family:"Alexandria",sans-serif;color:#FFB72B;direction:ltr}.mo-st{color:#B9B4D8;font-weight:500}
.mo-back{margin-inline-start:auto;color:#fff;background:rgba(255,255,255,.1);padding:6px 12px;border-radius:10px;text-decoration:none}
.mo-pop{position:fixed;left:50%;top:18%;transform:translateX(-50%);z-index:70;padding:16px 26px;border-radius:22px;color:#fff;font:800 1.5rem "Alexandria",sans-serif;box-shadow:0 20px 60px -10px #000;animation:mopop .5s cubic-bezier(.2,1.5,.5,1)}
@keyframes mopop{from{transform:translateX(-50%) scale(.4);opacity:0}}`;
document.head.appendChild(st);document.body.appendChild(bar);

const room=new TGO.Room(code,{host:true});
let last="";
function pub(force){
  const live=MAYDAN_API.state();
  const P={game:"maydan",phase:"play",round:1,roster:info.roster,names:info.names,totals:{},x:{teams:info.teams,teamOf:info.teamOf,live,board:true}};
  const js=JSON.stringify(P);if(!force&&js===last)return;last=js;room.send("pub",P);
}
let lastBuzz=null;
function pop(i){const s=MAYDAN_API.state();if(!s)return;const t=s.teams[i];if(!t)return;
  const d=document.createElement("div");d.className="mo-pop";d.style.background=t.c;d.textContent=`🔔 ${t.n} كبسو أول!`;document.body.appendChild(d);setTimeout(()=>d.remove(),1800)}
room.on("act:x",(d,f)=>{
  if(!d||d.k!=="buzz")return;const i=info.teamOf[f];if(i==null)return;
  const before=MAYDAN_API.state();if(!before||!before.can[i])return;
  MAYDAN_API.buzz(i);
  const after=MAYDAN_API.state();if(after&&after.buzzer===i&&before.buzzer!==i)pop(i);
  pub(true);
});
room.on("act:hello",()=>pub(true));
room.on("players",ps=>{bar.querySelector(".mo-st").textContent=`${Math.max(0,ps.length-1)} موبايل متصل`;pub(true)});
room.connect().then(()=>{bar.classList.add("on");pub(true)}).catch(e=>{bar.querySelector(".mo-st").textContent=e.message});
setInterval(()=>pub(false),400);
setInterval(()=>pub(true),6000);
})();

/* ============================================================
   تسلّى غو — الأونلاين: حسابات + غرف بكود (Supabase)
   window.TGO
   - me(): هويتي (حساب أو ضيف)
   - auth: signUp / signIn / signOut / user / deleteAccount
   - Room: غرفة لايف بكود، المضيف هو "الحَكَم" وكل الموبايلات بتستقبل منو
   ============================================================ */
(function(){
"use strict";
const SB_URL="https://cehezjeoojdmxjqowddj.supabase.co";
const SB_KEY="sb_publishable_0lkzzRUDDzBAcZNqDbsOEA_wxCBaU7a";
const SITE="https://tasalla.vercel.app";
const ok=typeof window.supabase!=="undefined";
const sb=ok?window.supabase.createClient(SB_URL,SB_KEY,{
  auth:{persistSession:true,autoRefreshToken:true,storageKey:"tg_auth",detectSessionInUrl:false},
  realtime:{params:{eventsPerSecond:20}}
}):null;

/* ---------- هويتي ---------- */
const LSK="tg_me";
function rid(n=10){const a="abcdefghijkmnpqrstuvwxyz23456789";let s="";const r=crypto.getRandomValues(new Uint8Array(n));for(const x of r)s+=a[x%a.length];return s}
function load(){try{return JSON.parse(localStorage.getItem(LSK))||null}catch(e){return null}}
function save(m){try{localStorage.setItem(LSK,JSON.stringify(m))}catch(e){}}
let ME=load();
if(!ME||!ME.id){ME={id:"g_"+rid(),name:"",avatar:"mahdoum",g:"m",uid:null};save(ME)}
if(!ME.g)ME.g="m";
function me(){return {...ME}}
function setMe(patch){ME={...ME,...patch};save(ME);return me()}

/* ---------- الحسابات: اسم مستخدم + كلمة سر ----------
   Supabase بدها إيميل، فمنحوّل الاسم لإيميل داخلي ثابت ما حدا بيشوفو */
function cleanName(u){return String(u||"").replace(/\s+/g," ").trim().toLowerCase()}
async function nameToEmail(u){
  const b=new TextEncoder().encode(cleanName(u));
  const h=await crypto.subtle.digest("SHA-256",b);
  const hex=[...new Uint8Array(h)].slice(0,16).map(x=>x.toString(16).padStart(2,"0")).join("");
  return "u"+hex+"@players.tasalla.app";
}
const AR_ERR={
  "Invalid login credentials":"الاسم أو كلمة السر غلط",
  "User already registered":"هالاسم محجوز. إذا هو حسابك اختار «دخول»، أو جرّب اسم تاني",
  "Email not confirmed":"الحساب لسّا ما تفعّل (لازم نطفي تأكيد الإيميل من إعدادات Supabase)",
  "Password should be at least 6 characters":"كلمة السر لازم تكون 6 أحرف أو أكتر"
};
function arErr(e){const m=(e&&e.message)||String(e);for(const k in AR_ERR)if(m.includes(k))return AR_ERR[k];
  if(/Email address .* is invalid/i.test(m))return "إنشاء الحسابات لسّا مو مفعّل (لازم نطفي «Confirm email» بإعدادات Supabase)";
  if(/rate limit/i.test(m))return "محاولات كتير، استنّى شوي وجرّب";
  if(/fetch|network/i.test(m))return "ما في إنترنت أو السيرفر مو واصل";
  return m}
async function user(){if(!sb)return null;const {data}=await sb.auth.getSession();return data.session?data.session.user:null}
function applyUser(u){
  if(!u)return;
  const md=u.user_metadata||{};
  setMe({uid:u.id,id:"u_"+u.id.slice(0,12),name:md.username||ME.name,avatar:md.avatar||ME.avatar});
}
async function signUp(username,password,avatar){
  const name=String(username||"").replace(/\s+/g," ").trim();
  if(name.length<2)throw new Error("الاسم لازم يكون حرفين أو أكتر");
  if(name.length>24)throw new Error("الاسم طويل كتير (24 حرف بالكتير)");
  if(String(password).length<6)throw new Error("كلمة السر لازم تكون 6 أحرف أو أكتر");
  const email=await nameToEmail(name);
  const {data,error}=await sb.auth.signUp({email,password,options:{data:{username:name,avatar:avatar||ME.avatar}}});
  if(error)throw new Error(arErr(error));
  if(!data.session){
    // التأكيد بالإيميل لسّا شغّال بإعدادات Supabase
    const r=await sb.auth.signInWithPassword({email,password});
    if(r.error)throw new Error(arErr(r.error));
    applyUser(r.data.user);return me();
  }
  applyUser(data.user);return me();
}
async function signIn(username,password){
  const email=await nameToEmail(username);
  const {data,error}=await sb.auth.signInWithPassword({email,password});
  if(error)throw new Error(arErr(error));
  applyUser(data.user);return me();
}
async function signOut(){if(sb)await sb.auth.signOut();setMe({uid:null,id:"g_"+rid()});return me()}
async function updateProfile(patch){
  setMe(patch);
  const u=await user();if(!u)return me();
  const md={};if(patch.name)md.username=patch.name;if(patch.avatar)md.avatar=patch.avatar;
  await sb.auth.updateUser({data:md});
  try{const row={};if(patch.name)row.username=patch.name;if(patch.avatar)row.avatar=patch.avatar;
    await sb.from("profiles").update(row).eq("id",u.id)}catch(e){}
  return me();
}
async function deleteAccount(){
  const {error}=await sb.rpc("delete_my_account");
  if(error)throw new Error(arErr(error));
  await signOut();
}
async function saveResult(game,points,won,room){
  const u=await user();if(!u)return false;
  try{const {error}=await sb.from("game_results").insert({user_id:u.id,game,points:points|0,won:!!won,room_code:room||null});return !error}catch(e){return false}
}
async function myStats(){
  const u=await user();if(!u)return null;
  try{const {data}=await sb.from("leaderboard").select("*").eq("id",u.id).maybeSingle();return data}catch(e){return null}
}
async function leaderboard(n=20){
  try{const {data}=await sb.from("leaderboard").select("*").order("points",{ascending:false}).limit(n);return data||[]}catch(e){return []}
}
if(sb){
  sb.auth.getSession().then(({data})=>{if(data.session)applyUser(data.session.user)});
  sb.auth.onAuthStateChange((_e,s)=>{if(s&&s.user)applyUser(s.user)});
}

/* ---------- الغرف ---------- */
const CODE_A="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
function newCode(){let s="";const r=crypto.getRandomValues(new Uint8Array(4));for(const x of r)s+=CODE_A[x%CODE_A.length];return s}
function cleanCode(c){return String(c||"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,6)}
function joinLink(code){return SITE+"/online.html?c="+code}

/* Room: قناة لايف. الرسائل: {t:نوع, d:بيانات, f:من, to:لمين(اختياري)} */
class Room{
  constructor(code,opts={}){
    this.code=cleanCode(code);this.host=!!opts.host;this.me=me();
    this.players=[];this.handlers={};this.joined=false;this.closed=false;this.at=Date.now();
    this._mk();
    // لما الموبايل يرجع من الخلفية (مثلاً بعد ما بعتت الكود عالواتساب) منرجع نتصل
    this._wake=()=>{if(!this.closed&&document.visibilityState==="visible")this.revive()};
    document.addEventListener("visibilitychange",this._wake);
    window.addEventListener("online",this._wake);
    window.addEventListener("focus",this._wake);
    this._hb=setInterval(()=>{if(!this.closed&&this.ch&&this.ch.state!=="joined"&&this.ch.state!=="joining")this.revive()},5000);
  }
  _mk(){
    const ch=sb.channel("tg:"+this.code,{config:{presence:{key:this.me.id},broadcast:{self:false,ack:false}}});
    this.ch=ch;
    ch.on("broadcast",{event:"m"},({payload})=>{
      if(ch!==this.ch||!payload)return;if(payload.to&&payload.to!==this.me.id)return;
      this._emit(payload.t,payload.d,payload.f);
    });
    ch.on("presence",{event:"sync"},()=>{
      if(ch!==this.ch)return;
      const st=ch.presenceState();const list=[];
      for(const k in st){const p=st[k][st[k].length-1];if(p)list.push({id:k,name:p.name,avatar:p.avatar,g:p.g||"m",host:!!p.host,at:p.at||0,acct:!!p.acct})}
      list.sort((a,b)=>(b.host-a.host)||(a.at-b.at));
      const before=new Set(this.players.map(p=>p.id));
      this.players=list;
      this._emit("players",list);
      for(const p of list)if(!before.has(p.id)&&p.id!==this.me.id)this._emit("join",p);
      const now=new Set(list.map(p=>p.id));
      for(const id of before)if(!now.has(id))this._emit("leave",{id});
    });
  }
  on(t,fn){(this.handlers[t]=this.handlers[t]||[]).push(fn);return this}
  _emit(t,d,f){(this.handlers[t]||[]).forEach(fn=>{try{fn(d,f)}catch(e){console.error(e)}})}
  _track(){return this.ch.track({name:this.me.name,avatar:this.me.avatar,g:this.me.g||"m",host:this.host,at:this.at,acct:!!this.me.uid})}
  connect(){
    return new Promise((res,rej)=>{
      let done=false;const ch=this.ch;const to=setTimeout(()=>{if(!done){done=true;rej(new Error("ما قدرنا نوصل للغرفة، تأكد من الإنترنت"))}},12000);
      ch.subscribe(async s=>{
        if(ch!==this.ch)return;
        if(s==="SUBSCRIBED"){
          this.joined=true;
          try{await this._track()}catch(e){}
          if(!done){done=true;clearTimeout(to);res(this)}else this._emit("revived",{});
        }else if(s==="CHANNEL_ERROR"||s==="TIMED_OUT"||s==="CLOSED"){
          this.joined=false;
          if(!done){done=true;clearTimeout(to);rej(new Error("ما قدرنا نوصل للغرفة، تأكد من الإنترنت"))}
        }
      });
    });
  }
  /* رجوع الاتصال بعد ما الموبايل نام أو راح النت */
  async revive(){
    if(this.closed||this._reviving)return;
    if(this.ch&&this.ch.state==="joined"){try{await this._track()}catch(e){}this._emit("revived",{});return}
    this._reviving=true;
    try{try{await sb.removeChannel(this.ch)}catch(e){}this.joined=false;this._mk();await this.connect();this._emit("revived",{})}
    catch(e){}finally{this._reviving=false}
  }
  /* لكل الموجودين */
  send(t,d){if(!this.joined)return;this.ch.send({type:"broadcast",event:"m",payload:{t,d,f:this.me.id}})}
  /* لواحد بس */
  sendTo(id,t,d){if(id===this.me.id){this._emit(t,d,this.me.id);return}
    if(!this.joined)return;this.ch.send({type:"broadcast",event:"m",payload:{t,d,f:this.me.id,to:id}})}
  /* للمضيف: لاعب بيبعت حركة. إذا أنا المضيف بتوصل لعندي مباشرة */
  act(t,d){if(this.host){this._emit("act:"+t,d,this.me.id);return}this.send("act:"+t,d)}
  async leave(){this.closed=true;clearInterval(this._hb);document.removeEventListener("visibilitychange",this._wake);window.removeEventListener("online",this._wake);window.removeEventListener("focus",this._wake);
    try{await this.ch.untrack()}catch(e){}try{await sb.removeChannel(this.ch)}catch(e){}this.joined=false}
}

/* إنشاء غرفة: منتأكد إنو الكود مو مستعمل */
async function createRoom(){
  for(let i=0;i<5;i++){
    const code=newCode();
    try{const {error}=await sb.from("rooms").insert({code,host_name:ME.name||"مضيف",host_id:ME.uid||null});
      if(error&&/duplicate|unique/i.test(error.message))continue;}catch(e){}
    const r=new Room(code,{host:true});await r.connect();
    if(r.players.filter(p=>p.host&&p.id!==ME.id).length){await r.leave();continue}
    return r;
  }
  throw new Error("ما قدرنا نفتح غرفة، جرّب كمان مرة");
}
async function roomExists(code){
  try{const {data,error}=await sb.from("rooms").select("code,status,created_at").eq("code",code).maybeSingle();
    if(error)return null;if(!data)return false;return data.status!=="ended"&&(Date.now()-new Date(data.created_at).getTime())<86400000}catch(e){return null}
}
async function joinRoom(code){
  code=cleanCode(code);if(code.length<4)throw new Error("الكود لازم يكون 4 أحرف");
  const exists=roomExists(code);
  const r=new Room(code,{host:false});await r.connect();
  // منستنّى شوي لحتى توصل قائمة الموجودين
  for(let i=0;i<25&&!r.players.some(p=>p.host);i++)await new Promise(s=>setTimeout(s,200));
  if(!r.players.some(p=>p.host)){
    // المضيف ممكن يكون طالع من التطبيق لحظة (عم يبعت الكود). إذا الغرفة موجودة منفوت ومنستنّاه
    const ok=await exists;
    if(ok===false){await r.leave();throw new Error("ما في سهرة بهالكود، تأكد منّو")}
    r.hostAway=true;
  }
  return r;
}
async function setRoomStatus(code,status,game){try{await sb.from("rooms").update({status,game:game||null}).eq("code",code)}catch(e){}}

/* QR كـ SVG */
function qrSVG(text,px=200){
  if(typeof qrcode==="undefined")return "";
  const q=qrcode(0,"M");q.addData(text);q.make();
  const n=q.getModuleCount(),m=2,s=n+m*2;let d="";
  for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.isDark(y,x))d+=`M${x+m} ${y+m}h1v1h-1z`;
  return `<svg viewBox="0 0 ${s} ${s}" width="${px}" height="${px}" shape-rendering="crispEdges" role="img" aria-label="رمز QR للدخول"><rect width="${s}" height="${s}" fill="#fff" rx="2"/><path d="${d}" fill="#141327"/></svg>`;
}

window.TGO={ok,sb,SITE,me,setMe,user,signUp,signIn,signOut,updateProfile,deleteAccount,saveResult,myStats,leaderboard,
  Room,createRoom,joinRoom,setRoomStatus,cleanCode,joinLink,qrSVG,arErr};
})();

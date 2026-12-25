// الشاشة الرئيسية: شاشة البداية وزر التثبيت
(function(){
  var sp=document.getElementById("splash"),seen=false;
  try{seen=sessionStorage.getItem("tg_splash")==="1";sessionStorage.setItem("tg_splash","1")}catch(e){}
  if(seen||matchMedia("(prefers-reduced-motion: reduce)").matches){sp.remove()}else{setTimeout(function(){sp.classList.add("out");setTimeout(function(){sp.remove()},600)},1300)}
  var deferred=null,box=document.getElementById("install"),btn=document.getElementById("instBtn"),hint=document.getElementById("instHint");
  var standalone=matchMedia("(display-mode: standalone)").matches||navigator.standalone;
  window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();deferred=e;if(!standalone)box.hidden=false});
  var ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
  if(ios&&!standalone&&/^https?:$/.test(location.protocol)){box.hidden=false;btn.hidden=true;hint.textContent="من Safari: اكبس زر المشاركة، بعدين «إضافة إلى الشاشة الرئيسية»."}
  btn.onclick=function(){if(!deferred)return;deferred.prompt();deferred.userChoice.then(function(){box.hidden=true;deferred=null})};
})();
// الشلة المحفوظة + زر الحساب
(function(){
  try{
    var ps=window.TG?TG.crew.all():[],box=document.getElementById("crew"),list=document.getElementById("crewList");
    if(ps.length&&box&&list){box.hidden=false;
      list.innerHTML=ps.slice(0,6).map(function(p){return TG.initial(p.n,44)}).join("")+(ps.length>6?'<span class="h-more">+'+(ps.length-6)+'</span>':"")}
    var me=JSON.parse(localStorage.getItem("tg_me")||"null"),a=document.getElementById("acct");
    if(a){if(me&&me.name)a.textContent=[...me.name][0];else a.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'}
  }catch(e){}
})();

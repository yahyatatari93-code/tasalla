// نسخة الشلة: الإعداد، الألعاب، نظام النقاط (الإقصاء أو الكلاسيكي) مع المفاجآت، المبارزات، والنهاية
const CC=["var(--said)","var(--spy)","var(--lie)","var(--hot)","var(--who)","var(--bomb)","var(--dare)"];
const DARK_ON={who:1,said:1,dare:1};

const GAMES={
 spy:{n:"برّا السالفة",s:"واحد من كل 3 ما بيعرف الكلمة",c:"var(--spy)",
  rule:"كلكم بتعرفوا الكلمة السرية إلا واحد من كل 3 لاعبين (6 لاعبين = 2 برّا السالفة). وما بيعرفوا بعض! اسألوا بعض بذكاء واكشفوهم قبل ما يفهموا الكلمة.",
  pts:["كل واحد منهم بتمسكوه: كل واحد منكم +1","اللي نجا أو حزر الكلمة: +3","اللي انظلم بالاتهام −1"]},
 bomb:{n:"القنبلة",s:"بلا ما ينتقل الموبايل",c:"var(--bomb)",
  rule:"الموبايل بيضل بالنص. اللي معه القنبلة بيقول كلمة من الفئة بصوت عالي، وبيكبس اسم اللي بدو يعطيه ياها. ما حدا بيعرف إيمتى بتنفجر.",
  pts:["اللي بتنفجر بإيده −1","كل الباقيين +1"]},
 who:{n:"مين فينا؟",s:"أشّر عالعدّ",c:"var(--who)",
  rule:"منعدّ للثلاثة والكل بيأشّر. اللي بيأشّر متل الأغلبية بيربح، واللي بياخد الأغلبية بيصير تحت الضو 20 ثانية. والأسئلة الجريئة تأشيرها سري.",
  pts:["أشّرت متل الأغلبية +1","أشّرت على حالك وطلعت انت +3","أشّرت على حالك وما طلعت −1"]},
 said:{n:"مين قالها؟",s:"اختيارات بالسر",c:"var(--said)",
  rule:"سؤال عن حدا من القاعدين. كل واحد بيكبس اسم بالسر (بلا كتابة)، ومنكشف الاختيارات مخلوطة. احزروا مين اختار مين.",
  pts:["أول واحد بيحزر صح +1","ما حدا عرفك: +2"]},
 hot:{n:"الكرسي الساخن",s:"مستحيل تكمل للآخر",c:"var(--hot)",
  rule:"20 سؤال على 6 درجات، من «تسخين» لـ«مستحيل». كل سؤال إلو وقت، ولما يخلص بيطلع اللي بعده لحالو. أسئلة «مين من هون» بتجاوبها بكبسة على اسم، والاسم بينحرق. وفي مهمات: حدا بيسألك، أو بيطلب منك خدمة، أو بتقول سر بالسر.",
  pts:["كل درجة بتخلصها بتثبّت: 1، 2، 3، 4، 5","وصلت للآخر +6","انسحبت؟ بتاخد آخر درجة خلصتها","الجوكر مرة وحدة، بس بأول 4 درجات"]},
 lie:{n:"صح ولا كذب",s:"جملة وحدة كذبة",c:"var(--lie)",
  rule:"اللاعب بيحكي ثلاث جمل عن حاله، وحدة منهم كذبة. الكل بيصوّت عالكذبة بالأصابع.",
  pts:["كل واحد بيكشفها +1","ما حدا كشفها: الكذّاب +3"]},
 abjad:{n:"أبجدية",s:"حرف ورا حرف",c:"var(--abjad)",
  rule:"فئة وحدة متل «أغاني» أو «أكلات». بالدور كل واحد بيقول شي منها بيبلش بالحرف الحالي، عنده 10 ثواني. اللي بيعلق بيطلع من الجولة، وآخر واحد بيضل هو الرابح.",
  pts:["آخر واحد بيضل +3","اللي قبله +1","أول واحد بيعلق −1"]},
 whoami:{n:"مين أنا؟",s:"الكلمة على جبينك",c:"var(--whoami)",
  rule:"الموبايل على جبينك والشاشة لبرّا، والكل بيشوف الكلمة إلا انت. اسألهم أسئلة جوابها «إي» أو «لا» لحتى تعرفها. كل ما سألت أقل، ربحت أكتر.",
  pts:["حزرت بـ5 أسئلة أو أقل +3","بـ6 لـ12 سؤال +2","بـ13 لـ20 +1","ما حزرت −1"]},
 herd:{n:"فكّر غير",s:"جاوب غير الكل",c:"var(--herd)",
  rule:"سؤال واحد، وكل واحد بيكتب أول شي بيخطر بباله بالسر. اللي جوابه لحاله بيربح، واللي جوابهم متل بعض بيطلعوا. منكمّل بسؤال جديد للباقيين لحد ما يضل اثنين.",
  pts:["جوابك لحالك +1 بكل سؤال","جوابك متل حدا: برّا الجولة","آخر اثنين بيضلوا +1 بونص"]},
 auction:{n:"المزاد",s:"راهن وسمّي",c:"var(--auction)",
  rule:"فئة وحدة، وكل واحد بدوره بيرفع: «بقدر سمّي 6»، «أنا 8»… لحد ما حدا يقول «سمّيهم!». الرابح عنده 30 ثانية يسمّي العدد اللي راهن عليه.",
  pts:["نجح +3، وإذا راهن على 10 أو أكتر +4","فشل −2، وكل الباقيين +1"]},
 dare:{n:"تحدّي",s:"مهمة قدام الكل",c:"var(--dare)",
  rule:"المتحدّي بيختار الضحية وتحدي من 3 (★ لـ★★★). نفّذه؟ النجوم إله. رفضه؟ النجوم للمتحدّي. والتحديات بتصعب مع السهرة.",
  pts:["نفّذ: عدد النجوم","ما كمّله: المتحدّي +1","رفض: المتحدّي بياخد النجوم، والضحية −1"]}
};
const MODES={
 elim:{n:"الإقصاء",s:"كل كم جولة بيطلع واحد",ic:"door"},
 classic:{n:"الكلاسيكي",s:"الكل للآخر، والأعلى بيربح",ic:"coin"}
};

/* ---------------- state ---------------- */
let S={players:["سامر","ليلى","عمر","ريم","خالد"],mode:"elim",mins:20,every:7,rounds:12,twists:true,spicy:true,dareOn:false};
try{const o=JSON.parse(localStorage.getItem("tg_group_setup")||"null");if(o&&Array.isArray(o.players))S={...S,...o}}catch(e){}
if(![15,20,30].includes(S.mins))S.mins=20;
const EVERY_OPTS=[5,7,10];if(!EVERY_OPTS.includes(S.every))S.every=7;
/* ---------- محتوى جديد: الكرسي الساخن «مستحيل تكمل» + «مين قالها» بالأسماء ---------- */
/* [الدرجة, شروط البطاقة (P مرتبط، M متزوج، K عنده ولاد، فاضي للكل), السؤال, "p" إذا الجواب اسم شخص من القاعدين]
   {S} اسم اللي عالكرسي · {P} الشريك · {شب|صبية} حسب الجنس · الجواب الاسم بينحرق وما بينعاد */
const HOT_IMP=[
 // 1 تسخين
 [1,"","مين من القاعدين أول واحد بتتصل فيه إذا وقعت بمصيبة؟","p"],
 [1,"","مين هون بتحس إنو بيفهمك من نظرة؟","p"],
 [1,"","مين من القاعدين أكتر واحد بيضحّكك حتى لو ما قال شي؟","p"],
 [1,"","مين هون لو سافرت معه أسبوع، بتتخانقوا من تاني يوم؟","p"],
 [1,"","شو آخر كذبة صغيرة قلتها لحدا من القاعدين؟",""],
 [1,"","شو الشي اللي بتعمله لحالك بالبيت وبتستحي حدا يشوفك فيه؟",""],
 [1,"","شو أكتر عادة عندك بتنرفز الناس وإنت عارف؟",""],
 [1,"","مين من هون بتحس إنو بيتصنّع قدام الناس؟","p"],
 [1,"","قديش صرلك ما بكيت، وليش آخر مرة؟",""],
 [1,"","شو آخر شي بحثت عنه بالموبايل وبتستحي تقوله؟",""],
 // 2 دافي
 [2,"","مين من القاعدين بتحس إنو بيحكي عنك من وراك؟","p"],
 [2,"","مين هون بتجامله وإنت بقلبك ما بتطيقه؟","p"],
 [2,"","مين من القاعدين لو طلب منك مصاري، بتقول ما معي وإنت معك؟","p"],
 [2,"","مين هون بتغار منه وما بتعترف؟","p"],
 [2,"","شو أكبر شي سرقته بحياتك، ولو كان صغير؟",""],
 [2,"","شو الشي اللي أهلك لهلّق ما بيعرفوه عنك؟",""],
 [2,"","افتح آخر محادثة بالواتساب واقرا آخر رسالة بعتّها بصوت عالي.",""],
 [2,"","مين من هون بتحس إنو ما بيستاهل المكانة اللي هو فيها؟","p"],
 [2,"","شو أكتر شي بتندم إنك قلته لحدا وما فيك ترجّعه؟",""],
 [2,"P","شو الشي اللي بتخبّيه عن {P} لهلّق؟",""],
 [2,"","مين من القاعدين أقل واحد بتثق فيه بسر؟","p"],
 [2,"","آخر مرة حكيت عن حدا من القاعدين من وراه، مين كان وشو قلت؟",""],
 // 3 حامي
 [3,"","مين من القاعدين لو انقطعت علاقتك فيه بكرا، ما رح تزعل؟","p"],
 [3,"","مين هون عملك شي لهلّق ما سامحته عليه؟","p"],
 [3,"","مين من القاعدين بتحس حالك أحسن منه وما بتقول؟","p"],
 [3,"","مين هون لو شفت موبايله مفتوح، أول واحد بتفتّش فيه؟","p"],
 [3,"","شو أوطى شي عملته لتطلع إنت الصح بنقاش؟",""],
 [3,"","شو الكذبة اللي لهلّق عايش عليها قدام الناس؟",""],
 [3,"","مين من هون بيخطر ببالك لما تسمع كلمة «مصلحجي»؟","p"],
 [3,"","فرجي الكل آخر 5 صور بالمعرض بدون ما تختار.",""],
 [3,"","شو أكتر شي بتكرهه بشكلك، ومين هون بتتمنى يكون عندك متله؟",""],
 [3,"P","إذا {P} قرا محادثاتك كلها هلّق، شو أكتر محادثة بتخاف منها؟",""],
 [3,"","مين من القاعدين بتحس إنو بيستغلّك؟","p"],
 [3,"","مين هون بتتمنى لو ما تعرّفت عليه؟","p"],
 [3,"","شو الشي اللي عملته ولو انعرف بيخرب سمعتك؟",""],
 // 4 نار
 [4,"","مين من القاعدين لو صار بينكم خلاف، بتختار تخسره بلا ما تفكر؟","p"],
 [4,"","مين هون بتحس إنو أكتر واحد منافق؟","p"],
 [4,"","مين من القاعدين بتشكّ إنو كذب عليك بشي كبير؟","p"],
 [4,"","مين هون لو بدك تتخلى عن صحبته كرمال مصاري، بتعملها أول واحد؟","p"],
 [4,"","شو الشي اللي بتحكيه عن حالك وما إلو أساس؟",""],
 [4,"","شو أكبر خيانة عملتها لحدا وثق فيك؟",""],
 [4,"","مين من هون بتحس إنو عم يضحك عليك بشي وإنت ساكت؟","p"],
 [4,"","شو الرسالة اللي بعتّها وتمنّيت الأرض تبلعك بعدها؟",""],
 [4,"P","شو أكتر شي ب{P} بيزعجك وما قلتلو ياه أبداً؟",""],
 [4,"","مين من القاعدين لو طلع عنده سر عنك، بيفضحك فوراً؟","p"],
 [4,"","مين هون بتحسده على حياته؟","p"],
 [4,"","احكيلنا عن أكتر موقف حسّيت فيه إنك جبان.",""],
 [4,"K","شو الشي اللي عملته قدام ولادك وبتتمنى ما يتذكروه؟",""],
 // 5 جحيم
 [5,"","مين من القاعدين لو اضطريت تشيله من حياتك، بتشيله هلّق؟","p"],
 [5,"","مين هون بتحس إنو بيحبك أكتر ما إنت بتحبه؟","p"],
 [5,"","مين من القاعدين عمرك ما رح تعتبره صاحب حقيقي؟","p"],
 [5,"","مين هون لو وقع بمصيبة، أول شي بتحس فيه هو الشماتة؟","p"],
 [5,"","شو أكبر سر عندك ممكن تقوله هلّق قدام الكل؟",""],
 [5,"","شو الشي اللي عملته وبتقول لحالك: منيح ما حدا عرف؟",""],
 [5,"","مين من هون حكيت عنه بشي ما بيعرفه لهلّق؟","p"],
 [5,"","مين هون أكتر واحد عمرك ما رح تعطيه سرّك؟","p"],
 [5,"P","لو {P} سأل كل القاعدين عن ماضيك، مين بتخاف يحكي؟","p"],
 [5,"","شو أكتر شي بتكذب فيه على أهلك لهلّق؟",""],
 [5,"","مين من القاعدين لو صار أنجح منك، بيقهرك؟","p"],
 // 6 مستحيل
 [6,"","مين من القاعدين بتحس إنو وجوده بالشلة غلطة؟","p"],
 [6,"","مين هون لو اختفى من حياتك، ما رح تحس بفرق؟","p"],
 [6,"","مين من القاعدين بتحس إنو بيكرهك بالسر؟","p"],
 [6,"","مين هون لو خيّروك بينه وبين مبلغ محترم، بتاخد المبلغ؟","p"],
 [6,"","شو الشي اللي لو انعرف عنك، الشلة كلها بتغيّر نظرتها إلك؟",""],
 [6,"","احكي عن غلطة عملتها بحق حدا موجود هون، وما اعتذرت لهلّق.",""],
 [6,"","مين من هون آخر واحد بتعزمه على عرسك؟","p"],
 [6,"","مين هون بتحس إنو بيمثّل إنه صاحبك؟","p"],
 [6,"P","شو الشي اللي لو {P} عرفه هلّق، العلاقة بتخلص؟",""],
 [6,"","مين من القاعدين لو احتاجك الليلة الساعة 3، ما رح ترد عليه؟","p"],
 // مواجهة: الجواب بوجه شخص معيّن من القاعدين
 [4,"","تطلّع بعيون {X} وقلّه شو أكتر شي بيزعجك فيه.",""],
 [4,"","قول لـ{X} شي عمله وزعّلك وما قلتله ياه.",""],
 [4,"","شو أول انطباع أخدته عن {X}؟ قوله بوجهه بدون تجميل.",""],
 [5,"","قول لـ{X} ليش ما بتثق فيه مية بالمية.",""],
 [5,"","لو {X} رح يسافر وما يرجع، شو الشي اللي بتندم إنك ما قلتله؟ قوله هلّق.",""],
 [5,"","شو الشي اللي بتحكيه عن {X} لما ما يكون موجود؟ احكيه قدامه.",""],
 [5,"","قيّم {X} من 10 كصاحب، وقلّه ليش مو 10.",""],
 [6,"","قول لـ{X} أكبر غلطة بشخصيته بالنسبة إلك.",""],
 [6,"","اعترف لـ{X} بشي عملته من وراه.",""],
 [6,"","لو بدك تشيل حدا من الشلة، {X} ولا حدا تاني؟ ومين؟ قول السبب بوجهه.",""]
];
/* «مين قالها» بالأسماء: كل واحد بيختار شخص بالسر، وبعدين منحزر مين اختار مين */
const SAID_P=[
 "مين من القاعدين بتاخده معك على جزيرة مهجورة؟","مين هون بتأمنه على موبايلك مفتوح؟","مين من القاعدين بتتصل فيه إذا انمسكت بمشكلة الساعة 3 الصبح؟",
 "مين هون أكتر واحد بيعصّبك بدون ما يقصد؟","مين من القاعدين بتتمنى تعرف رأيه الحقيقي فيك؟","مين هون لو صار مشهور، بيتغيّر؟",
 "مين من القاعدين بتستلف منه مصاري بلا ما تستحي؟","مين هون ما بتسافر معه ولو ببلاش؟","مين من القاعدين بيعرف عنك أكتر من اللازم؟",
 "مين هون بتحس إنو عنده وجه تاني؟","مين من القاعدين بتتمنى تتبادل معه حياتك يوم واحد؟","مين هون أكتر واحد بيكذب كذبات بيضا؟",
 "مين من القاعدين لو فتح مطعم، أول واحد بيسكّر؟","مين هون بتاخد رأيه بقرار مصيري؟","مين من القاعدين بيصلح يكون رئيس جمهورية؟ 😄",
 "مين هون أول واحد بيبيع الشلة كرمال حبيبته؟","مين من القاعدين بيعمل حاله ما بيعرف وهو بيعرف؟","مين هون بيحكي عن الناس أكتر شي؟",
 "مين من القاعدين بتتخيّله أب أو أم ناجح؟","مين هون رح يتزوج آخر واحد؟","مين من القاعدين بيصرف مصاري أكتر من اللي معه؟",
 "مين هون لو انقطع النت أسبوع بيموت؟","مين من القاعدين بيعرف يخبّي سر للآخر؟","مين هون أكتر واحد بيزعل وما بيحكي؟",
 "مين من القاعدين بتحس إنو ظالم حاله؟","مين هون أكتر واحد بيتأخر على المواعيد؟","مين من القاعدين بيصلح يكون محامي الشيطان؟",
 "مين هون بتتمنى يكون أخوك أو أختك؟","مين من القاعدين بيقلب على الكل إذا عصّب؟","مين هون بتحس إنو أذكى مما بيبيّن؟",
 "مين من القاعدين رح يصير غني بالمستقبل؟","مين هون ما بتأمنه على مصاري؟","مين من القاعدين بيحكي عن حاله أكتر من اللازم؟",
 "مين هون بيعمل أحسن مقلب؟","مين من القاعدين أكتر واحد بتغار عليه؟","مين هون لو صار مدير، بيتعب الموظفين؟",
 "مين من القاعدين بتحس إنو أطيب واحد بالشلة؟","مين هون لو ربح اليانصيب، ما بيقول لحدا؟","مين من القاعدين بتتمنى يعتذر منك على شي؟",
 "مين هون بيصلح يعيش بالغربة لحاله؟","مين من القاعدين بيحب يكون نجم القعدة؟","مين هون بتاخده معك لمقابلة شغل تدعمك؟"
];

/* توافق مع ملف المحتوى: الألعاب اللي ما إلها محتوى بتنخفى بدل ما تعلّق */
if(typeof DARES==="undefined"&&typeof DARE!=="undefined")window.DARES=DARE.map((t,i)=>[1+(i%3),"act",t]);
if(typeof ABJAD==="undefined")delete GAMES.abjad;
if(typeof WHOAMI==="undefined")delete GAMES.whoami;
/* رصيد الشلة: مجموع نقاط كل شخص من كل السهرات على هالموبايل */
const TOT_K="tg_group_totals";
function totals(){try{return JSON.parse(localStorage.getItem(TOT_K)||"{}")||{}}catch(e){return {}}}
function saveTotals(t){try{localStorage.setItem(TOT_K,JSON.stringify(t))}catch(e){}}
function totalsHTML(names,limit){
  const t=totals(),rows=Object.entries(t).filter(([n])=>!names||names.includes(n)).sort((a,b)=>b[1].pts-a[1].pts).slice(0,limit||10);
  if(!rows.length)return "";
  return `<ol class="board tot">${rows.map(([n,x],i)=>`<li><span class="rank">${i===0?"👑":i+1}</span><span class="nm">${esc(n)}<small>${x.nights} سهرة${x.crowns?` · ${x.crowns} تاج`:""}</small></span><span></span><b>${num(x.pts)}</b></li>`).join("")}</ol>`;
}
/* ستايل الإضافات الجديدة */
(function(){if(document.getElementById("grp38"))return;const st=document.createElement("style");st.id="grp38";st.textContent=`
.bombpass{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:8px;width:100%;margin-top:10px}
.bombpass button{display:flex;flex-direction:column;align-items:center;gap:4px;padding:10px 6px;border-radius:16px;border:0;background:var(--card,#fff);color:inherit;font:inherit;font-weight:700;min-height:64px;box-shadow:0 2px 0 rgba(0,0,0,.08);cursor:pointer}
.bombpass button .av{width:40px;height:40px}
.bombpass button.hold{background:var(--bomb);color:#fff;transform:scale(1.06);box-shadow:0 0 0 3px #fff,0 10px 30px -10px var(--bomb)}
.bombpass button:disabled{cursor:default}
.holder{font-size:clamp(28px,7vw,44px);font-weight:800;margin:4px 0 0;text-align:center}
.holder small{display:block;font-size:.9rem;font-weight:600;opacity:.7}
.burned{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:6px 0}
.burned span{padding:.25em .7em;border-radius:99px;background:rgba(0,0,0,.08);text-decoration:line-through;opacity:.7;font-size:.85rem}
.ladder{grid-template-columns:repeat(6,minmax(0,1fr))!important}
.ladder i span{font-size:.62rem!important}
.seatcard .seatpick{margin:8px 0 4px}
.seatcard.pq .q{font-size:clamp(1.05rem,4.6vw,1.35rem)}
.seatpick{display:grid;grid-template-columns:repeat(auto-fill,minmax(100px,1fr));gap:8px;margin:10px 0}
.seatpick button{padding:12px 6px;border-radius:14px;border:0;background:var(--card,#fff);font:inherit;font-weight:700;color:inherit;min-height:48px;cursor:pointer}
.seatpick button:disabled{opacity:.3;text-decoration:line-through}
.seattime{font-weight:800;font-size:1.4rem;text-align:center}
.seattime.hot{color:var(--bomb)}
.board.tot small{display:block;font-size:.75rem;opacity:.7}
.modehelp{font-size:.88rem;line-height:1.7;opacity:.85;margin:6px 2px 0}
.addon{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:14px;background:rgba(0,0,0,.05);margin-top:10px}
.addon b{font-size:.95rem}.addon small{display:block;opacity:.7}
.totgain{font-size:.8rem;opacity:.75}
.showopen{display:flex;flex-direction:column;align-items:center;text-align:center;gap:10px;padding:18px 4px}
.showopen h1{margin:0;font-size:clamp(30px,8vw,44px);line-height:1.1}
.showopen p{margin:0;max-width:52ch}
.onair-tag{display:inline-flex;align-items:center;gap:8px;padding:.3em .9em;border-radius:99px;background:#E5383B;color:#fff;font-weight:800;font-size:.85rem;letter-spacing:.02em}
.onair-tag i{width:8px;height:8px;border-radius:50%;background:#fff;animation:onair 1.2s ease-in-out infinite}
@keyframes onair{50%{opacity:.25}}
.contestants{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin:8px 0;width:100%}
.contestants>div{display:flex;flex-direction:column;align-items:center;gap:4px;min-width:72px;opacity:0;animation:cin .45s ease forwards;animation-delay:var(--d)}
.contestants b{font-size:.95rem}.contestants small{font-size:.72rem;opacity:.65}
@keyframes cin{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
.showrules{list-style:none;margin:6px 0;padding:0;display:flex;flex-direction:column;gap:6px;text-align:start;width:100%}
.showrules li{padding:8px 12px;border-radius:12px;background:rgba(255,255,255,.65);font-size:.92rem}
.av.avimg{background:none;padding:0;overflow:hidden;display:inline-grid;place-items:center}
.av.avimg svg{width:100%;height:100%}
.clock{border:0;background:rgba(0,0,0,.06);border-radius:99px;padding:.35em .9em;font:inherit;font-weight:700;color:inherit;cursor:pointer;display:inline-flex;align-items:center;gap:4px}
.seg3c{grid-template-columns:repeat(3,minmax(0,1fr))!important}
.pchips{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:8px 0}
.pchips span{padding:.25em .75em;border-radius:99px;background:rgba(0,0,0,.07);font-weight:600;font-size:.88rem}
.duelscr.spot,.duelscr.live-duel{display:flex;flex-direction:column;align-items:center;text-align:center;gap:10px}
.actions.three{grid-template-columns:repeat(3,minmax(0,1fr))}
.zod{grid-template-columns:repeat(4,minmax(0,1fr))!important}
.zod button{font-size:.8rem}
.gone{opacity:.4;text-decoration:line-through}
.amode{display:flex;flex-direction:column;gap:2px;padding:10px 12px;border-radius:12px;background:rgba(0,0,0,.05);margin:8px 0}
.aex{margin:6px 0;font-size:.9rem}.aex summary{cursor:pointer;font-weight:700}
.dpick{display:grid;gap:8px}.dcat2,.dst{font-weight:700}

.elimsteps{list-style:none;margin:12px 0;padding:0;display:flex;flex-direction:column;gap:8px;text-align:start}
.elimsteps li{display:flex;gap:10px;align-items:flex-start;padding:10px 12px;border-radius:14px;background:rgba(255,255,255,.7);box-shadow:inset 3px 0 0 var(--bomb)}
.elimsteps i{flex:none;font-style:normal;width:26px;height:26px;border-radius:50%;display:grid;place-items:center;background:var(--bomb);color:#fff;font-weight:800}
.elimsteps b{display:block}.elimsteps small{opacity:.7}
.edots{display:inline-flex;gap:3px;margin-inline-start:6px;vertical-align:middle}
.edots i{width:7px;height:7px;border-radius:50%;background:rgba(0,0,0,.15)}
.edots i.done{background:var(--bomb)}
.twbox.warnb{background:color-mix(in srgb,var(--bomb) 14%,#fff)}
`;document.head.appendChild(st)})();
function saveSetup(){try{localStorage.setItem("tg_group_setup",JSON.stringify(S))}catch(e){}}
/* أفاتار اللاعب من الشلة المحفوظة، وإذا ما في، أول حرف من اسمه */
function avFace(p,cc){const q=window.TG&&TG.crew.byName(p);return window.TG?`<span class="av avimg">${TG.initial(p,64)}</span>`:`<span class="av" style="--cc:${cc}">${esc(p.slice(0,1))}</span>`}
/* النواة المشتركة (الشلة المحفوظة، الأفاتارات، الشاشة ما بتطفي، الصوت). بتنحمّل لحالها إذا مو موجودة */
(function(){if(window.TG)return;const sc=document.createElement("script");sc.src="js/tg-core.js";sc.onload=()=>{if(!G&&document.querySelector("#crewSlot"))renderSetup()};document.head.appendChild(sc)})();
let G=null, cleanup=null;
window.__tgPlaying=()=>!!G&&!G.totSaved;
const $=s=>document.querySelector(s);
const stage=$("#stage");
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const rnd=a=>a[Math.floor(Math.random()*a.length)];
function setG(g){const r=document.documentElement.style,k=GAMES[g]?g:(String(g).match(/--(\w+)/)||[])[1];
  r.setProperty("--g",GAMES[g]?GAMES[g].c:g);r.setProperty("--on",k==="spy"?"var(--on-spy)":"var(--on-dark)")}
const num=n=>`<bdi dir="ltr">${n<0?"−"+(-n):n}</bdi>`;
const nfix=s=>String(s).replace(/([+−-]\d+|×\d+)/g,'<bdi dir="ltr">$1</bdi>');
const roundsTxt=n=>n===1?"جولة وحدة":n===2?"جولتين":n<=10?`${n} جولات`:`${n} جولة`;
function toast(m){const t=document.createElement("div");t.className="toast";t.textContent=m;document.body.appendChild(t);setTimeout(()=>t.remove(),2400)}
function stopAll(){if(cleanup){cleanup();cleanup=null}}
const sgn=n=>n>0?`+${n}`:n<0?`−${-n}`:"0";

/* ---- no-repeat card drawing, remembered on this device ---- */
let SEEN={};try{SEEN=JSON.parse(localStorage.getItem("tg_seen")||"{}")||{}}catch(e){SEEN={}}
function saveSeen(){try{localStorage.setItem("tg_seen",JSON.stringify(SEEN))}catch(e){}}
const POOL={};
function draw(key,src){
  if(!POOL[key]||!POOL[key].length){
    const seen=new Set(SEEN[key]||[]);let fresh=src.filter(x=>!seen.has(x));
    if(!fresh.length){SEEN[key]=[];fresh=[...src];toast("خلصت مكتبة هاللعبة كلها! بلّشنا دورة جديدة")}
    POOL[key]=shuffle(fresh);
  }
  const v=POOL[key].pop();(SEEN[key]=SEEN[key]||[]).push(v);saveSeen();return v;
}
// الأسئلة الجريئة بتنضاف لمكتبة اللعبة بس إذا مفعّلة
const pool=(k,base)=>S.spicy&&typeof SPICY!=="undefined"&&SPICY[k]?base.concat(SPICY[k]):base;
function seenCount(){return Object.values(SEEN).reduce((a,b)=>a+(b?b.length:0),0)}

/* ---------------- setup ---------------- */
function autoEvery(n){return n<=4?3:n<=6?2:1}
function renderSetup(){
  stopAll();document.body.classList.remove("onair");G=null;setG("var(--said)");$("#tools").hidden=true;$("#homeBtn").hidden=false;$("#roundBar").hidden=true;
  const n=S.players.length;
  const est=S.rounds;
  stage.innerHTML=`
  <section class="hero"><span class="edition">3 لـ 12 لاعب · موبايل واحد</span>
    <div class="hero-art live" aria-hidden="true"><span>${svg("bomb")}</span><span>${svg("said")}</span><span>${svg("hot")}</span><span>${svg("spy")}</span></div>
    <h1>سهرة<em>الشلة</em></h1>
    </section>
  ${window.TG?`<section class="block" id="crewBox"></section>`:`<section class="block" id="crewSlot"><span class="label">اللاعبين (${n})</span>
    <div class="players">${S.players.map((p,i)=>`<span class="chip" data-i="${esc(p.slice(0,1))}" style="--cc:${CC[i%7]}">${esc(p)}<button data-del="${i}" aria-label="احذف ${esc(p)}">×</button></span>`).join("")}</div>
    <form class="addrow" id="addForm"><input id="newName" type="text" maxlength="14" placeholder="اسم لاعب جديد" autocomplete="off" aria-label="اسم لاعب جديد"><button type="submit">أضف</button></form></section>`}
  <section class="block"><div class="lblrow"><span class="label">الحساب</span><button class="linkish" id="rulesBtn">كيف؟</button></div>
    <div class="modes">${Object.entries(MODES).map(([k,m])=>`<button class="mbtn" data-m="${k}" aria-pressed="${S.mode===k}"><span class="ico">${svg(m.ic)}</span><span><b>${m.n}</b><small>${m.s}</small></span></button>`).join("")}</div>
    ${S.mode==="elim"?`<span class="label">منودّع واحد كل:</span>
      <div class="seg4 seg3c">${EVERY_OPTS.map(v=>`<button data-every="${v}" aria-pressed="${S.every===v}">${v} جولات</button>`).join("")}</div>
      <p class="hint">كل ${S.every} جولات بيطلع واحد بالتصويت.</p>`
    :`<span class="label">عدد الجولات</span>
      <div class="seg4">${[8,12,16,20].map(v=>`<button data-r="${v}" aria-pressed="${S.rounds===v}">${v}</button>`).join("")}</div>
      <p class="hint">ما حدا بيطلع، والأعلى نقاط بيربح.</p>`}
    <label class="switch"><input type="checkbox" id="twists" ${S.twists?"checked":""}><span class="sw" aria-hidden="true"></span>
      <span><b>المفاجآت</b><small>جولات ذهبية وحرامي وأكتر</small></span></label></section>
  <section class="block"><span class="label">الألعاب</span>
    <div class="games">${Object.entries(GAMES).filter(([k])=>k!=="dare"||S.dareOn).map(([k,g])=>`<button class="gbtn" data-g="${k}" style="--gc:${g.c}" aria-label="العب ${g.n}"><span class="ico">${svg(k)}</span><span class="gtxt"><b>${g.n}</b><small>${g.s}</small></span><span class="play" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M11 3.5v9L4 8z" fill="currentColor"/></svg></span></button>`).join("")}</div>
    <label class="switch"><input type="checkbox" id="spicy" ${S.spicy?"checked":""}><span class="sw" aria-hidden="true"></span>
      <span><b>أسئلة جريئة</b><small>للقعدات اللي بتتحمّل الصراحة</small></span></label>
    <div class="addon"><span><b>لعبة التحدي</b><small>${S.dareOn?"ظاهرة":"مخفية"}</small></span><button class="pill" id="dareTg">${S.dareOn?"خبّيها":"فعّلها"}</button></div></section>
  ${totalsHTML(null,8)?`<section class="block"><div class="lblrow"><span class="label">رصيد الشلة</span><button class="linkish" id="resetTot">صفّر</button></div>${totalsHTML(null,8)}</section>`:""}
  <button class="tg-sugbtn" type="button" data-suggest="who">💡 اقترح سؤال</button>
  <button class="go" id="start">سهرة مخلوطة<small>${MODES[S.mode].n} · ${Object.keys(GAMES).length-MIXED_OUT.length} ألعاب بالدور</small></button>
  <p class="note">${LIBRARY.toLocaleString("en")} بطاقة وكلمة · ما بيتكرر شي لحد ما تخلص المكتبة كلها${seenCount()?` · لعبتوا ${Math.min(seenCount(),LIBRARY).toLocaleString("en")} لهلق <button class="linkish" id="resetSeen">صفّر</button>`:""}</p>
  <p class="note">الأجوبة المكتوبة ما بتنحفظ أبداً.</p>`;
  if(window.TG&&!TG.crew.all().length&&S.players.length){const ids=S.players.map(n=>TG.crew.add(n).id);TG.crew.save(null,ids)}
  if(window.TG){TG.crewPicker($("#crewBox"),{min:3,max:12,title:`اللاعبين (${n})`,onChange:ps=>{const names=ps.map(p=>p.n);if(names.join("|")!==S.players.join("|")){S.players=names;saveSetup();renderSetup()}}})}
  if($("#addForm"))$("#addForm").onsubmit=e=>{e.preventDefault();const v=$("#newName").value.trim();
    if(!v)return;if(S.players.length>=12){toast("الحد الأقصى 12 لاعب");return}
    if(S.players.includes(v)){toast("الاسم موجود");return}
    S.players.push(v);saveSetup();renderSetup();$("#newName").focus()};
  $("#twists").onchange=e=>{S.twists=e.target.checked;saveSetup()};
  $("#spicy").onchange=e=>{S.spicy=e.target.checked;saveSetup();for(const k of["who","said","dare"])delete POOL[k]};
  stage.onclick=e=>{const b=e.target.closest("button");if(!b||b.closest("form"))return;
    if(b.dataset.del!==undefined){S.players.splice(+b.dataset.del,1);saveSetup();renderSetup()}
    else if(b.dataset.m){S.mode=b.dataset.m;saveSetup();renderSetup()}
    else if(b.dataset.min){S.mins=+b.dataset.min;saveSetup();renderSetup()}
    else if(b.dataset.every){S.every=+b.dataset.every;saveSetup();renderSetup()}
    else if(b.id==="dareTg"){S.dareOn=!S.dareOn;saveSetup();renderSetup()}
    else if(b.id==="resetTot"){if(b.dataset.sure){saveTotals({});toast("تصفّر رصيد الشلة");renderSetup()}else{b.dataset.sure=1;b.textContent="متأكدين؟ اكبسوا كمان مرة"}}
    else if(b.dataset.r){S.rounds=+b.dataset.r;saveSetup();renderSetup()}
    else if(b.dataset.g){start([b.dataset.g])}
    else if(b.id==="rulesBtn")rulesSheet();
    else if(b.id==="resetSeen"){SEEN={};saveSeen();for(const k in POOL)delete POOL[k];toast("رجعت كل البطاقات جديدة");renderSetup()}
    else if(b.id==="start")start(Object.keys(GAMES).filter(g=>!MIXED_OUT.includes(g)&&(g!=="dare"||S.dareOn)))};
}

function sheet(title,html){
  const sh=document.createElement("div");sh.className="sheet";
  sh.innerHTML=`<div class="inner" role="dialog" aria-label="${esc(title)}"><div class="sheet-head"><strong>${title}</strong><button class="pill" id="cl">سكّر</button></div>${html}</div>`;
  document.body.appendChild(sh);sh.onclick=e=>{if(e.target===sh||e.target.id==="cl")sh.remove()};sh.querySelector("#cl").focus();
  return sh;
}
function rulesSheet(){
  sheet("كيف بتنحسب النقاط؟",`
   <div class="rules">
    <h4>${svg("door")}الإقصاء</h4>
    <p>بتختاروا بأول السهرة: منودّع واحد كل 5 أو 7 أو 10 جولات. بعد هالعدد: <b>آخر اثنين بالنقاط</b> بيدخلوا منطقة الخطر، كل واحد بيلقي خطاب بقاء 20 ثانية، والباقيين مع الأشباح بيصوّتوا بالسر. الأكثر أصوات بيصير <b>شبح</b>، وبالتعادل الأقل نقاط. لما يضل اثنين: <b>النهائي</b>، أحسن من 3 مبارزات.</p>
    <h4>${svg("coin")}الكلاسيكي</h4><p>ما حدا بيطلع. عدد جولات ثابت (8 لـ20)، والكل بيلعب للآخر. كل واحد بيجمع نقاطه، والأعلى نقاط بياخد التاج. إذا تعادلوا عالأول: مبارزة.</p>
    <h4>${svg("crown")}رصيد الشلة</h4><p>بآخر كل سهرة، نقاط كل واحد بتنضاف لرصيده الدائم على هالموبايل، ومعها عدد السهرات والتيجان. هيك بتعرفوا مين ملك الشلة على طول.</p>
    <h4>${svg("eye")}بدون حكم</h4><p>ما في ولا نقطة بتنحسب بتقييم الشلة. كل النقاط بقواعد واضحة: صح أو غلط، عدد، وقت، أو مين أشّر على مين. التصويت بس بالتوديع، وسري.</p>
    <h4>${svg("crown")}سقف العدالة</h4><p>ما حدا بيربح أكتر من +6 ولا بيخسر أكتر من −4 بجولة وحدة، حتى مع الجولة الذهبية. هيك ما في جولة وحدة بتقلب السهرة لحالها.</p>
    <h4>${svg("shield")}الدرع</h4><p>كل لاعب عنده درع واحد بالسهرة. إذا طلع اسمه للإقصاء، فيه يستعمله وينجو، وبيطلع اللي بعده.</p>
    <h4>${svg("ghost")}الأشباح</h4><p>اللي بيطلع بيضل معنا: بيأشّر وبيحزر وبيحكم، وعنده <b>لعنة وحدة</b> بياخد فيها نقطتين من أي لاعب لسا باللعبة.</p>
    <h4>${svg("coin")}الجولة الذهبية</h4><p>كل النقاط بالجولة دبل، الربح والخسارة.</p>
    <h4>${svg("bag")}جولة الحرامي</h4><p>أكثر واحد ربح بالجولة بيسرق نقطتين من اللي بيختاره.</p>
    <h4>${svg("hot")}الكرسي الساخن</h4><p>طريقتين: <b>⚔️ مبارزة</b> (اتنين، 8 أسئلة، نفس السؤال لكل واحد و20 ثانية، الشلة بتحكم مين أجرأ، وكل واحد معه رمية بيرمي فيها السؤال على خصمو بنقطتين، والخسران عليه عقوبة) أو <b>🔥 لحالو</b> (6 درجات من التسخين للمستحيل، وفتيل دقيقتين لكل الكرسي، والشلة فيها تكبس «تهرّب!»).</p>
    <h4>${svg("hot")}سلسلة نار</h4><p>إذا ربحت نقاط بثلاث جولات ورا بعض: +2 بونص.</p>
    <h4>${svg("herd")}فكّر غير</h4><p>كل واحد بيكتب جوابه بالسر. اللي جوابه لحاله +1، واللي جوابهم متل بعض بيطلعوا. منكمّل لحد ما يضل اثنين، وهدول +1 بونص.</p>
    <h4>${svg("dare")}التحدي</h4><p>المتحدّي بيختار الضحية، وبيختار تحدي من 3 (★ لـ★★★). الضحية يا بينفّذ للآخر وبياخد النجوم، يا بيرفض والنجوم بتروح للمتحدّي وهو −1. والتحديات بتصعب مع تقدّم السهرة.</p>
    <h4>${svg("dare")}جولة الصاعقة</h4><p>بتطلع أحياناً بدل «مين فينا»: خمس أسئلة ورا بعض بدون دفاع، كل أغلبية بتاخد تاج، وصاحب أكتر تيجان +3.</p>
    <h4>${svg("who")}مين فينا</h4><p>اللي أشّر متل الأغلبية +1. المتّهم بيختار: يعترف (+1) أو يدافع (+3 أو −2)، وبعدها فيه «يقلب الطاولة» ويسأل واحد أشّر عليه «ليش أنا؟». الأسئلة الجريئة (🌶 و🔥) تصويتها سري، وبالـ🔥 نقاط المتّهم دبل.</p>
    <h4>${svg("swords")}المبارزة</h4><p>فئة وحدة، وكل واحد بدوره عنده 5 ثواني يقول كلمة منها. اللي بيعلق أو بيكرر بيخسر.</p>
    <h4>نقاط الألعاب</h4>
    <ul class="ptsl">${Object.entries(GAMES).map(([k,g])=>`<li style="--gc:${g.c}"><span class="ico">${svg(k)}</span><b>${g.n}</b><span>${nfix(g.pts.join(" · "))}</span></li>`).join("")}</ul>
   </div>`);
}

/* ---------------- session ---------------- */
function start(chosen){
  if(S.players.length<3){toast("بدكم 3 لاعبين على الأقل");return}
  stage.onclick=null;saveSetup();
  const z={};S.players.forEach(p=>z[p]=0);
  G={mode:S.mode,list:chosen&&chosen.length?chosen:Object.keys(GAMES),mins:S.mins,every:S.every,since:0,nextAt:Date.now()+S.mins*60000,paused:0,rg:{},
     total:S.mode==="classic"?S.rounds:null,twists:S.twists,
     r:-1,q:[],tws:[],turn:Math.floor(Math.random()*S.players.length),pts:{...z},spot:{...z},cur:null,alive:new Set(S.players),out:[],
     shield:{},curse:{},streak:{...z},log:[],prevRank:{},phase:"intro",step:"",d:{},
     st:{who:{...z},bombs:{...z},detect:{...z},spyWins:{...z},hotBest:{...z},seat:{...z},legend:{...z},fires:{...z},steals:{...z},read:{...z},herd:{...z},auction:{...z},abjad:{...z},whoami:{...z}}};
  S.players.forEach(p=>{G.shield[p]=S.mode==="elim"&&S.twists});
  $("#tools").hidden=false;$("#homeBtn").hidden=true;G.phase="show";document.body.classList.add("onair");render();
}
const alive=()=>S.players.filter(p=>G.alive.has(p));
const ghosts=()=>G.out.map(o=>o.p);
const game=()=>G.q[G.r];
const tw=()=>G.tws[G.r]||{};
/* ---- العدالة: الدور بيروح دايماً للي أخد أدوار أقل، وما حدا بيضل بدون فرصة ---- */
const MIXED_OUT=["who","dare","hot"]; // ما بيدخلوا السهرة المخلوطة، بس بينلعبوا لحالهن
const SPOT=["lie","whoami","abjad","auction","hot","dare"]; // ألعاب فيها «صاحب دور»
const GROUPG=["spy","bomb","said","herd","abjad","auction"]; // الكل بيلعب بنفس الوقت
function fairPick(){const a=alive(),mn=Math.min(...a.map(p=>G.spot[p]||0));return rnd(a.filter(p=>(G.spot[p]||0)===mn))}
function P(){if(!G.cur||!G.alive.has(G.cur))G.cur=fairPick();return G.cur}
function rotate(){}
function pickGame(){
  const last=G.q[G.q.length-1],prev=G.q[G.q.length-2];
  // آخر جولة قبل منطقة الخطر: لعبة الكل بيلعب فيها، حتى ما حدا ينظلم
  const pool0=G.mode==="elim"&&alive().length>2&&(G.since+1)>=G.every&&G.list.some(g=>GROUPG.includes(g))?G.list.filter(g=>GROUPG.includes(g)):G.list;
  let opts=pool0.filter(g=>g!==last&&g!==prev);if(!opts.length)opts=pool0.filter(g=>g!==last);if(!opts.length)opts=pool0;
  return rnd(opts);if(!opts.length)opts=G.list.filter(g=>g!==last);if(!opts.length)opts=G.list;
  return rnd(opts);
}
function nextRound(){
  stopAll();G.r++;G.q[G.r]=pickGame();
  G.cur=fairPick();if(SPOT.includes(G.q[G.r]))G.spot[G.cur]=(G.spot[G.cur]||0)+1;
  let t={};if(G.twists&&G.r>=1){const x=Math.random();if(x<.2)t.golden=1;else if(x<.34)t.thief=1}
  if(G.twists&&G.r>=1&&G.q[G.r]==="who"&&Math.random()<.35)t={blitz:1};
  G.tws[G.r]=t;G.log=[];G.d={};G.rg={};G.step="";G.phase="intro";
  G.prevRank=rankMap();
  render();window.scrollTo({top:0,behavior:"smooth"});
}
function go(step){G.step=step;G.phase="play";render()}
function award(p,delta,why){
  if(!G.alive.has(p)||!delta)return;
  const m=tw().golden&&!/سلسلة|سرقة|لعنة/.test(why)?2:1;let v=delta*m;
  // سقف العدالة: ما حدا بيربح أكتر من +6 ولا بيخسر أكتر من −4 بجولة وحدة
  const cur=G.rg[p]||0;if(v>0)v=Math.min(v,6-cur);else v=Math.max(v,-4-cur);
  if(!v){G.log.push({p,v:0,why:why+" (وصل للسقف)"});return}
  G.rg[p]=cur+v;G.pts[p]+=v;G.log.push({p,v,why:why+(m>1?" ×2":"")});
}
function rankMap(){const m={};alive().sort((a,b)=>G.pts[b]-G.pts[a]).forEach((p,i)=>m[p]=i+1);return m}
function endRound(){
  stopAll();
  if(G.twists){
    const net={};G.log.forEach(e=>net[e.p]=(net[e.p]||0)+e.v);
    alive().forEach(p=>{
      if((net[p]||0)>0){G.streak[p]++;if(G.streak[p]>=3){G.streak[p]=0;G.st.fires[p]++;G.pts[p]+=2;G.log.push({p,v:2,why:"سلسلة نار"})}}
      else G.streak[p]=0;
    });
  }
  G.d.thiefDone=false;G.d.thief=null;
  if(tw().thief){const net={};G.log.forEach(e=>{if(G.alive.has(e.p))net[e.p]=(net[e.p]||0)+e.v});
    const pos=Object.entries(net).filter(([,v])=>v>0);if(pos.length){const mx=Math.max(...pos.map(x=>x[1]));G.d.thief=rnd(pos.filter(x=>x[1]===mx))[0]}}
  if(G.mode==="elim"&&!G.d.counted38){G.d.counted38=true;G.since=(G.since||0)+1}
  G.phase="recap";render();window.scrollTo({top:0,behavior:"smooth"});
}

/* ---------------- render ---------------- */
/* ساعة التوديع: بتنعرض بالشريط، وبتوقف وبتمشي بكبسة */
function clockTxt(){if(alive().length<=2)return "🏆 النهائي";const left=Math.max(0,(G.every||3)-(G.since||0));
  return left<=0?"🗳️ منطقة الخطر":`🗳️ التصويت بعد ${left===1?"هالجولة":left===2?"جولتين":left+" جولات"}`}
setInterval(()=>{if(!G||G.mode!=="elim"||G.every)return;const c=$("#clk");const l=timeLeft();
  if(c){c.textContent=clockTxt();c.classList.toggle("urgent",!G.paused&&l>0&&l<120000);c.classList.toggle("over",!G.paused&&l<=0)}
  if(!G.paused&&l<=0&&!G.warned&&alive().length>2){G.warned=true;beep(880,.15);setTimeout(()=>beep(660,.3),180);buzz([150,80,150]);toast("⏰ خلص الوقت! بعد هالجولة: منطقة الخطر")}},1000);
document.addEventListener("click",e=>{if(!e.target.closest("#clk")||!G||G.every)return;
  if(G.paused){G.nextAt+=Date.now()-G.paused;G.paused=0;toast("▶ رجع الوقت يمشي")}else{G.paused=Date.now();toast("⏸ وقّفنا الوقت")}
  const c=$("#clk");if(c)c.textContent=clockTxt()});
function renderBar(){
  const t=tw(),chips=`${t.golden?`<span class="twc gold">${svg("coin")}ذهبية ×2</span>`:""}${t.thief?`<span class="twc thief">${svg("bag")}حرامي</span>`:""}${t.blitz?`<span class="twc blitz">${svg("dare")}صاعقة</span>`:""}`;
  if(G.mode==="elim"){
    $("#roundBar").innerHTML=`<span class="rb-l"><button class="clock" id="clk" aria-label="الجولات للتصويت">${clockTxt()}${G.every&&alive().length>2?`<span class="edots">${Array.from({length:G.every},(_,i)=>`<i class="${i<(G.since||0)?"done":""}"></i>`).join("")}</span>`:""}</button>جولة ${G.r+1} · باقي ${alive().length}${chips}</span><span class="avs">${S.players.map((p,i)=>`<i class="${G.alive.has(p)?"":"gh"}" style="--cc:${CC[i%7]}" title="${esc(p)}">${esc(p.slice(0,1))}</i>`).join("")}</span>`;
  }else{
    $("#roundBar").innerHTML=`<span class="rb-l">جولة ${Math.min(G.r+1,G.total)} من ${G.total}${chips}</span><span class="dots">${Array.from({length:G.total},(_,i)=>`<i class="${i<G.r?"done":i===G.r?"on":""}"></i>`).join("")}</span>`;
  }
}
function render(){
  stopAll();$("#roundBar").hidden=G.phase==="show";if(G.phase!=="show")renderBar();
  if(G.phase==="show")return showOpen();
  if(G.phase==="intro"){setG(game());return intro(game())}
  if(G.phase==="play"){setG(game());return ({spy:rSpy,bomb:rBomb,who:rWho,said:rSaid,hot:rHotSeat,lie:rLie,dare:rDare,herd:rHerd,auction:rAuction,abjad:rAbjad,whoami:rWhoami})[game()]()}
  if(G.phase==="recap")return recap();
  if(G.phase==="danger")return danger();
  if(G.phase==="duel")return duel();
  if(G.phase==="out")return outScreen();
  if(G.phase==="final")return finalScreen();
}
function showOpen(){
  setG("var(--saffron)");
  stage.innerHTML=`<section class="showopen"><span class="onair-tag"><i></i>على الهوا</span>
    <h1>سهرة الليلة</h1><p>${G.mode==="elim"?`${S.players.length} متسابقين، ومنودّع واحد كل <b>${G.every} جولات</b>. آخر اثنين بيتواجهوا بالنهائي.`:`${G.total} جولة، والأعلى نقاط بياخد التاج.`}</p>
    <div class="contestants">${S.players.map((p,i)=>`<div style="--d:${i*.09}s">${avFace(p,CC[i%7])}<b>${esc(p)}</b><small>متسابق ${i+1}</small></div>`).join("")}</div>
    ${G.mode==="elim"?`<ol class="elimsteps">
      <li><i>1</i><span><b>العبوا ${G.every} جولات</b><small>كل جولة لعبة، وكل واحد بيجمع نقاط</small></span></li>
      <li><i>2</i><span><b>آخر اثنين بالنقاط بيدخلوا منطقة الخطر</b><small>اسمهم بيضوى أحمر بالترتيب طول الوقت</small></span></li>
      <li><i>3</i><span><b>كل واحد إلو خطاب بقاء 20 ثانية</b><small>يقنع الشلة ليش لازم يضل</small></span></li>
      <li><i>4</i><span><b>الباقيين والأشباح بيصوّتوا بالسر</b><small>الأكتر أصوات بيطلع وبيصير شبح</small></span></li>
      <li><i>5</i><span><b>منرجع للعب ${G.every} جولات كمان</b><small>لحد ما يضل اثنين: النهائي على التاج</small></span></li></ol>`:""}
    <ul class="showrules"><li>⚖️ كل نقطة بقاعدة واضحة، ما في حكم ولا تقييم</li><li>🎯 الأدوار بتتوزع بالعدل: اللي أخد دور أقل بياخد الجاي، وآخر جولة قبل التوديع الكل بيلعب فيها</li>${G.mode==="elim"?`<li>🗳️ العدّاد فوق بيقلّكن قديش باقي جولات للتصويت</li>`:""}<li>🎁 مفاجآت: جولة ذهبية، حرامي، صاعقة، دروع ولعنات</li></ul>
    <button class="go" id="go">ابدأ البرنامج 🎬</button></section>`;
  [523,659,784,1046].forEach((f,i)=>setTimeout(()=>beep(f,.18,.12),i*140));
  $("#go").onclick=()=>{G.nextAt=Date.now()+G.mins*60000;nextRound()};
}
function intro(g){
  const gm=GAMES[g],t=tw();
  const focus=g==="dare"?`<span class="seat">المتحدّي: ${esc(P())}</span>`:["lie","hot"].includes(g)?`<span class="seat">على الكرسي: ${esc(P())}</span>`:g==="auction"?`<span class="seat">بيفتح المزاد: ${esc(P())}</span>`:g==="abjad"?`<span class="seat">بيبلّش: ${esc(P())}</span>`:g==="whoami"?`<span class="seat">الموبايل على جبين: ${esc(P())}</span>`:"";
  stage.innerHTML=`<section class="splash${t.golden?" golden":""}"><span class="num">الجولة ${G.r+1}${G.total?` من ${G.total}`:""}</span>
    ${t.golden?`<span class="twbanner gold">${svg("coin")}جولة ذهبية: كل النقاط دبل</span>`:""}
    ${t.thief?`<span class="twbanner thief">${svg("bag")}جولة الحرامي: الأكثر ربحاً بيسرق نقطتين</span>`:""}
    ${t.blitz?`<span class="twbanner blitz">${svg("dare")}جولة الصاعقة: 5 أسئلة ورا بعض</span>`:""}
    ${G.mode==="elim"&&alive().length>2&&timeLeft()<=0?`<span class="twbanner danger">⏰ آخر جولة قبل منطقة الخطر! كل نقطة بتفرق</span>`:""}
    <div class="badge draw live">${svg(g)}</div>
    <h2>${gm.n}</h2><p>${t.blitz?"خمس أسئلة بسرعة بدون دفاع. كل سؤال بيعطي تاج للي بياخد الأغلبية، وصاحب أكتر تيجان بياخد +3.":gm.rule}</p>${focus}
    <ul class="ptsrow">${(t.blitz?["كل سؤال: تاج للأغلبية","أكتر تيجان +3"]:gm.pts).map(x=>`<li>${nfix(x)}</li>`).join("")}</ul>
    <button class="btn main" id="ok">يلا</button></section>`;
  $("#ok").onclick=()=>go("play");$("#ok").focus();
}
function cardHTML(g,top,q,extra=""){
  return `<div class="cardwrap"><article class="card"><div class="head"><span class="sticker">${svg(g)}${GAMES[g].n}</span><span>جولة ${G.r+1}</span></div>
    ${top?`<div class="to">${top}</div>`:""}<p class="q">${q}</p>${extra}</article></div>`;
}
function curtain(name,text,btn,cb){
  stage.innerHTML=`<section class="curtain live">${svg("eye")}<h2>الموبايل لـ${esc(name)}</h2><p>${text}</p><button class="btn main" id="ready">${btn}</button></section>`;
  $("#ready").onclick=cb;$("#ready").focus();
}
function namePicker(title,sub,list,multi,cb,btnText,extra){
  const sel=new Set();
  stage.innerHTML=`<p class="verdict">${title}<small>${sub}</small></p>
    <div class="names">${list.map((p,i)=>`<button data-i="${i}" aria-pressed="false">${esc(p)}</button>`).join("")}</div>
    ${multi||extra?`<div class="actions ${multi&&extra?"":"one"}">${extra?`<button class="btn" id="xtra">${extra[0]}</button>`:""}${multi?`<button class="btn main" id="conf">${btnText}</button>`:""}</div>`:""}`;
  stage.querySelector(".names").onclick=e=>{const b=e.target.closest("button");if(!b)return;const p=list[+b.dataset.i];
    if(!multi)return cb(p);
    sel.has(p)?sel.delete(p):sel.add(p);b.setAttribute("aria-pressed",sel.has(p))};
  if(multi)$("#conf").onclick=()=>cb([...sel]);
  if(extra)$("#xtra").onclick=extra[1];
}
function timer(sec,onTick,onEnd){
  let left=sec;onTick(left);
  const id=setInterval(()=>{left--;onTick(left);if(left<=0){clearInterval(id);onEnd()}},1000);
  cleanup=()=>clearInterval(id);
}
const mmss=s=>`${Math.floor(s/60)}:${String(Math.max(0,s)%60).padStart(2,"0")}`;

/* ---- spy ---- */
function rSpy(){
  /* واحد برّا السالفة لكل 3 لاعبين: 6 لاعبين = 2، 9 = 3 */
  const d=G.d,ps=alive();
  if(G.step==="play"){
    const it=draw("spy",SPYFLAT).split("|");d.cat=it[0];d.word=it[1];
    d.n=Math.max(1,Math.floor(ps.length/3));d.spies=shuffle(ps).slice(0,d.n);d.spy=d.spies[0];d.k=0;d.start=rnd(ps);go("pass");
  }else if(G.step==="pass"){
    const p=ps[d.k];curtain(p,"شوف كلمتك لحالك وخبّيها منيح.",`أنا ${esc(p)}، ورجيني`,()=>go("see"));
  }else if(G.step==="see"){
    const p=ps[d.k],isSpy=d.spies.includes(p),many=d.n>1;
    stage.innerHTML=`<section class="private"><span class="sticker">${svg("spy")}الفئة: ${esc(d.cat)}</span>
      ${isSpy?`<p class="secret spy">انت برّا السالفة!</p><p class="small">ما حدا لازم يعرف.${many?` وفي غيرك ${d.n-1===1?"واحد كمان":d.n-1+" كمان"} برّا السالفة، بس ما بتعرفوا بعض.`:""} اسمع أسئلتهم وحاول تعرف الكلمة.</p>`
             :`<p class="small">الكلمة السرية</p><p class="secret">${esc(d.word)}</p><p class="small">في ${many?d.n+" بينكم ما بيعرفوها":"واحد بينكم ما بيعرفها"}.</p>`}
      <button class="btn dark" id="hide">${d.k<ps.length-1?"خبّي ومرّر":"خبّي، وكلنا شفنا"}</button></section>`;
    $("#hide").onclick=()=>{d.k++;go(d.k<ps.length?"pass":"talk")};
  }else if(G.step==="talk"){
    const T=d.n>1?240:180;
    stage.innerHTML=cardHTML("spy",`الفئة: <b>${esc(d.cat)}</b>`,d.n>1?`في ${d.n} برّا السالفة! اسألوا بعض`:"اسألوا بعض!",`
      <p class="howto">${esc(d.start)} بيبلّش: بيسأل أي حدا سؤال عن الكلمة. الجواب لازم يثبت إنك بتعرفها بدون ما يفضحها. واللي جاوب بيسأل غيره.${d.n>1?" اللي برّا السالفة ما بيعرفوا بعض، فممكن يشكّوا ببعض كمان!":""}</p>
      <div class="timerrow"><output id="t">${mmss(T)}</output><span class="small">وقت الأسئلة</span></div>
      <div class="timerbar"><div id="bar" style="width:100%"></div></div>`)+
      `<div class="actions one"><button class="btn main" id="vote">جاهزين نصوّت</button></div>`;
    timer(T,l=>{const t=$("#t"),b=$("#bar");if(t)t.textContent=mmss(l);if(b)b.style.width=(l/T*100)+"%"},()=>toast("خلص الوقت! صوّتوا"));
    $("#vote").onclick=()=>go("vote");
  }else if(G.step==="vote"){
    if(d.n===1)return namePicker("مين برّا السالفة؟","اتفقوا على شخص واحد واكبسوا اسمه",ps,false,p=>{d.acc=[p];go("res")});
    namePicker(`مين الـ${d.n} اللي برّا السالفة؟`,`اتفقوا واختاروا ${d.n} أسماء بالضبط`,ps,true,arr=>{
      if(arr.length!==d.n){toast(`لازم تختاروا ${d.n} بالضبط`);return}
      d.acc=arr;go("res")},`اتّهموهم (${d.n})`);
  }else if(G.step==="res"){
    const caught=d.spies.filter(x=>d.acc.includes(x)),free=d.spies.filter(x=>!d.acc.includes(x)),wrong=d.acc.filter(x=>!d.spies.includes(x));
    if(!d.got)d.got={};
    stage.innerHTML=`<p class="verdict">${caught.length===d.n?(d.n>1?"مسكتوهم كلهم!":"مسكتوه!"):caught.length?`مسكتوا ${caught.length} من ${d.n}`:"غلطتوا!"}<small>${d.n>1?`اللي برّا السالفة: <b>${d.spies.map(esc).join(" و")}</b>`:`${esc(d.spy)} كان برّا السالفة`}${wrong.length?` · ${wrong.map(esc).join(" و")} ${wrong.length>1?"بريئين":"بريء"}`:""}</small></p>
      <div class="answer"><p>${esc(d.word)}</p><div class="by">الكلمة كانت</div></div>
      ${caught.length?`<p class="howto">اللي انمسك عنده فرصة أخيرة: يحزر الكلمة. كبسوا على اسم اللي حزرها:</p>
        <div class="names">${caught.map(x=>`<button data-got="${esc(x)}" aria-pressed="${!!d.got[x]}">${esc(x)} ${d.got[x]?"حزرها ✓":"ما حزرها"}</button>`).join("")}</div>`:""}
      <div class="actions one"><button class="btn main" id="nx">حصيلة الجولة</button></div>`;
    stage.querySelectorAll("[data-got]").forEach(b2=>b2.onclick=()=>{const x=b2.dataset.got;d.got[x]=!d.got[x];render()});
    $("#nx").onclick=()=>{
      free.forEach(x=>{award(x,3,"برّا السالفة ونجا");G.st.spyWins[x]++});
      wrong.forEach(x=>award(x,-1,"اتّهام ظالم"));
      caught.forEach(x=>{if(d.got[x]){award(x,3,"انمسك بس حزر الكلمة");G.st.spyWins[x]++}
        else ps.forEach(p=>{if(!d.spies.includes(p)){award(p,1,"مسكنا واحد برّا السالفة");G.st.detect[p]++}})});
      endRound()};
  }
}

/* ---- sound ---- */
let AC=null;
function beep(f=880,dur=.06,vol=.15){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();o.frequency.value=f;g.gain.value=vol;o.connect(g);g.connect(AC.destination);o.start();g.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+dur);o.stop(AC.currentTime+dur)}catch(e){}}
function buzz(p){try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}}

/* ---- bomb ---- */
function rBomb(){
  /* الموبايل بيضل بالنص: اللي معه القنبلة بيقول كلمة بصوت عالي، وبيكبس اسم اللي بدو يعطيه */
  const d=G.d;
  const grid=()=>`<div class="bombpass">${alive().map(p=>`<button data-bp="${esc(p)}" class="${p===d.hold?"hold":""}" ${p===d.hold?"disabled":""}>${avFace(p,CC[S.players.indexOf(p)%7])}<span>${esc(p)}</span></button>`).join("")}</div>`;
  if(G.step==="play"){
    d.cat=draw("bomb",BOMB);d.hold=P();d.passes=0;
    stage.innerHTML=cardHTML("bomb",`الفئة`,esc(d.cat),`<p class="howto">حطّوا الموبايل بالنص، وما حدا يمسكه. القنبلة بتبلّش مع <b>${esc(d.hold)}</b>: بيقول كلمة من الفئة بصوت عالي، وبيكبس اسم اللي بدو يعطيه القنبلة. ممنوع تكرار كلمة انقالت، واللي بيعلق الشلة بتسمحله يكبس بعد ما يقول.</p>`)+
      `<div class="actions one"><button class="btn main" id="arm">شغّلوا القنبلة</button></div>`;
    $("#arm").onclick=()=>{beep(440,.1);go("tick")};
  }else if(G.step==="tick"){
    const draw2=()=>{stage.innerHTML=`<section class="bombzone"><h3>${esc(d.cat)}</h3>
      <div class="bombbig live"><i></i><i></i>${svg("bomb")}</div>
      <p class="holder"><small>القنبلة مع</small>${esc(d.hold)}</p>
      ${grid()}<p class="note">قول كلمة، وكبّس اسم اللي بدك تعطيه</p></section>`;
      stage.querySelectorAll("[data-bp]").forEach(btn=>btn.onclick=()=>{d.hold=btn.dataset.bp;d.passes++;beep(1200,.03);buzz(25);draw2()})};
    draw2();
    const total=15000+Math.random()*30000,t0=Date.now();let on=true,tid;
    const loop=()=>{if(!on)return;const frac=(Date.now()-t0)/total;
      if(frac>=1){on=false;return go("boom")}
      const gap=Math.max(140,800-frac*660);beep(frac>.8?1200:900);
      const sv=stage.querySelector(".bombbig");if(sv)sv.style.setProperty("--beat",(gap/1000*2)+"s");
      tid=setTimeout(loop,gap)};
    loop();cleanup=()=>{on=false;clearTimeout(tid)};
  }else if(G.step==="boom"){
    beep(90,.6,.35);beep(60,.8,.3);buzz([200,80,300]);
    const p=d.hold;
    stage.innerHTML=`<div class="shake"><p class="boom">بووووم!</p></div><p class="verdict">انفجرت بإيد ${esc(p)}!<small>${d.passes} تمريرة · هو بيخسر، والباقيين بيربحوا</small></p>
      <div class="actions"><button class="btn" id="fix">مو هو؟ صحّحوا</button><button class="btn main" id="ok">تمام</button></div>`;
    const done=x=>{award(x,-1,"انفجرت بإيده");alive().forEach(y=>{if(y!==x)award(y,1,"نجا من القنبلة")});G.st.bombs[x]++;G.turn=alive().indexOf(x);endRound()};
    $("#ok").onclick=()=>done(p);
    $("#fix").onclick=()=>namePicker("بإيد مين انفجرت؟","إذا حدا ما لحق يكبس",alive(),false,done);
  }
}

/* ---- who: اقرأ الشلة · اعترف ولا دافع · قلب الطاولة · تصويت سري · أشّر على حالك · صاعقة · حرارة ---- */
const HEATS=[null,{i:"🙂",n:"خفيف"},{i:"🌶",n:"حار"},{i:"🔥",n:"نار"}];
const FIRE_WORDS=/سر|وجه تاني|من وراك|مصلحت|يتكبّر|الزيت|بغيابك|ملاك|ديكتاتور|قليل ذوق/;
function whoHeat(q){if(typeof SPICY!=="undefined"&&SPICY.who.includes(q))return FIRE_WORDS.test(q)?3:2;return 1}
const heatTag=h=>`<span class="heatb h${h}">${HEATS[h].i} ${HEATS[h].n}${h>1?" · تأشير سري":""}</span>`;
function countdown(q,after){
  stage.innerHTML=`<p class="big" id="n">3</p><p class="note">${esc(q)}</p>`;
  let n=3;beep(600);
  const id=setInterval(()=>{n--;const el=$("#n");if(!el)return;
    if(n>0){el.textContent=n;beep(600)}else{clearInterval(id);el.textContent="أشّروا!";beep(1000,.25);const t=setTimeout(after,1400);cleanup=()=>clearTimeout(t)}},800);
  cleanup=()=>clearInterval(id);
}
function rWho(){
  if(tw().blitz)return rBlitz();
  const d=G.d,st=G.step;
  const m=()=>d.h===3?2:1;
  if(st==="play"){
    if(!d.q){d.q=draw("who",pool("who",WHO));d.h=whoHeat(d.q);d.secret=d.h>1;d.ptr=[]}
    stage.innerHTML=cardHTML("who",heatTag(d.h),esc(d.q),`<p class="howto">${d.secret
      ?"سؤال جريء: كل واحد بيصوّت بالسر على الموبايل، حتى الأشباح. بتطلع النتيجة بدون ما حدا يعرف مين صوّت لمين."
      :"لما يخلص العدّ، الكل بيأشّر بنفس اللحظة، حتى الأشباح. ممنوع التأخير ولا التغيير!"}</p>`)+
      `<div class="actions one"><button class="btn main" id="cd">${d.secret?"نصوّت بالسر":"عدّولنا"}</button></div>`;
    $("#cd").onclick=()=>{if(d.secret){d.voters=alive().concat(ghosts());d.k=0;d.votes={};go("vpass")}else go("count")};
  }else if(st==="count"){
    countdown(d.q,()=>{if(G&&G.step==="count")go("pick")});
  }else if(st==="pick"){
    namePicker("مين أخد أكثر إشارات؟","اكبسوا اسمه",alive(),false,p=>{d.target=p;go("readers")},"",["تعادل؟ قرعة",()=>go("tie")]);
  }else if(st==="tie"){
    namePicker("مين المتعادلين؟","اكبسوا أسماءهم، والقرعة بتختار واحد",alive(),true,arr=>{
      if(arr.length<2){toast("اختاروا اثنين على الأقل");return}
      d.target=rnd(arr);d.lot=true;toast(`القرعة اختارت ${d.target}`);go("readers")},"اسحب القرعة");
  }else if(st==="readers"){
    namePicker(`مين أشّر على ${esc(d.target)}؟`,"اكبسوا على كل واحد أشّر عليه، حتى لو هو نفسه",alive(),true,arr=>{
      d.ptr=arr;
      arr.forEach(x=>{if(x===d.target)award(x,3,"أشّر على حاله وطلع هو");else{award(x,1,"قرأ الشلة");G.st.read[x]++}});
      const rest=alive().filter(x=>x!==d.target&&!arr.includes(x));
      go(rest.length?"selfmiss":"choose")},"تمام");
  }else if(st==="selfmiss"){
    namePicker("حدا أشّر على حاله؟","وما طلع هو؟ كل واحد منهم −1. إذا ما حدا، اكبسوا كمّل",alive().filter(x=>x!==d.target&&!d.ptr.includes(x)),true,arr=>{
      arr.forEach(x=>award(x,-1,"أشّر على حاله لحاله"));go("choose")},"كمّل");
  }else if(st==="vpass"){
    const v=d.voters[d.k];
    curtain(v,"صوّت بالسر وما حدا يتطلّع على الشاشة.",`أنا ${esc(v)}`,()=>go("vote"));
  }else if(st==="vote"){
    const v=d.voters[d.k];
    namePicker(esc(d.q),`${esc(v)}، صوّت بالسر. فيك تختار حالك`,alive(),false,p=>{
      d.votes[v]=p;d.k++;beep(900,.04);go(d.k<d.voters.length?"vpass":"bars")});
  }else if(st==="bars"){
    const cnt={};alive().forEach(p=>cnt[p]=0);Object.values(d.votes).forEach(p=>cnt[p]++);
    const rows=Object.entries(cnt).filter(([,n])=>n>0).sort((a,b)=>b[1]-a[1]);
    const mx=rows[0][1],top=rows.filter(r=>r[1]===mx).map(r=>r[0]);
    if(!d.target){d.target=rnd(top);d.lot=top.length>1;
      Object.entries(d.votes).forEach(([v,p])=>{if(v===p&&G.alive.has(v)){if(v===d.target)award(v,3,"صوّت لحاله وطلع هو");else award(v,-1,"صوّت لحاله لحاله")}})}
    const tot=Object.keys(d.votes).length;
    stage.innerHTML=`<p class="verdict sm">${esc(d.q)}<small>${tot} صوت · ما حدا بيعرف مين صوّت لمين</small></p>
      <ol class="bars">${rows.map(([p,n],i)=>`<li class="${p===d.target?"top":""}"><span class="bn">${esc(p)}</span><span class="bt"><i style="--w:${n/mx*100}%;--d:${i*.12}s"></i></span><b>${n}</b></li>`).join("")}</ol>
      <p class="verdict">${esc(d.target)}!<small>${d.lot?"تعادل، والقرعة اختارته":"أخد الأغلبية"}</small></p>
      <div class="actions one"><button class="btn main" id="nx">كمّل</button></div>`;
    $("#nx").onclick=()=>go("choose");
  }else if(st==="choose"){
    if(!d.counted){G.st.who[d.target]++;d.counted=true}
    stage.innerHTML=`<section class="duelscr spot"><div class="badge draw live">${svg("who")}</div>
      <h2>${esc(d.target)} تحت الضو!</h2><p>${esc(d.q)}</p>
      <p class="big" id="t">20</p><p class="hint">20 ثانية يحكي ليش الشلة اختارته. بدون نقاط، بس كل القعدة عم تسمع 😄</p>
      <button class="btn main" id="nx">حصيلة الجولة</button></section>`;
    timer(20,l=>{const t=$("#t");if(t)t.textContent=l>0?l:"خلص!"},()=>beep(1000,.2));
    $("#nx").onclick=endRound;
  }
}
/* جولة الصاعقة: 5 أسئلة، تاج لكل أغلبية، الأكثر تيجان +3 */
function rBlitz(){
  const d=G.d,st=G.step;
  if(!d.bq){d.bq=[];for(let i=0;i<5;i++)d.bq.push(draw("who",WHO));d.bi=0;d.crowns={}}
  if(st==="play"){
    if(d.bi>=5)return go("bres");
    stage.innerHTML=cardHTML("who",`<span class="heatb blitzb">⚡ صاعقة · سؤال ${d.bi+1} من 5</span>`,esc(d.bq[d.bi]))+
      `<div class="actions one"><button class="btn main" id="cd">عدّولنا</button></div>`;
    $("#cd").onclick=()=>go("bcount");
  }else if(st==="bcount"){
    countdown(d.bq[d.bi],()=>{if(G&&G.step==="bcount")go("bpick")});
  }else if(st==="bpick"){
    namePicker("مين أخد الأغلبية؟",`سؤال ${d.bi+1} من 5 · تاج إله`,alive(),false,p=>{d.crowns[p]=(d.crowns[p]||0)+1;d.bi++;beep(950,.05);go("play")},"",["تعادل، ولا تاج",()=>{d.bi++;go("play")}]);
  }else if(st==="bres"){
    const rows=Object.entries(d.crowns).sort((a,b)=>b[1]-a[1]),mx=rows.length?rows[0][1]:0,top=rows.filter(r=>r[1]===mx).map(r=>r[0]);
    if(!d.paid){d.paid=true;top.forEach(p=>award(p,3,"نجم الصاعقة"))}
    stage.innerHTML=`<p class="verdict">${top.length?`${top.map(esc).join(" و")} نجم الصاعقة!`:"ولا تاج!"}<small>${top.length?nfix("+3 "+(top.length>1?"لكل واحد":"")):"كلها تعادلات"}</small></p>
      ${rows.length?`<ol class="board">${rows.map(([p,n],i)=>`<li><span class="rank">${i+1}</span><span class="nm">${esc(p)}</span><span class="crwn">${"👑".repeat(n)}</span><b>${n}</b></li>`).join("")}</ol>`:""}
      <div class="actions one"><button class="btn main" id="nx">حصيلة الجولة</button></div>`;
    $("#nx").onclick=endRound;
  }
}

/* ---- who said it ---- */
function rSaid(){
  const d=G.d,ps=alive();
  if(G.step==="play"&&!d.q){d.names=ps.length>=4;}
  if(d.names)return rSaidNames();
  if(G.step==="play"){
    d.q=draw("said",pool("said",SAID));d.k=0;d.ans=[];
    stage.innerHTML=cardHTML("said","السؤال لكل اللي باللعبة",esc(d.q),`<p class="howto">كل واحد بيكتب جوابه بالسر. اكتبوا بطريقة ما بتفضحكم!</p>`)+
      `<div class="actions one"><button class="btn main" id="ok">نبلّش نكتب</button></div>`;
    $("#ok").onclick=()=>go("pass");
  }else if(G.step==="pass"){
    curtain(ps[d.k],"اكتب جوابك وما حدا يتطلّع.",`أنا ${esc(ps[d.k])}`,()=>go("write"));
  }else if(G.step==="write"){
    stage.innerHTML=`<section class="private"><span class="sticker">${svg("said")}جوابك بالسر</span><p class="q">${esc(d.q)}</p>
      <textarea id="a" placeholder="اكتب هون…" aria-label="جوابك"></textarea>
      <button class="btn dark" id="done">${d.k<ps.length-1?"خبّي ومرّر":"خلصنا كلنا"}</button></section>`;
    $("#a").focus();
    $("#done").onclick=()=>{const v=$("#a").value.trim();if(!v){toast("اكتب شي أول");return}
      d.ans.push({p:ps[d.k],a:v});d.k++;if(d.k<ps.length)go("pass");else{d.ans=shuffle(d.ans);d.j=0;go("read")}};
  }else if(G.step==="read"){
    const x=d.ans[d.j];
    stage.innerHTML=`<p class="verdict sm">${esc(d.q)}<small>جواب ${d.j+1} من ${d.ans.length} · مين كتب هاد؟ كل واحد يقول تخمينه بصوت عالي</small></p>
      <div class="answer"><p>${esc(x.a)}</p></div>
      <div class="actions one"><button class="btn main" id="rev">اكشف الكاتب</button></div>`;
    $("#rev").onclick=()=>{beep(800,.12);go("who")};
  }else if(G.step==="who"){
    const x=d.ans[d.j],guessers=S.players.filter(p=>p!==x.p);
    const nextAns=()=>{d.j++;if(d.j<d.ans.length)go("read");else endRound()};
    namePicker(`كتبه ${esc(x.p)}!`,"مين أول واحد حزر صح؟",guessers,false,p=>{award(p,1,"حزر الكاتب");G.st.detect[p]=(G.st.detect[p]||0)+1;nextAns()},"",["ما حدا عرفه",()=>{award(x.p,2,"ما حدا عرفه");nextAns()}]);
  }
}

/* «مين قالها» بالأسماء: بلا كتابة، كل واحد بيكبس اسم بالسر */
function rSaidNames(){
  const d=G.d,ps=alive();
  if(G.step==="play"){
    if(!d.q){d.q=draw("saidp",SAID_P);d.k=0;d.ans=[]}
    stage.innerHTML=cardHTML("said","السؤال لكل اللي باللعبة",esc(d.q),`<p class="howto">بلا كتابة: كل واحد بياخد دوره وبيكبس اسم بالسر (مو حاله). بعدين منكشف الاختيارات مخلوطة، وإنتو بتحزروا مين اختار مين.</p>`)+
      `<div class="actions one"><button class="btn main" id="ok">نبلّش</button></div>`;
    $("#ok").onclick=()=>go("pass");
  }else if(G.step==="pass"){
    curtain(ps[d.k],"اكبس اسم بالسر وما حدا يتطلّع.",`أنا ${esc(ps[d.k])}`,()=>go("pick"));
  }else if(G.step==="pick"){
    const me=ps[d.k];
    namePicker(esc(d.q),`${esc(me)}، اختيارك سري`,ps.filter(x=>x!==me),false,t=>{
      d.ans.push({p:me,a:t});d.k++;beep(900,.04);buzz(20);
      if(d.k<ps.length)go("pass");else{d.ans=shuffle(d.ans);d.j=0;go("read")}});
  }else if(G.step==="read"){
    const x=d.ans[d.j];
    stage.innerHTML=`<p class="verdict sm">${esc(d.q)}<small>اختيار ${d.j+1} من ${d.ans.length} · مين اختار هالشخص؟ كل واحد يقول تخمينه بصوت عالي</small></p>
      <div class="answer"><p>حدا اختار: <b>${esc(x.a)}</b></p></div>
      <div class="actions one"><button class="btn main" id="rev">اكشف مين اختار</button></div>`;
    $("#rev").onclick=()=>{beep(800,.12);go("who")};
  }else if(G.step==="who"){
    const x=d.ans[d.j],guessers=S.players.filter(p=>p!==x.p);
    const nextAns=()=>{d.j++;if(d.j<d.ans.length)go("read");else endRound()};
    namePicker(`اللي اختار ${esc(x.a)} هو ${esc(x.p)}!`,"مين أول واحد حزر صح؟",guessers,false,p=>{award(p,1,"حزر مين اختار");G.st.detect[p]=(G.st.detect[p]||0)+1;nextAns()},"",["ما حدا عرفه",()=>{award(x.p,2,"ما حدا عرفه");nextAns()}]);
  }
}

/* ---- الكرسي الساخن: بطاقة تعريف، وبعدها خمس درجات أحرج فأحرج ---- */
const ZOD=["الحمل","الثور","الجوزاء","السرطان","الأسد","العذراء","الميزان","العقرب","القوس","الجدي","الدلو","الحوت"];
const LV=[null,{n:"تسخين",f:"🙂"},{n:"دافي",f:"🌶"},{n:"حامي",f:"🔥"},{n:"نار",f:"🔥🔥"},{n:"جحيم",f:"😈"},{n:"مستحيل",f:"💀"}];
const LADDER=[0,1,2,3,4,5,6],PER=[0,3,3,4,4,3,3],TOPLV=6,SEAT_T=20;
/* كل درجة الوقت أقصر، والجوكر بس بأول 4 درجات، والمستحيل 3 أسئلة */
const SEAT_TL=[0,25,25,22,20,18,18],JOKER_MAX=4;
/* فتيل الكرسي: وقت واحد لكل الكرسي. كل ما جاوبت أسرع، بيضل معك وقت أكتر.
   كل درجة جديدة بتعطيك نَفَس +12 ثانية، والشلة فيها تكبس «تهرّب!» وبتاكل من فتيلك 5 ثواني */
const FUSE0=120000,FUSE_LV=12000,DODGE=5000,DODGE_MAX=2;
const HOT_ALL=()=>HOT_IMP.concat(typeof HOT_MORE!=="undefined"?HOT_MORE:[]);
let PROF={};try{PROF=JSON.parse(localStorage.getItem("tg_profiles")||"{}")||{}}catch(e){}
function saveProf(){try{localStorage.setItem("tg_profiles",JSON.stringify(PROF))}catch(e){}}
function pickF(key,src){ // بدون تكرار، من مجموعة مفلترة حسب بطاقة التعريف
  const seen=new Set(SEEN[key]||[]);let fresh=src.filter(x=>!seen.has(x));
  if(!fresh.length){SEEN[key]=(SEEN[key]||[]).filter(x=>!src.includes(x));fresh=[...src]}
  const v=rnd(fresh);(SEEN[key]=SEEN[key]||[]).push(v);saveSeen();return v}
function seatFlags(pr){return (pr.st!=="single"?"P":"S")+(pr.st==="married"?"M":"")+(pr.kids?"K":"")}
function fmtSeat(t,p,pr,x){
  const f=pr.g==="f",partner=pr.st==="married"?(f?"جوزك":"مرتك"):(f?"خطيبك":"خطيبتك");
  const xf=((PROF[x]||{}).g==="f");t=t.replace(/\{x:([^|}]*)\|([^}]*)\}/g,(_,m,w)=>xf?w:m);
  return t.replace(/\{S\}/g,p).replace(/\{X\}/g,x).replace(/\{P\}/g,partner).replace(/\{([^|}]*)\|([^}]*)\}/g,(_,m,w)=>f?w:m);
}
function sfxTap(){beep(700,.03)}
function duelFoe(p,not){const o=alive().filter(x=>x!==p&&x!==not);const pool=o.length?o:alive().filter(x=>x!==p);if(!pool.length)return p;const mn=Math.min(...pool.map(x=>G.spot[x]||0));return rnd(pool.filter(x=>(G.spot[x]||0)===mn))}
/* ---- مبارزة الكرسي: اتنين، نفس السؤال، 20 ثانية لكل واحد، والشلة بتحكم ---- */
const DUEL_LV=[1,2,3,3,4,5,5,6],DUEL_T=20000;
function fmtFor(t,who,others){const g=((PROF[who]||{}).g==="f");const x=others.length?rnd(others):who;const xf=((PROF[x]||{}).g==="f");
  return t.replace(/\{x:([^|}]*)\|([^}]*)\}/g,(_,m,w)=>xf?w:m).replace(/\{S\}/g,who).replace(/\{X\}/g,x).replace(/\{P\}/g,g?"شريكك":"شريكتك").replace(/\{([^|}]*)\|([^}]*)\}/g,(_,m,w)=>g?w:m)}
function rDuel(){
  const d=G.d,A=d.p,B=d.p2,others=alive().filter(x=>x!==A&&x!==B);
  if(d.k>=DUEL_LV.length)return duelEnd();
  const lv=DUEL_LV[d.k],val=lv>=4?2:1;
  if(!d.q){
    const ALL=HOT_ALL().filter(q=>q[0]===lv&&!q[1]&&(q[3]!=="x"||others.length));
    const pk=ALL.length?pickF("duel"+lv,ALL.map(q=>q[2])):"احكي أكتر شي بتستحي منه عملته السنة الماضية.";
    d.q=pk;d.turn=A;d.ans={};d.thrown=null;d.xs=others.length?rnd(others):null;d.tq=Date.now();d.left=DUEL_T;
    if(d.k%2===1){d.turn=B} // بالتناوب مين بيبلّش
  }
  const first=d.k%2===1?B:A,second=first===A?B:A;
  const LVo=LV[lv];
  const head=`<div class="duelbar"><span class="${d.turn===A?"on":""}"><b>${esc(A)}</b><i>${d.sc[A]}</i></span><em>⚔️ ${d.k+1}/${DUEL_LV.length}</em><span class="${d.turn===B?"on":""}"><i>${d.sc[B]}</i><b>${esc(B)}</b></span></div>`;
  if(G.step==="duel"){
    const who=d.turn,foe=who===A?B:A,txt=fmtFor(d.q,who,d.xs?[d.xs]:[]);
    const canThrow=!d.thrown&&d.thr[who]&&who===first&&!d.ans[who];
    stage.innerHTML=head+`<div class="cardwrap"><article class="card seatcard duelcard lv${Math.min(5,lv)}"><div class="head"><span class="sticker">${svg("hot")}${LVo.n} ${LVo.f}</span><span>${d.thrown?"🎯 مرمي · نقطتين":val>1?"نقطتين":"نقطة"}</span></div>
        <div class="to">الدور على: <b>${esc(who)}</b>${d.thrown?` <small>(${esc(d.thrown)} رماه ${(PROF[who]||{}).g==="f"?"عليها":"عليه"})</small>`:""}</div>
        <p class="q">${esc(txt)}</p>
        <div class="fuse" aria-hidden="true"><i id="fz" style="width:100%"></i><b class="spark"></b></div>
        <p class="seattime" id="st">${Math.ceil(d.left/1000)}</p>
        <p class="howto">${d.thrown?((PROF[who]||{}).g==="f"?"لازم تجاوب لحالها. إذا تهرّبت، النقطتين لاللي رماه.":"لازم يجاوب لحالو. إذا تهرّب، النقطتين لاللي رماه."):who===first?`بعدو ${esc(second)} بيجاوب نفس السؤال.`:"خلص؟ الشلة بتحكم."}</p></article></div>
      <button class="btn main seatnext" id="ok">✓ جاوب${!d.thrown&&who===first?` ← دور ${esc(second)}`:""}</button>
      <div class="seatbtns duelbtns"><button class="btn" id="chk">🐔 تهرّب</button>${canThrow?`<button class="btn dodge" id="thr">🎯 ارميه على ${esc(foe)}</button>`:`<span></span>`}</div>`;
    let lastS=-1;
    const tick=()=>{const left=d.left-(Date.now()-d.tq),sec=Math.max(0,Math.ceil(left/1000));const t=$("#st"),fz=$("#fz");if(!t)return;
      t.textContent=sec;t.classList.toggle("hot",sec<=8);t.classList.toggle("crit",sec<=3);if(fz)fz.style.width=Math.max(0,left/DUEL_T*100)+"%";
      if(sec!==lastS){lastS=sec;if(sec<=5&&sec>0)beep(sec<=3?880:600,.035)}
      if(left<=0){clearInterval(iv);beep(120,.4);buzz([200,60,200]);toast(`⏰ خلص وقت ${who}!`);done(false)}};
    const iv=setInterval(()=>{if(!document.body.contains(stage.querySelector(".duelcard"))){clearInterval(iv);return}tick()},100);
    cleanup=(c=>()=>{clearInterval(iv);c&&c()})(cleanup);tick();
    const done=ok=>{clearInterval(iv);stopAll();d.ans[who]=ok?1:-1;
      if(d.thrown){const pts=2*1;if(ok){d.sc[who]+=pts;d.res={w:who,why:"جاوب عالرمية"}}else{d.sc[d.thrown]+=pts;d.res={w:d.thrown,why:`${who} تهرّب من الرمية`}}return go("dres")}
      if(who===first){d.turn=second;d.tq=Date.now();d.left=DUEL_T;return render()}
      // التنين خلصو
      const a1=d.ans[first]>0,a2=d.ans[second]>0;
      if(a1&&!a2){d.sc[first]+=val;d.res={w:first,why:`${second} تهرّب`};return go("dres")}
      if(!a1&&a2){d.sc[second]+=val;d.res={w:second,why:`${first} تهرّب`};return go("dres")}
      if(!a1&&!a2){d.res={w:null,why:"التنين تهرّبو 🐔🐔"};return go("dres")}
      go("djudge")};
    $("#ok").onclick=()=>{beep(900,.05);done(true)};
    $("#chk").onclick=()=>{beep(250,.12);done(false)};
    const th=$("#thr");if(th)th.onclick=()=>{clearInterval(iv);stopAll();d.thr[who]=0;d.thrown=who;d.turn=foe;d.tq=Date.now();d.left=DUEL_T;beep(1000,.08);buzz([40,30,40]);toast(`🎯 ${who} رمى السؤال على ${foe}!`);render()};
  }else if(G.step==="djudge"){
    namePicker(`مين جاوب أجرأ وأصدق؟`,`الشلة بتحكم (${val>1?"نقطتين":"نقطة"})`,[A,B],false,w=>{d.sc[w]+=val;d.res={w,why:"الشلة حكمت"};go("dres")},"",["التنين نار 🔥",()=>{d.sc[A]+=1;d.sc[B]+=1;d.res={w:"both",why:"التنين جاوبو منيح"};go("dres")}]);
    stage.insertAdjacentHTML("afterbegin",head);
  }else if(G.step==="dres"){
    const r=d.res;
    stage.innerHTML=head+`<section class="duelscr"><div class="badge draw live">${svg(r.w?"crown":"hot")}</div>
      <h2>${r.w==="both"?"تعادل بهالسؤال 🔥":r.w?`${esc(r.w)} أخدها`:"ولا حدا أخدها"}</h2><p>${esc(r.why)}</p>
      <button class="btn main" id="nx">${d.k+1>=DUEL_LV.length?"النتيجة ⚔️":"السؤال الجاي ←"}</button></section>`;
    $("#nx").onclick=()=>{d.k++;d.q=null;d.res=null;go("duel")};
  }
}
function duelEnd(){
  const d=G.d,A=d.p,B=d.p2,a=d.sc[A],b=d.sc[B],w=a>b?A:b>a?B:null,l=w?(w===A?B:A):null;
  if(!d.scored){d.scored=true;
    if(w){award(w,3,"ربح مبارزة الكرسي");G.st.seat[w]=Math.max(G.st.seat[w]||0,6);d.pen=draw("dare",DARE)}
    else{award(A,1,"تعادل بالمبارزة");award(B,1,"تعادل بالمبارزة");d.pen=draw("dare",DARE)}
    beep(1300,.3);buzz([80,50,80,50,200])}
  stage.innerHTML=`<section class="duelscr"><div class="badge draw live">${svg("crown")}</div>
    <h2>${w?`${esc(w)} ربح المبارزة! ⚔️`:"تعادل! ⚔️"}</h2>
    <div class="duelvs big"><b>${esc(A)}</b><i>${a} : ${b}</i><b>${esc(B)}</b></div>
    <div class="penalty"><span>${w?`عقوبة ${esc(l)}`:"عقوبة للتنين"}</span><p>${esc(d.pen)}</p></div>
    <button class="btn main" id="nx">حصيلة الجولة</button></section>`;
  $("#nx").onclick=()=>{rotate();endRound()};
}
function rHotSeat(){
  const d=G.d;if(!d.p)d.p=P();const p=d.p;
  if(d.duel&&G.step!=="play")return rDuel();
  if(G.step==="play"){
    const pr=d.pr||(d.pr={...{g:"m",st:"single",kids:false,z:""},...(PROF[p]||{})});
    const seg=(k,opts)=>`<div class="seg3" data-k="${k}">${opts.map(([v,t])=>`<button data-v="${v}" aria-pressed="${String(pr[k])===String(v)}">${t}</button>`).join("")}</div>`;
    if(d.mode==null)d.mode=alive().length>=5?"duel":"solo";
    if(d.mode==="duel"&&!d.p2)d.p2=duelFoe(p);
    const p2=d.p2,pr2=d.pr2||(d.pr2={g:"m",...(PROF[p2]||{})});
    const modeSeg=`<div class="seg3 seatmode" data-k="mode"><button data-v="duel" aria-pressed="${d.mode==="duel"}">⚔️ مبارزة (اتنين)</button><button data-v="solo" aria-pressed="${d.mode==="solo"}">🔥 لحالو</button></div>`;
    stage.innerHTML=d.mode==="duel"?`<section class="private seatprof"><span class="sticker">${svg("hot")}مبارزة الكرسي</span>
      ${modeSeg}
      <div class="duelvs"><b>${esc(p)}</b><i>ضد</i><b>${esc(p2)}</b></div>
      <button class="btn ghost small" id="foe" type="button">🎲 غيّر الخصم</button>
      <p class="small">8 أسئلة، كل واحد بيجاوب على نفس السؤال وعندو <b>20 ثانية</b>. الشلة بتحكم مين كان أجرأ. وكل واحد معه <b>رمية</b> وحدة: بيرمي السؤال على خصمو وبيصير بنقطتين. الخسران عليه عقوبة.</p>
      <span class="label">${esc(p)}</span><div class="seg3" data-k="g" data-w="1">${[["m","شب"],["f","صبية"]].map(([v,t])=>`<button data-v="${v}" aria-pressed="${pr.g===v}">${t}</button>`).join("")}</div>
      <span class="label">${esc(p2)}</span><div class="seg3" data-k="g" data-w="2">${[["m","شب"],["f","صبية"]].map(([v,t])=>`<button data-v="${v}" aria-pressed="${pr2.g===v}">${t}</button>`).join("")}</div>
      <button class="btn main" id="go">يلا عالمبارزة ⚔️</button></section>`
      :`<section class="private seatprof"><span class="sticker">${svg("hot")}عالكرسي: ${esc(p)}</span>
      ${alive().length>=3?modeSeg:""}
      <h2>${esc(p)}، عرّفنا عليك أول</h2><p class="small">على أساسها بتطلع الأسئلة. وبتنحفظ للمرة الجاية.</p>
      <span class="label">انت</span>${seg("g",[["m","شب"],["f","صبية"]])}
      <span class="label">الحالة</span>${seg("st",[["single","مو مرتبط"],["engaged","خاطب"],["married","متزوج"]])}
      <span class="label">عندك ولاد؟</span>${seg("kids",[[false,"لا"],[true,"إي"]])}
      <button class="btn main" id="go">يلا عالكرسي 🔥</button></section>`;
    stage.querySelector(".seatprof").onclick=e=>{const b=e.target.closest(".seg3 button");if(!b)return;const k=b.parentNode.dataset.k,v=b.dataset.v;
      if(k==="mode"){d.mode=v;sfxTap();return render()}
      const tgt=b.parentNode.dataset.w==="2"?pr2:pr;
      tgt[k]=k==="kids"?v==="true":v;b.parentNode.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b))};
    const fb=$("#foe");if(fb)fb.onclick=()=>{d.p2=duelFoe(p,d.p2);d.pr2=null;sfxTap();render()};
    if(d.mode==="duel"){$("#go").onclick=()=>{PROF[p]={...(PROF[p]||{}),g:pr.g};PROF[p2]={...(PROF[p2]||{}),g:pr2.g};saveProf();
      G.spot[p2]=(G.spot[p2]||0)+1;d.k=0;d.sc={[p]:0,[p2]:0};d.thr={[p]:1,[p2]:1};d.q=null;d.duel=true;go("duel")};return}
    $("#go").onclick=()=>{PROF[p]={g:pr.g,st:pr.st,kids:pr.kids,z:pr.z};saveProf();d.lv=1;d.i=0;d.joker=1;d.q=null;d.burn=[];d.fuse=FUSE0;d.fmax=FUSE0;d.boom=false;go("q")};
  }else if(G.step==="q"){
    const pr=d.pr,fl=seatFlags(pr),others=alive().filter(x=>x!==p),free=others.filter(x=>!d.burn.includes(x));
    if(!d.q){
      const ok=q=>q[0]===d.lv&&[...q[1]].every(c=>fl.includes(c))&&(q[3]!=="p"||free.length>0);
      const ALL=HOT_ALL(),src=ALL.filter(ok);
      const pk=src.length?pickF("imp"+d.lv,src.map(q=>q[2])):null;
      d.qk=pk?ALL.find(q=>q[2]===pk&&q[0]===d.lv)[3]:"";d.q=pk||"احكي أكتر شي بتستحي منه عملته السنة الماضية.";
      d.x=others.length?rnd(others.filter(x=>!d.burn.includes(x)).length?others.filter(x=>!d.burn.includes(x)):others):p;d.t0=Date.now();d.dodge=0;
    }
    if(d.fuse==null){d.fuse=FUSE0;d.fmax=FUSE0}
    d.tq=Date.now();
    const lv=LV[d.lv],banked=LADDER[d.lv-1],isP=d.qk==="p";
    stage.innerHTML=`<div class="ladder">${[1,2,3,4,5,6].map(k=>`<i class="${k<d.lv?"done":k===d.lv?"on":""}"><b>${LV[k].f}</b><span>${LV[k].n}</span></i>`).join("")}</div>
      <div class="cardwrap"><article class="card seatcard lv${Math.min(5,d.lv)}${isP?" pq":""}"><div class="head"><span class="sticker">${svg("hot")}درجة ${d.lv}: ${lv.n} ${lv.f}</span><span>سؤال ${PER.slice(1,d.lv).reduce((a,b)=>a+b,0)+d.i+1} من ${PER.reduce((a,b)=>a+b,0)}</span></div>
        <div class="to">عالكرسي: <b>${esc(p)}</b></div>
        <p class="q">${esc(fmtSeat(d.q,p,pr,d.x))}</p>
        <div class="fuse" aria-hidden="true"><i id="fz" style="width:${Math.max(0,d.fuse/d.fmax*100)}%"></i><b class="spark"></b></div>
        <p class="seattime" id="st">${Math.ceil(d.fuse/1000)}</p>
        ${isP?`<div class="seatpick">${others.map(x=>`<button data-sp="${esc(x)}" ${d.burn.includes(x)?"disabled":""}>${d.burn.includes(x)?"🔥 ":""}${esc(x)}</button>`).join("")}</div>`:""}
        <p class="howto">${isP?"اكبس على اسم بسرعة، والاسم بينحرق.":"جاوب بسرعة واكبس «التالي». الفتيل ما بيوقف."}${banked?nfix(` · مثبّت معك +${banked}`):""}</p></article></div>
      ${d.burn.length&&!isP?`<div class="burned">🔥 محروقين: ${d.burn.map(x=>`<span>${esc(x)}</span>`).join("")}</div>`:""}
      ${isP?"":`<button class="btn main seatnext" id="nxq">التالي ←</button>`}
      <div class="seatbtns"><button class="btn" id="out">انسحب</button><button class="btn dodge" id="dg" ${d.dodge>=DODGE_MAX?"disabled":""}>🚨 تهرّب! <small>−5 ث</small></button><button class="btn" id="jk" ${d.joker&&d.lv<=JOKER_MAX?"":"disabled"}>🃏 جوكر${!d.joker?" (راح)":d.lv>JOKER_MAX?" (ممنوع)":""}</button></div>`;
    const spend=()=>{d.fuse-=Date.now()-d.tq;d.tq=Date.now()};
    const answered=()=>{stopAll();spend();if(d.fuse<=0)return boom();beep(900,.05);d.q=null;d.i++;
      if(d.i>=PER[d.lv]){d.i=0;d.lv++;
        if(d.lv>TOPLV){d.done=TOPLV;return go("res")}
        d.fuse+=FUSE_LV;d.fmax=Math.max(d.fmax,d.fuse);
        toast(`ثبّتت +${LADDER[d.lv-1]}! نَفَس جديد +12 ثانية · ${LV[d.lv].n} ${LV[d.lv].f}`);buzz(60)}
      render()};
    const boom=()=>{stopAll();d.fuse=0;d.boom=true;d.done=d.lv-1;beep(120,.5);buzz([300,80,300]);document.body.classList.add("boomfx");setTimeout(()=>{document.body.classList.remove("boomfx");go("res")},700)};
    let lastS=-1;
    const tick=()=>{const left=d.fuse-(Date.now()-d.tq),sec=Math.max(0,Math.ceil(left/1000));
      const t=$("#st"),fz=$("#fz");if(!t)return;
      t.textContent=sec;t.classList.toggle("hot",sec<=15);t.classList.toggle("crit",sec<=5);
      if(fz)fz.style.width=Math.max(0,left/d.fmax*100)+"%";
      if(sec!==lastS){lastS=sec;if(sec<=15&&sec>0)beep(sec<=5?880:600,.035)}
      if(left<=0)boom()};
    const iv=setInterval(()=>{if(!document.body.contains(stage.querySelector(".seatcard"))){clearInterval(iv);return}tick()},100);
    cleanup=(c=>()=>{clearInterval(iv);c&&c()})(cleanup);tick();
    stage.querySelectorAll("[data-sp]").forEach(b2=>b2.onclick=()=>{d.burn.push(b2.dataset.sp);clearInterval(iv);answered()});
    const nx=$("#nxq");if(nx)nx.onclick=()=>{clearInterval(iv);answered()};
    $("#dg").onclick=()=>{if(d.dodge>=DODGE_MAX)return;d.dodge++;d.fuse-=DODGE;beep(250,.12);buzz([60,40,60]);
      const c=stage.querySelector(".seatcard");if(c){c.classList.remove("shake");void c.offsetWidth;c.classList.add("shake")}
      toast("🚨 الشلة بتقول تهرّبت! −5 ثواني. جاوب منيح");if(d.dodge>=DODGE_MAX)$("#dg").disabled=true;tick()};
    $("#jk").onclick=()=>{if(!d.joker||d.lv>JOKER_MAX)return;clearInterval(iv);stopAll();spend();d.joker=0;d.q=null;beep(500,.08);render()};
    $("#out").onclick=()=>{clearInterval(iv);stopAll();spend();d.done=d.lv-1;go("res")};
  }else if(G.step==="res"){
    const left=Math.max(0,Math.round((d.fuse||0)/1000)),tb=d.done>=TOPLV?Math.floor(left/15):0,v=LADDER[d.done]+tb,top=d.done>=TOPLV;
    if(!d.scored){d.scored=true;if(v)award(p,v,top?"وصل للآخر عالكرسي":`عالكرسي لدرجة ${LV[d.done].n}`);G.st.seat[p]=Math.max(G.st.seat[p]||0,top?7:d.done);if(top){beep(1300,.3);buzz([80,50,80,50,200])}}
    stage.innerHTML=`<section class="duelscr"><div class="badge draw live">${svg(top?"crown":"hot")}</div>
      <h2>${(f=>top?`${esc(p)} ${f?"وصلت":"وصل"} للمستحيل! 💀`:d.done?`${esc(p)} ${d.caught?(f?"انكشفت":"انكشف")+" بدرجة «"+LV[d.done+1].n+"» 🤥":(f?"وقفت":"وقف")+" عند «"+LV[d.done].n+"»"}`:`${esc(p)} ${f?"انسحبت":"انسحب"} من أولها 🐔`)(d.pr&&d.pr.g==="f")}</h2>
      <p>${d.boom?"💥 انفجر الفتيل! ":""}${v?nfix(`+${v} نقاط`):"ولا نقطة"}${tb?nfix(` (فيها +${tb} للوقت اللي ضل: ${left} ث)`):""}${d.burn&&d.burn.length?` · حرق ${d.burn.length} أسماء`:""}</p>
      <div class="ladder small">${[1,2,3,4,5,6].map(k=>`<i class="${k<=d.done?"done":""}"><b>${LV[k].f}</b><span>${LV[k].n}</span></i>`).join("")}</div>
      <button class="btn main" id="nx">حصيلة الجولة</button></section>`;
    $("#nx").onclick=()=>{rotate();endRound()};
  }
}

/* ---- two truths and a lie ---- */
function rLie(){
  const p=P();
  if(G.step==="play"){
    stage.innerHTML=cardHTML("lie",`الدور على <b>${esc(p)}</b>`,esc(draw("lie",LIE_TOPICS)),
      `<p class="howto">احكي ثلاث جمل عن هالموضوع، وحدة منهم كذبة. احكيهم بنفس الثقة، وبعدين الكل بيصوّت بالأصابع: 1 أو 2 أو 3.</p>`)+
      `<div class="actions one"><button class="btn main" id="ok">حكيت، صوّتوا!</button></div>`;
    $("#ok").onclick=()=>go("score");
  }else{
    namePicker(`${esc(p)} يكشف الكذبة`,"اكبسوا على كل واحد حزرها صح",S.players.filter(x=>x!==p),true,arr=>{
      if(!arr.length)award(p,3,"كذبة ما انكشفت");
      else arr.forEach(x=>{award(x,1,"كشف الكذبة");G.st.detect[x]=(G.st.detect[x]||0)+1});
      rotate();endRound()},"تمام، احسب");
  }
}

/* ---- أبجدية: حرف ورا حرف، واللي بيعلق بيطلع من الجولة ---- */
const ABC=["ا","ب","ت","ث","ج","ح","خ","د","ذ","ر","ز","س","ش","ص","ض","ط","ظ","ع","غ","ف","ق","ك","ل","م","ن","ه","و","ي"];
const ABC_EASY=ABC.filter(c=>!"ثذضظغ".includes(c));
const AMODES={
  up:{n:"بالترتيب",d:"من الألف للياء، كل دور حرف جديد"},
  down:{n:"بالمقلوب",d:"من الياء للألف، كل دور حرف جديد"},
  rand:{n:"حرف مفاجئ",d:"كل دور حرف عشوائي، ما حدا بيعرف شو جايه"},
  same:{n:"حرف واحد للكل",d:"نفس الحرف لآخر الجولة، وممنوع تكرار شي انقال"}
};
function rAbjad(){
  const d=G.d;
  if(G.step==="play"){
    if(!d.cat){d.cat=draw("abjad",ABJAD);d.mode=rnd(Object.keys(AMODES));const a=alive(),s0=a.indexOf(P());
      d.ring=a.slice(s0).concat(a.slice(0,s0));d.k=0;d.out=[];d.n=0;
      d.li=d.mode==="down"?ABC.length-1:0;d.let=d.mode==="up"?"ا":d.mode==="down"?"ي":rnd(ABC_EASY)}
    const m=AMODES[d.mode];
    stage.innerHTML=cardHTML("abjad",`الفئة`,esc(d.cat),`<div class="amode"><b>${m.n}</b><span>${m.d}</span></div>
      <details class="aex"><summary>شو يعني بيخسر؟ مثال</summary><p>الفئة «حيوانات» بالترتيب: سامر بحرف ا «أرنب» ✓ · ليلى بحرف ب «بطة» ✓ · عمر بحرف ت سكت 10 ثواني ← <b>علق وطلع</b> · ريم بنفس الحرف ت «تمساح» ✓ · خالد بحرف ث قال «ثعلب»، بس سامر كان قايله قبل ← <b>كرّر وطلع</b>. ومنكمّل لحد ما يضل واحد.</p></details>
      <p class="howto">بيبلّش <b>${esc(d.ring[0])}</b> وبعدين اللي جنبه. كل واحد عنده 10 ثواني يقول شي من الفئة بيبلش بالحرف. علقت أو كرّرت؟ برّا الجولة. والحرف المستحيل (متل ظ) بتقدروا تتخطّوه.</p>`)+
      `<div class="actions one"><button class="btn main" id="ok">ابدأ</button></div>`;
    $("#ok").onclick=()=>go("turn");
  }else if(G.step==="turn"){
    const p=d.ring[d.k%d.ring.length];
    stage.innerHTML=`<section class="duelscr abjturn">
      <div class="dcat"><small>${AMODES[d.mode].n} · ${d.n} جواب</small><b>${esc(d.cat)}</b></div>
      <div class="ring5 abjring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" class="r-bg"/><circle cx="60" cy="60" r="52" class="r-fg" id="rf"/></svg><output class="abjl">${d.let}</output></div>
      <div class="turn"><small>الدور على · <span id="t">10</span></small><b>${esc(p)}</b></div>
      <div class="vs">${d.ring.map(x=>`<span class="${x===p?"on":""}">${esc(x)}</span>`).join("")}${d.out.length?d.out.map(x=>`<span class="gone">${esc(x)}</span>`).join(""):""}</div>
      <div class="actions"><button class="btn" id="fail">علق ✗</button><button class="btn main" id="ok">قال ✓</button></div>
      <button class="linkish" id="skip">الحرف مستحيل؟ تخطّوه</button></section>`;
    const rf=$("#rf"),L=2*Math.PI*52;rf.style.strokeDasharray=L;rf.style.strokeDashoffset=0;
    requestAnimationFrame(()=>{rf.style.transition="stroke-dashoffset 10s linear";rf.style.strokeDashoffset=L});
    const nextLetter=()=>{
      if(d.mode==="up"){d.li++;if(d.li>=ABC.length){d.li=0;toast("لفّة تانية! وممنوع تعيدوا شي انقال")}d.let=ABC[d.li]}
      else if(d.mode==="down"){d.li--;if(d.li<0){d.li=ABC.length-1;toast("لفّة تانية! وممنوع تعيدوا شي انقال")}d.let=ABC[d.li]}
      else if(d.mode==="rand"){let c;do{c=rnd(ABC_EASY)}while(c===d.let);d.let=c}};
    timer(10,l=>{const t=$("#t");if(t)t.textContent=Math.max(0,l);if(l>0&&l<=3)beep(700,.05)},()=>stuck());
    $("#ok").onclick=()=>{stopAll();beep(950,.05);d.n++;d.k++;nextLetter();render()};
    $("#skip").onclick=()=>{stopAll();beep(500,.06);const old=d.let;nextLetter();if(d.mode==="same"){let c;do{c=rnd(ABC_EASY)}while(c===old);d.let=c}toast(`تخطّينا ${old}`);render()};
    $("#fail").onclick=()=>stuck();
    function stuck(){stopAll();beep(150,.4,.25);buzz([200]);
      const i=d.k%d.ring.length;d.out.push(d.ring[i]);d.ring.splice(i,1);d.k=i;
      if(d.ring.length<=1)return go("res");
      stage.innerHTML=`<section class="duelscr"><div class="shake"><p class="boom sm">علق!</p></div><h2>${esc(p)} برّا الجولة</h2><p>باقي ${d.ring.length} · نفس الحرف «${d.let}» للي بعده</p>
        <button class="btn main" id="nx">كمّلوا</button></section>`;
      $("#nx").onclick=()=>render()}
  }else if(G.step==="res"){
    const win=d.ring[0],run=d.out[d.out.length-1],first=d.out[0];
    if(!d.scored){d.scored=true;award(win,3,"آخر واحد ضل بالأبجدية");G.st.abjad[win]++;if(run&&run!==first)award(run,1,"تاني واحد بالأبجدية");if(first&&alive().length>2)award(first,-1,"أول واحد علق");beep(1300,.25)}
    stage.innerHTML=`<section class="duelscr"><div class="badge draw live">${svg("crown")}</div><h2>${esc(win)} ربح الأبجدية!</h2>
      <p>${d.n} جواب · ${esc(d.cat)}</p>
      <ol class="board">${[win,...[...d.out].reverse()].map((x,i)=>`<li><span class="rank">${i+1}</span><span class="nm">${esc(x)}</span><span></span><b>${nfix(i===0?"+3":x===run&&x!==first?"+1":x===first&&alive().length>2?"−1":"0")}</b></li>`).join("")}</ol>
      <button class="btn main" id="nx">حصيلة الجولة</button></section>`;
    $("#nx").onclick=()=>{rotate();endRound()};
  }
}

/* ---- مين أنا؟ الكلمة عالجبين وهو بيسأل «إي ولا لا» ---- */
const WCATS=()=>Object.keys(WHOAMI).concat(["واحد من القاعدين"]);
function rWhoami(){
  const d=G.d,p=P();
  if(G.step==="play"){
    if(!d.cat){d.cat=rnd(WCATS());
      if(d.cat==="واحد من القاعدين"){const o=S.players.filter(x=>x!==p);d.w=rnd(o)}else d.w=draw("whoami:"+d.cat,WHOAMI[d.cat]);d.n=0}
    stage.innerHTML=cardHTML("whoami",`الدور على <b>${esc(p)}</b>`,"خود الموبايل على جبينك",`<p class="howto">لما تكبس «جاهز» بيبلّش عدّ 3 ثواني: حط الموبايل على جبينك والشاشة لبرّا. الفئة: <b>${esc(d.cat)}</b>. اسأل الشلة أسئلة جوابها «إي» أو «لا» بس، وهنن بيكبسوا «+ سؤال» مع كل سؤال.</p>`)+
      `<div class="actions one"><button class="btn main" id="ok">جاهز</button></div>`;
    $("#ok").onclick=()=>go("count");
  }else if(G.step==="count"){
    stage.innerHTML=`<p class="big" id="n">3</p><p class="note">حط الموبايل على جبينك!</p>`;let n=3;beep(600);
    const id=setInterval(()=>{n--;const el=$("#n");if(!el)return;if(n>0){el.textContent=n;beep(600)}else{clearInterval(id);beep(1000,.2);go("show")}},900);
    cleanup=()=>clearInterval(id);
  }else if(G.step==="show"){
    stage.innerHTML=`<section class="forehead"><small>${esc(d.cat)}</small><b>${esc(d.w)}</b>
      <div class="fq"><span>الأسئلة</span><output id="qn">${d.n}</output><span>من 20</span></div>
      <div class="actions three"><button class="btn" id="gu">استسلم</button><button class="btn" id="q">+ سؤال</button><button class="btn main" id="ok">حزرها ✓</button></div></section>`;
    $("#q").onclick=()=>{d.n++;$("#qn").textContent=d.n;beep(850,.04);if(d.n>=20){toast("خلصت الـ20 سؤال!");d.ok=false;go("res")}};
    $("#ok").onclick=()=>{d.ok=true;go("res")};$("#gu").onclick=()=>{d.ok=false;go("res")};
  }else if(G.step==="res"){
    const v=!d.ok?-1:d.n<=5?3:d.n<=12?2:1;
    if(!d.scored){d.scored=true;award(p,v,d.ok?`حزر عالجبين بـ${d.n} سؤال`:"ما حزر الكلمة");if(d.ok){G.st.whoami[p]++;beep(1300,.25)}else beep(150,.4)}
    stage.innerHTML=`<section class="duelscr"><div class="badge draw live">${svg(d.ok?"crown":"whoami")}</div>
      <h2>${d.ok?`${esc(p)} حزرها!`:`ما حزرها!`}</h2><div class="dcat"><small>${esc(d.cat)}</small><b>${esc(d.w)}</b></div>
      <p>${d.ok?`بـ${d.n} سؤال · `:""}${nfix(sgn(v))}</p><button class="btn main" id="nx">حصيلة الجولة</button></section>`;
    $("#nx").onclick=()=>{rotate();endRound()};
  }
}

/* ---- فكّر غير: جاوب غير الكل، واللي متل بعض بيطلعوا ---- */
function normA(x){return String(x).replace(/[ً-ْـ]/g,"").replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/[^\p{L}\p{N}\s]/gu," ").trim().split(/\s+/).map(w=>w.replace(/^(وال|بال|ال)(?=\S\S)/,"")).join(" ")}
function rHerd(){
  const d=G.d;
  if(!d.left){d.left=alive();d.qn=0}
  const ps=d.left;
  if(G.step==="play"){
    d.q=draw("herd",HERD);d.qn++;d.k=0;d.ans=[];d.cl=null;d.scored=false;
    stage.innerHTML=cardHTML("herd",`سؤال ${d.qn} · باقي ${ps.length}`,esc(d.q),`<p class="howto">كل واحد بيكتب أول شي بيخطر بباله بالسر. <b>لازم تفكّر غير الكل!</b> إذا جوابك متل جواب حدا تاني، بتطلعوا تنيناتكم. منكمّل لحد ما يضل اثنين.</p>
      <div class="pchips">${ps.map(x=>`<span>${esc(x)}</span>`).join("")}</div>`)+
      `<div class="actions one"><button class="btn main" id="ok">نبلّش نكتب</button></div>`;
    $("#ok").onclick=()=>go("pass");
  }else if(G.step==="pass"){
    curtain(ps[d.k],"اكتب أول شي بيخطر ببالك. بس انتبه: لازم يكون غير كل الشلة!",`أنا ${esc(ps[d.k])}`,()=>go("write"));
  }else if(G.step==="write"){
    stage.innerHTML=`<section class="private"><span class="sticker">${svg("herd")}فكّر غير الكل</span><p class="q">${esc(d.q)}</p>
      <input class="herdin" id="a" maxlength="30" autocomplete="off" placeholder="جوابك…" aria-label="جوابك">
      <button class="btn dark" id="done">${d.k<ps.length-1?"خبّي ومرّر":"خلصنا كلنا"}</button></section>`;
    const inp=$("#a");inp.focus();
    const done=()=>{const v=inp.value.trim();if(!v){toast("اكتب شي أول");return}
      d.ans.push({p:ps[d.k],a:v});d.k++;go(d.k<ps.length?"pass":"group")};
    $("#done").onclick=done;inp.onkeydown=e=>{if(e.key==="Enter")done()};
  }else if(G.step==="group"){
    if(!d.cl){const m=new Map();d.ans.forEach(x=>{const k=normA(x.a)||x.a;if(!m.has(k))m.set(k,[]);m.get(k).push(x)});d.cl=[...m.values()];d.sel=null}
    stage.innerHTML=`<p class="verdict sm">${esc(d.q)}<small>نفس المعنى بكتابة مختلفة؟ (متل «كبة» و«كبّة نية») اكبس على وحدة وبعدين على التانية لتدمجهم</small></p>
      <div class="herdcl">${d.cl.map((c,i)=>`<button data-i="${i}" aria-pressed="${d.sel===i}"><b>${esc(c[0].a)}</b><span>${c.map(x=>esc(x.p)).join("، ")}</span><i>${c.length}</i></button>`).join("")}</div>
      <div class="actions"><button class="btn" id="rs">رجّع متل ما كان</button><button class="btn main" id="sc">احسب</button></div>`;
    stage.querySelector(".herdcl").onclick=e=>{const b=e.target.closest("button");if(!b)return;const i=+b.dataset.i;
      if(d.sel===null||d.sel===i){d.sel=d.sel===i?null:i}else{const a=Math.min(d.sel,i),z=Math.max(d.sel,i);d.cl[a]=d.cl[a].concat(d.cl[z]);d.cl.splice(z,1);d.sel=null;beep(800,.05)}
      render()};
    $("#rs").onclick=()=>{d.cl=null;render()};
    $("#sc").onclick=()=>go("res");
  }else if(G.step==="res"){
    const uniq=d.cl.filter(c=>c.length===1).map(c=>c[0].p),dup=d.cl.filter(c=>c.length>1).flatMap(c=>c.map(x=>x.p));
    if(!d.scored){d.scored=true;
      uniq.forEach(x=>{award(x,1,"جاوب غير الكل");G.st.herd[x]++});
      d.prev=ps.slice();
      if(uniq.length>=1&&dup.length)d.left=ps.filter(x=>uniq.includes(x)); // اللي متل بعض بيطلعوا
      if(dup.length)beep(200,.3);else beep(1100,.15)}
    const end=d.left.length<=2,same=!dup.length?"كل واحد جاوب غير التاني! كلكم +1 ومنكمّل":!uniq.length?"كلكم جاوبتوا متل بعض! ما حدا بيطلع، منعيد":`${dup.map(esc).join("، ")} ${dup.length>1?"جاوبوا متل بعض وطلعوا":"طلع"}`;
    stage.innerHTML=`<p class="verdict">${end?(d.left.length===2?`${d.left.map(esc).join(" و")} آخر اثنين!`:`${esc(d.left[0])} ضل لحاله!`):"نتيجة السؤال"}<small>${same}</small></p>
      <div class="herdcl done">${d.cl.map(c=>`<div class="${c.length===1?"win":"lost"}"><b>${esc(c[0].a)}</b><span>${c.map(x=>esc(x.p)).join("، ")}</span><i>${c.length===1?nfix("+1"):"✗"}</i></div>`).join("")}</div>
      <div class="actions one"><button class="btn main" id="nx">${end?"حصيلة الجولة":`سؤال جديد للباقيين (${d.left.length})`}</button></div>`;
    $("#nx").onclick=()=>{
      if(!end&&d.qn>=8){d.left=d.left.slice(0,2)} // حد أعلى للأسئلة
      if(end||d.qn>=8){if(!d.bonus){d.bonus=true;d.left.forEach(x=>award(x,1,"ضل للآخر بفكّر غير"))}return endRound()}
      go("play")};
  }
}

/* ---- المزاد: راهن على قديش بتقدر تسمّي، وسمّيهم بـ30 ثانية ---- */
function rAuction(){
  const d=G.d;
  if(G.step==="play"){
    d.cat=d.cat||draw("auction",BOMB);d.bid=d.bid||5;
    stage.innerHTML=cardHTML("auction",`الفئة`,esc(d.cat),`<p class="howto"><b>${esc(P())}</b> بيفتح المزاد: «بقدر سمّي 4». اللي بعده يا بيرفع («أنا 6») يا بيقول <b>«سمّيهم!»</b>. لما حدا يقول «سمّيهم!»، آخر واحد رفع لازم يسمّي العدد اللي حكاه بـ30 ثانية.</p>`)+
      `<div class="actions one"><button class="btn main" id="ok">حدا قال «سمّيهم!»</button></div>`;
    $("#ok").onclick=()=>go("win");
  }else if(G.step==="win"){
    namePicker("مين ربح المزاد؟","آخر واحد رفع",alive(),false,p=>{d.who=p;go("bid")});
  }else if(G.step==="bid"){
    stage.innerHTML=`<section class="duelscr"><div class="badge draw live">${svg("auction")}</div>
      <h2>${esc(d.who)} راهن على…</h2>
      <div class="stepper"><button class="btn" id="mn" aria-label="أقل">−</button><output id="bv">${d.bid}</output><button class="btn" id="pl" aria-label="أكتر">+</button></div>
      <p class="hint">${esc(d.cat)}</p>
      <button class="btn main" id="go">يلا، 30 ثانية!</button></section>`;
    const upd=()=>{$("#bv").textContent=d.bid};
    $("#mn").onclick=()=>{d.bid=Math.max(2,d.bid-1);upd()};$("#pl").onclick=()=>{d.bid=Math.min(30,d.bid+1);upd()};
    $("#go").onclick=()=>{d.n=0;go("run")};
  }else if(G.step==="run"){
    stage.innerHTML=`<section class="duelscr">
      <div class="dcat"><small>${esc(d.who)} بيسمّي</small><b>${esc(d.cat)}</b></div>
      <div class="ring5"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" class="r-bg"/><circle cx="60" cy="60" r="52" class="r-fg" id="rf"/></svg><output id="t">30</output></div>
      <p class="aucnum"><b id="cn">0</b> من ${d.bid}</p>
      <div class="actions"><button class="btn" id="gu">استسلم</button><button class="btn main big2" id="hit">✓ صح</button></div></section>`;
    const rf=$("#rf"),L=2*Math.PI*52;rf.style.strokeDasharray=L;rf.style.strokeDashoffset=0;
    requestAnimationFrame(()=>{rf.style.transition="stroke-dashoffset 30s linear";rf.style.strokeDashoffset=L});
    const fin=ok=>{stopAll();d.ok=ok;go("res")};
    timer(30,l=>{const t=$("#t");if(t)t.textContent=Math.max(0,l);if(l>0&&l<=5)beep(700,.05)},()=>fin(false));
    $("#hit").onclick=()=>{d.n++;$("#cn").textContent=d.n;beep(950,.05);if(d.n>=d.bid){beep(1300,.2);fin(true)}};
    $("#gu").onclick=()=>fin(false);
  }else if(G.step==="res"){
    if(!d.scored){d.scored=true;
      if(d.ok){const v=d.bid>=10?4:3;award(d.who,v,d.bid>=10?"مزاد جريء":"ربح المزاد");G.st.auction[d.who]++;buzz([60,40,60])}
      else{award(d.who,-2,"خسر المزاد");alive().forEach(x=>{if(x!==d.who)award(x,1,"المزاد طار")});buzz([300])}}
    stage.innerHTML=`<section class="duelscr">${d.ok?`<div class="badge draw live">${svg("crown")}</div><h2>${esc(d.who)} عملها!</h2><p>${nfix(`سمّى ${d.bid} بالوقت · ${d.bid>=10?"+4":"+3"}`)}</p>`
      :`<div class="shake"><p class="boom sm">طار!</p></div><h2>${esc(d.who)} سمّى ${d.n} من ${d.bid}</h2><p>${nfix("هو −2، وكل الباقيين +1")}</p>`}
      <button class="btn main" id="nx">حصيلة الجولة</button></section>`;
    $("#nx").onclick=()=>{rotate();endRound()};
  }
}

/* ---- تحدّي: المتحدّي بيختار الضحية والتحدي، والنجوم بتكبر مع السهرة ---- */
const DCAT={act:["🎭","تمثيل"],sing:["🎤","غناء"],phone:["📱","موبايل"],body:["💪","حركة"],mimic:["🪞","تقليد"],talk:["🗣️","كلام"],skill:["🎯","مهارة"]};
function dareTiers(){return G.r<3?[1,1,2]:G.r<7?[1,2,3]:[2,3,3]} // التحديات بتصعب مع تقدّم السهرة
function rDare(){
  const d=G.d,ch=P();
  if(G.step==="play"){
    namePicker(`${esc(ch)}، مين بدك تتحدّى؟`,"اختار الضحية. إذا رفض التحدي، النجوم إلك!",alive().filter(x=>x!==ch),false,t=>{d.t=t;go("pick")});
  }else if(G.step==="pick"){
    if(!d.opts){const src=DARES.concat(S.spicy&&typeof SPICY!=="undefined"?SPICY.dare.map(x=>[3,"talk",x]):[]);const used=new Set();
      d.opts=dareTiers().map(st=>{const pool2=src.filter(x=>x[0]===st&&!used.has(x[2]));const v=pickF("dare"+st,pool2.map(x=>x[2]));used.add(v);return src.find(x=>x[2]===v)})}
    const tf=(x)=>esc(x[2].replace(/\{([^|}]*)\|([^}]*)\}/g,(_,m)=>m));
    stage.innerHTML=`<p class="verdict sm">${esc(ch)} بيتحدّى ${esc(d.t)}<small>اختار تحدي. صعب كفاية ليرفضه… بس إذا نفّذه، النجوم إله</small></p>
      <div class="dpick">${d.opts.map((x,i)=>`<button data-i="${i}"><span class="dst">${"★".repeat(x[0])}<i>${"★".repeat(3-x[0])}</i></span><span class="dcat2">${DCAT[x[1]][0]} ${DCAT[x[1]][1]}</span><b>${tf(x)}</b></button>`).join("")}</div>
      <p class="note">${G.r<3?"أول السهرة: تحديات خفيفة":G.r<7?"نص السهرة: صار في ★★★":"آخر السهرة: بس الصعب"}</p>`;
    stage.querySelector(".dpick").onclick=e=>{const b=e.target.closest("button");if(!b)return;d.x=d.opts[+b.dataset.i];beep(700,.06);go("face")};
  }else if(G.step==="face"){
    const x=d.x,st=x[0];
    stage.innerHTML=cardHTML("dare",`${esc(ch)} بيتحدّى <b>${esc(d.t)}</b> · <span class="dst sm">${"★".repeat(st)}</span>`,esc(x[2].replace(/\{([^|}]*)\|([^}]*)\}/g,(_,m)=>m)),`<p class="howto">${DCAT[x[1]][0]} ${DCAT[x[1]][1]} · نفّذت؟ ${nfix(`+${st}`)}. ما كمّلت؟ ${esc(ch)} ${nfix("+1")}. رفضت؟ ${esc(ch)} ${nfix(`+${st}`)} وانت ${nfix("−1")}.</p>`)+
      `<div class="actions"><button class="btn" id="no">برفض 🐔</button><button class="btn main" id="yes">بنفّذ!</button></div>`;
    $("#no").onclick=()=>{award(ch,st,"رفضوا تحدّيه");award(d.t,-1,"رفض التحدي");buzz([200]);go("res")};
    $("#yes").onclick=()=>go("judge");
  }else if(G.step==="judge"){
    const st=d.x[0];
    stage.innerHTML=`<p class="verdict">${esc(d.t)} عم ينفّذ…<small>عملها للآخر ولا وقف بالنص؟</small></p>
      <div class="actions"><button class="btn" data-v="0">ما كمّلها<b>${esc(ch)} +1</b></button><button class="btn main" data-v="1">عملها ✓<b>${nfix("+"+st)}</b></button></div>`;
    stage.querySelector(".actions").onclick=e=>{const b=e.target.closest("button");if(!b)return;const v=+b.dataset.v;
      if(v===0)award(ch,1,"التحدي ما كمل");else{award(d.t,st,"نفّذ التحدي");if(st===3)G.st.legend[d.t]++}
      go("res")};
  }else if(G.step==="res"){rotate();endRound()}
}

/* ---------------- recap ---------------- */
function recap(){
  setG(game());
  const t=tw(),byP={};G.log.forEach(e=>{(byP[e.p]=byP[e.p]||{v:0,why:[]});byP[e.p].v+=e.v;byP[e.p].why.push(e.why)});
  const rows=Object.entries(byP).sort((a,b)=>b[1].v-a[1].v);
  const now=rankMap();
  const thief=t.thief&&!G.d.thiefDone?G.d.thief:null;
  const curseOwners=G.mode==="elim"?ghosts().filter(p=>G.curse[p]):[];
  const nxt=nextLabel();
  stage.innerHTML=`<section class="recap">
    <div class="rc-head"><h2>حصيلة الجولة ${G.r+1}</h2>${t.golden?`<span class="twc gold">${svg("coin")}ذهبية ×2</span>`:""}</div>
    ${rows.length?`<ul class="deltas">${rows.map(([p,x],i)=>`<li style="--d:${i*.07}s">${avFace(p,CC[S.players.indexOf(p)%7])}
      <span class="who"><b>${esc(p)}${G.streak[p]===2?`<i class="fire" title="سلسلة">${svg("hot")}</i>`:""}</b><small>${nfix(x.why.map(esc).join(" · "))}</small></span>
      <b class="dv ${x.v>0?"up":x.v<0?"dn":""}"><bdi dir="ltr">${sgn(x.v)}</bdi></b></li>`).join("")}</ul>`:`<p class="note">ما حدا ربح ولا خسر بهالجولة.</p>`}
    ${thief?`<div class="twbox thief"><span class="ico">${svg("bag")}</span><div><b>${esc(thief)} هو الحرامي!</b><small>بيسرق نقطتين من مين بدو.</small></div><button class="btn main" id="steal">اسرق</button></div>`:""}
    ${curseOwners.length?`<div class="twbox ghostb"><span class="ico">${svg("ghost")}</span><div><b>لعنة الأشباح</b><small>${curseOwners.map(esc).join("، ")} ${curseOwners.length>1?"عندهم":"عنده"} لعنة: نقطتين من أي لاعب.</small></div><button class="btn" id="curse">العن حدا</button></div>`:""}
    ${G.mode==="elim"&&alive().length>2&&G.every&&!isCheckpoint()&&(G.every-(G.since||0))===1?(()=>{const lo=[...alive()].sort((x,y)=>G.pts[x]-G.pts[y]).slice(0,2);return `<div class="twbox warnb"><span class="ico">${svg("door")}</span><div><b>⚠️ الجولة الجاية آخر وحدة قبل التصويت!</b><small>هلّق بالخطر: ${lo.map(esc).join(" و")}. لسّا في فرصة تطلعوا منها.</small></div></div>`})():""}
    <span class="label">الترتيب</span>${boardHTML(now)}
    <div class="actions one"><button class="btn main" id="cont">${nxt}</button></div></section>`;
  if(thief)$("#steal").onclick=()=>namePicker(`${esc(thief)} بيسرق من…`,"اختار الضحية",alive().filter(x=>x!==thief),false,v=>{
    G.pts[v]-=2;G.pts[thief]+=2;G.log.push({p:thief,v:2,why:"سرقة"},{p:v,v:-2,why:"انسرق"});G.st.steals[thief]++;G.d.thiefDone=true;buzz(80);render()});
  if(curseOwners.length)$("#curse").onclick=()=>{
    const pickT=g=>namePicker(`لعنة ${esc(g)}`,"مين الضحية؟",alive(),false,v=>{G.pts[v]-=2;G.curse[g]=false;G.log.push({p:v,v:-2,why:`لعنة ${g}`});buzz([60,40,60]);render()});
    if(curseOwners.length===1)pickT(curseOwners[0]);else namePicker("مين الشبح اللي بدو يلعن؟","",curseOwners,false,pickT);
  };
  $("#cont").onclick=afterRecap;
}
function timeLeft(){return Math.max(0,(G.paused||Date.now())>=G.nextAt?0:G.nextAt-(G.paused||Date.now()))}
function isCheckpoint(){return G.mode==="elim"&&alive().length>2&&(G.every?(G.since||0)>=G.every:(!G.paused&&timeLeft()<=0))}
function nextLabel(){
  if(G.mode==="elim")return alive().length<=2?"على النهائي!":isCheckpoint()?"منطقة الخطر":"الجولة الجاية";
  return G.r+1>=G.total?"مين أخذ التاج؟":"الجولة الجاية";
}
function afterRecap(){
  if(G.mode==="elim"){
    if(alive().length<=2)return startFinal();
    if(isCheckpoint()){G.immune=[];G.dz=null;G.phase="danger";G.d={};return render()}
    return nextRound();
  }
  if(G.r+1>=G.total){
    const r=alive().sort((a,b)=>G.pts[b]-G.pts[a]);const top=r.filter(p=>G.pts[p]===G.pts[r[0]]);
    if(top.length>1){G.duelCfg={players:top,title:"مبارزة التاج",sub:`${top.map(esc).join(" و")} متعادلين على المركز الأول`,onLose:l=>{
      const rest=G.duelCfg.players.filter(x=>x!==l);if(rest.length>1){G.duelCfg.players=rest;G.duelCfg.st=null;G.phase="duel";render()}else{G.crown=rest[0];finish()}}};
      G.phase="duel";return render()}
    G.crown=r[0];return finish();
  }
  nextRound();
}
function boardHTML(now){
  now=now||rankMap();
  const a=alive().sort((x,y)=>G.pts[y]-G.pts[x]);
  const dz=G.mode==="elim"&&a.length>2?a.slice(-2):[];
  const rows=a.map(p=>{const was=G.prevRank[p],is=now[p],mv=was&&is?was-is:0;
    return `<li class="${G.shield[p]?"sh":""}${dz.includes(p)?" dzrow":""}"><span class="rank">${is}</span><span class="nm">${esc(p)}${G.shield[p]?`<i class="mini" title="عنده درع">${svg("shield")}</i>`:""}</span>${mv?`<span class="mv ${mv>0?"up":"dn"}">${mv>0?"▲":"▼"}${Math.abs(mv)}</span>`:"<span></span>"}<b>${num(G.pts[p])}</b></li>`});
  const gh=[...G.out].reverse().map(o=>`<li class="gh"><span class="rank"><i class="mini">${svg("ghost")}</i></span><span class="nm">${esc(o.p)}<small>طلع بالجولة ${o.round}</small></span><span></span><b>${num(o.pts)}</b></li>`);
  return `<ol class="board">${rows.join("")}${gh.join("")}</ol>`;
}

/* ---------------- elimination ---------------- */
function lowest(){
  const a=alive().filter(p=>!G.immune.includes(p));const mn=Math.min(...a.map(p=>G.pts[p]));
  return a.filter(p=>G.pts[p]===mn);
}
function danger(){
  setG("var(--bomb)");
    const z=G.dz||(G.dz={step:"intro"});
  if(!z.cands){ // أقل 3 بالنقاط (أو 2 إذا باقي 4 أو أقل)، والمتعادلين على الحد بيدخلوا كمان
    // آخر اثنين بالنقاط. إذا في تعادل على المركز قبل الأخير، القرعة بتختار مين بيدخل
    const a=shuffle(alive()).sort((x,y)=>G.pts[x]-G.pts[y]);z.cands=a.slice(0,2);
    z.lot=a.length>2&&G.pts[a[1]]===G.pts[a[2]];
    z.voters=alive().filter(p=>!z.cands.includes(p)).concat(ghosts());z.votes={};z.k=0;z.pi=0}
  const C=z.cands,card=(p,i,extra="")=>`<div class="dz" style="--d:${i*.12}s">${avFace(p,CC[S.players.indexOf(p)%7])}<b>${esc(p)}</b><span>${num(G.pts[p])} نقطة${extra}</span></div>`;
  if(G.immune.length&&z.order){ // حدا استعمل الدرع: اللي بعده بالأصوات
    const nx=z.order.find(p=>!G.immune.includes(p));
    if(!nx)return eliminate(G.immune[G.immune.length-1]);
    stage.innerHTML=`<section class="danger"><span class="dz-tag">${svg("shield")}الدرع غيّر كل شي</span>
      <h2>${G.immune.map(esc).join(" و")} نجا بالدرع</h2><p>اللي بعده بالأصوات هو <b>${esc(nx)}</b>.</p>
      <button class="btn main" id="nx">كمّل</button></section>`;
    $("#nx").onclick=()=>shieldCheck(nx);return;
  }
  if(z.step==="intro"){
    beep(220,.25);setTimeout(()=>beep(180,.4),300);buzz([200,100,200]);
    stage.innerHTML=`<section class="danger"><span class="dz-tag">${svg("door")}🗳️ خلصت ${G.every||""} جولات · منطقة الخطر</span>
      <h2>آخر اثنين بالنقاط</h2>
      <p>كل واحد عنده 20 ثانية <b>خطاب بقاء</b>. بعدين الباقيين والأشباح بيصوّتوا بالسر مين بيطلع.${z.lot?" <b>(في تعادل بالنقاط، والقرعة دخّلت واحد منهم)</b>":""}</p>
      <div class="dz-cards">${C.map((p,i)=>card(p,i)).join("")}</div>
      <button class="btn main" id="go">نبلّش الخطابات</button></section>`;
    $("#go").onclick=()=>{z.step="plea";z.pi=0;render()};
  }else if(z.step==="plea"){
    const p=C[z.pi];
    stage.innerHTML=`<section class="danger"><span class="dz-tag">${svg("talk")}خطاب البقاء ${z.pi+1} من ${C.length}</span>
      <h2>${esc(p)}، ليش لازم تضل؟</h2><p>ذكّرهم بإنجازاتك، اعترف بأخطائك، أو هدّد بالانتقام كشبح 👻</p>
      <p class="big" id="t">20</p>
      <button class="btn main" id="nx">${z.pi<C.length-1?"الخطاب الجاي":"يلا نصوّت"}</button></section>`;
    timer(20,l=>{const t=$("#t");if(t)t.textContent=l>0?l:"خلص!"},()=>beep(1000,.2));
    $("#nx").onclick=()=>{stopAll();z.pi++;if(z.pi>=C.length){z.step="vpass";z.k=0}render()};
  }else if(z.step==="vpass"){
    const v=z.voters[z.k];
    curtain(v,"صوّت بالسر مين بدك نودّع. ما حدا بيعرف شو صوّتت.",`أنا ${esc(v)}`,()=>{z.step="vote";render()});
  }else if(z.step==="vote"){
    const v=z.voters[z.k],opts=C.filter(p=>p!==v);
    namePicker("مين بدك نودّع؟",`${esc(v)}، صوتك سري`,opts,false,p=>{
      z.votes[v]=p;z.k++;beep(900,.04);z.step=z.k<z.voters.length?"vpass":"reveal";render()});
  }else if(z.step==="reveal"){
    const cnt={};C.forEach(p=>cnt[p]=0);Object.values(z.votes).forEach(p=>cnt[p]++);
    // الترتيب: الأكثر أصوات، وبالتعادل الأقل نقاط
    z.order=[...C].sort((a,b)=>cnt[b]-cnt[a]||G.pts[a]-G.pts[b]);
    const mx=cnt[z.order[0]],tied=z.order.filter(p=>cnt[p]===mx&&G.pts[p]===G.pts[z.order[0]]);
    stage.innerHTML=`<section class="danger"><span class="dz-tag">${svg("door")}نتيجة التصويت</span>
      <ol class="bars">${z.order.map((p,i)=>`<li class="${i===0?"top":""}"><span class="bn">${esc(p)}</span><span class="bt"><i style="--w:${mx?cnt[p]/mx*100:0}%;--d:${i*.15}s"></i></span><b>${cnt[p]}</b></li>`).join("")}</ol>
      <p class="hint">${tied.length>1?"تعادل بالأصوات وبالنقاط! مبارزة بتحسم.":cnt[z.order[1]]===mx?"تعادل بالأصوات، والأقل نقاط هو اللي بيطلع.":"ما حدا بيعرف مين صوّت لمين."}</p>
      <button class="btn main" id="nx">${tied.length>1?"عالمبارزة":`ودّعوا ${esc(z.order[0])}`}</button></section>`;
    beep(220,.3);
    $("#nx").onclick=()=>{
      if(tied.length>1){G.duelCfg={players:tied,title:"مبارزة التوديع",sub:`${tied.map(esc).join(" و")} متعادلين بالأصوات والنقاط. اللي بيعلق بيطلع.`,onLose:l=>shieldCheck(l)};G.phase="duel";return render()}
      shieldCheck(z.order[0])};
  }
}
function dangerPoints(){
  const a=alive().filter(p=>!G.immune.includes(p)).sort((x,y)=>G.pts[x]-G.pts[y]).slice(0,3);
  stage.innerHTML=`<section class="danger">
    <span class="dz-tag">${svg("door")}منطقة الخطر</span>
    <h2>${G.immune.length?"الدرع غيّر كل شي…":"واحد رح يطلع هلق"}</h2>
    <p>${G.immune.length?`${G.immune.map(esc).join(" و")} نجا بالدرع. مين اللي بعده؟`:"الأقل نقاط بيصير شبح. إذا في تعادل، مبارزة."}</p>
    <div class="dz-cards">${a.map((p,i)=>`<div class="dz" style="--d:${i*.12}s">${avFace(p,CC[S.players.indexOf(p)%7])}<b>${esc(p)}</b><span>${num(G.pts[p])} نقطة</span></div>`).join("")}</div>
    <button class="btn main" id="rev">اكشف</button></section>`;
  $("#rev").onclick=()=>{
    beep(220,.3);const lo=lowest();
    if(lo.length>1){G.duelCfg={players:lo,title:"مبارزة الإقصاء",sub:`${lo.map(esc).join(" و")} متعادلين بالأقل. اللي بيعلق بيطلع.`,onLose:l=>shieldCheck(l)};G.phase="duel";return render()}
    shieldCheck(lo[0]);
  };
}
function shieldCheck(p){
  if(G.shield[p]){
    setG("var(--spy)");
    stage.innerHTML=`<section class="danger shieldq"><div class="badge draw live">${svg("shield")}</div>
      <h2>${esc(p)}… عندك درع!</h2><p>الشلة اختارتك للتوديع. إذا استعملت الدرع بتنجو، وبيطلع اللي بعدك. الدرع بينستعمل مرة وحدة بس.</p>
      <div class="actions"><button class="btn" id="no">خليه، بطلع بشرف</button><button class="btn main" id="yes">استعمل الدرع</button></div></section>`;
    $("#yes").onclick=()=>{G.shield[p]=false;G.immune.push(p);buzz(120);
      if(alive().filter(x=>!G.immune.includes(x)).length<1)return eliminate(p);
      G.phase="danger";render()};
    $("#no").onclick=()=>{G.shield[p]=false;eliminate(p)};
    return;
  }
  eliminate(p);
}
function eliminate(p){
  G.nextAt=Date.now()+G.mins*60000;G.paused=0;G.warned=false;G.since=0;
  G.alive.delete(p);G.out.push({p,round:G.r+1,pts:G.pts[p]});G.curse[p]=G.twists;G.lastOut=p;
  if(G.turn>=alive().length)G.turn=0;
  G.phase="out";render();
}
function outScreen(){
  setG("var(--lie)");beep(160,.5,.25);buzz([300]);
  const p=G.lastOut;
  stage.innerHTML=`<section class="outscr"><div class="ghostbig live">${svg("ghost")}</div>
    <h2>${esc(p)} طلع!</h2>
    <p>صار شبح. بيضل معنا: بيأشّر، بيحزر، بيحكم.${G.curse[p]?" وعنده لعنة وحدة يستعملها بأي حصيلة جولة.":""}</p>
    <span class="left">باقي ${alive().length} باللعبة</span>
    <button class="btn main" id="nx">${alive().length<=2?"على النهائي!":"كمّلوا"}</button></section>`;
  $("#nx").onclick=()=>alive().length<=2?startFinal():nextRound();
}

/* ---------------- duel ---------------- */
function duel(){
  setG("var(--bomb)");
  const c=G.duelCfg;if(!c.st)c.st={cat:c.cat||draw("bomb",BOMB),i:0,n:0,started:false};
  const st=c.st,cur=c.players[st.i];
  if(!st.started){
    stage.innerHTML=`<section class="duelscr"><div class="badge draw live">${svg("swords")}</div>
      <h2>${c.title}</h2><p>${c.sub}</p>
      <div class="dcat"><small>الفئة</small><b>${esc(st.cat)}</b></div>
      <p class="hint">كل واحد بدوره عنده 5 ثواني يقول كلمة من الفئة. اللي بيعلق أو بيكرر كلمة انقالت بيخسر. الشلة بتحكم.</p>
      <div class="vs">${c.players.map(p=>`<span>${esc(p)}</span>`).join(`<i>×</i>`)}</div>
      <button class="btn main" id="go">ابدأ المبارزة</button></section>`;
    $("#go").onclick=()=>{st.started=true;render()};return;
  }
  stage.innerHTML=`<section class="duelscr live-duel">
    <div class="dcat"><small>الفئة</small><b>${esc(st.cat)}</b></div>
    <div class="ring5"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" class="r-bg"/><circle cx="60" cy="60" r="52" class="r-fg" id="rf"/></svg><output id="t">5</output></div>
    <div class="turn"><small>الدور على</small><b>${esc(cur)}</b></div>
    <div class="vs">${c.players.map((p,i)=>`<span class="${i===st.i?"on":""}">${esc(p)}</span>`).join(`<i>×</i>`)}</div>
    <p class="hint">${st.n} كلمة انقالت</p>
    <div class="actions"><button class="btn" id="fail">علق ✗</button><button class="btn main" id="ok">قال ✓</button></div></section>`;
  const rf=$("#rf"),L=2*Math.PI*52;rf.style.strokeDasharray=L;rf.style.strokeDashoffset=0;
  requestAnimationFrame(()=>{rf.style.transition="stroke-dashoffset 5s linear";rf.style.strokeDashoffset=L});
  timer(5,l=>{const t=$("#t");if(t)t.textContent=Math.max(0,l);if(l>0&&l<=3)beep(700,.05)},()=>lose(cur));
  $("#ok").onclick=()=>{st.n++;st.i=(st.i+1)%c.players.length;beep(950,.05);render()};
  $("#fail").onclick=()=>lose(cur);
  function lose(p){stopAll();beep(150,.4,.25);buzz([200]);
    stage.innerHTML=`<section class="duelscr"><div class="shake"><p class="boom sm">علق!</p></div><h2>${esc(p)} خسر المبارزة</h2>
      <button class="btn main" id="nx">كمّلوا</button></section>`;
    $("#nx").onclick=()=>{const cb=c.onLose;cb(p)};
  }
}

/* ---------------- final ---------------- */
function startFinal(){
  const [a,b]=alive();const lead=G.pts[a]===G.pts[b]?rnd([a,b]):(G.pts[a]>G.pts[b]?a:b);
  G.fin={players:[a,b],stars:{[a]:0,[b]:0},lead,n:0};G.phase="final";G.fin.step="intro";render();
}
function finalScreen(){
  setG("var(--who)");const f=G.fin,[a,b]=f.players;
  const stars=p=>`<span class="stars">${[0,1].map(i=>`<i class="${i<f.stars[p]?"on":""}">${svg("crownsm")}</i>`).join("")}</span>`;
  const head=`<div class="finvs"><div><b>${esc(a)}</b>${stars(a)}<small>${num(G.pts[a])} نقطة</small></div><i>×</i><div><b>${esc(b)}</b>${stars(b)}<small>${num(G.pts[b])} نقطة</small></div></div>`;
  if(f.step==="intro"){
    stage.innerHTML=`<section class="finalscr"><div class="badge draw live">${svg("crown")}</div><h2>النهائي!</h2>${head}
      <p>أحسن من 3 مبارزات: أول واحد بيربح مبارزتين بياخد التاج. <b>${esc(f.lead)}</b> نقاطه أكثر، فهو بيختار الفئة كل مرة.</p>
      ${ghosts().length?`<p class="hint">لجنة الأشباح (${ghosts().map(esc).join("، ")}) بتحكم إذا الكلمة صح.</p>`:""}
      <button class="btn main" id="nx">يلا</button></section>`;
    $("#nx").onclick=()=>{f.step="pick";render()};
  }else if(f.step==="pick"){
    if(!f.opts)f.opts=[draw("bomb",BOMB),draw("bomb",BOMB),draw("bomb",BOMB)];
    stage.innerHTML=`<section class="finalscr">${head}<h2 class="sm">المبارزة ${f.n+1}</h2><p><b>${esc(f.lead)}</b>، اختار الفئة:</p>
      <div class="catpick">${f.opts.map((o,i)=>`<button class="btn" data-i="${i}">${esc(o)}</button>`).join("")}</div></section>`;
    stage.querySelector(".catpick").onclick=e=>{const btn=e.target.closest("button");if(!btn)return;
      const cat=f.opts[+btn.dataset.i];f.opts=null;
      const first=f.n%2===0?(f.lead===a?b:a):f.lead;
      G.duelCfg={players:first===a?[a,b]:[b,a],cat,title:`المبارزة ${f.n+1}`,sub:"اللي بيعلق بيعطي نجمة للتاني",onLose:l=>{
        const w=l===a?b:a;f.stars[w]++;f.n++;
        if(f.stars[w]>=2){G.crown=w;G.runner=l;return finish()}
        f.step="pick";G.phase="final";render()}};
      G.phase="duel";render()};
  }
}

/* ---------------- scores & end ---------------- */
$("#scoresBtn").onclick=()=>{if(G)sheet("النقاط",boardHTML())};
$("#endBtn").onclick=()=>{if(!G)return;
  const sh=sheet("إنهاء السهرة؟",`<p class="note" style="text-align:start">بتنتهي السهرة هلق وبتطلع النتيجة حسب النقاط.</p><div class="actions"><button class="btn" id="cn">لا، كمّلوا</button><button class="btn main" id="ys">أنهوا</button></div>`);
  sh.querySelector("#cn").onclick=()=>sh.remove();sh.querySelector("#ys").onclick=()=>{sh.remove();finish()}};
function topOf(obj){const e=Object.entries(obj).sort((a,b)=>b[1]-a[1]);return e.length&&e[0][1]>0?e[0]:null}
function finalRanking(){
  const a=alive().sort((x,y)=>G.pts[y]-G.pts[x]);
  if(G.crown){const i=a.indexOf(G.crown);if(i>0){a.splice(i,1);a.unshift(G.crown)}}
  return a.map(p=>({p,pts:G.pts[p]})).concat([...G.out].reverse().map(o=>({p:o.p,pts:o.pts,out:o.round})));
}
function finish(){
  stopAll();document.body.classList.remove("onair");$("#tools").hidden=true;$("#homeBtn").hidden=false;$("#roundBar").hidden=true;setG("var(--who)");setTimeout(confetti,700);
  const r=finalRanking(),pod=[r[1],r[0],r[2]];
  if(!G.totSaved){G.totSaved=true;const t=totals();r.forEach((x,i)=>{const o=t[x.p]||{pts:0,nights:0,crowns:0};o.pts+=x.pts;o.nights++;if(i===0)o.crowns++;t[x.p]=o});saveTotals(t)}
  const T0=totals();
  const aw=[
    [topOf(G.st.who),"who","نجم «مين فينا»",n=>`${n} مرة اختاروه`],
    [topOf(G.st.bombs),"bomb","ضحية القنبلة",n=>`انفجرت بإيده ${n} مرة`],
    [topOf(G.st.read),"eye","بيقرا الشلة",n=>`أشّر متل الأغلبية ${n} مرة`],
    [topOf(G.st.herd),"herd","العقل المختلف",n=>`جاوب غير الكل ${n} مرة`],
    [topOf(G.st.auction),"auction","ملك المزاد",n=>`ربح ${n} مزاد`],
    [topOf(G.st.abjad),"abjad","حافظ القاموس",n=>`ربح الأبجدية ${n} مرة`],
    [topOf(G.st.whoami),"whoami","المحقّق",n=>`حزر ${n} مرة عالجبين`],
    [topOf(G.st.detect),"lie","أشطر محقّق",n=>`كشف ${n} مرة`],
    [topOf(G.st.spyWins),"spy","الجاسوس الماكر",n=>`نجا ${n} مرة`],
    [topOf(G.st.seat),"hot","أجرأ واحد عالكرسي",n=>n>=7?"وصل للمستحيل!":`وصل للدرجة ${n}`],
    [topOf(G.st.legend),"dare","ملك التحديات",n=>`نفّذ ${n} تحدي ★★★`],
    [topOf(G.st.fires),"hot","ولّعها",n=>`${n} سلسلة نار`],
    [topOf(G.st.steals),"bag","الحرامي الظريف",n=>`سرق ${n} مرة`]
  ].filter(a=>a[0]);
  stage.innerHTML=`<section class="stage">
    <p class="verdict">${r[0]?`${esc(r[0].p)} أخذ التاج!`:"خلصت السهرة!"}<small>${roundsTxt(G.r+1)} مع ${S.players.length} لاعبين · ${MODES[G.mode].n}</small></p>
    <div class="podium">${pod.map((x,i)=>x?`<div class="${["p2","p1","p3"][i]}">${i===1?`<span class="crown draw live">${svg("crown")}</span>`:""}<span>${["الثاني","البطل","الثالث"][i]}</span><strong>${esc(x.p)}</strong><b>${num(x.pts)}</b></div>`:"<div style='visibility:hidden'></div>").join("")}</div>
    ${aw.length?`<span class="label">ألقاب الليلة</span><div class="awards">${aw.map(([[p,n],k,t,f])=>`<div class="award" style="--ac:${GAMES[k]?GAMES[k].c:"var(--who)"}"><span class="ico">${svg(k)}</span><small>${t}</small><strong>${esc(p)}</strong><small>${f(n)}</small></div>`).join("")}</div>`:""}
    <span class="label">الترتيب الكامل</span>
    <ol class="board">${r.map((x,i)=>`<li class="${x.out?"gh":""}"><span class="rank">${i+1}</span><span class="nm">${esc(x.p)}${x.out?`<small>طلع بالجولة ${x.out}</small>`:""}<small class="totgain">رصيده بالشلة: ${T0[x.p]?T0[x.p].pts:x.pts}</small></span><span></span><b>${num(x.pts)}</b></li>`).join("")}</ol>
    <span class="label">رصيد الشلة</span>${totalsHTML(S.players,12)}
    <button class="go" id="again">سهرة جديدة بنفس الشلة</button></section>`;
  $("#again").onclick=renderSetup;window.scrollTo({top:0});
}

function confetti(){
  if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const cv=document.createElement("canvas");cv.id="confetti";document.body.appendChild(cv);
  const ctx=cv.getContext("2d"),dpr=Math.min(2,window.devicePixelRatio||1);
  const W=cv.width=innerWidth*dpr,H=cv.height=innerHeight*dpr;cv.style.width=innerWidth+"px";cv.style.height=innerHeight+"px";
  const cs=getComputedStyle(document.documentElement),cols=["--coral","--saffron","--mint","--lie","--spy"].map(v=>cs.getPropertyValue(v).trim()||"#999");
  const ps=Array.from({length:150},()=>({x:W/2+(Math.random()-.5)*W*.3,y:H*.35,vx:(Math.random()-.5)*14*dpr,vy:(-Math.random()*14-6)*dpr,r:(4+Math.random()*5)*dpr,a:Math.random()*6,va:(Math.random()-.5)*.3,c:cols[Math.floor(Math.random()*cols.length)],s:Math.random()<.4}));
  let t=0;(function f(){t++;ctx.clearRect(0,0,W,H);
    ps.forEach(p=>{p.vy+=.35*dpr;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.a+=p.va;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.a);ctx.globalAlpha=Math.max(0,1-t/170);ctx.fillStyle=p.c;
      if(p.s)ctx.fillRect(-p.r,-p.r/2,p.r*2,p.r);else{ctx.beginPath();ctx.arc(0,0,p.r*.75,0,7);ctx.fill()}ctx.restore()});
    if(t<170)requestAnimationFrame(f);else cv.remove()})();
}
renderSetup();

"use strict";
const $=id=>document.getElementById(id);
const store={get(k,d){try{const v=JSON.parse(localStorage.getItem("sunhemp-bd-"+k));return v??d;}catch{return d;}},set(k,v){localStorage.setItem("sunhemp-bd-"+k,JSON.stringify(v));}};
let lang=store.get("lang","en"), favs=store.get("favs",[]), log=store.get("log",[]), safety=store.get("safety",[]), best=store.get("best",0);
const T={
 en:{sub:"Offline bilingual guide to sunhemp (শণ, Crotalaria juncea) in Bangladesh — a legume green manure and bast-fibre crop. Every figure is source-labelled; trial bands are estimates, not promises. No live prices, no feed or medical dosages.",
 tabs:{guide:"Guide",uses:"Uses",plan:"Planner",safety:"Safety",log:"Log & data",quiz:"Quiz"},
 search:"Search uses… (EN / বাংলা)",all:"All",cats:{soil:"Soil & green manure",fibre:"Fibre",feed:"Forage",seed:"Seed"},
 noUses:"No uses match — try another search.",area:"Area",unit:"Unit",purpose:"Purpose",price:"Your price (Tk/kg, fibre or seed — optional)",sow:"Sowing date (optional)",calc:"Calculate",
 units:{decimal:"decimal (শতক)",bigha:"bigha (33 decimal)",acre:"acre",hectare:"hectare"},
 purposes:{green:"Green manure",fibre:"Fibre",seed:"Seed crop"},
 planErr:"Check the numbers: area must be positive and price cannot be negative.",
 ha:"Area (hectares)",seedNeed:"Seed needed (kg)",biomass:"Green biomass (t, TNAU 13–15 t/ha)",nBand:"Shoot-N band (kg, labelled trials)",urea:"Urea equivalent of that N (kg, arithmetic only)",fibre:"Fibre (kg, historical ~717 kg/ha)",seedYield:"Seed yield band (kg, sources apart)",value:"Value at your price (Tk)",
 incorporate:"Plough-in window (bud/early flowering)",forageCut:"First forage-cut window",seedFrom:"Seed collection from",
 planNote:"Estimates only: biomass uses TNAU 13–15 t/ha (another source gives 18–27 t/ha); nitrogen band spans extension 75–80 and trial shoot-N up to 101 kg/ha; fibre uses the historical ~640 lb/acre average; seed band keeps TNAU ~400 apart from old Bangladeshi 665–700 kg/ha. Urea equivalent is N÷0.46 arithmetic, not a fertiliser recommendation.",
 safetyNote:"Checklist is saved on this device only. Seed safety follows Mosjidis et al. (2012): forage fine, seed out of diets.",
 logDate:"Date",logKind:"Kind",logKg:"Amount (kg)",logNote:"Note (optional)",add:"Add entry",
 kinds:{sow:"Sow seed","incorporate":"Plough in (green)","harvest-fibre":"Harvest fibre","harvest-seed":"Harvest seed",sell:"Sell"},
 logErr:"Entry rejected: pick a valid past date and a positive amount. Future dates are not allowed.",
 noLog:"No entries yet — add your first sowing, plough-in, harvest or sale above.",del:"Delete",totals:"Totals by kind (kg)",
 data:"Your data (JSON)",dataH:"Export / import / erase",export:"Export JSON",import:"Import JSON",eraseLabel:"Type DELETE to erase everything",erase:"Erase all data",
 dataErr:"Import rejected: paste a valid sunhemp-bd export. Nothing was changed.",imported:"Imported. Your log, favourites, checklist and quiz best were replaced.",
 quizBest:"Best score",quizOf:"of",quizDone:"Quiz complete — score",quizAgain:"Play again",footer:"Sunhemp BD · Factory run #769 · Works fully offline; your log never leaves this device. Sources are named on every fact card."},
 bn:{sub:"বাংলাদেশে শণ (Crotalaria juncea) নিয়ে অফলাইন দ্বিভাষিক গাইড — ডালজাতীয় সবুজ সার ও বাকল-আঁশ ফসল। প্রতিটি হিসাব সূত্রসহ লেবেল করা; পরীক্ষার ব্যান্ড অনুমান, প্রতিশ্রুতি নয়। লাইভ দাম নেই, খাদ্য বা চিকিৎসা মাত্রা নেই।",
 tabs:{guide:"গাইড",uses:"ব্যবহার",plan:"প্ল্যানার",safety:"নিরাপত্তা",log:"লগ ও ডেটা",quiz:"কুইজ"},
 search:"ব্যবহার খুঁজুন… (EN / বাংলা)",all:"সব",cats:{soil:"মাটি ও সবুজ সার",fibre:"আঁশ",feed:"পশুখাদ্য",seed:"বীজ"},
 noUses:"কোনো ব্যবহার মেলেনি — অন্য শব্দে খুঁজুন।",area:"জমির পরিমাণ",unit:"একক",purpose:"উদ্দেশ্য",price:"আপনার দাম (টাকা/কেজি, আঁশ বা বীজ — ঐচ্ছিক)",sow:"বপনের তারিখ (ঐচ্ছিক)",calc:"হিসাব করুন",
 units:{decimal:"শতক (decimal)",bigha:"বিঘা (৩৩ শতক)",acre:"একর",hectare:"হেক্টর"},
 purposes:{green:"সবুজ সার",fibre:"আঁশ",seed:"বীজ ফসল"},
 planErr:"সংখ্যাগুলো দেখুন: জমি ধনাত্মক হতে হবে, দাম ঋণাত্মক নয়।",
 ha:"জমি (হেক্টর)",seedNeed:"বীজ লাগবে (কেজি)",biomass:"সবুজ জৈবভর (টন, TNAU ১৩–১৫ টন/হেক্টর)",nBand:"কাণ্ড-নাইট্রোজেন ব্যান্ড (কেজি, লেবেলসহ পরীক্ষা)",urea:"ঐ নাইট্রোজেনের ইউরিয়া-সমতুল্য (কেজি, শুধু অঙ্ক)",fibre:"আঁশ (কেজি, ঐতিহাসিক ~৭১৭ কেজি/হেক্টর)",seedYield:"বীজ ফলনের ব্যান্ড (কেজি, সূত্র আলাদা)",value:"আপনার দামে মূল্য (টাকা)",
 incorporate:"মেশানোর সময় (কুঁড়ি/প্রারম্ভিক ফুল)",forageCut:"প্রথম খাদ্য-কাটার সময়",seedFrom:"বীজ সংগ্রহ শুরু",
 planNote:"শুধু অনুমান: জৈবভরে TNAU ১৩–১৫ টন/হেক্টর (আরেক সূত্রে ১৮–২৭); নাইট্রোজেন ব্যান্ডে সম্প্রসারণের ৭৫–৮০ ও পরীক্ষার সর্বোচ্চ ১০১ কেজি/হেক্টর; আঁশে ঐতিহাসিক ~৬৪০ পাউন্ড/একর গড়; বীজ ব্যান্ডে TNAU ~৪০০ ও পুরনো বাংলাদেশি ৬৬৫–৭০০ কেজি/হেক্টর আলাদা। ইউরিয়া-সমতুল্য N÷০.৪৬ অঙ্ক মাত্র, সার সুপারিশ নয়।",
 safetyNote:"চেকলিস্ট শুধু এই ডিভাইসে সংরক্ষিত। বীজের নিরাপত্তা Mosjidis et al. (2012) অনুযায়ী: পাতা-কাণ্ড ঠিক, বীজ খাদ্যের বাইরে।",
 logDate:"তারিখ",logKind:"ধরন",logKg:"পরিমাণ (কেজি)",logNote:"নোট (ঐচ্ছিক)",add:"যোগ করুন",
 kinds:{sow:"বীজ বপন","incorporate":"মাটিতে মেশানো (সবুজ)","harvest-fibre":"আঁশ সংগ্রহ","harvest-seed":"বীজ সংগ্রহ",sell:"বিক্রি"},
 logErr:"যোগ হয়নি: সঠিক অতীত তারিখ ও ধনাত্মক পরিমাণ দিন। ভবিষ্যতের তারিখ চলবে না।",
 noLog:"এখনো কোনো এন্ট্রি নেই — উপরে প্রথম বপন, মেশানো, সংগ্রহ বা বিক্রি যোগ করুন।",del:"মুছুন",totals:"ধরন অনুযায়ী মোট (কেজি)",
 data:"আপনার ডেটা (JSON)",dataH:"এক্সপোর্ট / ইমপোর্ট / মুছুন",export:"JSON এক্সপোর্ট",import:"JSON ইমপোর্ট",eraseLabel:"সব মুছতে DELETE লিখুন",erase:"সব ডেটা মুছুন",
 dataErr:"ইমপোর্ট হয়নি: সঠিক sunhemp-bd এক্সপোর্ট বসান। কিছুই বদলায়নি।",imported:"ইমপোর্ট হয়েছে। লগ, পছন্দ, চেকলিস্ট ও কুইজের সেরা স্কোর বদলে গেছে।",
 quizBest:"সেরা স্কোর",quizOf:"/",quizDone:"কুইজ শেষ — স্কোর",quizAgain:"আবার খেলুন",footer:"Sunhemp BD · Factory run #769 · সম্পূর্ণ অফলাইনে চলে; আপনার লগ এই ডিভাইস ছাড়ে না। প্রতিটি তথ্য কার্ডে সূত্রের নাম আছে।"}
};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const t=()=>T[lang];
let activeTab="guide", quizIdx=0, quizScore=0, quizAnswered=false;
function renderTabs(){$("tabs").innerHTML=Object.keys(t().tabs).map(k=>`<button type="button" role="tab" data-tab="${k}" aria-selected="${k===activeTab}">${t().tabs[k]}</button>`).join("");
 document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>{activeTab=b.dataset.tab;render();});}
function renderFacts(){$("facts").innerHTML=FACTS.map(f=>`<article class="card"><h3><span class="icon">${f.icon}</span> ${esc(f[lang].t)}</h3><p>${esc(f[lang].b)}</p><p class="src">${esc(f[lang].s)}</p></article>`).join("");}
function renderUses(){const q=$("useSearch").value.trim().toLowerCase(),cat=$("useCat").value;
 const list=USES.filter(u=>(cat==="all"||u.cat===cat)&&(!q||(u.en.t+" "+u.en.b+" "+u.bn.t+" "+u.bn.b).toLowerCase().includes(q)));
 $("uses").innerHTML=list.map(u=>`<article class="card"><button class="fav" data-fav="${u.id}" aria-label="favourite">${favs.includes(u.id)?"★":"☆"}</button><span class="tag">${t().cats[u.cat]}</span><h3><span class="icon">${u.icon}</span> ${esc(u[lang].t)}</h3><p>${esc(u[lang].b)}</p></article>`).join("");
 $("useEmpty").hidden=list.length>0;$("useEmpty").textContent=t().noUses;
 document.querySelectorAll("[data-fav]").forEach(b=>b.onclick=()=>{const id=b.dataset.fav;favs=favs.includes(id)?favs.filter(x=>x!==id):[...favs,id];store.set("favs",favs);renderUses();});}
function row(label,val){return `<tr><td>${label}</td><td>${val}</td></tr>`;}
function range(a,dec=1){return fmt(a[0],lang,dec)+"–"+fmt(a[1],lang,dec);}
function doPlan(ev){ev.preventDefault();$("planErr").textContent="";
 try{const price=$("price").value===""?null:Number($("price").value);
  const r=plan(Number($("area").value),$("unit").value,$("purpose").value,price);
  let h="<table>"+row(t().ha,fmt(r.ha,lang,3))+row(t().seedNeed,range(r.seedKg));
  if(r.biomassT)h+=row(t().biomass,range(r.biomassT))+row(t().nBand,range(r.nKg,0))+row(t().urea,range(r.ureaKg,0));
  if(r.fibreKg)h+=row(t().fibre,fmt(r.fibreKg,lang,0));
  if(r.seedYieldKg)h+=row(t().seedYield,range(r.seedYieldKg,0));
  if(r.value!=null)h+=row(t().value,Array.isArray(r.value)?range(r.value,0):fmt(r.value,lang,0));
  if($("sow").value){const w=windows($("sow").value);h+=row(t().incorporate,w.incorporate[0]+" → "+w.incorporate[1])+row(t().forageCut,w.forageCut[0]+" → "+w.forageCut[1])+row(t().seedFrom,w.seedFrom);}
  $("planOut").innerHTML=h+"</table>";
 }catch(e){$("planErr").textContent=t().planErr;$("planOut").innerHTML="";}}
function renderSafety(){$("safety").innerHTML=SAFETY.map(s=>`<article class="card"><label><input type="checkbox" data-safety="${s.id}" ${safety.includes(s.id)?"checked":""} style="width:auto"> ${esc(s[lang])}</label></article>`).join("");
 document.querySelectorAll("[data-safety]").forEach(c=>c.onchange=()=>{safety=c.checked?[...new Set([...safety,c.dataset.safety])]:safety.filter(x=>x!==c.dataset.safety);store.set("safety",safety);});
 $("safetyNote").textContent=t().safetyNote;}
function renderLog(){const tot=logTotals(log);
 $("logTotals").innerHTML="<table>"+row(t().totals,"")+LOG_KINDS.map(k=>row(t().kinds[k],fmt(tot[k],lang))).join("")+"</table>";
 $("logEmpty").textContent=log.length?"":t().noLog;$("logEmpty").hidden=log.length>0;
 $("logList").innerHTML=log.map((e,i)=>`<li><span class="grow"><strong>${esc(e.date)}</strong> · ${t().kinds[e.kind]} · ${fmt(e.kg,lang)} kg${e.note?" · "+esc(e.note):""}</span><button class="del" data-del="${i}">${t().del}</button></li>`).join("");
 document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{log.splice(Number(b.dataset.del),1);store.set("log",log);renderLog();});}
function renderQuiz(){const box=$("quiz");
 if(quizIdx>=QUIZ.length){if(quizScore>best){best=quizScore;store.set("best",best);}
  box.innerHTML=`<div class="card"><h3>${t().quizDone}: ${fmt(quizScore,lang,0)} ${t().quizOf} ${fmt(QUIZ.length,lang,0)}</h3><p>${t().quizBest}: ${fmt(best,lang,0)}</p><button class="quizopt" id="quizAgain">${t().quizAgain}</button></div>`;
  $("quizAgain").onclick=()=>{quizIdx=0;quizScore=0;quizAnswered=false;renderQuiz();};return;}
 const q=QUIZ[quizIdx];
 box.innerHTML=`<div class="card"><p class="src">${fmt(quizIdx+1,lang,0)} ${t().quizOf} ${fmt(QUIZ.length,lang,0)} · ${t().quizBest}: ${fmt(best,lang,0)}</p><h3>${esc(q.q[lang])}</h3>`+
  q.opts.map((o,i)=>`<button class="quizopt" data-opt="${i}">${esc(o[lang])}</button>`).join("")+`<p id="quizWhy"></p></div>`;
 document.querySelectorAll("[data-opt]").forEach(b=>b.onclick=()=>{if(quizAnswered)return;quizAnswered=true;const i=Number(b.dataset.opt);
  if(i===q.a)quizScore++;b.classList.add(i===q.a?"right":"wrong");
  document.querySelectorAll("[data-opt]")[q.a].classList.add("right");
  $("quizWhy").textContent=q.why[lang];
  const next=document.createElement("button");next.className="quizopt";next.textContent="→";next.id="quizNext";
  next.onclick=()=>{quizIdx++;quizAnswered=false;renderQuiz();};box.querySelector(".card").appendChild(next);});}
function fillSelect(id,obj,keep){const el=$(id),v=keep?el.value:"";el.innerHTML=Object.keys(obj).map(k=>`<option value="${k}">${obj[k]}</option>`).join("");if(v&&obj[v])el.value=v;}
function render(){document.documentElement.lang=lang;$("subtitle").textContent=t().sub;$("langBtn").textContent=lang==="en"?"বাংলা":"English";
 renderTabs();for(const k of Object.keys(t().tabs))$("tab-"+k).hidden=k!==activeTab;
 renderFacts();
 $("useSearch").placeholder=t().search;fillSelect("useCat",{all:t().all,...t().cats},true);renderUses();
 $("lArea").textContent=t().area;$("lUnit").textContent=t().unit;$("lPurpose").textContent=t().purpose;$("lPrice").textContent=t().price;$("lSow").textContent=t().sow;$("planBtn").textContent=t().calc;
 fillSelect("unit",t().units,true);fillSelect("purpose",t().purposes,true);$("planNote").textContent=t().planNote;
 renderSafety();
 $("lLogDate").textContent=t().logDate;$("lLogKind").textContent=t().logKind;$("lLogKg").textContent=t().logKg;$("lLogNote").textContent=t().logNote;$("logBtn").textContent=t().add;
 fillSelect("logKind",t().kinds,true);renderLog();
 $("dataH").textContent=t().dataH;$("lData").textContent=t().data;$("exportBtn").textContent=t().export;$("importBtn").textContent=t().import;$("lErase").textContent=t().eraseLabel;$("eraseBtn").textContent=t().erase;
 renderQuiz();$("footer").textContent=t().footer;}
$("langBtn").onclick=()=>{lang=lang==="en"?"bn":"en";store.set("lang",lang);render();};
$("useSearch").addEventListener("input",renderUses);$("useCat").addEventListener("change",renderUses);
$("planForm").addEventListener("submit",doPlan);
$("logForm").addEventListener("submit",ev=>{ev.preventDefault();$("logErr").textContent="";
 try{const e=validateLog({date:$("logDate").value,kind:$("logKind").value,kg:Number($("logKg").value),note:$("logNote").value},new Date().toISOString().slice(0,10));
  log=[...log,e].sort((a,b)=>a.date<b.date?-1:1);store.set("log",log);renderLog();}
 catch(e){$("logErr").textContent=t().logErr;}});
$("exportBtn").onclick=()=>{$("importText").value=exportData({log,favs,safety,best});$("dataErr").textContent="";};
$("importBtn").onclick=()=>{try{const s=importData($("importText").value,new Date().toISOString().slice(0,10));
 log=s.log;favs=s.favs;safety=s.safety;best=s.best;store.set("log",log);store.set("favs",favs);store.set("safety",safety);store.set("best",best);
 $("dataErr").textContent=t().imported;render();}catch(e){$("dataErr").textContent=t().dataErr;}};
$("eraseBtn").onclick=()=>{if($("eraseText").value!=="DELETE")return;log=[];favs=[];safety=[];best=0;
 store.set("log",log);store.set("favs",favs);store.set("safety",safety);store.set("best",best);$("eraseText").value="";render();};
render();

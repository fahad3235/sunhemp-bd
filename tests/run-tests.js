"use strict";
const c=require("../js/core.js");
let pass=0,fail=0;const ok=(n,v)=>{v?pass++:fail++;console.log(v?"ok":"FAIL",n);};
const near=(a,b,e=0.01)=>Math.abs(a-b)<=e;
ok("8 facts",c.FACTS.length===8);
ok("facts bilingual+sourced",c.FACTS.every(f=>f.en.t&&f.bn.t&&f.en.s&&f.bn.s&&f.en.b.length>80&&f.bn.b.length>40));
ok("fact ids unique",new Set(c.FACTS.map(f=>f.id)).size===8);
ok("8 uses",c.USES.length===8);
ok("uses bilingual",c.USES.every(u=>u.en.t&&u.bn.t&&u.en.b&&u.bn.b));
ok("use cats valid",c.USES.every(u=>["soil","fibre","feed","seed"].includes(u.cat)));
ok("6 safety",c.SAFETY.length===6&&c.SAFETY.every(s=>s.en&&s.bn));
ok("8 quiz",c.QUIZ.length===8);
ok("quiz answers in range",c.QUIZ.every(q=>q.a>=0&&q.a<q.opts.length&&q.opts.length===3&&q.why.en&&q.why.bn));
ok("bd fact dated 1989",c.FACTS[1].en.b.includes("1989")&&c.FACTS[1].en.b.includes("4,000 ha"));
ok("nitrogen trials apart",c.FACTS[2].en.b.includes("101 kg/ha")&&c.FACTS[2].en.b.includes("75–80"));
ok("safety seed warning",c.FACTS[7].en.b.includes("should not be incorporated"));
const g=c.plan(1,"hectare","green");
ok("1ha green seed 25-35",g.seedKg[0]===25&&g.seedKg[1]===35);
ok("1ha biomass 13-15",g.biomassT[0]===13&&g.biomassT[1]===15);
ok("1ha N 75-101",g.nKg[0]===75&&g.nKg[1]===101);
ok("urea = N/0.46",near(g.ureaKg[0],75/0.46)&&near(g.ureaKg[1],101/0.46));
const b=c.plan(33,"decimal","green");
ok("33 decimal = 1 bigha ha",near(b.ha,33/247.105,1e-9));
ok("bigha unit equals 33 decimal",near(c.plan(1,"bigha","green").ha,b.ha,1e-12));
ok("acre ha",near(c.plan(1,"acre","green").ha,100/247.105,1e-9));
const f=c.plan(2,"hectare","fibre",120);
ok("fibre 717kg/ha x2",f.fibreKg===1434);
ok("fibre value at user price",f.value===1434*120);
const s=c.plan(1,"hectare","seed",200);
ok("seed rate 20",s.seedKg[0]===20&&s.seedKg[1]===20);
ok("seed yield band 400-700",s.seedYieldKg[0]===400&&s.seedYieldKg[1]===700);
ok("seed value band",s.value[0]===80000&&s.value[1]===140000);
ok("no price no value",c.plan(1,"hectare","fibre").value===undefined);
for(const [n,fn] of [["area zero",()=>c.plan(0,"hectare","green")],["area negative",()=>c.plan(-1,"hectare","green")],["bad unit",()=>c.plan(1,"kanal","green")],["bad purpose",()=>c.plan(1,"hectare","oil")],["negative price",()=>c.plan(1,"hectare","fibre",-5)]])
  {let threw=false;try{fn();}catch{threw=true;}ok("plan rejects "+n,threw);}
const w=c.windows("2026-03-01");
ok("incorporate window +45/+80",w.incorporate[0]==="2026-04-15"&&w.incorporate[1]==="2026-05-20");
ok("forage window +42/+56",w.forageCut[0]==="2026-04-12"&&w.forageCut[1]==="2026-04-26");
ok("seed from +150",w.seedFrom==="2026-07-29");
ok("addDays year rollover",c.addDays("2026-12-20",20)==="2027-01-09");
const today="2026-12-28";
ok("valid log",c.validateLog({date:"2026-12-20",kind:"sow",kg:10},today).kg===10);
for(const [n,e] of [["future",{date:"2099-01-01",kind:"sow",kg:1}],["bad kind",{date:"2026-12-20",kind:"spray",kg:1}],["zero kg",{date:"2026-12-20",kind:"sow",kg:0}],["bad date",{date:"20-12-2026",kind:"sow",kg:1}]])
  {let threw=false;try{c.validateLog(e,today);}catch{threw=true;}ok("log rejects "+n,threw);}
const tot=c.logTotals([{kind:"sow",kg:10},{kind:"sow",kg:5},{kind:"sell",kg:100}]);
ok("log totals",tot.sow===15&&tot.sell===100&&tot.incorporate===0);
const exp=c.exportData({log:[{date:"2026-12-20",kind:"sow",kg:10,note:""}],favs:["green","bogus"],safety:["drain","bogus"],best:5});
ok("export tagged",exp.includes('"app": "sunhemp-bd"'));
const imp=c.importData(exp,today);
ok("import roundtrip",imp.log.length===1&&imp.best===5);
ok("import filters unknown fav/safety",imp.favs.length===1&&imp.safety.length===1);
for(const [n,txt] of [["not json","{"],["wrong app",JSON.stringify({app:"cotton-bd",log:[]})],["future log",JSON.stringify({app:"sunhemp-bd",log:[{date:"2099-01-01",kind:"sow",kg:1}]})]])
  {let threw=false;try{c.importData(txt,today);}catch{threw=true;}ok("import rejects "+n,threw);}
ok("fmt en",c.fmt(1234.5,"en")==="1,234.5");
ok("fmt bn digits",c.fmt(1234.5,"bn")==="১,২৩৪.৫");
console.log(`\n${pass}/${pass+fail} unit tests passed`);
process.exit(fail?1:0);

// Builds courses/gcse-maths-foundation.json from the plans below and the examiners' tips in courses/tips/.
//   node courses/make.mjs        (run from the site's folder)
// To move the courses to a new year, change EXAMS and each course's start (a Monday), then run it.
import fs from "node:fs";
const SID = "gcse-maths-foundation", bank = JSON.parse(fs.readFileSync(`questions/${SID}.json`, "utf8")).topics.map(t=>t.topic), papers = JSON.parse(fs.readFileSync(`papers/${SID}.json`, "utf8")).papers;
const EXAMS = [{ name:"Paper 1", date:"2027-05-14", calc:false }, { name:"Paper 2", date:"2027-05-27", calc:true }, { name:"Paper 3", date:"2027-06-14", calc:true }];
const N = { place:"Place value, ordering and negatives", order:"Order of operations", fdp:"Fractions, decimals and percentages", powers:"Powers, roots and standard form", factors:"Factors, multiples and primes", round:"Rounding and estimation", error:"Error intervals", written:"Written calculations", money:"Money problems", calc:"Using a calculator",
  expr:"Expressions and simplifying", expand:"Expanding and factorising", formulae:"Formulae and substitution", linear:"Linear equations and inequalities", simul:"Simultaneous equations", seq:"Sequences", line:"Straight-line graphs", quadg:"Quadratic graphs", machines:"Number machines", quade:"Quadratic equations",
  ratio:"Ratio", prop:"Proportion", percent:"Percentages and interest", compound:"Compound measures", units:"Units and conversions",
  angles:"Angles and polygons", area:"Area and perimeter", volume:"Volume and surface area", pyth:"Pythagoras' theorem", trig:"Trigonometry", transform:"Transformations", similar:"Similarity and congruence", loci:"Constructions and loci", vectors:"Vectors", bearings:"Bearings and scale drawings",
  prob:"Basic probability", freq:"Frequency trees and relative frequency", tree:"Tree diagrams", venn:"Venn diagrams", averages:"Averages and range", charts:"Charts and diagrams", scatter:"Scatter graphs", sampling:"Sampling", twoway:"Two-way tables" };
// How much a topic matters if time runs out: 1 is worth the most marks or holds up other topics, 3 goes first.
const FIRST = "fdp percent ratio prop linear expr written money area angles prob averages charts place order line".split(" "), LAST = "vectors loci simul quade quadg similar error sampling".split(" ");
const worth = k=>FIRST.includes(k) ? 1 : LAST.includes(k) ? 3 : 2;
// A session is "topic topic" for a first look, "2 topic topic" for a second go with harder questions, "recap" for what's new since the last one
// ("recap topic topic" to choose), or "= paper-key" for a ready-made paper.
const tail = [
  ["2027-05-10", ["recap written fdp order", "recap factors round linear"], "Paper 1 is on Friday. Keep it light: no calculator, short sessions, early nights."],
  ["2027-05-17", ["recap calc percent money", "2 pyth trig"], "Paper 1 is done. The next two papers both allow a calculator."],
  ["2027-05-24", ["recap ratio compound volume"], "Paper 2 is on Thursday. One short recap is plenty."],
  ["2027-05-31", ["2 averages charts", "2 angles transform"], "Look back at what hasn't come up on Papers 1 and 2 yet. It's more likely on Paper 3."],
  ["2027-06-07", ["recap prop units scatter", "recap area prob line"], "Paper 3 is next Monday. Then you're finished."] ];
const COURSES = [
  { id:"jan", name:"January mocks to May", start:"2027-01-18", perWeek:3, minutes:45, tail:true, text:"Seventeen weeks from your January mock to Paper 1, covering every Foundation topic once and the big ones twice.", weeks:[
    ["place written", "order factors", "recap"], ["fdp", "money calc", "= grade-3"], ["percent", "ratio", "recap"], ["expr", "linear", "recap"], ["area units", "angles", "recap"], ["prob averages", "charts twoway", "recap"],
    ["prop", "round error", "= grade-4"], ["formulae machines", "seq expand", "recap"], ["line", "compound", "recap"], ["volume", "pyth", "recap"], ["transform bearings", "freq tree", "= practice-2"], ["powers", "scatter sampling", "recap"],
    ["similar loci", "venn quadg", "recap"], ["trig vectors", "simul quade", "= grade-5"], ["2 fdp percent", "2 ratio prop", "= practice-3"], ["2 linear expr", "2 area angles", "= practice-1"] ] },
  { id:"feb", name:"February mocks to May", start:"2027-02-22", perWeek:4, minutes:45, tail:true, text:"Twelve weeks from February half-term to Paper 1. Every Foundation topic, with four sessions a week.", weeks:[
    ["place written", "fdp", "order factors", "recap"], ["percent", "money calc", "ratio", "= grade-3"], ["expr", "linear", "prop", "recap"], ["area units", "angles", "prob averages", "recap"], ["charts twoway", "round error", "formulae machines", "= grade-4"],
    ["seq expand", "line", "compound", "recap"], ["volume", "pyth", "powers", "= practice-2"], ["transform bearings", "freq tree", "scatter sampling", "recap"], ["similar loci", "venn quadg", "trig vectors", "= grade-5"],
    ["simul quade", "2 fdp percent", "2 ratio prop", "= practice-3"], ["2 linear expr", "2 area angles", "2 averages prob", "= practice-1"] ] },
  { id:"easter2", name:"Two-week Easter cram", start:"2027-03-29", perWeek:10, minutes:45, cram:2, text:"Two sessions a day for ten days, with weekends off. Starts with the topics that carry the most marks.", weeks:[
    ["fdp", "written order", "percent", "ratio", "expr expand", "linear", "prop", "money calc", "recap", "= grade-4"],
    ["area volume", "angles", "averages charts", "prob freq", "line seq", "round error", "compound units", "pyth trig", "recap", "= practice-1"] ] },
  { id:"easter1", name:"One-week Easter cram", start:"2027-03-29", perWeek:12, minutes:45, cram:2, text:"Six days, two sessions a day. Only the topics that make the biggest difference to your grade.", weeks:[
    ["fdp", "percent", "ratio", "prop money", "expr", "linear", "area", "angles", "averages charts", "prob twoway", "recap", "= grade-4"] ] }
];
const fail = m=>{ console.error("COURSE NOT BUILT: "+m); process.exit(1); }, monday = d=>new Date(d+"T12:00Z").getUTCDay()===1 || fail(d+" isn't a Monday"), plus = (d, n)=>new Date(Date.parse(d+"T12:00Z")+n*864e5).toISOString().slice(0, 10);
for(const [k, t] of Object.entries(N)) if(!bank.includes(t)) fail(`no topic called ${t} (${k})`); if(Object.keys(N).length!==bank.length) fail("a topic is missing from N");
const out = COURSES.map(c=>{ monday(c.start); const seen = new Set(); let since = [];
  const one = (week, on, note)=>(s, i)=>{ const base = { on, ...(i===0 && note ? { note } : {}) };
    if(s[0]==="="){ const p = papers.find(p=>p.key===s.slice(2)) || fail("no paper "+s); return { kind:"paper", ready:p.key, title:p.title, topics:[], p:p.key==="practice-1" || c.cram ? 1 : p.kind==="practice" ? 2 : 3, ...base }; }
    const w = s.split(" "), second = w[0]==="2", recap = w[0]==="recap", keys = second || recap ? w.slice(1) : w; keys.forEach(k=>N[k] || fail("what is "+k));
    if(recap){ const t = keys.length ? keys : since.slice(-5); if(!t.length) fail("nothing to recap in "+c.id); since = []; return { kind:"recap", topics:t.map(k=>N[k]), levels:["easy", "medium"], p:2, ...base }; }
    if(!second) keys.forEach(k=>{ if(seen.has(k)) fail(`${k} is new twice in ${c.id}`); seen.add(k); since.push(k); }); else keys.forEach(k=>{ if(!seen.has(k)) fail(`second go at ${k} before the first in ${c.id}`); });
    return { kind:"learn", pass:second ? 1 : 0, topics:keys.map(k=>N[k]), levels:second ? ["medium", "hard"] : ["easy", "medium"], p:second ? 3 : Math.min(...keys.map(worth)), ...base }; };
  const sessions = c.weeks.flatMap((w, i)=>w.map(one(i, plus(c.start, i*7)))).concat(c.tail ? tail.flatMap(([d, w, note])=>{ monday(d); return w.map(one(0, d, note)); }) : []);
  if(c.tail && plus(c.start, c.weeks.length*7)!==tail[0][0]) fail(`${c.id} has ${c.weeks.length} weeks, which doesn't meet the exam week`); if(c.tail && seen.size!==bank.length) fail(`${c.id} misses ${Object.keys(N).filter(k=>!seen.has(k))}`);
  console.log(c.id, sessions.length, "sessions,", seen.size, "topics"); const { weeks, tail:t, ...rest } = c; return { ...rest, target:"4", topics:[...seen].map(k=>N[k]), sessions }; });
const tips = {}; for(const f of fs.readdirSync("courses/tips").sort()) for(const [t, list] of Object.entries(JSON.parse(fs.readFileSync("courses/tips/"+f, "utf8")))){ if(!bank.includes(t)) fail(`${f}: no topic called ${t}`); for(const x of list) if(!x.slip || !x.fix || !x.from?.length) fail(`${f}: a tip for ${t} is missing something`); (tips[t] ??= []).push(...list); }
const none = bank.filter(t=>!tips[t]); console.log(Object.values(tips).flat().length, "tips", none.length ? "| none yet for: "+none.join(", ") : "| every topic has some");
fs.writeFileSync(`courses/${SID}.json`, JSON.stringify({ exams:EXAMS, courses:out, tips }, null, 1)+"\n");

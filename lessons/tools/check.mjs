// Checks a lesson file before anyone sees it.   node tools/check.mjs myfile.js [another.js ...]     (run from the lessons folder)
// It looks for missing parts, broken questions, sums that are wrong, and symbols the voice can't read. No news is good news.
import fs from "node:fs"; import vm from "node:vm"; import { createRequire } from "node:module";
const spoken = createRequire(import.meta.url)("./spoken.js"), args = process.argv.slice(2), where = args.indexOf("--banks"), folder = where<0 ? "../questions" : args.splice(where, 2)[1], files = args; if(!files.length){ console.log("Say which file to check."); process.exit(1); }
let bad = 0, seen = new Set(); const banks = {}, bank = s=>banks[s] ??= new Set(JSON.parse(fs.readFileSync(`${folder}/${s}.json`, "utf8")).topics.map(t=>t.topic));
// A bit of arithmetic: reads "3 × 4 + 2" or "@f{3}{4} + 1", and gives null for anything with letters or units it can't be sure of.
function value(t){
  let e = t.replace(/^[#!~]/, "").trim(); for(let i = 0; i<4; i++) e = e.replace(/@f\{([^{}]*)\}\{([^{}]*)\}/g, "(($1)/($2))").replace(/@r\{([^{}]*)\}/g, "Math.sqrt($1)");
  e = e.replace(/\^\{([^{}]*)\}/g, "**($1)").replace(/²/g, "**2").replace(/³/g, "**3").replace(/√(\d+(?:\.\d+)?)/g, "Math.sqrt($1)").replace(/[−–]/g, "-").replace(/×/g, "*").replace(/÷/g, "/").replace(/(\d),(?=\d{3}\b)/g, "$1").replace(/£/g, "").replace(/(\d)\s+(?=\d)/g, "$1#").replace(/(\d)\s*°/g, "$1").replace(/(\d)\s*(?:%|cm|mm|km|kg|ml|m|g|p)\b/g, "$1").replace(/(\d)%/g, "$1");
  if(!/\d/.test(e) || /[^\d\s.+\-*/()]/.test(e.replace(/Math\.sqrt/g, ""))) return null;
  e = e.replace(/(^|[(+*/\s-])-(\d+(?:\.\d+)?)\*\*/g, "$1-1*$2**");
  try{ const v = Function(`return (${e})`)(); return Number.isFinite(v) ? v : null; }catch(x){ return null; }
}
function sums(t){      // every "this = that" on a line has to be true, give or take the rounding shown
  const out = []; for(const part of t.split(/ \| |[.;:?!](?:\s|$)|, (?=\D)|,  /)){ const cut = part.split("="); for(let i = 1; i<cut.length; i++){
    const words = cut[i-1].match(/^(?:.*[A-Za-z]{3,}[,:]?\s+)(£?[−-]?[\d(].*)$/), a = value(cut[i-1]) ?? (words ? value(words[1]) : null), b = value(cut[i]) ?? value((cut[i].match(/^\s*(£?[−-]?\d[\d,]*(?:\.\d+)?)(?=%|°| (?:[a-z]{2,}|m\b)|$)/)||[])[1]||"");
    if(a===null || b===null || /[a-z]{3} [\d.]+°\s*$/.test(cut[i-1]) || /%/.test(cut[i-1])!==/%/.test(cut[i]) || /^\s*[−-]?\d[\d.]*\s*$/.test(cut[i-1])) continue; const dp = ((cut[i].match(/\d\.(\d+)/)||[])[1]||"").length; if(Math.abs(a-b)>1.001*10**-dp || (!dp && Number.isInteger(a) && Math.abs(a-b)>1e-9)) out.push(`${cut[i-1].trim()} = ${cut[i].trim()}`); } } return out;
}
for(const file of files){
  const box = { LESSONS:[], CUES:{} }; vm.createContext(box); vm.runInContext(fs.readFileSync("kit.js", "utf8"), box); vm.runInContext(fs.readFileSync(file, "utf8"), box);
  for(const l of box.LESSONS){
    const no = (where, what)=>{ bad++; console.log(`${l.id} · ${where}: ${what}`); };
    if(seen.has(l.id)) no("id", "used twice"); seen.add(l.id); if(!/^[a-z0-9-]+$/.test(l.id)) no("id", "use small letters and dashes");
    for(const k of ["title", "group", "tier", "blurb", "subjects"]) if(!l[k]) no(k, "missing"); if(!l.card && !l.art) no("card", "give it a card (a line of maths) or art");
    const solo = !!l.walks && !l.topics?.length;      // works through one question and nothing else, so it can be short
    if(!solo && !l.topics?.length) no("topics", "missing"); for(const [s, t] of l.practise||[]) if(!bank(s).has(t)) no("practise", `${s} has no topic called "${t}"`); if(!solo && !l.practise?.length) no("practise", "missing");
    const titles = l.scenes.map(s=>s.title); if(!solo && !titles.some(t=>/another way/i.test(t))) no("scenes", `no "Another way" scene`); if(!solo && !/now you try/i.test(titles.at(-1))) no("scenes", `the last scene should be "Now you try"`);
    if(l.id.startsWith("gf-") && l.id!=="gf-sampling" /* no report covers sampling, so it claims nothing */ && !titles.some(t=>/examiner/i.test(t))) no("scenes", "no scene about what examiners see"); if((l.prior||[]).length>3) no("prior", "keep it to 3 questions");
    const question = (q, w, prior)=>{ if(!q.q && q.q!=="") no(w, "question has no words");
      if(q.options){ if(q.options.filter(o=>o[1]===true).length!==1) no(w, "needs exactly one right option"); if(new Set(q.options.map(o=>o[0])).size!==q.options.length) no(w, "two options are the same"); for(const [o, f] of q.options) if(f!==true && typeof f!=="string") no(w, `"${o}" needs a reason why it's wrong`); }
      else if(q.answer && typeof q.answer==="object"){ const want = Object.values(q.answer); if(want.length<2 || !want.every(Number.isFinite)) no(w, "give at least two boxes, each with a number"); if(!q.hint) no(w, "no hint"); for(const [v, f] of q.slips||[]){ if(!Array.isArray(v) || v.length!==want.length || !v.every(Number.isFinite) || !f) no(w, "a slip needs one number for each box, then what went wrong"); else if(v.every((x, k)=>Math.abs(x-want[k])<=(q.within||1e-9))) no(w, `slip ${v} is the right answer`); } }
      else if(!q.sliders){ if(typeof q.answer!=="number" || !Number.isFinite(q.answer)) no(w, "a typed answer has to be a number"); if(!q.hint) no(w, "no hint"); for(const [v, f] of q.slips||[]){ if(typeof v!=="number" || !f) no(w, "a slip is [number, what went wrong]"); if(Math.abs(v-q.answer)<=(q.within||1e-9)) no(w, `slip ${v} is the right answer`); } }
      if(prior && !q.why) no(w, "a prior question needs a why"); for(const t of [q.q, q.hint, q.why, ...(q.options||[]).flat().filter(x=>typeof x==="string"), ...(q.slips||[]).map(x=>x[1])]) words(t, w); };
    const words = (t, w)=>{ if(!t) return; if(/@[a-z]\{|\^\{|_\{/.test(t)) no(w, `"${t}" has maths marks, which only work in the second part of a step`); if(/[—]| – /.test(t)) no(w, `"${t}" has a dash; use a full stop or a comma`); for(const s of sums(t)) no(w, `check this sum: ${s}`); };
    (l.prior||[]).forEach((q, i)=>question(q, `prior ${i+1}`, true)); let asks = 0, n = 0;
    l.scenes.forEach((s, si)=>s.steps.forEach((t, i)=>{ const w = `step ${n++} ("${s.title}")`; if(!t.sub) return no(w, "no subtitle"); if(t.sub.length>150) no(w, `subtitle is ${t.sub.length} letters; keep it under 150`); words(t.sub, w);
      const said = t.say || spoken(t.sub), odd = said.match(/[^\x20-\x7e£’‘é]/g); if(odd) no(w, `the voice can't read ${[...new Set(odd)].join(" ")} in "${said}". Give it a say`); if(/\d-\d|[@{}^_*|=<>+/\\]/.test(said)) no(w, `the voice would trip over "${said}". Give it a say`);
      if(t.ask){ asks++; question(t.ask, w); if(i===s.steps.length-1) no(w, "a question needs a step after it that explains the answer"); } }));
    if(asks<(solo ? 1 : 3)) no("questions", `only ${asks}; ask at least ${solo ? 1 : 3}`); if(n<(solo ? 7 : 14) || n>46) no("length", `${n} steps; aim for 20 to 40`);
  }
  // The lines of maths live inside the drawing functions, so read those from the file itself.
  fs.readFileSync(file, "utf8").split("\n").forEach((line, i)=>{ for(const m of line.matchAll(/"((?:[^"\\]|\\.)*)"/g)){ if(!/[=]/.test(m[1])) continue; for(const s of sums(m[1])){ bad++; console.log(`${file} line ${i+1}: check this sum: ${s}`); } } });
  console.log(`${file}: ${box.LESSONS.length} lessons read`);
}
console.log(bad ? `${bad} things to look at` : "All clear"); process.exit(bad ? 1 : 0);

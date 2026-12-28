// Lists every lesson on the main site: rewrites LESSON_LIST in ../index.html from the lesson files named in lessons/index.html.
//   node tools/list.mjs        (run from the lessons folder, after adding or renaming a lesson)
import fs from "node:fs"; import vm from "node:vm";
const box = { LESSONS:[] }; vm.createContext(box);
const files = [...fs.readFileSync("index.html", "utf8").matchAll(/src="([\w-]+)\.js/g)].map(m=>m[1]).filter(f=>!["player", "cues", "theme"].includes(f));
for(const f of files) vm.runInContext(fs.readFileSync(f+".js", "utf8"), box);
// Minutes at normal speed: the subtitles are the script, at about 14 letters a second with a short gap after each line.
const mins = l=>Math.max(1, Math.round(l.scenes.flatMap(s=>s.steps).reduce((n, s)=>n+Math.max(2.4, s.sub.length/14)+.6, 0)/60));
const group = l=>l.group.replace(/^A-Level Maths: |^GCSE Maths$/, m=>m==="GCSE Maths" ? "Foundation and Higher" : "").replace(/^GCSE Maths |^IGCSE Maths /, "");
const rows = box.LESSONS.map(l=>`  { id:${JSON.stringify(l.id)}, title:${JSON.stringify(l.title)}, group:${JSON.stringify(group(l))}, mins:${mins(l)}, on:/^${l.subjects}/, topics:${JSON.stringify([...l.topics]).replace(/","/g, '", "')}${l.walks ? `, walks:${JSON.stringify([...l.walks])}` : ""} }`);
const site = fs.readFileSync("../index.html", "utf8"), next = site.replace(/const LESSON_LIST = \[[\s\S]*?\r?\n\];/, ()=>`const LESSON_LIST = [\n${rows.join(",\n")}\n];`.replace(/\n/g, "\r\n"));
fs.writeFileSync("../index.html", next);
// Every topic named must exist, or its lesson would never show up.
for(const l of box.LESSONS){ for(const [sid, t] of l.practise){ const b = JSON.parse(fs.readFileSync(`../questions/${sid}.json`, "utf8")); if(!b.topics.some(x=>x.topic===t)) console.log("NO SUCH TOPIC:", l.id, sid, t); } }
console.log(rows.length, "lessons listed");
// --todo: every maths topic that has no animated lesson yet.
if(process.argv.includes("--todo")) for(const f of fs.readdirSync("../questions").filter(f=>/maths/.test(f))){ const sid = f.replace(".json", ""), t = JSON.parse(fs.readFileSync("../questions/"+f, "utf8")).topics.map(t=>t.topic).filter(t=>!box.LESSONS.some(l=>sid.startsWith(l.subjects) && l.topics.includes(t))); console.log(`\n${sid}: ${t.length} to do\n  ${t.join("\n  ")}`); }

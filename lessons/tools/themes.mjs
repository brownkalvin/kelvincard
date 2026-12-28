// Copies the shop's colours into theme.js, so lessons wear the look chosen on the homepage.
//   node tools/themes.mjs           update theme.js after changing THEMES in ../index.html
//   node tools/themes.mjs --check   only say if it's out of date          (run from the lessons folder)
import fs from "node:fs"; import vm from "node:vm";
const site = fs.readFileSync("../index.html", "utf8"), cut = (from, to)=>{ const a = site.indexOf(from), b = site.indexOf(to, a); if(a<0 || b<0) throw new Error("Can't find "+from); return site.slice(a+from.length, b+to.length); };
const themes = vm.runInNewContext("("+cut("const THEMES = ", "\n];").replace(/;$/, "")+")"), version = site.match(/const STYLES_VERSION = "(\w+)"/)[1], later = JSON.parse(site.match(/const SCENERY = THEMES\.filter\(t=>t\.style && t\.price===0 && !(\[[^\]]*\])/)[1]);
const row = t=>({ id:t.id, ...(t.price ? { price:t.price } : {}), ...(t.style ? { style:1, ...(t.base ? { base:t.base } : {}), ...(t.price===0 && !later.includes(t.id) ? { first:1 } : {}) } : { light:t.light, dark:t.dark }) });
const block = `const VERSION = "${version}", THEMES = [\n${themes.map(t=>"    "+JSON.stringify(row(t))).join(",\n")}\n  ];`;
const old = fs.readFileSync("theme.js", "utf8"), now = old.replace(/(\/\/ <shop>\n)[\s\S]*?(  \/\/ <\/shop>)/, (_, a, b)=>a+"  "+block+"\n"+b); if(!now.includes(block)) throw new Error("Can't find the <shop> lines in theme.js");
if(process.argv.includes("--check")){ console.log(now===old ? "theme.js is up to date" : "theme.js is out of date: run node tools/themes.mjs"); process.exit(now===old ? 0 : 1); }
fs.writeFileSync("theme.js", now); console.log(themes.length, "themes copied");

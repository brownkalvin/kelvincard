// Draws every step of a lesson on one big picture, and says if any words overlap or run off the edge.
//   node tools/look.mjs myfile.js [lesson-id ...] [--dark] [--out folder]     (run from the lessons folder; needs Chrome)
// The file doesn't have to be in index.html yet. Look at the pictures: the script can't tell if a drawing is wrong.
import { launch, sleep } from "./chrome.mjs"; import http from "node:http"; import fs from "node:fs"; import path from "node:path"; import os from "node:os"; import vm from "node:vm";
const args = process.argv.slice(2), take = (k, d)=>{ const i = args.indexOf(k); return i<0 ? d : args.splice(i, 2)[1]; }, out = take("--out", path.join(os.tmpdir(), "lesson-pictures")), dark = args.includes("--dark"), [file, ...ids] = args.filter(a=>a!=="--dark");
const box = { LESSONS:[], CUES:{} }; vm.createContext(box); vm.runInContext(fs.readFileSync("kit.js", "utf8"), box); vm.runInContext(fs.readFileSync(file, "utf8"), box);
const T = { ".html":"text/html", ".js":"text/javascript", ".css":"text/css" };
const server = http.createServer((q, a)=>{ const n = q.url.split("?")[0].replace(/^\//, "")||"index.html"; let f = n==="extra.js" ? file : n; if(!fs.existsSync(f)){ a.writeHead(404); return a.end(); } let b = fs.readFileSync(f);
  if(n==="index.html" && !b.toString().includes(`"${path.basename(file)}?`)) b = b.toString().replace(/<script src="cues/, `<script src="extra.js"></script>\n$&`); a.writeHead(200, { "content-type":T[path.extname(n)]||"application/octet-stream" }); a.end(b); });
await new Promise(r=>server.listen(0, r)); const port = server.address().port; fs.mkdirSync(out, { recursive:true });
const profile = fs.mkdtempSync(path.join(os.tmpdir(), "look-")), b = await launch({ port:10000+Math.floor(Math.random()*30000), profile }), p = await b.page(); let wrong = 0;
for(const id of ids.length ? ids : box.LESSONS.map(l=>l.id)){
  await p.size(1400, 900, false, dark); await p.go(`http://127.0.0.1:${port}/?lesson=${id}`); await p.until("typeof P!=='undefined' && !!P"); await sleep(200);
  const r = await p.js(`(()=>{ const bad = [], svgs = []; const add = Stage.prototype.add; let now = 0; Stage.prototype.add = function(id, ...r){ if(this.items[id]?.p.o>.2) dup.add('"'+id+'" is drawn twice in the scene around step '+now+', so the first one vanishes (w0, w1, w2 and so on belong to the maths lines)'); return add.call(this, id, ...r); }; const dup = new Set(); for(let i = 0; i<P.steps.length; i++){ now = i; goStep(i, false); P.stage.instant = true; P.stage.flush(); P.stage.finish();
    const k = $("#svg").getScreenCTM(), vis = Object.entries(P.stage.items).filter(([id, t])=>{ const g = t.el.parentNode, pi = Object.values(P.stage.items).find(z=>z.el===g); return t.p.o*(pi ? pi.p.o : 1)>.2; });
    const t = vis.filter(([, t])=>t.tag==="text" || t.math).map(([id, t])=>{ const r = t.el.getBoundingClientRect(), z = t.math ? 0 : 7; return { id, l:(r.left-k.e)/k.a, r:(r.right-k.e)/k.a, t:(r.top-k.f)/k.d+z, b:(r.bottom-k.f)/k.d-z }; });
    for(const a of t){ if(a.l<4 || a.r>636 || a.t<-2 || a.b>400) bad.push("step "+i+": "+a.id+" is off the edge ("+[a.l, a.r, a.t, a.b].map(Math.round)+")"); for(const c of t) if(a.id<c.id && a.l<c.r-1 && c.l<a.r-1 && a.t<c.b-1 && c.t<a.b-1) bad.push("step "+i+": "+a.id+" overlaps "+c.id); }
    svgs.push($("#svg").outerHTML.replace(/id="svg"/, "")); }
    const caps = P.steps.map(s=>s.sub); document.body.innerHTML = '<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;padding:8px" class="stage">'+svgs.map((s, i)=>'<div style="border:1px solid #888;font-size:12px;background:var(--panel)">'+s+'<b>'+i+'</b> '+esc(caps[i])+'</div>').join("")+'</div>'; window.scrollTo(0,0); bad.push(...dup); return { bad, n:svgs.length, h:document.documentElement.scrollHeight }; })()`);
  wrong += r.bad.length; await p.size(1400, r.h, false, dark); await p.shot(path.join(out, id+".png")); console.log(id, r.n, "steps", r.bad.length ? "\n  "+r.bad.join("\n  ") : "clean", path.join(out, id+".png"));
}
const errors = p.log.errors.filter(e=>!/mp3|favicon|404|load failed|ERR_/.test(e)); if(errors.length) console.log("errors", errors); await b.close(); server.close(); try{ fs.rmSync(profile, { recursive:true, force:true, maxRetries:5 }); }catch(e){} process.exit(wrong+errors.length ? 1 : 0);

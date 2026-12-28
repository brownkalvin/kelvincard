// Shorthand for writing lessons, so most of them are just the words and the working.
//   scene("Title", step, step, ...)          step: ["What the voice says.", "line of maths", extra]
// The maths is written on the next free line. Start it with "#" for the problem, "!" for an answer, "~" for a side note, and " | " to put two on one line.
// extra can be a question from pick() or type(), a drawing function (s)=>{}, or an object { say, ask, draw, at }.
// scene({ title, fig:true }, ...) keeps the left half free for a drawing.
const pick = (q, right, ...wrong)=>{ const o = []; for(let i = 0; i<wrong.length; i += 2) o.push([wrong[i], wrong[i+1]]); o.splice(q.length%(o.length+1), 0, [right, true]); return { q, options:o }; };
const type = (q, answer, hint, o = {})=>({ q, answer, hint, ...o });
function scene(head, ...rows){
  const h = typeof head==="string" ? { title:head } : head, norm = rows.map(r=>typeof r==="string" ? [r] : r), x = h.fig ? 465 : 320, fit = h.fig ? 326 : 600;
  // Each line gets the room it needs, in letter-heights above and below its baseline, and the letters shrink if a scene is full.
  const room = t=>{ const col = Math.max(0, ...[...t.matchAll(/@c((?:\{[^{}]*\})+)/g)].map(m=>m[1].split("}{").length)); let up = .78, down = .24; if(/[\^²]/.test(t)) up = .95; if(/@i|[∫∬∭∮]/.test(t)){ up = 1.2; down = .75; } if(/@f/.test(t)){ up = Math.max(up, 1.42); down = Math.max(down, .85); } if(/@f\{[^}]*@f/.test(t)) up = 1.8; if(col){ up = Math.max(up, col*.53+.42); down = Math.max(down, col*.53-.12); } return [up, down]; };
  const all = norm.filter(r=>r[1]).map(r=>room(r[1])), top = h.top ? h.top-34 : 22, need = all.reduce((n, [u, d])=>n+u+d, 0)+.42*Math.max(0, all.length-1), size = Math.min(h.size||36, (384-top)/need);
  const spare = Math.min(size*.55, (384-top-need*size)/Math.max(1, all.length)), base = []; let at = top; all.forEach(([u, d])=>{ base.push(at+u*size); at += (u+d+.42)*size+Math.max(0, spare); }); let n = 0;
  return { title:h.title, steps:norm.map(([sub, maths, extra], i)=>{
    const e = typeof extra==="function" ? { draw:extra } : extra && (extra.options || extra.answer!==undefined || extra.sliders) ? { ask:extra } : extra || {}, y = base[n], k = n; if(maths) n++;
    const step = { sub, say:e.say, ask:e.ask };
    if(e.draw || maths) step.do = s=>{ if(e.draw) e.draw(s); if(!maths) return;
      const m = maths.match(/^[#!~]/), t = m ? maths.slice(1) : maths, c = { "#":"a", "!":"c", "~":"b" }[m && m[0]], o = { size:m && m[0]==="~" ? size*.82 : size, bold:!!m && m[0]!=="~", c };
      s.at(e.at ?? (i ? .3 : .15), ()=>{
        for(let p = 0; p<k; p++){ const op = p===0 ? .88 : .62; if(s.items["w"+p]) s.to("w"+p, { o:op }, 320); if(s.items["w"+p+"1"]) s.to("w"+p+"1", { o:op }, 320); }
        const two = t.split(" | "), ids = [];
        two.forEach((p, j)=>{ const id = "w"+k+(j||""); ids.push(id); s.math(id, p, two.length>1 ? x+(j ? 1 : -1)*(h.fig ? 90 : 150) : x, y, { ...o, fit:two.length>1 ? fit/2-10 : fit }); });
        if(s.focusLine) s.focusLine(ids.length>1 ? ids : ids[0], m && m[0]==="!" ? "c" : m && m[0]==="~" ? "b" : "a");
        if(m && m[0]==="!") s.pulse(...ids);
      }); };
    return step; }) };
}
// Graph paper for a drawing: axes, and curves from a function. box is [left, top, width, height] on the stage.
function graph(s, id, [l, t, w, h], [x0, x1], [y0, y1], o = {}){
  const X = x=>l+(x-x0)/(x1-x0)*w, Y = y=>t+(y1-y)/(y1-y0)*h, put = (k, d, c)=>s.path(id+k, d, c);
  put("x", `M${l} ${Y(0)}H${l+w}`, { width:2.2, stroke:"sub", ms:300 }); put("y", `M${X(0)} ${t}V${t+h}`, { width:2.2, stroke:"sub", ms:300 });
  const track = (f, a, b)=>{ let d = "", on = false; for(let i = 0; i<=120; i++){ const x = a+(b-a)*i/120, y = f(x); if(!Number.isFinite(y) || y<y0-.02*(y1-y0) || y>y1+.02*(y1-y0)){ on = false; continue; } d += `${on ? "L" : "M"}${X(x).toFixed(1)} ${Y(y).toFixed(1)}`; on = true; } return d; };
  return { X, Y, curve(k, f, c = {}){ put(k, track(f, c.from??x0, c.to??x1), { stroke:"a", width:3.6, ms:1350, ...c }); }, area(k, f, a, b, c = {}){ s.add(id+k, "path", { d:`M${X(a)} ${Y(0)}${track(f, a, b).replace("M", "L")}L${X(b)} ${Y(0)}Z` }, { fill:"b", fade:.35, ...c }); },
    dot(k, x, y, label, c = {}){ s.dot(id+k, X(x), Y(y), 6.5, { fill:c.c||"c" }); if(label) s.math(id+k+"t", label, X(x)+(c.dx??14), Y(y)+(c.dy??-12), { size:c.size||24, c:c.c||"c", align:c.align||"left" }); } };
}
// A walkthrough of one question. It shows under that question only, so it needs no topics, quiz or practice links.
// walk([question id, subject id, group], title, card, [scene title, figure or null, step, step, ...], ...)
const walk = ([qid, sid, group], title, card, ...scenes)=>LESSONS.push({ id:`walk-${qid}`, title, card, group, tier:"Competition", subjects:sid, topics:[], walks:[qid], practise:[], blurb:"One question worked through, step by step.",
  scenes:scenes.map(([name, draw, first, ...rest])=>scene(draw ? { title:name, fig:true, size:30 } : name, draw ? [first[0], first[1], { ...(first[2]?.options || first[2]?.answer!==undefined ? { ask:first[2] } : first[2]), draw }] : first, ...rest)) });
// A figure in the left half, drawn from real coordinates (y goes up). p: named points; l: lines like "AB" or ["AB", colour, dashed]; c: circles [x, y, radius, colour]; f: filled shapes [points, colour]; t: labels [words, x, y, colour]
const figure = o=>s=>{
  const P = o.p, all = [...Object.values(P), ...(o.c||[]).flatMap(([x, y, r])=>[[x-r, y-r], [x+r, y+r]])], xs = all.map(a=>a[0]), ys = all.map(a=>a[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const k = Math.min(226/(x1-x0), 236/(y1-y0)), X = x=>155+(x-(x0+x1)/2)*k, Y = y=>222-(y-(y0+y1)/2)*k, at = n=>[X(P[n][0]), Y(P[n][1])], mid = [155, 222];
  (o.f||[]).forEach(([n, c], i)=>s.shape("ff"+i, [...n].map(at), { fill:c, fade:.22 }));
  (o.c||[]).forEach(([x, y, r, c = "sub"], i)=>s.path("fc"+i, `M${X(x)-r*k} ${Y(y)}a${r*k} ${r*k} 0 1 0 ${2*r*k} 0a${r*k} ${r*k} 0 1 0 ${-2*r*k} 0`, { stroke:c, width:2.4 }));
  (o.l||[]).forEach((l, i)=>{ const [n, c = "ink", dash] = Array.isArray(l) ? l : [l]; s.line("fl"+i, ...at(n[0]), ...at(n[1]), { stroke:c, width:3, ...(dash ? { dash:"6 6" } : {}) }); });
  Object.keys(P).filter(n=>/^[A-Z]$/.test(n) && !(o.hide||"").includes(n)).forEach(n=>{ const [x, y] = at(n), [dx, dy] = o.d?.[n] || (()=>{ const a = x-mid[0], b = y-mid[1], h = Math.hypot(a, b)||1; return [a/h*17, b/h*17]; })(); s.dot("fd"+n, x, y, 4, { fill:"ink" }); s.text("ft"+n, n, x+dx, y+dy+7, { size:20, bold:true }); });
  (o.t||[]).forEach(([w, x, y, c = "a"], i)=>s.text("fw"+i, w, X(x), Y(y)+6, { size:18, c, bold:true }));
};

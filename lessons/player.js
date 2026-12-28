// Animated lessons. A lesson is a list of scenes; a scene is a list of steps. Each step is one spoken line:
//   { sub:"what the subtitle shows", say:"what the voice reads, if different", do(s){ drawing }, ask:{ a question } }
// Drawing goes through a Stage, which can also jump straight to the end of a step. That is what makes skipping about work.
const LESSONS = [], CUES = {};
// Typesets a line of maths. Letters go italic on their own; "words in quotes" stay upright, and so do sin, cos, ln and the like.
//   ^{2} power   _{1} index   @f{top}{bottom} fraction   @r{inside} root   @b{F} bold vector   @i{from}{to} integral with limits   @c{a}{b} column vector
const UPRIGHT = /^(sin|cos|tan|sec|cosec|cot|ln|log|arcsin|arccos|arctan|max|min|div|curl|grad|det|exp)/, WIDTHS = new Map(); let ruler = null;
function textWidth(text, css){         // the width the browser really draws, so symbols that come from another font are right too
  const key = css+text; if(WIDTHS.has(key)) return WIDTHS.get(key);
  if(!ruler){ const v = document.createElementNS(NS, "svg"); v.setAttribute("class", "ruler"); v.setAttribute("style", "position:absolute;width:0;height:0;overflow:hidden;visibility:hidden"); ruler = v.appendChild(document.createElementNS(NS, "text")); document.body.appendChild(v); }
  if(!ruler.isConnected) document.body.appendChild(ruler.parentNode);
  ruler.style.cssText = css; ruler.textContent = text; const w = ruler.getComputedTextLength(); WIDTHS.set(key, w); return w;
}
function typeset(str, size, bold){
  let at = 0; const src = String(str);
  const run = (text, italic, heavy, sz)=>{ const css = `font-family:var(--font);font-size:${sz}px;font-weight:${heavy||bold ? 700 : 500};white-space:pre;${italic ? "font-style:italic;" : ""}`, w = textWidth(text, css);
    return { w, up:sz*.74, down:sz*.22, draw(g, x, y){ const t = document.createElementNS(NS, "text"); t.textContent = text; t.setAttribute("x", x); t.setAttribute("y", y); t.style.cssText = css; g.appendChild(t); } }; };
  const stroke = (g, d, w)=>{ const p = document.createElementNS(NS, "path"); p.setAttribute("d", d); p.style.cssText = `fill:none;stroke-width:${w};stroke-linejoin:round;stroke-linecap:round;`; g.appendChild(p); };
  const longS = (x, y, sz)=>{ const w = sz*.5; return `M${x+w} ${y-sz*.98}C${x+w*.8} ${y-sz*1.2} ${x+w*.62} ${y-sz*1.06} ${x+w*.56} ${y-sz*.8}L${x+w*.4} ${y+sz*.28}C${x+w*.32} ${y+sz*.56} ${x+w*.16} ${y+sz*.64} ${x} ${y+sz*.46}`; };
  const row = items=>({ w:items.reduce((n, i)=>n+i.w, 0), up:Math.max(0, ...items.map(i=>i.up)), down:Math.max(0, ...items.map(i=>i.down)), draw(g, x, y){ items.forEach(i=>{ i.draw(g, x, y); x += i.w; }); } });
  const arg = sz=>{ if(src[at]!=="{") return null; at++; const r = line(sz, "}"); at++; return r; };
  function line(sz, end){
    const out = [];
    while(at<src.length && src[at]!==end){
      const c = src[at];
      if(c==='"'){ const z = src.indexOf('"', at+1); out.push(run(src.slice(at+1, z), false, false, sz)); at = z+1; }
      else if(c==="^" || c==="_"){ at++; const a = src[at]==="{" ? arg(sz*.64) : run(src[at++], false, false, sz*.64), dy = c==="^" ? -sz*.4 : sz*.2;
        const last = out[out.length-1], both = last && last.script && last.script!==c;      // a power and an index on the same letter sit above each other
        out.push({ w:both ? Math.max(0, a.w-last.w)+sz*.02 : a.w+sz*(last && last.slant ? .09 : .04), up:a.up-dy, down:a.down+dy, script:c, draw(g, x, y){ a.draw(g, both ? x-last.w : x+sz*(c==="^" && last && last.slant ? .07 : .02), y+dy); } }); }
      else if(c==="′"){ at++; const t = run("′", false, false, sz); out.push({ ...t, w:t.w+sz*.12, draw(g, x, y){ t.draw(g, x+sz*.12, y); } }); }
      else if("∫∬∭∮".includes(c)){ const n = { "∬":2, "∭":3 }[c]||1; at++; if(src[at]===" ") at++; const step = sz*.3; out.push({ w:sz*.62+step*(n-1), up:sz*1.12, down:sz*.6, draw(g, x, y){ for(let i = 0; i<n; i++) stroke(g, longS(x+step*i, y, sz), Math.max(2, sz*.075)); if(c==="∮"){ const X = x+sz*.24, Y = y-sz*.26, R = sz*.17; stroke(g, `M${X-R} ${Y}A${R} ${R} 0 1 1 ${X+R} ${Y}A${R} ${R} 0 1 1 ${X-R} ${Y}`, Math.max(1.6, sz*.05)); } } }); }
      else if(c==="@"){ const k = src[at+1]; at += 2;
        if(k==="f"){ const n = arg(sz*.8), d = arg(sz*.8), w = Math.max(n.w, d.w)+sz*.24, mid = -sz*.27; out.push({ w:w+sz*.16, up:n.up+n.down+sz*.12-mid, down:d.up+d.down+sz*.14+mid, draw(g, x, y){ x += sz*.08; n.draw(g, x+(w-n.w)/2, y+mid-sz*.12-n.down); d.draw(g, x+(w-d.w)/2, y+mid+sz*.14+d.up); stroke(g, `M${x} ${y+mid}H${x+w}`, Math.max(1.6, sz*.055)); } }); }
        else if(k==="r"){ const a = arg(sz), h = a.up+sz*.12, l = sz*.5; out.push({ w:a.w+l+sz*.1, up:h+3, down:a.down, draw(g, x, y){ stroke(g, `M${x+sz*.05} ${y-sz*.24}L${x+sz*.15} ${y-sz*.3}L${x+sz*.28} ${y+a.down*.6}L${x+l-sz*.06} ${y-h}H${x+l+a.w+sz*.05}`, Math.max(1.6, sz*.055)); a.draw(g, x+l, y); } }); }
        else if(k==="b"){ at++; const z = src.indexOf("}", at); out.push(run(src.slice(at, z), false, true, sz)); at = z+1; }
        else if(k==="i"){ const lo = arg(sz*.55), hi = arg(sz*.55), w = sz*.5; out.push({ w:w+Math.max(lo.w, hi.w)+sz*.12, up:sz*1.12, down:sz*.62, draw(g, x, y){ stroke(g, longS(x, y, sz), Math.max(2, sz*.075)); hi.draw(g, x+w+sz*.08, y-sz*.72); lo.draw(g, x+w*.62, y+sz*.62); } }); }
        else if(k==="c"){ const parts = []; while(src[at]==="{") parts.push(arg(sz*.82)); const w = Math.max(...parts.map(p=>p.w)), lh = sz*1.05, h = lh*parts.length, top = -sz*.27-h/2; out.push({ w:w+sz*.62, up:-top+4, down:h+top+4, draw(g, x, y){ parts.forEach((p, i)=>p.draw(g, x+sz*.3+(w-p.w)/2, y+top+lh*(i+.74))); const b = (X, s)=>stroke(g, `M${X+s*sz*.16} ${y+top}Q${X-s*sz*.08} ${y+top+h/2} ${X+s*sz*.16} ${y+top+h}`, Math.max(1.8, sz*.06)); b(x+sz*.08, 1); b(x+w+sz*.54, -1); } }); } }
      else if(/[A-Za-zα-ωϕ]/.test(c)){ const f = src.slice(at).match(UPRIGHT); if(f){ out.push(run(f[0]+(/[\w@α-ω]/.test(src[at+f[0].length]||"") ? "\u2009" : ""), false, false, sz)); at += f[0].length; } else { out.push({ ...run(c, true, false, sz), slant:true }); at++; } }
      else { let z = at; while(z<src.length && src[z]!==end && !/["^_@A-Za-zα-ωϕ∫∬∭∮′]/.test(src[z])) z++; out.push(run(src.slice(at, z), false, false, sz)); at = z; }
    }
    return row(out);
  }
  return line(size, null);
}
var NS = "http://www.w3.org/2000/svg", DONE_KEY = "alevel_maths_lessons_v1", SET_KEY = "alevel_maths_lesson_settings_v1";
const load = (k, d)=>{ try{ return JSON.parse(localStorage.getItem(k)) || d; }catch(e){ return d; } }, save = (k, v)=>{ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} };
const esc = t=>String(t).replace(/[&<>"]/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const clockText = t=>`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2, "0")}`;
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const paint = c=>!c ? "none" : /^(ink|sub|panel|line|a|b|c|d|good|bad|accent)$/.test(c) ? `var(--${c})` : c;

class Stage {
  constructor(svg){ this.svg = svg; this.instant = false; this.reset(); }
  reset(){ this.svg.replaceChildren(); this.items = {}; this.tweens = new Map(); this.later = []; }
  // ---- things to draw. Each has an id, so later steps can move or change it.
  add(id, tag, p, o = {}){
    if(this.items[id]) this.items[id].el.remove();
    const el = document.createElementNS(NS, tag), it = this.items[id] = { el, tag, p:{ x:0, y:0, o:1, s:1, r:0, draw:1, ...p } };
    if(o.fill!==undefined) el.style.fill = paint(o.fill);
    if(o.fade) el.style.fillOpacity = o.fade;
    if(o.stroke){ el.style.stroke = paint(o.stroke); el.style.strokeWidth = o.width||3; el.style.strokeLinejoin = "round"; el.style.strokeLinecap = o.dash ? "butt" : "round"; if(o.dash) el.style.strokeDasharray = o.dash; }
    const parent = o.in ? this.items[o.in].el : this.svg;
    if(o.back && parent.firstChild) parent.insertBefore(el, parent.firstChild); else parent.appendChild(el);
    this.put(it);
    if(o.enter==="draw"){ el.setAttribute("pathLength", 1); it.drawn = true; it.p.draw = 0; this.put(it); this.to(id, { draw:1 }, o.ms||950); }
    else if(o.enter!==false){ const y = it.p.y; it.p.o = 0; if(o.enter==="rise") it.p.y = y+14; this.put(it); this.to(id, { o:p.o??1, y }, o.ms||520); }
    return it;
  }
  group(id, o = {}){ return this.add(id, "g", { x:o.x||0, y:o.y||0 }, { ...o, enter:o.enter||false }); }
  text(id, str, x, y, o = {}){
    const it = this.add(id, "text", { x, y }, { fill:o.c||"ink", in:o.in, enter:o.enter===undefined ? "rise" : o.enter });
    it.el.setAttribute("text-anchor", { left:"start", right:"end" }[o.align] || "middle"); it.el.style.fontSize = (o.size||34)+"px"; it.el.style.fontWeight = o.bold ? 700 : 500; this.write(it.el, str); return it;
  }
  // Maths with fractions, roots and so on, for lines of working. See typeset() for the marks it understands.
  math(id, str, x, y, o = {}){
    const it = this.add(id, "g", { x, y }, { in:o.in, enter:o.enter===undefined ? "rise" : o.enter }); it.math = true; it.p.fit = 1;
    const box = typeset(str, o.size||34, !!o.bold); let k = Math.min(1, (o.fit||590)/box.w); it.el.style.fill = it.el.style.stroke = paint(o.c||"ink"); it.el.style.strokeWidth = 0;
    const g = document.createElementNS(NS, "g"); g.setAttribute("transform", `scale(${k}) translate(${o.align==="left" ? 0 : o.align==="right" ? -box.w : -box.w/2} 0)`); box.draw(g, 0, 0); it.el.appendChild(g); return it;
  }
  write(el, str){       // *x* is a letter in italics, ^2 a power
    el.replaceChildren(); let up = false;
    for(const m of String(str).matchAll(/\*([^*]+)\*|\^(\S)|([^*^]+)/g)){
      const t = document.createElementNS(NS, "tspan"); t.textContent = m[1] ?? m[2] ?? m[3];
      if(m[1]) t.style.fontStyle = "italic";
      if(m[2]){ t.setAttribute("dy", "-.42em"); t.style.fontSize = ".62em"; up = true; } else if(up){ t.setAttribute("dy", ".26em"); up = false; }
      el.appendChild(t);
    }
    el.setAttribute("xml:space", "preserve"); el.style.whiteSpace = "pre";
  }
  retext(id, str){ this.write(this.items[id].el, str); }
  line(id, x1, y1, x2, y2, o = {}){ return this.add(id, "path", { d:`M${x1} ${y1}L${x2} ${y2}` }, { stroke:"ink", fill:null, enter:o.dash ? "fade" : "draw", ...o }); }
  path(id, d, o = {}){ return this.add(id, "path", { d }, { stroke:"ink", fill:null, enter:o.dash ? "fade" : "draw", ...o }); }
  shape(id, pts, o = {}){ return this.add(id, "polygon", { pts }, { fill:"a", fade:.18, stroke:o.fill||"a", ...o }); }
  rect(id, x, y, w, h, o = {}){ return this.add(id, "rect", { x, y, w, h, rx:o.rx||0 }, { fill:"a", ...o }); }   // x, y is the corner
  dot(id, x, y, r, o = {}){ return this.add(id, "circle", { x, y, rad:r }, { fill:"a", ...o }); }
  // The shaft and the head are separate paths: Chrome can draw one joined path with stray streaks, and the head should come last.
  arrow(id, x1, y1, x2, y2, o = {}){
    const a = Math.atan2(y2-y1, x2-x1), h = t=>`${(x2-11*Math.cos(a+t)).toFixed(1)} ${(y2-11*Math.sin(a+t)).toFixed(1)}`, enter = o.enter ?? (o.dash ? "fade" : "draw"), draw = enter==="draw";
    const it = this.add(id, "g", {}, { stroke:"ink", fill:null, width:2.5, ...o, enter:draw ? false : enter });
    it.arrow = [`M${x1} ${y1}L${x2} ${y2}`, `M${h(.5)}L${x2} ${y2}L${h(-.5)}`].map(d=>{ const p = document.createElementNS(NS, "path"); p.setAttribute("d", d); it.el.appendChild(p); return p; });
    it.arrow[1].style.strokeDasharray = "none";
    if(draw){ it.arrow[0].setAttribute("pathLength", 1); it.p.draw = 0; it.drawn = true; this.put(it); this.to(id, { draw:1 }, o.ms||950); }
    return it;
  }
  _boxOf(target){
    if(Array.isArray(target)) return { x:target[0], y:target[1], w:target[2], h:target[3] };
    const ids = Array.isArray(target) ? target : [target];
    let x1 = Infinity, y1 = Infinity, x2 = -Infinity, y2 = -Infinity;
    for(const id of ids){
      const it = this.items[id]; if(!it) continue;
      let bb; try{ bb = it.el.getBBox(); }catch(e){ continue; }
      if(!bb || (bb.width<=0 && bb.height<=0)) continue;
      const gx = this.tweens.get(id+"/x")?.to ?? it.p.x, gy = this.tweens.get(id+"/y")?.to ?? it.p.y;
      x1 = Math.min(x1, gx+bb.x); y1 = Math.min(y1, gy+bb.y); x2 = Math.max(x2, gx+bb.x+bb.width); y2 = Math.max(y2, gy+bb.y+bb.height);
    }
    return Number.isFinite(x1) ? { x:x1, y:y1, w:x2-x1, h:y2-y1 } : null;
  }
  focusLine(mathId, c = "a"){
    const ids = Array.isArray(mathId) ? mathId : [mathId];
    let x1 = Infinity, y1 = Infinity, x2 = -Infinity, y2 = -Infinity;
    for(const id of ids){
      const b = this._boxOf(id); if(!b) continue;
      x1 = Math.min(x1, b.x); y1 = Math.min(y1, b.y); x2 = Math.max(x2, b.x+b.w); y2 = Math.max(y2, b.y+b.h);
    }
    if(!Number.isFinite(x1)) return;
    const px = 14, py = 7, x = Math.max(16, x1-px), y = Math.max(4, y1-py), w = Math.min(634-x, x2-x1+px*2), h = Math.min(396-y, y2-y1+py*2);
    const ptrX = Math.max(10, x-6), ptrY = y+h/2;
    if(!this.items._hl){
      const hl = this.add("_hl", "rect", { x, y, w, h, rx:10 }, { fill:c, fade:.09, stroke:c, width:1.5, enter:"fade", ms:320, back:true });
      hl.el.style.strokeOpacity = ".24";
      this.add("_ptr", "path", { x:ptrX, y:ptrY, d:"M-8 -5.5L2 0L-8 5.5Z" }, { fill:c, enter:"fade", ms:320 });
    } else {
      const hl = this.items._hl.el, ptr = this.items._ptr.el;
      hl.style.transition = ptr.style.transition = this.instant ? "none" : "fill .3s,stroke .3s";
      hl.style.fill = hl.style.stroke = ptr.style.fill = paint(c);
      this.to("_hl", { x, y, w, h, o:1 }, 360);
      this.to("_ptr", { x:ptrX, y:ptrY, o:1 }, 360);
    }
  }
  _curveArrow(id, x1, y1, x2, y2, bend, o = {}){
    const dx = x2-x1, dy = y2-y1, dist = Math.hypot(dx, dy) || 1, nx = -dy/dist, ny = dx/dist;
    const cx = (x1+x2)/2 + nx*bend, cy = (y1+y2)/2 + ny*bend;
    const a = Math.atan2(y2-cy, x2-cx), h = t=>`${(x2-11*Math.cos(a+t)).toFixed(1)} ${(y2-11*Math.sin(a+t)).toFixed(1)}`;
    const shaft = bend ? `M${x1} ${y1}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x2} ${y2}` : `M${x1} ${y1}L${x2} ${y2}`;
    const enter = o.enter ?? (o.dash ? "fade" : "draw"), draw = enter==="draw";
    const it = this.add(id, "g", {}, { stroke:o.c||"b", fill:null, width:o.width||2.8, dash:o.dash, in:o.in, enter:draw ? false : enter, ms:o.ms });
    it.arrow = [shaft, `M${h(.5)}L${x2} ${y2}L${h(-.5)}`].map(d=>{ const p = document.createElementNS(NS, "path"); p.setAttribute("d", d); it.el.appendChild(p); return p; });
    it.arrow[1].style.strokeDasharray = "none";
    if(draw){ it.arrow[0].setAttribute("pathLength", 1); it.p.draw = 0; it.drawn = true; this.put(it); this.to(id, { draw:1 }, o.ms||950); }
    return it;
  }
  spot(id, target, o = {}){
    const b = this._boxOf(target); if(!b) return null;
    const pad = Array.isArray(target) ? (o.pad ?? 0) : (o.pad ?? 8), c = o.c || "b";
    const w = b.w + pad*2, h = b.h + pad*2, cx = b.x - pad + w/2, cy = b.y - pad + h/2;
    const it = this.add(id, "rect", { x:cx, y:cy, w, h, rx:o.rx ?? 10, mid:true }, { fill:c, fade:o.fade ?? .16, stroke:o.stroke ?? c, width:o.width ?? 2, enter:o.enter ?? "fade", ms:o.ms, in:o.in, back:true });
    it.el.style.strokeOpacity = String(o.strokeOpacity ?? .5);
    if(o.pulse!==false && !this.instant && !calm.matches) this.tweens.set(id+"/s", { it, k:"s", to:1, ms:650*this._scale(), start:performance.now()+220*this._scale(), from:1, bump:.06 });
    return it;
  }
  point(id, x, y, fx, fy, label, o = {}){
    const c = o.c || "b", bend = o.bend || 0, sz = o.size || 19;
    const dx = x-fx, dy = y-fy, dist = Math.hypot(dx, dy) || 1, r = o.r || 4.5;
    const tx = x - (dx/dist)*(r+3), ty = y - (dy/dist)*(r+3);
    const g = this.group(id, { in:o.in, enter:false });
    this._curveArrow(id+"_a", fx, fy, tx, ty, bend, { c, width:o.width||2.8, dash:o.dash, enter:o.enter, ms:o.ms, in:id });
    this.dot(id+"_d", x, y, r, { fill:c, enter:o.enter===false ? false : "fade", ms:380, in:id });
    if(label){
      const horiz = Math.abs(fx-x) >= Math.abs(fy-y);
      const align = o.align || (horiz ? (fx<x ? "right" : "left") : "middle");
      const lx = fx + (o.dx ?? (horiz ? (fx<x ? -8 : 8) : 0)), ly = fy + (o.dy ?? (horiz ? sz*.32 : (fy<y ? -10 : sz+4)));
      this.text(id+"_t", label, lx, ly, { size:sz, c, bold:o.bold ?? true, align, enter:o.enter===false ? false : "fade", in:id });
    }
    return g;
  }
  arc(id, x1, y1, x2, y2, bend = -36, label = "", o = {}){
    const c = o.c || "b", sz = o.size || 19;
    const dx = x2-x1, dy = y2-y1, dist = Math.hypot(dx, dy) || 1, nx = -dy/dist, ny = dx/dist;
    const g = this.group(id, { in:o.in, enter:false });
    this._curveArrow(id+"_a", x1, y1, x2, y2, bend, { c, width:o.width||2.8, dash:o.dash, enter:o.enter, ms:o.ms, in:id });
    if(label){
      const bx = (x1+x2)/2 + .5*nx*bend, by = (y1+y2)/2 + .5*ny*bend, sgn = bend<0 ? -1 : 1;
      const lx = bx + sgn*nx*16 + (o.dx||0), ly = by + sgn*ny*16 + (sgn*ny>0 ? sz*.55 : 4) + (o.dy||0);
      this.text(id+"_t", label, lx, ly, { size:sz, c, bold:o.bold ?? true, align:o.align || "middle", enter:o.enter===false ? false : "fade", in:id });
    }
    return g;
  }
  ring(id, x, y, r = 18, o = {}){
    const d = `M${r} 0A${r} ${r} 0 1 0 ${-r} 0A${r} ${r} 0 1 0 ${r} 0`;
    const it = this.add(id, "path", { x, y, d }, { stroke:o.stroke||o.c||"b", fill:null, width:o.width||3.2, dash:o.dash, enter:o.enter ?? (o.dash ? "fade" : "draw"), ms:o.ms||780, in:o.in });
    if(o.pulse!==false && !this.instant && !calm.matches) this.tweens.set(id+"/s", { it, k:"s", to:1, ms:650*this._scale(), start:performance.now()+(o.enter===false ? 0 : 420*this._scale()), from:1, bump:.14 });
    return it;
  }
  callout(id, x, y, text, o = {}){
    const c = o.c || "b", sz = o.size || 19, px = o.px ?? 12, py = o.py ?? 6;
    const css = `font-family:var(--font);font-size:${sz}px;font-weight:700;white-space:pre;`;
    const w = textWidth(String(text), css) + px*2, h = sz + py*2;
    const g = this.group(id, { x, y, in:o.in, enter:o.enter===undefined ? "rise" : o.enter, ms:o.ms });
    const r = this.add(id+"_r", "rect", { x:0, y:0, w, h, rx:o.rx ?? h/2, mid:true }, { fill:c, fade:o.fade ?? .14, stroke:c, width:o.width ?? 2, enter:false, in:id });
    r.el.style.strokeOpacity = String(o.strokeOpacity ?? .6);
    this.text(id+"_t", text, 0, sz*.35, { size:sz, c, bold:true, enter:false, in:id });
    return g;
  }
  put({ el, tag, p, drawn, arrow }){
    const set = (k, v)=>el.setAttribute(k, v);
    set("transform", `translate(${p.x} ${p.y})${p.r ? ` rotate(${p.r})` : ""}${p.s!==1 ? ` scale(${p.s})` : ""}`); el.style.opacity = p.o;
    if(tag==="rect"){ set("width", Math.max(0, p.w)); set("height", Math.max(0, p.h)); set("rx", p.rx||0); if(p.mid){ set("x", -p.w/2); set("y", -p.h/2); } }
    if(tag==="circle") set("r", p.rad);
    if(tag==="polygon") set("points", p.pts.join(" "));
    if(arrow && drawn){ arrow[0].style.strokeDasharray = p.draw>=1 ? "none" : `${Math.max(.0001, p.draw)} 2`; arrow[1].style.opacity = Math.max(0, (p.draw-.85)/.15); }
    if(tag==="path"){ set("d", p.d); if(drawn) el.style.strokeDasharray = p.draw>=1 ? "none" : `${Math.max(.0001, p.draw)} 2`; }
  }
  // ---- changes
  _scale(){ return 1/Math.max(.75, Math.min(1.5, (typeof P!=="undefined" && P?.rate) || 1)); }
  to(id, props, ms = 780, wait = 0){
    const it = this.items[id]; if(!it) throw new Error("Nothing on the stage called "+id);
    if(this.instant || calm.matches){ Object.assign(it.p, props); for(const k in props) this.tweens.delete(id+"/"+k); this.put(it); return; }
    const sc = this._scale();
    for(const k in props) this.tweens.set(id+"/"+k, { it, k, to:props[k], ms:ms*sc, start:performance.now()+wait*sc, from:null });
    wake();
  }
  hide(...ids){ ids.forEach(id=>this.to(id, { o:0 }, 300)); }
  show(...ids){ ids.forEach(id=>this.to(id, { o:1 }, 300)); }
  dim(...ids){ ids.forEach(id=>this.to(id, { o:.35 }, 300)); }
  colour(id, c){ const { el:e, arrow } = this.items[id]; e.style.transition = this.instant ? "none" : "fill .3s,stroke .3s"; if(arrow || e.tagName==="path") e.style.stroke = paint(c); else e.style.fill = paint(c); }
  pulse(...ids){ if(this.instant || calm.matches) return; const sc = this._scale(); ids.forEach(id=>this.tweens.set(id+"/s", { it:this.items[id], k:"s", to:1, ms:650*sc, start:performance.now(), from:1, bump:.18 })); wake(); }
  at(part, fn){ this.later.push({ part, fn }); this.later.sort((a, b)=>a.part-b.part); }
  flush(){ while(this.later.length) this.later.shift().fn(); }          // run fn part-way (0 to 1) through the spoken line
  frame(now){
    const touched = new Set(), ease = t=>t<.5 ? 4*t*t*t : 1-Math.pow(-2*t+2, 3)/2;
    for(const [key, w] of this.tweens){
      if(now<w.start) continue;
      if(w.from===null) w.from = w.it.p[w.k];
      const k = Math.min(1, (now-w.start)/w.ms), e = ease(k), mix = (a, b)=>a+(b-a)*e;
      w.it.p[w.k] = k===1 ? w.to : w.bump ? 1+w.bump*Math.sin(Math.PI*k) : Array.isArray(w.to) ? w.to.map((q, i)=>q.map((v, j)=>mix(w.from[i][j], v))) : typeof w.to==="number" ? mix(w.from, w.to) : w.to;
      touched.add(w.it); if(k===1) this.tweens.delete(key);
    }
    touched.forEach(it=>this.put(it));
  }
  finish(){ this.instant = true; for(const [, w] of this.tweens){ w.it.p[w.k] = w.to; this.put(w.it); } this.tweens.clear(); this.instant = false; }
  // ---- equations: written about the equals sign, so the signs line up down the page
  eq(id, left, right, y, o = {}){ const x = o.x||320, z = o.size||36; this.group(id); this.text(id+"L", left, x-24, y, { size:z, align:"right", c:o.c, bold:o.bold, in:id }); this.text(id+"E", "=", x, y, { size:z, c:o.c, bold:o.bold, in:id }); this.text(id+"R", right, x+24, y, { size:z, align:"left", c:o.c, bold:o.bold, in:id }); }
  both(id, what, y, c = "b"){ this.text(id+"1", what, 92, y, { size:27, c }); this.text(id+"2", what, 548, y, { size:27, c }); }
}

let P = null, raf = 0;                          // the lesson being played
function wake(){ if(!raf) raf = requestAnimationFrame(loop); }
function loop(now){ raf = 0; if(!P) return; P.stage.frame(now); tick(now); if(P.playing || P.stage.tweens.size) wake(); }
const playRate = ()=>(P.lesson.paced ? 1 : .92)*P.rate;
function clearHold(){
  if(!P) return;
  P.holdUntil = 0; P.holdStart = 0; P.holdKind = null; P.waitingStep = false;
  const hb = $("#holdBar"); if(hb){ hb.classList.remove("on"); hb.firstElementChild.style.transform = "scaleX(0)"; }
  const sn = $("#stepNext"); if(sn) sn.hidden = true;
}
function startHold(now, ms, kind){
  P.holdStart = now; P.holdUntil = now + ms; P.holdKind = kind;
  if(!P.silent && !P.audio.paused) P.audio.pause();
  const hb = $("#holdBar"); if(hb){ hb.classList.add("on"); hb.firstElementChild.style.transform = "scaleX(0)"; }
  wake();
}

// The timings, but only if they were made for these steps. A lesson edited since its voiceover was recorded plays with subtitles, not the wrong words.
const recorded = l=>{ const c = CUES[l.id]; return c && c.length===l.scenes.reduce((n, s)=>n+s.steps.length, 0) ? c : null; };
function flatten(lesson){
  const cues = recorded(lesson) || [], out = []; let at = 0;
  lesson.scenes.forEach((sc, si)=>sc.steps.forEach((st, i)=>{ const long = Math.max(2.4, st.sub.length/14), [from, to] = cues[out.length] || [at, at+long]; at = to+.6; out.push({ ...st, scene:si, first:i===0, from, to }); }));
  out.forEach((s, i)=>{ s.end = out[i+1] ? out[i+1].from : s.to+.5; });
  return out;
}
const lessonLength = l=>flatten(l).at(-1).end;

function run(i, instant){
  const { stage, steps } = P, st = steps[i];
  if(st.first) stage.reset();
  stage.finish(); stage.instant = instant; stage.later = [];
  if(st.do) st.do(stage);
  if(instant) stage.flush();
  stage.instant = false;
}
// Puts the picture, subtitle and sound at one step, as if everything before it had already been watched.
function goStep(i, play = P.playing, t){
  i = Math.max(0, Math.min(P.steps.length-1, i)); clearHold(); closeAsk();
  const st = P.steps[i]; let j = i; while(!P.steps[j].first) j--;
  for(; j<i; j++) run(j, true);
  P.i = i; P.time = t ?? st.from; P.audio.currentTime = P.time; run(i, false); paintNow(); play ? start() : pause();
}
function seekTo(t){ clearHold(); let i = P.steps.findIndex(s=>t<s.end); if(i<0) i = P.steps.length-1; goStep(i, P.playing, Math.max(t, P.steps[i].from)); if(!P.playing){ P.stage.flush(); P.stage.finish(); } }
function nowAt(){                               // if the sound can't load, a clock keeps the subtitles and pictures going
  if(P.silent){ const n = performance.now(); if(P.playing) P.time += (n-P.tickAt)/1000*playRate(); P.tickAt = n; return P.time; }
  return P.time = P.audio.currentTime;
}
function tick(now = performance.now()){
  if(!P || !P.playing) return;
  const st = P.steps[P.i], len = Math.max(.01, st.to-st.from);
  if(P.holdUntil){
    const frac = Math.min(1, Math.max(0, (now-P.holdStart)/Math.max(1, P.holdUntil-P.holdStart)));
    const hb = $("#holdBar"); if(hb){ hb.classList.add("on"); hb.firstElementChild.style.transform = `scaleX(${frac})`; }
    if(now<P.holdUntil){ paintNow(); return; }
    const kind = P.holdKind; clearHold();
    if(kind==="ask"){ pause(); openAsk(st.ask, P.i); return; }
    if(kind==="end"){ pause(); finished(); return; }
    P.i++; const next = P.steps[P.i]; P.time = next.from;
    if(!P.silent){ P.audio.currentTime = next.from; P.audio.playbackRate = playRate(); const p = P.audio.play(); if(p) p.catch(()=>{}); }
    else P.tickAt = now;
    run(P.i, false); paintNow(); return;
  }
  const t = nowAt();
  while(P.stage.later.length && t>=st.from+P.stage.later[0].part*len) P.stage.later.shift().fn();
  if(t>=st.to || P.audio.ended){
    P.stage.flush();
    const nextStep = P.steps[P.i+1], audioGap = nextStep ? Math.max(0, nextStep.from-st.to) : 0;
    if(st.ask && !P.answered.has(P.i)){ startHold(now, (.25/P.rate)*1000, "ask"); return; }
    if(P.i===P.steps.length-1){ startHold(now, (.40/P.rate)*1000, "end"); return; }
    if(P.stepPause){ pause(); P.waitingStep = true; const sn = $("#stepNext"); if(sn) sn.hidden = false; return; }
    const target = nextStep.first ? 2.10 : (st.do ? 1.35 : 1.00);
    const extraHold = Math.max(0, target-audioGap)/P.rate;
    if(t>=st.end-.06 || P.audio.ended){
      if(extraHold>.04){ startHold(now, extraHold*1000, "next"); return; }
      P.i++; run(P.i, false);
    }
  }
  paintNow();
}
function start(){
  clearHold();
  P.playing = true; P.tickAt = performance.now(); $(".big-play").hidden = true; $("#finish").hidden = true;
  if(!P.silent){ P.audio.playbackRate = playRate(); const p = P.audio.play(); if(p) p.catch(e=>{ if(!P || e.name==="AbortError") return; if(e.name==="NotAllowedError") pause(); else goSilent(); }); }
  paintNow(); wake();
}
function goSilent(){ if(P.silent) return; P.silent = true; P.tickAt = performance.now(); $("#note").textContent = "The voiceover couldn't load, so this is playing with subtitles only."; if(P.playing) wake(); }
function pause(){ clearHold(); P.playing = false; P.audio.pause(); paintNow(); }
function toggle(){ if(P.playing) return pause(); if(P.waitingStep) return goStep(P.i+1, true); if(!$("#ask").hidden){ skipAsk(); return; } if(P.over){ P.over = false; P.answered.clear(); P.first = {}; return goStep(0, true); } start(); }

const $ = s=>document.querySelector(s);
const ICON = { full:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h6v2.5H6.5V10H4zM14 4h6v6h-2.5V6.5H14zM4 14h2.5v3.5H10V20H4zM17.5 14H20v6h-6v-2.5h3.5z"/></svg>', play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg>', pause:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4.5h4.2v15H6zM13.8 4.5H18v15h-4.2z"/></svg>', back:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5h3v14H5zM20 5v14L9.5 12z"/></svg>', next:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 5h3v14h-3zM4 5l10.5 7L4 19z"/></svg>' };
function paintNow(){
  const st = P.steps[P.i];
  if(P.shown!==P.i){ P.shown = P.i; $("#cap").textContent = st.sub;
    document.querySelectorAll(".script button").forEach((b, i)=>{ if(i===P.i){ b.setAttribute("aria-current", "true"); const box = b.closest(".script"); if(box.offsetParent && !box.matches(":hover")) box.scrollTop = b.offsetTop-box.offsetTop-90; } else b.removeAttribute("aria-current"); });
    document.querySelectorAll(".chaps button").forEach((b, i)=>i===st.scene ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current")); }
  if(P.wasPlaying!==P.playing){ P.wasPlaying = P.playing; const b = $("#play"); b.innerHTML = P.playing ? ICON.pause : ICON.play; b.setAttribute("aria-label", P.playing ? "Pause" : "Play"); }
  if(!P.dragging){ $("#seek").value = P.time; $("#seek").setAttribute("aria-valuetext", `${clockText(P.time)} of ${clockText(P.length)}`); }
  const c = clockText(P.time)+" / "+clockText(P.length); if($("#time").textContent!==c) $("#time").textContent = c;
}

// ---------- questions in the lesson ----------
// Confetti thrown up from something on the page. It only moves and fades, so it stays smooth on slow phones, and it clears itself away.
function celebrate(from, n = 24){
  if(calm.matches || !from || !from.animate) return;
  const box = from.getBoundingClientRect(), layer = document.createElement("div"); layer.className = "confetti"; layer.setAttribute("aria-hidden", "true");
  const x = Math.min(innerWidth-20, Math.max(20, box.left+Math.min(box.width/2, 220))), y = Math.min(innerHeight-40, Math.max(60, box.top+box.height/2)), wide = Math.min(innerWidth*.5, n>40 ? 460 : 200);
  (document.fullscreenElement || document.body).appendChild(layer);
  const falls = Array.from({ length:n }, (_, i)=>{ const b = document.createElement("i"), dx = (Math.random()*2-1)*wide, up = 90+Math.random()*(n>40 ? 300 : 130), spin = (Math.random()*2-1)*720; b.className = "bit"+i%5+(i%3 ? "" : " star"); b.style.left = x+"px"; b.style.top = y+"px"; layer.appendChild(b);
    return b.animate([{ transform:"translate(0,0) scale(.4)", opacity:1 }, { transform:`translate(${dx*.7}px,${-up}px) rotate(${spin*.5}deg) scale(1)`, opacity:1, offset:.38, easing:"cubic-bezier(.4,0,.9,.6)" }, { transform:`translate(${dx}px,${up*.7+90}px) rotate(${spin}deg) scale(.8)`, opacity:0 }], { duration:950+Math.random()*(n>40 ? 1100 : 450), easing:"cubic-bezier(.15,.7,.4,1)", fill:"forwards" }).finished; });
  Promise.allSettled(falls).then(()=>layer.remove());
}
const sayRight = ["That's right.", "Correct.", "Yes, well done."];
function closeAsk(){ if(typeof Voice!=="undefined") Voice.stop(); $("#ask").hidden = true; $("#ask").replaceChildren(); P.asking = null; }
function skipAsk(){ const i = P.asking; if(typeof i==="string"){ const q = P.lesson.prior[+i.slice(1)]; P.first[i] = false; const fb = $("#ask .fb"); fb.className = "fb"; fb.textContent = q.why; if(typeof Voice!=="undefined") Voice.tell(q.why); const s = $("#skip"); s.textContent = "Carry on"; s.classList.remove("quiet"); s.onclick = ()=>moveOn(i); return; } if(!(i in P.first)) P.first[i] = false; moveOn(i); }
function moveOn(i){ if(typeof i==="string") return quiz(+i.slice(1)+1); P.answered.add(i); if(i+1<P.steps.length) goStep(i+1, true); else { closeAsk(); finished(); } $("#play").focus({ preventScroll:true }); if(innerWidth<860) $(".screen").scrollIntoView({ block:"start", behavior:calm.matches ? "auto" : "smooth" }); }
// The quick check before a lesson: a few questions on what it builds on, and where to go for anything shaky.
function quiz(k){
  const list = P.lesson.prior; $(".big-play").hidden = true; closeAsk();
  if(k<list.length){ $("#cap").textContent = `Quick check: question ${k+1} of ${list.length}`; return openAsk(list[k], "p"+k); }
  const shaky = list.filter((q, i)=>!P.first["p"+i]), box = $("#ask"), sid = FROM.get("subject") || P.lesson.practise[0][0]; box.hidden = false; $("#cap").textContent = "Quick check finished";
  box.innerHTML = `<h2 tabindex="-1">${shaky.length ? "A few things to brush up on" : "You're ready for this lesson"}</h2>${shaky.length ? `<ul class="shaky">${shaky.map(q=>`<li>${esc(q.why)}${q.see ? ` <a href="${HOME}?${new URLSearchParams({ learn:q.see, subject:sid })}">Learn ${esc(q.see)}</a>` : ""}</li>`).join("")}</ul>` : ""}<div class="row"><button class="btn" id="go">Start lesson</button></div>`;
  $("#go").onclick = ()=>goStep(0, true); box.querySelector("h2").focus({ preventScroll:true });
}
// What someone types as a number: "£4.50", "12 cm²", "x = 3", "3/4", "1 1/2", "1,200", "5%". Anything else is NaN.
function readNumber(text){
  const t = text.trim().replace(/[−–]/g, "-").replace(/^[a-zθ]\s*=\s*/i, "").replace(/^(-?)£\s*/, "$1").replace(/(\d)\s*(?:%|°|p|[a-z]{1,8}(?:\/[a-z]{1,8})?[²³]?)$/i, "$1").replace(/,(?=\d{3}(?!\d))/g, "").trim();
  const f = t.match(/^(-?)(?:(\d+)\s+)?(\d+)\s*\/\s*(\d+)$/); if(f) return +f[4] ? (f[1] ? -1 : 1)*((+f[2]||0)+f[3]/f[4]) : NaN;
  return /^-?\s*(\d+\.?\d*|\.\d+)$/.test(t) ? Number(t.replace(/\s/g, "")) : NaN;
}
function openAsk(q, i){
  clearHold();
  const box = $("#ask"); P.asking = i; box.hidden = false;
  const body = q.options ? `<div class="opts">${q.options.map((o, k)=>`<button class="opt" data-k="${k}">${esc(o[0])}</button>`).join("")}</div>`
    : q.sliders ? q.sliders.map((s, k)=>`<label class="slide"><span>${esc(s.label)}</span><input type="range" data-k="${k}" min="${s.min}" max="${s.max}" step="${s.step||1}" value="${s.value}"><output></output></label>`).join("")
    : typeof q.answer==="object" ? `<form class="num many">${Object.keys(q.answer).map((l, k)=>`<label>${esc(l)}<input inputmode="text" autocomplete="off" autocapitalize="off" enterkeyhint="${k ? "done" : "next"}"></label>`).join("")}<button class="btn">Check</button></form>`   // one box for each unknown
    : `<form class="num"><label for="numIn">${esc(q.label||"Your answer")}</label><input id="numIn" inputmode="text" autocomplete="off" autocapitalize="off" enterkeyhint="done"><span>${esc(q.unit||"")}</span><button class="btn">Check</button></form>`;
  box.innerHTML = `<h2 tabindex="-1">${esc(q.q)}</h2>${body}<p class="fb" role="status"></p><div class="row"><button class="btn quiet" id="skip">${q.sliders ? "Carry on" : "Show me"}</button></div>`;
  const fb = box.querySelector(".fb"), say = (t, c)=>{ fb.className = "fb "+c; fb.textContent = t; if(voice) Voice.tell(t); };
  const voice = typeof Voice!=="undefined" ? Voice.attach(box, q) : null;       // the microphone button; the offline app leaves voice.js out
  const right = msg=>{ const firstGo = !(i in P.first); if(firstGo) P.first[i] = true; P.streak = firstGo ? (P.streak||0)+1 : 0; say((msg || sayRight[(+i||0)%3])+(P.streak>2 ? ` That's ${P.streak} in a row.` : ""), "good"); celebrate(box.querySelector(".opt.right") || box.querySelector(".num input") || box, firstGo ? 26 : 12); box.querySelectorAll(".opt,.num input,.num button").forEach(e=>e.disabled = true); if(voice) voice.done(); const s = $("#skip"); s.textContent = "Carry on"; s.classList.remove("quiet"); s.onclick = ()=>moveOn(i); s.focus({ preventScroll:true }); };
  const wrong = msg=>{ P.first[i] = false; P.streak = 0; say(msg, "bad"); };
  $("#skip").onclick = ()=>{ if(q.sliders){ P.answered.add(i); moveOn(i); } else skipAsk(); };
  box.querySelectorAll(".opt").forEach(b=>{ b.onclick = ()=>{ const o = q.options[b.dataset.k]; if(o[1]===true){ b.classList.add("right"); right(o[2]); } else { b.classList.add("wrong"); b.disabled = true; wrong(o[1]); } }; });
  const form = box.querySelector("form");
  if(form && typeof q.answer==="object") form.onsubmit = e=>{ e.preventDefault();
    const ins = [...form.querySelectorAll("input")], want = Object.values(q.answer), got = ins.map(x=>readNumber(x.value)), same = (a, b)=>Math.abs(a-b)<=(q.within||0)+1e-9, gap = got.findIndex(Number.isNaN);
    if(gap>=0){ ins[gap].focus(); return say("Type a number in every box, such as 12 or 4.5.", "bad"); }
    const ok = got.map((v, k)=>same(v, want[k])); if(ok.every(Boolean)){ ins.forEach(x=>{ x.className = "ok"; x.removeAttribute("aria-invalid"); }); return right(q.right); }
    const known = (q.slips||[]).find(s=>s[0].every((v, k)=>same(v, got[k]))), good = Object.keys(q.answer).filter((l, k)=>ok[k]).map((l, k)=>l.replace(/\s*[=£]$/, ""));
    ins.forEach((x, k)=>{ x.className = ok[k] ? "ok" : "no"; x.setAttribute("aria-invalid", !ok[k]); });
    wrong(known ? known[1] : (good.length ? `${good.join(" and ")} is right. ` : "")+q.hint); const bad = ins[ok.indexOf(false)]; bad.focus(); bad.select(); };
  else if(form) form.onsubmit = e=>{ e.preventDefault(); const v = readNumber($("#numIn").value);
    if(Number.isNaN(v)) return say("Type a number, such as 12 or 4.5.", "bad");
    if(Math.abs(v-q.answer)<=(q.within||0)+1e-9) return right(q.right);
    const far = s=>Math.abs(s[0]-v), known = (q.slips||[]).filter(s=>far(s)<=Math.max(1e-9, Math.min(.051, Math.abs(s[0])*.01))).sort((a, b)=>far(a)-far(b))[0]; wrong(known ? known[1] : q.hint); $("#numIn").select(); };
  if(q.sliders){ let met = false; const ins = [...box.querySelectorAll(".slide input")], go = ()=>{ const v = ins.map(x=>+x.value); ins.forEach((x, k)=>{ const s = q.sliders[k]; x.nextElementSibling.textContent = s.show ? s.show(v[k]) : v[k]; }); P.stage.finish(); P.stage.instant = true; q.draw(P.stage, ...v); P.stage.instant = false; if(!met && q.goal(...v)){ met = true; say(q.done, "good"); celebrate(box, 26); $("#skip").classList.remove("quiet"); } }; ins.forEach(x=>x.oninput = go); go(); }
  box.querySelector("h2").focus({ preventScroll:true });
  if(box.getBoundingClientRect().bottom>innerHeight) box.scrollIntoView({ block:"nearest", behavior:calm.matches ? "auto" : "smooth" });
}

function finished(){
  P.over = true; const l = P.lesson, asked = P.steps.map((s, i)=>s.ask && !s.ask.sliders ? i : -1).filter(i=>i>=0), got = asked.filter(i=>P.first[i]).length;
  if(asked.every(i=>P.answered.has(i))) save(DONE_KEY, { ...load(DONE_KEY, {}), [l.id]:{ t:Date.now(), got, of:asked.length } });
  const next = LESSONS.slice(LESSONS.indexOf(l)+1).find(x=>x.group===l.group), solo = !!l.walks && !l.topics.length;      // solo: works through one question, shown under that question
  $("#finish").innerHTML = `<h2 tabindex="-1">${asked.length && got===asked.length ? "Lesson finished, all right first time" : "Lesson finished"}</h2><p class="score" aria-hidden="true">${asked.map(i=>`<span class="${P.first[i] ? "yes" : ""}">${P.first[i] ? "★" : "☆"}</span>`).join("")}</p><p>You got ${got} of ${asked.length} questions right first time. ${solo ? "Now write out the whole solution yourself without looking." : "Now try some exam-style questions on this topic."}</p><div class="row">${questionLinks(l).map(([t, h])=>`<a class="btn" href="${esc(h)}">${esc(t)}</a>`).join("")}${solo ? "" : next ? `<a class="btn quiet" href="?lesson=${next.id}">Next: ${esc(next.title)}</a>` : `<a class="btn quiet" href="index.html">All lessons</a>`}</div>`;
  $("#finish").hidden = false; $("#finish h2").focus({ preventScroll:true }); $("#finish").scrollIntoView({ block:"nearest" }); celebrate($("#finish"), 80);
}

// Opened from the course path, a topic or a roadmap level, the page goes back there: ?stop=<lesson>&name=, ?learn=<topic> or ?road=<level>, with &subject=. &scene=<number> starts at that chapter.
const FROM = new URLSearchParams(location.search), HOME = "../index.html";
const toSite = o=>`${HOME}?${new URLSearchParams({ ...o, subject:FROM.get("subject") })}`, onRoad = FROM.get("subject") && FROM.get("road")!==null, onTopic = FROM.get("subject") && FROM.get("learn"), onStop = FROM.get("subject") && FROM.get("stop");
const questionLinks = l=>onStop ? [["Go to the questions", toSite({ stop:onStop, go:1 })]] : onRoad ? [["Go to the questions", toSite({ road:FROM.get("road"), go:1 })]] : onTopic ? [["Go to the questions", toSite({ practise:onTopic })]]
  : l.practise.map(([sid, topic, name])=>[l.practise.length>1 ? `Practise (${name})` : "Practise", `${HOME}?${new URLSearchParams({ practise:topic, subject:sid })}`]);
if(FROM.get("embed")) document.documentElement.classList.add("embed");      // shown under a question on the site: just the player
// Opened from the site in this tab: Back really goes back, to the same page at the same place, instead of opening a new copy of it.
const cameFromSite = ()=>{ try{ const r = new URL(document.referrer), dir = new URL("..", location.href); return history.length>1 && r.origin===dir.origin && [dir.pathname, dir.pathname+"index.html"].includes(r.pathname); }catch(e){ return false; } };
const backLink = ()=>onStop ? [`‹ ${FROM.get("name") || "Course path"}`, toSite({ stop:onStop })] : FROM.get("from")==="videos" ? ["‹ Videos", `${HOME}?open=videos`] : onRoad ? ["‹ Back to roadmap level", toSite({ road:FROM.get("road") })] : onTopic ? [`‹ ${onTopic}`, toSite({ learn:onTopic })] : ["‹ All lessons", "index.html"];

// ---------- pages ----------
function listPage(){
  const done = load(DONE_KEY, {});
  $("#app").innerHTML = `<nav class="crumbs"><a href="${HOME}">‹ kelvincard</a></nav><h1>Animated lessons</h1><p class="lead">Short animated lessons that talk you through worked examples and stop to ask you questions. Subtitles are always on unless you turn them off.</p>
    ${[...new Set(LESSONS.filter(l=>l.topics.length).map(l=>l.group))].map(g=>`<h2 class="group">${esc(g)}</h2><ul class="picks">${LESSONS.filter(l=>l.group===g).map(l=>{ const qs = l.scenes.flatMap(s=>s.steps).filter(s=>s.ask && !s.ask.sliders).length, d = done[l.id];
      return `<li><a class="card pick" href="?lesson=${l.id}"><div class="pick-art"><svg viewBox="0 0 400 170" aria-hidden="true" ${l.art ? "" : `data-card="${l.id}"`}>${l.art||""}</svg></div><div class="pick-text"><h2>${esc(l.title)}</h2><p>${esc(l.blurb)}</p><p class="meta">${esc(l.tier)} · ${Math.max(1, Math.round(lessonLength(l)/60))} min plus ${qs} questions${d ? ` · <span class="done">✓ Finished, ${d.got} of ${d.of} right first time</span>` : ""}</p></div></a></li>`; }).join("")}</ul>`).join("")}`;
  document.querySelectorAll("[data-card]").forEach(v=>new Stage(v).math("m", LESSONS.find(l=>l.id===v.dataset.card).card, 200, 98, { size:38, fit:350, c:"a", enter:false }));
}
function lessonPage(l){
  document.title = `${l.title} · kelvincard`;
  const steps = flatten(l), length = steps[steps.length-1].end, set = { rate:1, subs:true, stepPause:false, ...load(SET_KEY, {}) };
  $("#app").innerHTML = `<nav class="crumbs"><a href="${esc(backLink()[1])}">${esc(backLink()[0])}</a>${questionLinks(l).length===1 ? `<a href="${esc(questionLinks(l)[0][1])}">Skip to questions ›</a>` : `<a href="${HOME}">kelvincard</a>`}</nav><h1>${esc(l.title)}</h1>
    <div class="lesson"><div>
      <section class="card screen" aria-label="Lesson player"><div class="stage"><svg id="svg" viewBox="0 0 640 400" role="img" aria-label="Animated drawing. The transcript describes each step."></svg><div class="hold-bar" id="holdBar" aria-hidden="true"><span></span></div><div class="step-next" id="stepNext" hidden><button class="btn" id="stepNextBtn">Next step ›</button></div><div class="big-play">${l.prior ? `<button class="btn" id="quizBtn">Quick check first (${l.prior.length} questions)</button>` : ""}<button class="btn${l.prior ? " quiet" : ""}" id="startBtn">Start lesson</button></div></div>
        <p class="caption" id="cap"></p>
        <div class="ask" id="ask" hidden></div>
        <div class="seek"><input type="range" id="seek" min="0" max="${length}" step="0.1" value="0" aria-label="Position in lesson"><span class="time" id="time"></span></div>
        <div class="controls"><button class="ctl" id="back" aria-label="Previous line">${ICON.back}</button><button class="ctl main" id="play" aria-label="Play">${ICON.play}</button><button class="ctl" id="next" aria-label="Next line">${ICON.next}</button><span class="gap"></span>
          <button class="ctl" id="stepPause" aria-pressed="false" title="Pause after each step"></button><button class="ctl" id="rate" aria-label="Speed"></button><button class="ctl" id="subs" aria-pressed="true" aria-label="Subtitles" title="Subtitles">CC</button><button class="ctl" id="full" aria-label="Full screen" title="Full screen">${ICON.full}</button></div></section>
      <p class="lead" id="note" role="status" style="margin:8px 4px;font-size:.9rem;"></p>
      <section class="card finish" id="finish" hidden></section></div>
      <div class="side"><section class="card"><h2>In this lesson</h2><ol class="chaps">${l.scenes.map((s, i)=>`<li><button data-i="${steps.findIndex(x=>x.scene===i)}">${esc(s.title)}<span>${clockText(steps.find(x=>x.scene===i).from)}</span></button></li>`).join("")}</ol></section>
        <details class="card" ${innerWidth>860 ? "open" : ""}><summary>Transcript</summary><div class="script">${steps.map((s, i)=>`<button data-i="${i}">${esc(s.sub)}</button>`).join("")}</div></details></div></div>`;
  const audio = new Audio(); audio.preload = recorded(l) ? "auto" : "none"; audio.preservesPitch = true;
  P = { lesson:l, steps, length, audio, stage:new Stage($("#svg")), i:0, time:0, rate:set.rate, stepPause:!!set.stepPause, holdUntil:0, holdStart:0, holdKind:null, waitingStep:false, playing:false, answered:new Set(), first:{} };
  audio.addEventListener("error", goSilent); audio.addEventListener("timeupdate", ()=>tick()); audio.addEventListener("ended", ()=>tick());
  audio.src = `audio/${l.id}.mp3?v=${l.sound||1}`;
  if(!recorded(l)){ P.silent = true; $("#note").textContent = "The voiceover for this lesson is being re-recorded, so it plays with subtitles only for now."; }
  if(typeof Voice!=="undefined") Voice.button();
  const chapter = +FROM.get("scene") || 0;
  goStep(Math.max(0, steps.findIndex(x=>x.scene===chapter)), false); P.stage.flush(); P.stage.finish();
  const keep = c=>save(SET_KEY, Object.assign(set, c)), rateText = ()=>{ $("#rate").textContent = P.rate+"×"; $("#rate").setAttribute("aria-label", `Speed ${P.rate} times. Press to change`); }, subs = ()=>{ $("#cap").hidden = !set.subs; $("#subs").setAttribute("aria-pressed", set.subs); };
  const stepText = ()=>{ const b = $("#stepPause"); b.textContent = P.stepPause ? "Step" : "Auto"; b.setAttribute("aria-pressed", String(P.stepPause)); b.setAttribute("aria-label", P.stepPause ? "Step-by-step pause is on. Press for automatic play" : "Automatic play. Press to pause after each step"); };
  rateText(); subs(); stepText();
  $("#startBtn").onclick = ()=>goStep(P.i, true); if(l.prior) $("#quizBtn").onclick = ()=>quiz(0); $("#play").onclick = toggle; $("#next").onclick = ()=>goStep(P.i+1, P.playing || P.waitingStep); $("#stepNextBtn").onclick = ()=>goStep(P.i+1, true);
  $(".crumbs a").onclick = e=>{ if(cameFromSite() && !e.ctrlKey && !e.metaKey && !e.shiftKey){ e.preventDefault(); history.back(); } };
  $("#back").onclick = ()=>goStep(P.time-P.steps[P.i].from>1.5 ? P.i : P.i-1);
  $("#stepPause").onclick = ()=>{ P.stepPause = !P.stepPause; keep({ stepPause:P.stepPause }); stepText(); if(!P.stepPause && P.waitingStep) goStep(P.i+1, true); };
  $("#rate").onclick = ()=>{ const r = [.75, .85, 1, 1.25, 1.5]; P.rate = r[(r.indexOf(P.rate)+1)%r.length]; P.audio.playbackRate = playRate(); keep({ rate:P.rate }); rateText(); };
  $("#subs").onclick = ()=>{ keep({ subs:!set.subs }); subs(); };
  if(!document.fullscreenEnabled) $("#full").remove(); else $("#full").onclick = ()=>document.fullscreenElement ? document.exitFullscreen() : $(".screen").requestFullscreen();
  const sk = $("#seek"); sk.onpointerdown = ()=>{ P.dragging = true; }; sk.onchange = sk.onpointerup = ()=>{ P.dragging = false; }; sk.oninput = ()=>{ P.over = false; $("#finish").hidden = true; seekTo(+sk.value); $(".big-play").hidden = true; };
  document.querySelectorAll(".chaps button,.script button").forEach(b=>{ b.onclick = ()=>{ P.over = false; goStep(+b.dataset.i, true); }; });
  document.addEventListener("keydown", e=>{ if(e.key===" " && P.asking!=null || e.ctrlKey || e.metaKey || e.altKey || e.target.closest("input,button,summary,a") && (e.key===" " || e.target.matches("input"))) return;
    const f = { " ":toggle, k:toggle, ArrowRight:()=>goStep(P.i+1, P.playing || P.waitingStep), ArrowLeft:()=>$("#back").click(), c:()=>$("#subs").click() }[e.key]; if(f){ e.preventDefault(); f(); } });
}
async function startLessons(){ try{ await Promise.race([Promise.all(["500", "700", "italic 500", "italic 700"].map(f=>document.fonts.load(f+" 30px Lexend"))), new Promise(r=>setTimeout(r, 2500))]); }catch(e){} const l = LESSONS.find(x=>x.id===new URLSearchParams(location.search).get("lesson")); l ? lessonPage(l) : listPage(); }

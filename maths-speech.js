// Turns maths said out loud ("x squared plus five all over two") into LaTeX. No page access, so Node can test it.
// Tests: node --test _audit/tests/maths-speech.test.cjs
//
// Where speech could mean two things, the shorter reading wins: "one over x plus two" is 1/x + 2.
// "all over", "all squared" and brackets give the longer one. Anything that isn't maths stays as ordinary words.
const MathsSpeech = (()=>{
  const NUM = {}, TENS = {}, PARTS = { half:2, halves:2, quarter:4, quarters:4 }, ORD = { fourth:4 };
  "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(" ").forEach((w, n)=>{ NUM[w] = n; });
  NUM.nought = NUM.naught = 0;
  "twenty thirty forty fifty sixty seventy eighty ninety".split(" ").forEach((w, n)=>{ TENS[w] = 20+10*n; });
  "third fourth fifth sixth seventh eighth ninth tenth".split(" ").forEach((w, n)=>{ PARTS[w] = PARTS[w+"s"] = n+3; ORD[w] = n+3; });
  const FUNCS = { sin:"\\sin", sine:"\\sin", sign:"\\sin", cos:"\\cos", cosine:"\\cos", cause:"\\cos", tan:"\\tan", tangent:"\\tan", sec:"\\sec", secant:"\\sec", cosec:"\\operatorname{cosec}", cot:"\\cot", sinh:"\\sinh", cosh:"\\cosh", tanh:"\\tanh", ln:"\\ln", log:"\\log", arcsin:"\\arcsin", arccos:"\\arccos", arctan:"\\arctan" };
  const GREEK = { alpha:"\\alpha", beta:"\\beta", gamma:"\\gamma", theta:"\\theta", lambda:"\\lambda", mu:"\\mu", mew:"\\mu", sigma:"\\sigma", phi:"\\phi", omega:"\\omega", rho:"\\rho", epsilon:"\\epsilon", delta:"\\Delta", pi:"\\pi", pie:"\\pi", infinity:"\\infty", "π":"\\pi", "θ":"\\theta", "∞":"\\infty", "α":"\\alpha", "β":"\\beta", "λ":"\\lambda", "μ":"\\mu", "σ":"\\sigma", "Δ":"\\Delta", "δ":"\\delta" };
  const UNITS = { cm:"cm", centimetre:"cm", centimetres:"cm", centimeters:"cm", mm:"mm", millimetres:"mm", millimeters:"mm", km:"km", kilometres:"km", kilometers:"km", metre:"m", metres:"m", meters:"m", kg:"kg", kilograms:"kg", grams:"g", ml:"ml", millilitres:"ml", litres:"litres", seconds:"s", second:"s", minutes:"minutes", hours:"hours", hour:"h", newtons:"N", joules:"J" };
  const HEARD = { ex:"x", eggs:"x", axe:"x", why:"y", wye:"y", see:"c", sea:"c", be:"b", bee:"b", tea:"t", tee:"t", you:"u", pea:"p", pee:"p", are:"r", en:"n", em:"m", for:"4", to:"2", too:"2", won:"1", ate:"8" };
  // Phrases, longest first. Each becomes one of the plain tokens the reader below knows.
  const PHRASES = [
    ["(?:is |are )?(?:greater|more|bigger) than or equals?(?: to)?", " ≥ "], ["(?:is |are )?(?:less|smaller) than or equals?(?: to)?", " ≤ "], ["(?:is |are )?(?:greater|more|bigger) than", " > "], ["(?:is |are )?(?:less|smaller) than", " < "],
    ["(?:is |are |does )?not equals?(?: to)?|isn't equal to", " ≠ "], ["(?:is |are )?approximately(?: equals?)?(?: to)?|(?:is )?roughly equals?(?: to)?", " ≈ "], ["(?:is |are )?(?:identical|equivalent) to", " ≡ "], ["(?:is |are )?(?:directly )?proportional to", " ∝ "],
    ["(?:is |are )?equals? to|equals|equal", " = "], ["(?:is )?parallel to", " ∥ "], ["(?:is )?perpendicular to", " ⊥ "], ["(?:is )?an element of", " ∈ "], ["implies(?: that)?", " ⇒ "], ["tends to|approaches", " → "], ["therefore", " ∴ "],
    ["plus (?:or|and) minus|plus minus", " ± "], ["multiplied by|times by|times", " × "], ["divided by", " ÷ "], ["plus", " + "], ["minus|minors|negative|take away", " - "],
    ["(?:all|everything|the whole thing) (?:over|divided by)|all ÷", " ALLOVER "], ["all(?= (?:squared|cubed|to the))", " ALL "], ["over", " / "],
    ["to the power(?: of)?|raised to(?: the power(?: of)?)?", " ^ "], ["squared", " ^2 "], ["cubed", " ^3 "],
    ["(?:the )?(?:cube|cubed|third) (?:root|route)(?: of)?", " CBRT "], ["(?:the )?(?:square |squared )?(?:root|route)(?: of)?|sqrt", " √ "],
    ["(?:the )?(?:natural log(?:arithm)?|l n)(?: of)?", " ln "], ["(?:arc|inverse|arch) ?(sine?|sign|cos|cosine|tan)(?: of)?", " INV$1 "], ["(sine?|cos|cosine|tan) inverse(?: of)?", " INV$1 "], ["log(?:arithm)?(?: to)?(?: the)? base", " LOGBASE "],
    ["(?:open|left) (?:brackets?|parenthes[ie]s)", " ( "], ["(?:close|closed|clothes|right|end) (?:the )?(?:brackets?|parenthes[ie]s)", " ) "], ["brackets?", " ( "],
    ["(?:the )?(?:definite )?integral(?: of)?|integrate", " ∫ "], ["(?:the )?sum(?= from| of [a-z] (?:=|equals)| [a-z] =)", " ∑ "], ["(?:the )?limit(?= as)", " LIM "], ["(?:the )?(?:modulus|magnitude|absolute value)(?: of)?|mod", " MOD "],
    ["column vector|column matrix", " COLVEC "], ["vector", " VEC "], ["(?:the )?angle(?= [a-z]{1,3}\\b)", " ∠ "], ["(?:the )?triangle(?= [a-z]{3}\\b)", " △ "], ["sub(?:script)?", " _ "], ["choose", " CHOOSE "], ["factorial", " ! "], ["degrees?", " ° "], ["per ?cent", " % "], ["recurring", " RECUR "],
    ["dot product|dot", " · "], ["cross product|cross", " × "], ["comma", " , "], ["colon", " : "], ["prime|dash", " ' "]
  ].map(([p, to])=>[new RegExp(`(?<![a-z'])(?:${p})(?![a-z'])`, "gi"), to]);
  const RELS = { "=":"=", "<":"<", ">":">", "≤":"\\le ", "≥":"\\ge ", "≠":"\\ne ", "≈":"\\approx ", "≡":"\\equiv ", "∝":"\\propto ", "∥":"\\parallel ", "⊥":"\\perp ", "∈":"\\in ", "⇒":"\\Rightarrow ", "→":"\\to ", "∴":"\\therefore ", ",":",\\ ", ":":":" };
  const KEEP_WORDS = new Set("by my try why dry fly cm mm km kg ml mg nth mr dr vs".split(" "));
  const own = (o, k)=>typeof k==="string" && Object.prototype.hasOwnProperty.call(o, k) ? o[k] : undefined;

  // ---- text to tokens ----   t: num, id, word or op; v: value; glued: no space before it
  function lex(text){
    let s = String(text ?? "").replace(/[’‘]/g, "'").replace(/[−–—]/g, "-").replace(/½/g, " 1/2 ").replace(/¼/g, " 1/4 ").replace(/¾/g, " 3/4 ").replace(/²/g, " ^2 ").replace(/³/g, " ^3 ").replace(/(\d),(?=\d{3}(?!\d))/g, "$1").replace(/\*/g, " × ").replace(/<=/g, "≤").replace(/>=/g, "≥").replace(/!=/g, "≠").replace(/([.?!])(?=\s|$)/g, m=>m==="!" ? "!" : " ");
    s = s.replace(/([a-z])-(?=[a-z]{2})/gi, "$1 ");
    PHRASES.forEach(([re, to])=>{ s = s.replace(re, to); });
    // d y by d x, dy/dx, d by dx
    s = s.replace(/\bd *\^2 *([a-z]) *(?:\bby\b|\/) *d *([a-z]) *\^2/gi, (_, a, b)=>` DD${a.toLowerCase()}${b.toLowerCase()} `)
      .replace(/\bd ?([a-z]) *(?:\bby\b|\/)? *d ?([a-z])\b/gi, (_, a, b)=>` D1${a.toLowerCase()}${b.toLowerCase()} `).replace(/\bd *(?:\bby\b|\/) *d ?([a-z])\b(?: of\b)?/gi, (_, b)=>` D0${b.toLowerCase()} `);
    const out = [], re = /(\s*)(?:(\d+\/\d+)(?![\d.])|(\d+(?:\.\d+)?|\.\d+)|(DD[a-z]{2}|D1[a-z]{2}|D0[a-z]|[A-Za-z]+(?:'[a-z]+)?|[α-ωΔ])|([-+×÷·/^_()[\]=<>≤≥≠≈≡∝∥⊥∈⇒→∴±√∫∑∠△!°%£,:'|∞]))/gu;
    for(let m; (m = re.exec(s));){
      const glued = !m[1] && out.length>0 && re.lastIndex-m[0].length===last, [,, slash, num, word, op] = m; var last = re.lastIndex;
      if(slash){ const [a, b] = slash.split("/"); out.push({ t:"frac", a, b, glued }); }
      else if(num) out.push({ t:"num", v:num.replace(/^\./, "0."), glued });
      else if(op) out.push({ t:"op", v:op==="[" ? "(" : op==="]" ? ")" : op, glued });
      else word_(word, glued, out);
    }
    return settle(out);
  }
  function word_(w, glued, out){
    const l = w.toLowerCase(), prev = out[out.length-1];
    if(/^(ALLOVER|ALL|CBRT|LOGBASE|LIM|MOD|COLVEC|VEC|CHOOSE|RECUR|INV[a-z]+|DD[a-z]{2}|D1[a-z]{2}|D0[a-z])$/i.test(w) && /^[A-Z]{2}|^D[01]/.test(w)) return out.push({ t:"op", v:w });
    if(own(GREEK, l) || own(FUNCS, l) && !(l==="sign" || l==="cause")) return out.push({ t:own(FUNCS, l) ? "func" : "id", v:own(FUNCS, l) || own(GREEK, l), raw:w });
    if(w.length===1) return out.push({ t:"id", v:w, raw:w, glued, soft:/^(a|i)$/i.test(w) });
    if(/^[A-Z]{2,4}$/.test(w)) return out.push({ t:"id", v:w, raw:w });
    if(/^d[a-z]$/.test(l) && !/^do$/.test(l)) return out.push({ t:"diff", v:l[1], raw:w });
    const numBefore = prev && prev.t==="num";
    if(!own(UNITS, l) && !KEEP_WORDS.has(l) && (glued && numBefore && l.length<=4 || /^[b-df-hj-np-tv-z]{2,3}$/.test(l) || /^(ab|ac|ax|bx|cx|abc)$/.test(l))) return [...w].forEach((c, k)=>out.push({ t:"id", v:c, raw:c, glued:k>0 || glued }));
    if(l.length===2 && prev && prev.t==="op" && /^[=+×-]$/.test(prev.v) && !own(UNITS, l) && !/^(of|is|it|to|or|no|so|we|an|be|by|my|in|on|if|he|me|go|do|oh|ex|en|em)$/.test(l)) return [...w].forEach((c, k)=>out.push({ t:"id", v:c, raw:c, glued:true }));      // F = ma
    out.push({ t:"word", v:l, raw:w });
  }
  const isNumWord = k=>k && k.t==="word" && (own(NUM, k.v)!==undefined || own(TENS, k.v)!==undefined);
  const mathsy = k=>!!k && (k.t!=="word" || isNumWord(k) || own(PARTS, k.v)!==undefined);
  const opener = k=>k.t==="op" && /^([-+×÷·/^=<>≤≥≠≈±√(]|ALLOVER|CBRT)$/.test(k.v);      // something has to come next
  // Sound-alikes, small words, and numbers in words, once the neighbours are known.
  function settle(raw){
    const a = raw.map(k=>({ ...k }));
    a.forEach((k, i)=>{ if(k.t!=="word") return; const p = a[i-1], n = a[i+1];
      const opNext = n && n.t==="op" && /^([-+×÷/^=<>≤≥≠±)]|ALLOVER|ALL)$/.test(n.v), fits = (!p || p.t==="op" || p.t==="num") && opNext || p && opener(p) && (!n || opNext || n.t==="num" || n.t==="id");
      if((k.v==="sign" || k.v==="cause") && (mathsy(n) && n.t!=="op")) Object.assign(k, { t:"func", v:FUNCS[k.v] });
      else if(own(HEARD, k.v) && fits){ const v = HEARD[k.v]; Object.assign(k, /\d/.test(v) ? { t:"num", v } : { t:"id", v }); }
      else if(k.v==="is" && p && (p.t==="id" || p.t==="num" || p.t==="op" && /^[)!°]$|^D/.test(p.v)) && n && (n.t==="num" || n.t==="frac" || isNumWord(n) || n.t==="op" && /^[-√£±]$/.test(n.v))) Object.assign(k, { t:"op", v:"=" });
    });
    const b = [];
    for(let i = 0; i<a.length;){
      const k = a[i], n = numberWords(a, i); if(n){ b.push(n.k); i = n.end; continue; }
      const p = b[b.length-1], q = a[i+1];
      if(k.t==="op" && k.v==="×" || !(k.t==="id" && /^x$/i.test(k.v) && !k.glued && p && (p.t==="num" || p.t==="frac") && q && (q.t==="num" || q.t==="frac" || isNumWord(q) || q.t==="op" && q.v==="£") && !q.glued)) b.push(k);
      else b.push({ t:"op", v:"×" });
      i++;
    }
    return b.filter((k, i)=>!(k.t==="word" && /^(the|um|uh|er|erm)$/.test(k.v) && (/^(um|uh|er|erm)$/.test(k.v) || b[i+1] && b[i+1].t!=="word" && !(b[i-1] && b[i-1].t==="word"))));
  }
  function wholeWords(a, i){
    let total = 0, now = 0, end = i, any = false;
    if(a[i] && a[i].t==="num" && /^\d+$/.test(a[i].v) && a[i+1] && /^(hundred|thousand|million)$/.test(a[i+1].v)){ now = +a[i].v; end++; any = true; }
    for(;; end++){ const w = a[end]; if(!w || w.t!=="word") break;
      const u = own(NUM, w.v), t = own(TENS, w.v);
      if(u!==undefined && (!any || now%100===0 && now>0 || total && !now || now%100>=20 && now%10===0 && u>0 && u<10)) now += u;
      else if(t!==undefined && (!any || now%100===0)) now += t;
      else if(w.v==="hundred" && any) now *= 100; else if((w.v==="thousand" || w.v==="million") && any){ total += now*(w.v==="thousand" ? 1e3 : 1e6); now = 0; }
      else if(w.v==="and" && any && a[end-1].t==="word" && /^(hundred|thousand|million)$/.test(a[end-1].v) && isNumWord(a[end+1])) continue;
      else break;
      any = true; }
    return any && end>i ? { v:String(total+now), end } : null;
  }
  function numberWords(a, i){
    const k = a[i], part = j=>a[j] && a[j].t==="word" ? own(PARTS, a[j].v) : undefined;
    if((k.t==="id" && k.v==="a" || k.t==="word" && k.v==="an") && part(i+1)) return { k:{ t:"frac", a:"1", b:String(part(i+1)) }, end:i+2 };
    if(k.t==="word" && k.v==="half") return { k:{ t:"frac", a:"1", b:"2" }, end:i+1 };
    let w = wholeWords(a, i); if(!w && k.t==="num") w = { v:k.v, end:i+1 };
    if(!w && k.t==="word" && k.v==="point" && a[i+1] && (a[i+1].t==="num" || isNumWord(a[i+1]))) w = { v:"0", end:i };
    if(!w) return null;
    if(a[w.end] && a[w.end].t==="word" && a[w.end].v==="point" && !w.v.includes(".")){ let d = "", e = w.end+1; for(; a[e]; e++){ if(a[e].t==="num" && /^\d+$/.test(a[e].v)) d += a[e].v; else if(a[e].t==="word" && own(NUM, a[e].v)<10) d += NUM[a[e].v]; else if(a[e].t==="word" && /^(oh|o)$/.test(a[e].v)) d += "0"; else break; } if(d) w = { v:`${w.v}.${d}`, end:e }; }
    if(/^\d+$/.test(w.v)){
      const prev = a[i-1]; if(part(w.end) && !(prev && prev.t==="op" && prev.v==="^")) return { k:{ t:"frac", a:w.v, b:String(part(w.end)) }, end:w.end+1 };
      if(a[w.end] && a[w.end].t==="word" && a[w.end].v==="and"){ const f = a[w.end+1] && (a[w.end+1].t==="frac" ? { k:a[w.end+1], end:w.end+2 } : numberWords(a, w.end+1)); if(f && f.k.t==="frac" && !f.k.whole) return { k:{ ...f.k, whole:w.v }, end:f.end }; }
      if(k.t==="num" && a[w.end] && a[w.end].t==="frac" && !a[w.end].glued) return { k:{ ...a[w.end], whole:w.v }, end:w.end+1 };
    }
    return { k:{ t:"num", v:w.v, glued:k.glued }, end:w.end };
  }

  // ---- tokens to LaTeX ----   A piece is { s, bare }; bare is what's inside if the piece is one pair of brackets.
  function toLatex(text){
    const T = lex(text); let i = 0;
    const at = (v, k = T[i])=>!!k && k.t==="op" && k.v===v, take = v=>at(v) ? (i++, true) : false, word = (v, k = T[i])=>!!k && k.t==="word" && k.v===v, takeWord = v=>word(v) ? (i++, true) : false;
    const inner = p=>p ? p.bare ?? p.s : "", empty = "\\ldots ", frac = (a, b)=>({ s:`\\frac{${inner(a) || empty}}{${inner(b) || empty}}` }), glue = (a, b)=>a+(/\\[a-zA-Z]+$/.test(a) && /^[a-zA-Z]/.test(b) ? " " : "")+b;
    // "a" and "I" are letters in maths but words in a sentence.
    const isLetter = (j = i)=>{ const k = T[j]; if(!k || k.t!=="id") return false; if(!k.soft) return true; const p = T[j-1], n = T[j+1], op = x=>x && (x.t==="op" || x.t==="num" || x.t==="frac" || x.t==="diff"); return !!k.glued || op(p) || (!!n && (n.t==="op" && n.v!=="(" || n.t==="id" && n.raw && n.raw.length===1 && !n.soft && k.raw==="a" && !(p && p.t==="word"))) || !n && !(p && p.t==="word"); };
    const starts = (j = i)=>{ const k = T[j]; if(!k) return false; if(k.t==="num" || k.t==="frac" || k.t==="func" || k.t==="diff") return true; if(k.t==="id") return isLetter(j); return k.t==="op" && /^([(√£∫∑∠△|]|CBRT|LOGBASE|LIM|MOD|COLVEC|VEC|INV.*|D[D01].*)$/.test(k.v); };

    function signed(){ const m = take("-") ? "-" : take("±") ? "\\pm " : (take("+"), ""); const p = starts() ? product() : { s:"" }; return m ? { s:m+p.s } : p; }
    function bound(){ const m = take("-") ? "-" : ""; return m+(starts() ? inner(factor()) : empty); }
    function closeRun(){ const k = T[i]; return at(")") || !k; }
    function bracket(){                               // after "("
      const s = row(true); take(")"); return { s:`\\left(${s}\\right)`, bare:s };
    }
    function argument(){                              // what a function acts on: "sin 2x", "log of 8"
      takeWord("of"); if(at("-")){ i++; return "-"+(starts() ? product(true).s : ""); } return starts() ? (at("(") ? factor().s : product(true).s) : "";
    }
    function power(base){
      const k = T[i]; let e;
      if(take("-")) e = "-"+(starts() ? exponent(base) : empty); else if(k && k.t==="word" && own(ORD, k.v)){ i++; e = String(ORD[k.v]); } else e = starts() ? exponent(base) : empty;
      if(T[i] && T[i].t==="word" && T[i].v==="th") i++;
      return e;
    }
    function exponent(base){
      const k = T[i], n = T[i+1];
      if(k.t==="num" && !/^(\\?e|\d.*)$/.test(base) && !(n && n.t==="id" && /^[nkmr]$/.test(n.v))){ i++; return k.v; }
      if(k.t==="op" && k.v==="(") return inner(factor(true)); return k.t==="frac" ? atom().s : product(true).s;
    }
    function atom(){
      const k = T[i++];
      if(k.t==="num"){ if(take("RECUR") && k.v.includes(".")) return { s:k.v.slice(0, -1)+`\\dot{${k.v.slice(-1)}}` };
        if(word("pounds")){ i++; return { s:`\\text{£}${k.v}` }; }
        const u = T[i] && T[i].t==="word" && own(UNITS, T[i].v); if(u){ i++; let name = u; const v = word("per") && T[i+1] && T[i+1].t==="word" && own(UNITS, T[i+1].v); if(v){ i += 2; name += "/"+v; } return { s:`${k.v}\\text{ ${name}}` }; }
        return { s:k.v }; }
      if(k.t==="frac") return { s:`${k.whole||""}\\frac{${k.a}}{${k.b}}` };
      if(k.t==="diff") return { s:`\\,d${k.v}` };
      if(k.t==="func"){ let s = k.v; if(k.v==="\\log" && take("_")) s += `_{${bound()}}`; if(take("^")) s += `^{${power("x")}}`; return { s:glue(s, argument()) }; }
      if(k.t==="id"){
        if(/^[fgh]$/.test(k.v) || /^[P]$/.test(k.v)){ let s = k.v, j = i; while(take("'")) s += "'"; if(takeWord("inverse")) s += "^{-1}";
          if(word("of") && starts(i+1) && !(T[i+1].t==="num" && !/'|\^/.test(s) && k.soft)){ i++; if(take("(")) return { s:s+bracket().s }; return { s:`${s}\\left(${factor().s}\\right)` }; } if(j!==i) return { s }; }
        return { s:k.v };
      }
      switch(k.v){
        case "(": return bracket();
        case "|": { let s = ""; if(!at("|")) s = expr(true).s; take("|"); return { s:`\\left|${s}\\right|` }; }
        case "£": return { s:"\\text{£}"+(T[i] && T[i].t==="num" ? T[i++].v : "") };
        case "√": case "CBRT": { const head = k.v==="CBRT" ? "\\sqrt[3]" : "\\sqrt"; if(at("(")){ i++; return { s:`${head}{${bracket().bare}}` }; }
          // "root b squared minus 4ac": nobody means the root of just b squared, so take the whole sum
          const from = i; let p = starts() ? product() : at("-") ? signed() : { s:empty };
          if(/\^\{2\}$/.test(p.s) && (at("+") || at("-"))){ i = from; p = expr(true); } return { s:`${head}{${inner(p)}}` }; }
        case "LOGBASE": { takeWord("of"); const b = starts() ? inner(factor()) : empty; return { s:glue(`\\log_{${b}}`, argument()) }; }
        case "MOD": { const p = starts() ? factor() : { s:empty }; return { s:`\\left|${inner(p)}\\right|` }; }
        case "VEC": { const v = T[i] && T[i].t==="id" ? T[i++].v : empty; return { s:v.length>1 && !v.startsWith("\\") ? `\\overrightarrow{${v}}` : `\\mathbf{${v}}` }; }
        case "COLVEC": { const list = []; for(;;){ if(!(starts() || at("-"))) break; list.push(bound()); if(!(take(",") || takeWord("and") || take("/")) && !(starts() || at("-"))) break; } return { s:`\\begin{pmatrix}${list.join("\\\\") || empty}\\end{pmatrix}` }; }
        case "∠": case "△": { let v = ""; while(T[i] && T[i].t==="id" && !T[i].v.startsWith("\\") && (T[i].v.length>1 || v.length<3)) v += T[i++].v.toUpperCase(); return { s:(k.v==="∠" ? "\\angle " : "\\triangle ")+v }; }
        case "∫": { let s = "\\int"; const range = takeWord("from") || takeWord("between"); if(range){ const a = bound(); takeWord("to") || takeWord("and"); s += `_{${a}}^{${bound()}}`; takeWord("of"); } return { s:s+" " }; }
        case "∑": { let s = "\\sum"; takeWord("from") || takeWord("of"); const v = bound(); if(take("=")){ s += `_{${v}=${bound()}}`; } if(takeWord("to")) s += `^{${bound()}}`; takeWord("of"); return { s:s+" " }; }
        case "LIM": { takeWord("as"); const v = bound(); let s = "\\lim"; if(take("→")) s += `_{${v}\\to ${bound()}}`; takeWord("of"); return { s:s+" " }; }
      }
      if(/^INV/.test(k.v)) return { s:glue(`${FUNCS[k.v.slice(3).toLowerCase()]}^{-1}`, argument()) };
      if(/^DD/.test(k.v)) return { s:`\\frac{d^{2}${k.v[2]}}{d${k.v[3]}^{2}}` }; if(/^D1/.test(k.v)) return { s:`\\frac{d${k.v[2]}}{d${k.v[3]}}` }; if(/^D0/.test(k.v)) return { s:`\\frac{d}{d${k.v[2]}}` };
      return { s:"" };
    }
    function factor(plain){
      const base = T[i], start = base.v; let p = atom(); if(plain) return p;
      for(;;){
        if(at("^")){ i++; p = { s:`${p.s}^{${power(start)}}` }; }
        else if(word("to") && T[i+1] && (T[i+1].t==="word" && T[i+1].v==="the" && T[i+2] && (T[i+2].t!=="word" || own(ORD, T[i+2].v))) ){ i += 2; p = { s:`${p.s}^{${power(start)}}` }; }
        else if(word("to") && T[i+1] && base.t==="id" && (at("-", T[i+1]) || own(ORD, T[i+1].v))){ i++; p = { s:`${p.s}^{${power(start)}}` }; }      // "the" was dropped as a small word
        else if(word("to") && start==="e" && starts(i+1)){ i++; p = { s:`e^{${power("e")}}` }; }
        else if(at("_")){ i++; p = { s:`${p.s}_{${starts() ? inner(atom()) : empty}}` }; }
        else if(take("!")) p = { s:p.s+"!" }; else if(take("°")) p = { s:p.s+"^{\\circ}" }; else if(take("%")) p = { s:p.s+"\\%" }; else if(take("'")) p = { s:p.s+"'" }; else if(take("RECUR")) p = { s:p.s };
        else if(at("CHOOSE")){ i++; p = { s:`\\binom{${inner(p)}}{${starts() ? inner(factor()) : empty}}` }; }
        else break;
      }
      return p;
    }
    function product(inFunc){                         // things side by side: 2xy, 3 sin x
      let p = null, was = null;
      while(starts()){ const k = T[i]; if(p && (inFunc && (k.t==="func" || k.t==="diff" || /^(INV|LOGBASE|D[D01])/.test(k.v)) || (k.t==="num" || k.t==="frac") && (was.t==="num" || was.t==="frac"))) break;
        const f = factor(); p = p ? { s:glue(p.s, f.s) } : f; was = k; if(at("-") || at("+")) if(k.t==="op" && /^[∫∑]$|^LIM$|^D0/.test(k.v)){ const m = T[i++].v; p = { s:p.s+m }; } }
      return p || { s:"" };
    }
    function term(){
      let done = "", p = product();
      for(;;){
        if(at("/")){ i++; const q = at("-") ? signed() : product(); p = frac(p, q); if(starts() && !(T[i].t==="num" || T[i].t==="frac")) p = { s:glue(p.s, product().s) }; }
        else if(at("×") || at("÷") || at("·")){ const o = { "×":"\\times ", "÷":"\\div ", "·":"\\cdot " }[T[i++].v]; done += p.s+o; p = at("-") ? signed() : product(); }
        else break;
      }
      return done ? { s:done+p.s } : p;
    }
    function expr(nested){                            // a sum, up to a relation, a word or a closing bracket
      let sum = null, sign = "", head = true;
      for(;;){
        const k = T[i];
        if(at("-") || at("+") || at("±")){ sign = { "-":"-", "+":"+", "±":"\\pm " }[k.v]; if(nested && k.v==="±" && !head) break; i++; const p = starts() ? term() : { s:"" }; sum = { s:(sum ? sum.s : "")+sign+p.s }; }
        else if(!nested && sum && take("ALLOVER")){ const d = expr(true); sum = frac(sum, d); }
        else if(!nested && sum && at("ALL")){ i++; if(take("^") || takeWord("to") && (takeWord("the"), true)) sum = { s:`\\left(${inner(sum)}\\right)^{${power("x")}}` }; }
        else if(head && (starts() || at("/") || at("×") || at("÷") || at("·"))) sum = term();
        else break;
        head = false;
      }
      return sum || { s:"" };
    }
    function row(inBracket){                          // expressions, relations and ordinary words, in the order said
      let out = "", words = [];
      const flush = after=>{ if(!words.length) return; out += `\\text{${out ? " " : ""}${words.join(" ")}${after ? " " : ""}}`; words = []; };
      while(i<T.length){
        const k = T[i], from = i;
        if(at(")")){ if(inBracket) break; i++; continue; }
        if(k.t==="op" && own(RELS, k.v)){ flush(true); const r = RELS[k.v]; out += inBracket && k.v==="," ? "," : r; i++; continue; }
        if(k.t==="word" || k.t==="id" && !isLetter()){ words.push(k.raw); i++; continue; }
        const e = expr().s; if(e){ flush(true); out = glue(out, e) === out+e && /[\d}a-zA-Z)]$/.test(out) && /^[\d]/.test(e) && !/\\[a-zA-Z]+ ?$|\\text\{[^}]*\}$/.test(out) ? `${out}\\;${e}` : glue(out, e); }
        if(i===from) i++;                             // a stray symbol: leave it out
      }
      flush(false); return out;
    }
    return row(false).trim();
  }

  const lines = text=>String(text ?? "").split(/\b(?:next|new) line\b/i).map(toLatex).filter(Boolean);
  // The browser offers a few guesses. Fewest leftover words wins, and the browser's order settles ties.
  const doubt = l=>l.reduce((n, s)=>n+(s.match(/\\text\{([^}]*)\}/g)||[]).join(" ").replace(/\\text|[{}£]/g, " ").split(/\s+/).filter(w=>w.length>0).length+(s.match(/\\ldots/g)||[]).length*2, 0);
  const best = said=>said.map(lines).filter(l=>l.length).map((l, k)=>({ l, k, d:doubt(l) })).sort((a, b)=>a.d-b.d || a.k-b.k)[0]?.l || [];
  const command = text=>{ const s = String(text ?? "").toLowerCase().replace(/[^a-z ]/g, "").trim(); return /^(undo|undo that|scratch that|delete that|delete (the )?last line)$/.test(s) ? "undo" : /^(stop|stop listening|finish|finished|im done)$/.test(s) ? "stop" : ""; };
  return { toLatex, lines, best, command };
})();
if(typeof module==="object") module.exports = MathsSpeech;

// Turns a question (text, science symbols and LaTeX) into words a voice can read. No page access, so Node can test it.
// Tests: node --test _audit/tests/read-words.test.cjs
const ReadWords = (()=>{
  const GREEK = { α:"alpha", β:"beta", γ:"gamma", δ:"delta", ε:"epsilon", ζ:"zeta", η:"eta", θ:"theta", κ:"kappa", λ:"lambda", μ:"mu", µ:"mu", ν:"nu", ξ:"xi", π:"pi", ρ:"rho", σ:"sigma", τ:"tau", φ:"phi", χ:"chi", ψ:"psi", ω:"omega", Γ:"gamma", Δ:"delta", Θ:"theta", Λ:"lambda", Π:"pi", Σ:"sigma", Φ:"phi", Ψ:"psi", Ω:"omega" };
  const names = new Set([...Object.values(GREEK), "varepsilon", "varphi", "vartheta"]);
  const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿʳᵇʰᵖ", SUPOF = "0123456789+-nrbhp", SUB = "₀₁₂₃₄₅₆₇₈₉₊₋ₙᵣₑₛₐₓᵧₚₒₜ₍₎", SUBOF = "0123456789+-nresaxypot()";
  const plainOf = (s, from, to)=>[...s].map(c=>{ const i = [...from].indexOf(c); return i<0 ? c : to[i]; }).join("");
  const PARTS = { 2:["half", "halves"], 3:["third", "thirds"], 4:["quarter", "quarters"], 5:["fifth", "fifths"], 6:["sixth", "sixths"], 7:["seventh", "sevenths"], 8:["eighth", "eighths"], 9:["ninth", "ninths"], 10:["tenth", "tenths"] };
  const part = (a, b)=>PARTS[b] && +a>0 && +a<20 ? `${+a===1 ? "one" : a} ${PARTS[b][+a===1 ? 0 : 1]}` : `${a} over ${b}`;
  const letter = c=>c==="a" ? "A" : c;                       // voices say a small "a" on its own as "uh"
  const tidy = s=>s.replace(/\s+/g, " ").replace(/\s+([,.;:?!])/g, "$1").replace(/([,;:])(?:\s*[,;:])+/g, "$1").replace(/[,;:]+\s*([.?!])/g, "$1").replace(/^[\s,;:.]+/, "").replace(/([.?!]\)?)\s*[.,;:](?=\s|$)/g, "$1").replace(/(\w) -(?=[a-z])/g, "$1 ").replace(/"\s*([^"]*?)\s*"/g, '"$1"').replace(/\( /g, "(").replace(/ \)/g, ")").trim();

  // ---- units ----
  const BASE = { g:"gram", m:"metre", s:"second", J:"joule", N:"newton", V:"volt", A:"amp", W:"watt", Hz:"hertz", Pa:"pascal", mol:"mole", Ω:"ohm", C:"coulomb", eV:"electronvolt", Bq:"becquerel", T:"tesla", F:"farad", L:"litre", l:"litre" };
  const PRE = { k:"kilo", M:"mega", G:"giga", T:"tera", c:"centi", d:"deci", m:"milli", µ:"micro", μ:"micro", n:"nano", p:"pico", f:"femto" };
  const UNIT = { h:"hour", min:"minute", K:"kelvin", "°C":"degree Celsius", rad:"radian", Wb:"weber", Sv:"sievert", Gy:"gray", ly:"light year", pc:"parsec", Mpc:"megaparsec", u:"u" };
  for(const [k, w] of Object.entries(BASE)){ UNIT[k] = w; for(const [p, q] of Object.entries(PRE)) UNIT[p+k] ??= q+w; }
  const FIXED = new Set(["hertz", "kelvin", "u", "gray"].flatMap(w=>[w, ...Object.values(PRE).map(p=>p+w)]));
  const some = w=>FIXED.has(w) ? w : w==="degree Celsius" ? "degrees Celsius" : w+"s";
  const U = Object.keys(UNIT).sort((a, b)=>b.length-a.length).join("|"), P = "[⁻]?[¹²³⁴]", END = "(?![A-Za-z0-9₀-₉⁺⁻⁰¹²³⁴-⁹])";
  const ONE = `(?:${U})(?:${P})?`, UNITS = `${ONE}(?:\\s?/\\s?${ONE}|[ ·](?:${U})${P})*`;
  const powered = (w, p)=>p==="²" ? w+" squared" : p==="³" ? w+" cubed" : p==="⁴" ? w+" to the fourth" : w;
  function units(text, one){
    const all = [...text.matchAll(new RegExp(`(\\s?/\\s?|[ ·])?(${U})(${P})?`, "g"))], under = m=>(m[1]||"").includes("/") || (m[3]||"")[0]==="⁻", last = all.filter(m=>!under(m)).pop();
    let out = ""; for(const m of all){
      const w = UNIT[m[2]], p = (m[3]||"").replace("⁻", "");
      out += `${out ? " " : ""}${under(m) ? "per " : ""}${powered(m===last && !one ? some(w) : w, p)}`;
    }
    return out;
  }
  const NUMBERED = new RegExp(`(\\b[Aa]n? )?(?<![A-Za-z/_^₀-₉])(\\d(?:[\\d.,]*\\d)?\\s?|(?<=[⁰¹²³⁴-⁹])\\s)(?!kT)(${UNITS})${END}(?!\\s?[=≡]|['’]|\\s(?:atom|level|molecule|nucle))`, "g");
  const LOOSE = new RegExp(`(?<![A-Za-z0-9₀-₉)\\]⁺⁻⁰¹²³⁴-⁹])((?:${U})${P}(?:[ ·/](?:${U})(?:${P})?)*|(?:${U})/(?:${U})(?:${P})?|(?:${U})(?:[ ·](?:${U})${P})+)${END}`, "g");
  const AFTER = new RegExp(`^\\s?(${UNITS})${END}`);
  const WHOLE = new RegExp(`^${UNITS}$`);

  // ---- ordinary text ----
  const ROMAN = ["", "i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix", "x"];
  const marks = n=>`${n} mark${n==="1" ? "" : "s"}`;
  const formula = s=>plainOf(plainOf(s, SUB, SUBOF), SUP, SUPOF).replace(/[A-Z][a-z]?|\d+|[a-z]/g, m=>" "+[...m].join(/\d/.test(m) ? "" : " ")).replace(/[()[\]]/g, " ").replace(/\+/g, " plus").replace(/-/g, " minus").replace(/\s+/g, " ").trim();
  function text(s){
    s = String(s).replace(/\*\*|`+/g, "").replace(/\\([$%&#_])/g, "$1").replace(/\u00a0|\u2009|\u202f/g, " ");
    s = s.replace(/\{([^{}|]*)\|/g, "{$1 such that ").replace(/(?<=\s)\\(?=\s)/g, "without").replace(/(?<=C|CH₂|CH|₂C|₃C|HC)=(?=[CO](?![a-z]))/g, " double bond ");
    s = s.replace(/_{2,}|\.{4,}|□/g, " blank ").replace(/::=/g, " is defined as ").replace(/<([a-z][a-z ]*)>/gi, " $1 ").replace(/\s\|\s/g, " or ");
    s = s.replace(/(\p{L})\u0304/gu, "$1 bar ").replace(/Ā/g, "A bar ");
    s = s.replace(/\bMr\b(?! [A-Z][a-z])/g, "M r").replace(/\bAr\b/g, "A r");
    s = s.replace(/(\d) (?=\d{3}(?!\d))/g, "$1");                                            // 80 000
    s = s.replace(/\^½/g, " to the power of one half ").replace(/([A-Za-z]*)\^\(((?:[^()]|\([^()]*\))*)\)/g, (m, a, b)=>`${[...a].join(" ")} to the power of ${b}, `).replace(/([A-Za-z]*)\^([-−]?[\d.]*\d|[A-Za-z]\b)/g, (m, a, b)=>`${[...a].join(" ")} ${b==="2" ? "squared" : b==="3" ? "cubed" : "to the power of "+b}`).replace(/(?<=[\p{L}\d])_(?=[\p{L}\d])/gu, " ");
    s = s.replace(/(\d)\s?:\s?(?=\d)(?!\d\d\b)/g, "$1 to ").replace(/\/\s?kg\s?°C/g, "/kg/°C");
    s = s.replace(NUMBERED, (m, a, d, u)=>`${a||""}${d} ${units(u, a || d.trim()==="1")}`).replace(LOOSE, (m, u)=>units(u, true)).replace(/(?<![\d\p{L}])[µμ]([mgslLAFCVT])\b(?!\S*[²³⁻])/gu, (m, u)=>some(UNIT["µ"+u]));
    s = s.replace(/°\s?C\b/g, " degrees Celsius").replace(/°/g, " degrees ");
    // Isotopes (¹⁴C, ²³⁵₉₂U), then formulas and ions (CH₃, Cu²⁺), then powers
    s = s.replace(/(?<![\p{L}\d)\]⁰¹²³⁴-⁹])([⁰¹²³⁴-⁹]+)([₀-₉₋]*)([A-Z][a-z]?)(?![a-z])/gu, (m, a, z, e)=>` ${plainOf(a, SUP, SUPOF)} ${z ? plainOf(z, SUB, SUBOF).replace("-", "minus ")+" " : ""}${[...e].join(" ")} `);
    s = s.replace(/[A-Za-z([][A-Za-z0-9()[\]₀-₉₊₋⁰¹²³⁴-⁹⁺⁻]*/g, m=>{
      if(!/^[([]*(?:[A-Z][a-z]?|[0-9₀-₉()[\]])+[⁰¹²³⁴-⁹]*[⁺⁻]?[()[\]]*$/.test(m) || !(/[A-Z][a-z]?[)\]]*[₀-₉]/.test(m) || /[A-Za-z)\]][⁰¹²³⁴-⁹]*[⁺⁻]/.test(m) || /\d/.test(m) && /^[([]*[A-Z]/.test(m))) return m;
      return " "+formula(m)+(/[)\]]$/.test(m) && (m.match(/[([]/g)||[]).length<(m.match(/[)\]]/g)||[]).length ? ") " : " "); });
    s = s.replace(/([⁰¹²³⁴-⁹⁺⁻ⁿʳᵇʰᵖ]+)/g, m=>{ const p = plainOf(m, SUP, SUPOF); return p==="2" ? " squared " : p==="3" ? " cubed " : p==="+" ? " plus " : p==="-" ? " minus " : /^\d+[+-]$/.test(p) ? ` ${p.slice(0, -1)} ${p.endsWith("+") ? "plus" : "minus"} ` : ` to the power of ${p.replace(/-/g, "minus ").replace(/\+/g, " plus ")} `; });
    s = s.replace(/[₀-₉₊₋ₙᵣₑₛₐₓᵧₚₒₜ₍₎]+/g, m=>` ${plainOf(m, SUB, SUBOF).replace(/\+/g, " plus ").replace(/-/g, " minus ").replace(/[()]/g, " ")} `);
    s = s.replace(/[ᴬᴮᴳᴼᴿᵂᴴ]/g, c=>` ${"ABGORWH"["ᴬᴮᴳᴼᴿᵂᴴ".indexOf(c)]} `);                          // alleles and blood groups
    s = s.replace(/(\d)([½¼¾⅓⅔])/g, "$1 and $2").replace(/½/g, " one half ").replace(/¼/g, " one quarter ").replace(/¾/g, " 3 quarters ").replace(/⅓/g, " one third ").replace(/⅔/g, " 2 thirds ");
    s = s.replace(/(\d)\s?[–-]\s?(?=[\d£])/g, "$1 to ").replace(/(^|[\s(=×+,])[-−–](?=[\d£.]|[a-z]\b)/g, "$1 minus ").replace(/\s[–—]\s|—/g, ", ").replace(/–/g, "-");
    const SAY = { "×":"times", "÷":"divided by", "−":"minus", "±":"plus or minus", "→":"gives", "⇌":"is in equilibrium with", "←":"from", "≈":"is about", "∝":"is proportional to", "≡":"is equivalent to", "≤":"is less than or equal to", "≥":"is greater than or equal to", "≠":"is not equal to", "√":"root", "∪":"union", "∩":"intersection", "⊆":"is a subset of", "⊂":"is a proper subset of", "∈":"is in", "∧":"and", "∨":"or", "¬":"not", "ℤ":"the integers", "ℕ":"the natural numbers", "ℚ":"the rational numbers", "ℝ":"the real numbers", "ℰ":"E", "∘":"composed with", "☉":"sun", "✓":"tick", "′":"dash", "·":"", "•":",", "…":".", "∞":"infinity", "’":"'", "‘":"'", "“":"", "”":"", "∫":"the integral of", "∑":"the sum of", "∂":"partial d", "✗":"cross", "↑":"up", "↓":"down", "⇒":"implies" };
    s = s.replace(/[^\x00-\x7f]/g, c=>GREEK[c] ? ` ${GREEK[c]} ` : c in SAY ? (c==="’" || c==="‘" ? "'" : ` ${SAY[c]} `) : c);
    s = s.replace(/<=/g, " is less than or equal to ").replace(/>=/g, " is greater than or equal to ").replace(/\s?==?\s?/g, " equals ").replace(/\s\+\s|\+(?=\d)/g, " plus ").replace(/\s<\s?|<(?=\d)/g, " is less than ").replace(/\s>\s?|>(?=\d)/g, " is greater than ").replace(/[{}]/g, " ");
    return s;
  }

  // ---- LaTeX ----
  const REL = { "=":"equals", "<":"is less than", ">":"is greater than", le:"is less than or equal to", leq:"is less than or equal to", leqslant:"is less than or equal to", ge:"is greater than or equal to", geq:"is greater than or equal to", geqslant:"is greater than or equal to", lt:"is less than", gt:"is greater than", ne:"is not equal to", neq:"is not equal to", equiv:"is equivalent to", approx:"is approximately equal to", sim:"is distributed as", in:"is in", notin:"is not in", propto:"is proportional to", subset:"is a subset of", subseteq:"is a subset of", to:"to", rightarrow:"to", leftarrow:"from", Rightarrow:"implies", implies:"implies", Leftarrow:"is implied by", Leftrightarrow:"if and only if", iff:"if and only if", rightleftharpoons:"is in equilibrium with", prec:"comes before", parallel:"is parallel to", perp:"is perpendicular to", mapsto:"maps to" };
  const OP = { "+":"plus", "-":"minus", "−":"minus", "*":"star", "/":"over", times:"times", cdot:"times", div:"divided by", pm:"plus or minus", mp:"minus or plus", cap:"intersection", cup:"union", setminus:"without", circ:"composed with", wedge:"and", vee:"or", land:"and", lor:"or", neg:"not", lnot:"not", oplus:"x or" };
  const FN = { sin:"sine", cos:"cos", tan:"tan", sec:"sec", csc:"cosec", cosec:"cosec", cot:"cot", sinh:"shine", cosh:"cosh", tanh:"tanch", coth:"coth", sech:"sech", cosech:"cosech", arcsin:"arc sine", arccos:"arc cos", arctan:"arc tan", arsinh:"ar shine", arcosh:"ar cosh", artanh:"ar tanch", ln:"L N", log:"log", exp:"exp", arg:"the argument of", det:"the determinant of", max:"the maximum of", min:"the minimum of", gcd:"the highest common factor of" };
  const WORD = { infty:"infinity", partial:"partial d", angle:"angle", triangle:"triangle", dots:"and so on", ldots:"and so on", cdots:"and so on", vdots:"and so on", ddots:"and so on", square:"blank", Box:"blank", nabla:"del", emptyset:"the empty set", varnothing:"the empty set", ell:"l", hbar:"h bar", therefore:"therefore", because:"because", forall:"for all", exists:"there exists", prime:"dash", degree:"degrees", pounds:"pounds", Re:"the real part of", Im:"the imaginary part of", checkmark:"tick", "%":"percent", "$":"dollars", "&":"and", "#":"hash", _:" " };
  const SETS = { R:"the real numbers", Z:"the integers", N:"the natural numbers", Q:"the rational numbers", C:"the complex numbers" };
  const SKIP = new Set(["displaystyle", "textstyle", "limits", "nolimits", "hline", "bigl", "bigr", "big", "Big", "Bigl", "Bigr", "bigg", "Bigg", "middle", "boldsymbol", "!", "/", "centering", "nonumber", "rm", "bf", "it", "scriptstyle"]);
  const missing = new Set();
  function maths(tex, one){
    let src = String(tex).replace(/(\d)(?:\\,|\{,\}|\\ |\\;|~)(?=\d{3}(?!\d))/g, "$1").replace(/(\d),(?=\d{3}(?!\d))/g, "$1").replace(/\\(?:mathrm|text|operatorname)\{d\}/g, "d");
    // \text{ m s}^{-1}: move the power inside, then join neighbouring pieces, so the units are read together
    src = src.replace(/\\(text|mathrm)\{([^{}$]*[A-Za-zµμΩ])\}\s*\^\s*(?:\{\s*(-?[1-4])\s*\}|([1-4]))/g, (m, k, a, p, q)=>UNIT[a.trim().split(/[ /]/).pop()] && !/^[LT]$/.test(a.trim()) ? `\\${k}{${a}${plainOf(p||q, SUPOF, SUP)}}` : m);
    for(let was; was!==src;){ was = src; src = src.replace(/\\(text|mathrm)\{([^{}$]*)\}(?:\\[,; ]|~|\s)*\\(?:text|mathrm)\{([^{}$]*)\}/g, (m, k, a, b)=>WHOLE.test(a.trim()) && WHOLE.test(b.trim()) ? `\\${k}{${a.trimEnd()} ${b.trim()}}` : m); }
    const tk = src.match(/\\[a-zA-Z]+|\\[\s\S]|\s+|[\s\S]/gu) || []; let i = 0;
    const gap = ()=>{ while(i<tk.length && /^\s+$/.test(tk[i])) i++; };
    const raw = ()=>{ gap(); if(tk[i]!=="{") return tk[i++] || ""; let d = 0, out = ""; do{ const t = tk[i++]; if(t==="{" && d++===0) continue; if(t==="}" && --d===0) break; out += t; }while(i<tk.length); return out; };
    const arg = ()=>{ gap(); if(tk[i]==="{"){ i++; const r = seq(t=>t==="}"); i++; return r; } if(tk[i]===undefined) return { s:"", n:0 }; const a = atom({ list:[] }, true); return { s:a.s, n:1, kind:a.kind }; };
    const flat = s=>s.replace(/\s+/g, " ").trim();
    const power = (base, p, src)=>{
      const e = flat(p.s), q = src.replace(/\s/g, "");
      if(q==="\\circ") return " degrees"; if(/^(\\prime|')+$/.test(q)) return " dash"; if(q==="*" || q==="\\ast") return " star";
      if(base.kind==="fn") return e==="minus 1" ? " inverse" : e==="2" ? " squared" : e==="3" ? " cubed" : ` to the power of ${e}`;
      if(e==="minus 1" && (/^[A-Zfgh]$/.test(base.s) && base.s!=="A" || /\\mathbf/.test(base.src||"") || base.kind==="matrix")) return " inverse";
      if((q==="T" || q==="\\mathrm{T}" || q==="\\top") && (base.kind==="matrix" || base.kind==="bold")) return " transpose";
      if(/^\\(text|mathrm)\{(st|nd|rd|th)\}$/.test(q)) return q.match(/\{(.*)\}/)[1];
      if(/^\d*[+-]$/.test(q)) return ` ${q.replace("+", " plus").replace("-", " minus")}`;
      if(/^\(.*\)$/.test(q) && /^\([a-z0-9]\)$/.test(q)) return ` superscript ${e}`;
      const all = base.kind==="group" || base.kind==="frac" ? ", all" : "";
      return e==="2" ? all+" squared" : e==="3" ? all+" cubed" : `${all} to the power of ${e}${p.n>1 ? "," : ""}`;
    };
    // One thing, with its powers and small letters below. Returns { s, kind }.
    function atom(ctx, bare){
      gap(); const at = i, a = first(ctx, bare); a.src = tk.slice(at, i).join(""); if(bare) return a;
      let up = null, upSrc = "", low = null, dash = 0;
      for(;;){ const keep = i; gap(); if(tk[i]==="'"){ i++; dash++; } else if(tk[i]==="^" && !up){ i++; const k = i; up = arg(); upSrc = tk.slice(k, i).join("").trim().replace(/^\{([\s\S]*)\}$/, "$1"); } else if(tk[i]==="_" && !low){ i++; low = arg(); } else if(tk[i]==="\\limits") i++; else { i = keep; break; } }
      if(a.s==="" && up && !a.kind) return { s:`${flat(up.s)}${low ? ", "+flat(low.s)+"," : ""}`, kind:"num" };       // ${}^{14}_{6}C
      if(a.kind==="big"){
        a.s += low && up ? ` from ${low.s} to ${up.s}` : low ? ` over ${low.s}` : ""; a.s += " of"; return a; }
      if(a.kind==="lim"){ a.s = `the limit as ${low ? low.s.replace(/ (?<!tends )to /, " tends to ") : ""} of`; return a; }
      if(a.kind==="fn" && low){ a.s += /^log/.test(a.s) ? ` base ${low.s} of` : ` ${low.s}`; low = null; }
      if(low) a.s += (a.kind==="bracket" ? ", from " : " ")+low.s;
      if(a.kind==="bracket" && up){ a.s += ` to ${up.s}`; return a; }
      if(dash) a.s += ["", " dash", " double dash", " triple dash"][Math.min(dash, 3)];
      if(up) a.s += power(a, up, upSrc);
      return a;
    }
    const of = (s, r)=>`${s} ${r.n>1 ? flat(r.s)+"," : flat(r.s)}`;
    function rows(name){
      if(name==="array") raw(); const list = [[]];
      for(;;){ const r = seq(t=>t==="&" || t==="\\\\" || t==="\\end"); list[list.length-1].push(flat(r.s)); const t = tk[i++]; if(t==="&") continue; if(t==="\\\\"){ list.push([]); continue; } if(t==="\\end") raw(); break; }
      const got = list.filter(r=>r.some(Boolean)), line = r=>r.map(c=>c || "blank").join(", ");
      if(name==="cases") return got.map(r=>r.join(", ")).join("; or ");
      if(/^(aligned|align\*?|gathered|split)$/.test(name)) return got.map(r=>r.join(" ")).join("; ");
      if(got.every(r=>r.length===1) && /matrix/.test(name)) return `the column vector ${got.map(line).join(", ")},`;
      return `${name==="vmatrix" ? "the determinant" : name==="array" ? "the table" : "the matrix"} with ${got.map((r, k)=>`row ${k+1}: ${line(r)}`).join("; ")};`;
    }
    function pair(close, open){                                     // the inside of a bracket, up to its partner
      const r = seq(t=>close.includes(t), open==="{" ? { set:true } : {}); if(close.includes(tk[i])) i++; else if(tk[i]==="\\right"){ i++; gap(); i++; }
      return r;
    }
    function bracket(open, ctx){
      const prev = ctx.list[ctx.list.length-1], close = open==="(" || open==="[" ? [")", "]"] : open==="\\{" ? ["\\}"] : open==="\\lfloor" ? ["\\rfloor"] : open==="\\lceil" ? ["\\rceil"] : ["\\rangle"];
      const prob = open==="(" && prev && (/^\\(mathrm|text|operatorname)\{P\}$|^\\Pr$/.test(prev.src||"") || prev.src==="P");
      const at = i, r = seq(t=>close.includes(t) || t==="\\right", { set:open==="\\{", prob }); if(tk[i]==="\\right"){ i++; gap(); } const end = tk[i++], body = flat(r.s), inside = tk.slice(at, i-1).join("").trim();
      if(open==="\\{") return { s:`the set of ${body},`, kind:"group" };
      if(open==="\\lfloor" || open==="\\lceil") return { s:`${body} rounded ${open==="\\lfloor" ? "down" : "up"}`, kind:"group" };
      if(open==="\\langle") return { s:`${body},`, kind:"group" };
      if(open==="[" && r.comma || end==="]" && r.comma) { const [a, b] = body.split(/ ?, ?/), l = open==="[", h = end==="]"; return { s:l && h ? `the interval from ${a} to ${b} inclusive,` : `the interval from ${a}, ${l ? "" : "not "}included, to ${b}, ${h ? "" : "not "}included,`, kind:"group" }; }
      if(prob && (r.rel || r.given || /^[A-Z]'?$/.test(inside) || /\\c[au]p/.test(inside))){ prev.s = "the probability"; return { s:`${r.rel ? "that" : "of"} ${body},`, kind:"group" }; }
      if(r.comma) return { s:!prev || prev.op ? `${body.replace(/ ?, ?/g, " comma ")},` : `, ${body},`, kind:"group" };
      const called = prev && (/^[fghFGHEuvO]('*|\^.*)$/.test((prev.src||"")) || prev.kind==="call" || (/^[a-zA-Z]$/.test(prev.src||"") && /^([xtnr]|\\theta|\d[\d.]*)$/.test(inside)));
      if(called) return { s:r.n>1 ? `of open bracket ${body}, close bracket,` : `of ${body}`, kind:"group" };
      if(r.n<=1) return { s:body, kind:prev && prev.kind==="fn" ? "one" : r.one==="frac" ? "frac" : "one" };
      return { s:`open bracket ${body}, close bracket`, kind:"group" };
    }
    function first(ctx, bare){
      const t = tk[i++]; if(t===undefined) return { s:"" };
      if(/\d/.test(t) || (t==="." && /\d/.test(tk[i]||""))){ let n = t; if(!bare) while(/^[\d.]$/.test(tk[i]||"") && !(tk[i]==="." && !/\d/.test(tk[i+1]||""))) n += tk[i++]; return { s:n, kind:"num" }; }
      if(t==="{"){ const r = seq(x=>x==="}"); i++; return { s:r.s, kind:r.n>1 ? "part" : r.n ? r.one || "one" : "", comma:r.comma }; }
      if("([".includes(t)) return bracket(t, ctx);
      if(t==="|" || t==="\\|" || t==="\\vert" || t==="\\lvert"){
        const prev = ctx.list[ctx.list.length-1], opens = t==="\\lvert" || !prev || prev.op;
        if(opens){ const at = i, r = seq(x=>x===t || x==="\\vert" || x==="\\rvert"); if(i<tk.length && tk[i]!=="}"){ i++; const inside = tk.slice(at, i-1).join(""); return { s:of(/overrightarrow|mathbf|matrix|vec/.test(inside) ? "the magnitude of" : /\\in\b/.test(inside) ? "the size of" : "the modulus of", r), kind:"group" }; } i = at; }
        return { s:ctx.prob ? "given" : ctx.set ? "such that" : "given that", op:1, given:1 }; }
      if(t==="\\mid") return { s:ctx.prob ? "given" : ctx.set ? "such that" : "divides", op:1, given:1 };
      if(t===",") return { s:",", op:1, comma:1 }; if(t===";") return { s:";", op:1 };
      if(t===":") return { s:ctx.set ? "such that" : ctx.list.length && !ctx.list[ctx.list.length-1].op && /^\s*[\dA-Za-z(]/.test(tk.slice(i, i+2).join("")) && !/\\(to|mapsto|rightarrow)\b/.test(src) ? "to" : ",", op:1 };
      if(t==="!") return { s:"factorial" }; if(t==="." ) return { s:"." , op:1 }; if(t==="?") return { s:"?" }; if(t==="~" || t==="&") return { s:"" }; if(t==="'") return { s:"dash" };
      if("([{)]}^_".includes(t)) return { s:"" };
      if(REL[t]) return { s:REL[t], op:1, rel:1 }; if(OP[t]) return { s:OP[t], op:1 };
      if(t[0]!=="\\") return /[A-Za-z]/.test(t) ? { s:letter(t), kind:"var" } : { s:text(t).trim() };
      const c = t.slice(1);
      if(/^[,;: >]$/.test(c) || /^\s$/.test(c)) return { s:"" }; if(c==="\\") return { s:";", op:1 }; if(c==="quad" || c==="qquad") return { s:",", op:1 }; if(SKIP.has(c)) return { s:"" };
      if(c==="{" || c==="lfloor" || c==="lceil" || c==="langle") return bracket(t, ctx); if(c==="}" || c==="rfloor" || c==="rceil" || c==="rangle" || c==="rvert") return { s:"" };
      if(c==="left"){ gap(); const o = tk[i]; if(o==="."){ i++; const r = seq(x=>x==="\\right"); i++; gap(); i++; return { s:r.s, kind:"bracket" }; }
        if(o==="|" || o==="\\vert" || o==="\\lvert"){ i++; const at = i, r = seq(x=>x==="\\right"); const inside = tk.slice(at, i).join(""); i++; gap(); i++; return { s:of(/overrightarrow|mathbf|matrix/.test(inside) ? "the magnitude of" : "the modulus of", r), kind:"group" }; }
        i++; return bracket(o==="\\lbrace" ? "\\{" : o, ctx); }
      if(c==="right"){ gap(); i++; return { s:"" }; }
      if(/^[dtc]?frac$/.test(c)){
        const s0 = i, a = arg(), s1 = i, b = arg(), top = tk.slice(s0, s1).join("").replace(/^\s*\{|\}\s*$/g, "").replace(/\s/g, ""), bot = tk.slice(s1, i).join("").replace(/^\s*\{|\}\s*$/g, "").replace(/\s/g, ""), prev = ctx.list[ctx.list.length-1];
        const D = /^(d|\\partial|\\delta)(?:\^\{?(\d)\}?)?(.*)$/, x = top.match(D), y = bot.match(/^(d|\\partial|\\delta)([a-zA-Z]|\\[a-z]+)(?:\^\{?(\d)\}?)?$/);
        if(x && y){ const d = x[1]==="d" ? "d" : x[1]==="\\partial" ? "partial d" : "delta"; return { s:`${d}${x[2] ? " "+x[2] : ""}${x[3] ? " "+flat(maths(x[3])) : ""} by ${d} ${flat(maths(y[2]))}${y[3] ? (y[3]==="2" ? " squared" : y[3]==="3" ? " cubed" : " to the "+y[3]) : ""}`, kind:"part" }; }
        if(/^\d+$/.test(top) && /^\d+$/.test(bot)) return { s:`${prev && prev.kind==="num" ? "and " : ""}${part(top, bot)}`, kind:"frac" };
        return { s:`${flat(a.s)}${a.n>1 ? ", all" : ""} over ${flat(b.s)}${b.n>1 ? "," : ""}`, kind:"frac" }; }
      if(c==="sqrt"){ gap(); let k = ""; if(tk[i]==="["){ i++; while(i<tk.length && tk[i]!=="]") k += tk[i++]; i++; } const r = arg(), w = !k || k==="2" ? (r.n>1 ? "the square root of" : "root") : k==="3" ? "the cube root of" : /^\d+$/.test(k) ? `the ${k}th root of` : `the ${flat(maths(k))}th root of`; return { s:of(w, r), kind:"one" }; }
      if(c==="binom" || c==="dbinom" || c==="tbinom"){ const a = arg(), b = arg(); return { s:`${flat(a.s)} choose ${flat(b.s)}`, kind:"group" }; }
      if(c==="begin"){ const n = raw(); return { s:rows(n), kind:/matrix/.test(n) ? "matrix" : "group" }; } if(c==="end"){ raw(); return { s:"" }; }
      if(/^(text|textbf|textit|textrm|mathrm|operatorname|mathit|mathsf|mathtt|mathscr|mathcal|mbox)$/.test(c)){
        if(c==="operatorname" && tk[i]==="*") i++; const w = raw(), v = w.trim(), prev = ctx.list[ctx.list.length-1];
        if(/^[–-]$/.test(v)) return { s:"to", op:1 }; if(FN[v]) return { s:FN[v], kind:"fn" }; if(v==="Var") return { s:"the variance", kind:"call" }; if(v==="Cov") return { s:"the covariance", kind:"call" }; if(v==="Re" || v==="Im") return { s:v==="Re" ? "the real part" : "the imaginary part", kind:"call" }; if(v==="E" || v==="f" || v==="g") return { s:v, kind:"call" }; if(/^(Po|Geo|NB|Exp)$/.test(v)) return { s:{ Po:"Poisson", Geo:"geometric", NB:"negative binomial", Exp:"exponential" }[v], kind:"var" };
        if(prev && !prev.op && WHOLE.test(v)) return { s:units(v, one) };
        if(/\\|\$|\^|_\{/.test(w) && c!=="text") return { s:flat(maths(w)), kind:"part" };
        return { s:v.length===1 ? letter(v) : say(w).trim(), kind:v.length===1 ? "var" : "words", words:1, comma:/^,/.test(v) }; }
      if(c==="mathbb"){ const s = raw(); return { s:SETS[s.trim()] || s, kind:"set" }; }
      if(/^(mathbf|bm|mathfrak|vec|underline)$/.test(c)){ const r = arg(); return { s:r.s, kind:"bold", src:t }; }
      if(c==="overrightarrow"){ const r = arg(); return { s:`vector ${r.s}`, kind:"bold" }; }
      if(/^(bar|overline|hat|widehat|tilde)$/.test(c)){ const r = arg(); return { s:`${r.s} ${/hat/.test(c) ? "hat" : c==="tilde" ? "tilde" : "bar"}`, kind:"var" }; }
      if(c==="dot" || c==="ddot"){ const r = arg(); return { s:/^\d+$/.test(r.s) ? `${r.s} recurring` : `${r.s} ${c==="dot" ? "dot" : "double dot"}`, kind:"var" }; }
      if(/^(boxed|underbrace|overbrace|cancel|phantom|mathop)$/.test(c)){ const r = arg(); return { s:r.s, kind:"part" }; }
      if(c==="pmod" || c==="bmod" || c==="mod"){ const r = c==="pmod" ? arg() : { s:"" }; return { s:`mod ${r.s}`, op:1 }; }
      if(c==="sum") return { s:"the sum", kind:"big", op:1 }; if(c==="prod") return { s:"the product", kind:"big", op:1 }; if(/^(int|iint|oint)$/.test(c)) return { s:"the integral", kind:"big", op:1 }; if(c==="lim") return { s:"", kind:"lim", op:1 };
      if(c==="Pr") return { s:"the probability" };
      if(c==="Omega" && ctx.list.length && ctx.list[ctx.list.length-1].kind==="num") return { s:one ? "ohm" : "ohms" }; if(FN[c]) return { s:FN[c], kind:"fn" }; if(c==="to" && /^\s*(\d|-|\\infty|\\pm)/.test(tk.slice(i, i+2).join(""))) return { s:"tends to", op:1, rel:1 }; if(REL[c]) return { s:REL[c], op:1, rel:1 }; if(OP[c]) return { s:OP[c], op:1 }; if(WORD[c]) return { s:WORD[c], op:0 };
      const g = c.replace(/^var/, "").toLowerCase(); if(names.has(g)) return { s:g, kind:"var" };
      missing.add(t); return { s:/[a-zA-Z]/.test(c) ? c : "" };
    }
    function seq(stop, ctx = {}){
      const list = []; ctx.list = list; let rel = false, comma = false, given = false;
      for(;;){ gap(); if(i>=tk.length || stop(tk[i])) break; const a = atom(ctx); if(a.s==="") continue; rel ||= !!a.rel; comma ||= !!a.comma; given ||= !!a.given; list.push(a); }
      return { s:list.map(a=>a.s).join(" "), n:list.length, one:list.length===1 ? list[0].kind : "", rel, comma, given };
    }
    let out = ""; while(i<tk.length){ out += " "+seq(()=>false).s; }
    return out;
  }

  // Text with $maths$ in it
  function say(s){
    return String(s).replace(/(\w) ?\\times ?(\w)(\$[\w\s-]{0,30}matri)/g, "$1\\text{ by }$2$3").split(/(\$\$[\s\S]*?\$\$|(?<!\\)\$(?:\\[\s\S]|[^$\\])*\$)/).map((p, k, all)=>k%2 ? ` ${maths(p.replace(/^\$\$?|\$\$?$/g, ""), /\b[Aa]n?\s$/.test(all[k-1]))} ` : text(k && /\d\$+$/.test(all[k-1]) ? p.replace(AFTER, (m, u)=>" "+units(u)) : p)).join("");
  }
  // The whole question as a list of short sentences. table: rows of words, with null for a cell the student fills in.
  function question(q){
    const src = String(q.prompt ?? "").replace(/\r/g, ""), many = /\(ii\)/.test(src), out = [];
    // keep display maths that runs over several lines in one piece
    const lines = src.replace(/\$\$[\s\S]*?\$\$/g, m=>m.replace(/\n/g, " ")).split("\n");
    for(let line of lines){
      if(!line.trim()) continue;
      line = line.replace(/(^|\s)\((\d{1,2})\)(?=\s*$|[,;.]|\s+\()/g, (m, a, n)=>`. ${marks(n)}.`);
      line = line.replace(/^(\s*)\(([a-h])\)(?=\s|$)/, (m, a, c)=>`${a}Part ${c.toUpperCase()}. `);
      if(many) line = line.replace(/(^|\s)\((i{1,3}|iv|vi{0,3}|ix|x)\)(?=\s|$)/g, (m, a, r)=>`${a}Part ${ROMAN.indexOf(r)}. `);
      out.push(...pieces(tidy(say(line))));
    }
    if(q.table && q.table.length) q.table.forEach((r, k)=>out.push(...pieces(tidy(`${k ? "" : "The table says: "}${r.map(c=>c===null ? "blank" : tidy(say(c)) || "empty").join(", ")}.`))));
    if(q.diagram) out.push("There's a diagram on screen.");
    return out;
  }
  // Some browsers cut long speech off, so it is read a sentence at a time.
  function pieces(s){
    const out = [];
    for(const one of s.split(/(?<=[.?!;])\s+/)){ let rest = one; while(rest.length>220){ let cut = rest.lastIndexOf(", ", 200); if(cut<60) cut = rest.lastIndexOf(" ", 200); if(cut<1) break; out.push(rest.slice(0, cut+1).trim()); rest = rest.slice(cut+1).trim(); } if(/[\p{L}\d]/u.test(rest)) out.push(rest); }
    return out;
  }
  return { question, say:s=>tidy(say(s)), missing };
})();
if(typeof module==="object") module.exports = ReadWords;

// Working out on a practice question: speak a line and it's set out as maths, or type it with the maths keyboard.
// Working is never marked. It stays in this browser and is cleared when you log out (clearLocalData in index.html).
// maths-speech.js turns the words into LaTeX. The equation editor (MathLive) is only downloaded when a line is first typed or changed.
const working = (()=>{
  const KEY = "workings_v1", VOICE_OK = "working_voice_ok_v1", KEYS_ON = "maths_keys_v1", MOST = 200, QUIET = 60000;
  const EDITOR = { hash:"sha384-hj519vrYDxB1rjur97NMghN5V5lnd9OiU+oQfErACNlTzHfjseG1isF/qtuWQ8fs", from:["https://cdn.jsdelivr.net/npm/mathlive@0.111.4/", "https://unpkg.com/mathlive@0.111.4/"] };
  const TROUBLE = { "not-allowed":"The microphone is blocked. Allow it in your browser's site settings, or use the maths keys.", "service-not-allowed":"Speech isn't switched on in this browser. Use the maths keys instead.", "audio-capture":"No microphone was found. Use the maths keys instead.", network:"Speech needs an internet connection. Use the maths keys instead." };
  const app = document.getElementById("app"), Ear = window.SpeechRecognition || window.webkitSpeechRecognition;
  const get = (k, fb)=>{ try{ return JSON.parse(localStorage.getItem(k)) ?? fb; }catch(e){ return fb; } }, put = (k, v)=>{ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} };
  let id = null, lines = [], past = [], editing = -1, field = null, note = "", asking = false, keysOn = !!get(KEYS_ON, false), auto = false;       // auto: the maths keyboard came up because a line was tapped, so it goes away again with the line

  // ---- the lines ----
  const slot = ()=>app.querySelector("[data-working]");
  function readAll(){ const all = get(KEY, {}); return all && typeof all==="object" && !Array.isArray(all) ? all : {}; }
  function store(){
    if(id===null) return; const all = readAll(), keep = lines.filter(Boolean); delete all[id]; if(keep.length) all[id] = { t:Date.now(), lines:keep };
    const old = Object.keys(all).sort((a, b)=>(all[a].t||0)-(all[b].t||0)); old.slice(0, Math.max(0, old.length-MOST)).forEach(k=>{ delete all[k]; }); put(KEY, all);
  }
  function remember(){ past.push(lines.slice()); if(past.length>100) past.shift(); }
  function change(next){ remember(); lines = next; store(); }
  function undo(){ if(field) finish(); if(!past.length) return; lines = past.pop(); store(); draw(); }
  // MathLive has a few commands of its own that the page's maths display doesn't know.
  function tidy(tex){ return String(tex).replace(/\\mleft\b/g, "\\left").replace(/\\mright\b/g, "\\right").replace(/\\(?:capital)?differentialD\b ?/gi, "d").replace(/\\exponentialE\b ?/g, "e").replace(/\\imaginary[IJ]\b ?/g, "i").replace(/\\placeholder(?:\[[^\]]*\])?\{[^{}]*\}/g, "\\ldots ").replace(/\\degree\b/g, "^{\\circ}").replace(/\\text\{\\textsterling ?\}|\\pounds\b ?/g, "\\text{£}").replace(/\\textsterling\b ?/g, "£").replace(/\$/g, "").trim(); }

  function typeset(box){
    if(!box.textContent.includes("$")) return;
    mathQueue = mathQueue.then(async ()=>{ try{ if(await mathReady && box.isConnected) await window.MathJax.typesetPromise([box]); }catch(e){ console.warn("Working couldn't be displayed:", e); } });
  }
  const make = (tag, cls, text)=>{ const e = document.createElement(tag); if(cls) e.className = cls; if(text!==undefined) e.textContent = text; if(tag==="button") e.type = "button"; return e; };
  // A line of working is tapped to change it.
  function tapLine(text, label, run){ const t = make("span", "wk-tex", text); t.tabIndex = 0; t.setAttribute("role", "button"); t.setAttribute("aria-label", label); t.onclick = run; t.onkeydown = e=>{ if(e.key==="Enter" || e.key===" "){ e.preventDefault(); run(); } }; return t; }
  function draw(typesetNow = true){
    if(auto && editing<0){ auto = keysOn = false; showKeys(); }
    const box = slot(); if(!box) return; clearTypesetMath(box); field = null; box.replaceChildren(); paint();
    const bare = !lines.length && !note && !asking && !listening() && !past.length;       // nothing written yet: just an empty line to tap
    box.append(make("div", "wk-head", "Your working (not marked)"));
    const list = make("ol", "wk-lines");
    lines.forEach((tex, k)=>{
      const li = make("li", "wk-line"); li.append(make("span", "wk-n", String(k+1)));
      if(k===editing){ const hold = make("span", "wk-edit"); hold.textContent = "Loading…"; li.append(hold); editor(hold, tex, k); }
      else li.append(tapLine(`$\\displaystyle ${tex}$`, `Change line ${k+1}`, ()=>edit(k)));
      const x = make("button", "", "✕"); x.setAttribute("aria-label", `Delete line ${k+1}`); x.title = "Delete"; x.onmousedown = v=>v.preventDefault(); x.onclick = ()=>{ if(k!==editing || lines[k]) remember(); lines = lines.filter((_, j)=>j!==k); editing = editing===k ? -1 : editing>k ? editing-1 : editing; store(); draw(); }; li.append(x);
      list.append(li);
    });
    if(!lines.length){ const li = make("li", "wk-line"), t = tapLine("Tap to write", "Write a line", newLine); t.classList.add("wk-empty"); li.append(t); list.append(li); }
    box.append(list);
    if(asking) box.append(askBox());
    if(bare) return;
    const foot = make("div", "wk-foot"), add = (icon, label, run, off)=>{ const b = make("button"); b.innerHTML = toolIcon(icon); b.title = label; b.setAttribute("aria-label", label); b.disabled = !!off; b.onclick = run; foot.append(b); return b; };
    add("add", "Add a line", ()=>newLine()); add("undo", "Undo", undo, !past.length); add("clear", "Clear all lines", ()=>{ editing = -1; change([]); draw(); }, !lines.some(Boolean)); add("copy", "Copy as LaTeX", copy, !lines.some(Boolean));
    const n = make("p", "wk-note", note); n.setAttribute("role", "status"); box.append(foot, n);
    if(typesetNow) typeset(list);
  }
  function say(text){ note = text; const n = slot()?.querySelector(".wk-note"); if(n) n.textContent = text; else draw(); }
  function copy(){
    const tex = lines.filter(Boolean), text = tex.length===1 ? tex[0] : `\\begin{gathered}\n${tex.join(" \\\\\n")}\n\\end{gathered}`;
    Promise.resolve().then(()=>navigator.clipboard.writeText(text)).then(()=>say("Copied."), ()=>say("Your browser wouldn't let the page copy that."));
  }

  // ---- changing a line ----
  let editorReady = null;
  function loadEditor(){
    return editorReady = editorReady || new Promise(ok=>{
      const from = EDITOR.from.slice(), next = ()=>{ const base = from.shift(); if(!base){ editorReady = null; return ok(false); }
        const s = document.createElement("script"); s.src = base+"mathlive.min.js"; s.integrity = EDITOR.hash; s.crossOrigin = "anonymous"; s.onerror = ()=>{ s.remove(); next(); };
        s.onload = ()=>{ const M = window.MathfieldElement; if(!M) return next(); M.fontsDirectory = base+"fonts"; M.soundsDirectory = null; ok(true); }; document.head.append(s); }; next(); });
  }
  function newLine(){ if(field) finish(true); remember(); lines = [...lines, ""]; editing = lines.length-1; openKeys(); draw(); }
  function edit(k){ if(field){ const gone = finish(true); if(gone>=0 && gone<k) k--; } remember(); editing = k; openKeys(); draw(); }
  // Puts the line being changed away. Empty lines go. Returns the index of a line that went, or -1.
  function finish(quiet){ const k = editing; if(k<0) return -1; waiting = []; editing = -1; field = null; const empty = !lines[k]; if(empty) lines = lines.filter((_, j)=>j!==k); const was = past[past.length-1]; if(was && was.join("\n")===lines.join("\n") && was.length===lines.length) past.pop(); store(); if(!quiet) draw(); return empty ? k : -1; }
  async function editor(hold, tex, k){
    const ok = await loadEditor(); if(!hold.isConnected || editing!==k) return;
    let el;
    if(ok){ el = document.createElement("math-field"); el.mathVirtualKeyboardPolicy = "manual"; el.value = lines[k]; el.addEventListener("input", ()=>{ lines[k] = tidy(el.value); store(); }); }
    else { el = make("input"); el.type = "text"; el.autocomplete = "off"; el.placeholder = "Type it in words, such as x squared plus 5 = 9"; el.dataset.words = "1"; el.addEventListener("input", ()=>{ lines[k] = MathsSpeech.toLatex(el.value); store(); }); }
    el.className = "wk-edit"; el.setAttribute("aria-label", `Working, line ${k+1}`);
    el.addEventListener("keydown", e=>{ if(e.key==="Enter"){ e.preventDefault(); e.stopPropagation(); enter(); } else if(e.key==="Escape"){ e.preventDefault(); finish(); } }, true);
    hold.replaceWith(el); field = el; el.focus(); if(ok){ el.menuItems = []; el.executeCommand("moveToMathfieldEnd"); } paintKeys(); reveal(el); waiting.splice(0).forEach(f=>f());
  }
  function enter(){ const last = editing===lines.length-1, some = !!lines[editing]; if(last && some) newLine(); else finish(); }

  // ---- speaking ----
  // On from the tap until they stop, change question, leave the page or go quiet for a minute. Each pause ends a line.
  let on = false, ear = null, heardAt = 0, again = 0; const listening = ()=>on;
  const oneAtATime = /Android/i.test(navigator.userAgent);          // Android repeats itself in continuous mode
  function openEar(){
    const e = ear = new Ear(); e.lang = "en-GB"; e.maxAlternatives = 4; e.interimResults = true; e.continuous = !oneAtATime;
    e.onresult = r=>{ if(ear!==e) return; heardAt = Date.now(); let soFar = "";
      for(let k = r.resultIndex; k<r.results.length; k++){ const x = r.results[k]; if(x.isFinal) heard([...x].map(a=>a.transcript)); else soFar += x[0].transcript; if(ear!==e) return; }
      if(soFar.trim()) say(`Hearing: “${soFar.trim()}”`); };
    e.onerror = r=>{ if(ear!==e || r.error==="no-speech" || r.error==="aborted") return; if(TROUBLE[r.error]) stop(TROUBLE[r.error]); };
    e.onend = ()=>{ if(ear!==e) return; ear = null; if(!on) return; if(Date.now()-heardAt>QUIET) return stop("It's been quiet for a while, so the microphone is off. Tap the microphone to carry on."); again = setTimeout(()=>{ if(on && !ear) openEar(); }, 300); };
    try{ e.start(); }catch(x){ stop(TROUBLE["service-not-allowed"]); }
  }
  function start(){ asking = false; on = true; heardAt = Date.now(); if(field) finish(true); note = "Listening… say one line, then pause. Try “x squared plus 5 equals 9”."; draw(); openEar(); }
  function stop(why = ""){ on = false; clearTimeout(again); if(ear){ const e = ear; ear = null; e.onresult = e.onerror = e.onend = null; try{ e.abort(); }catch(x){} } note = why; paint(); say(why); }
  function heard(said){
    const cmd = said.map(MathsSpeech.command).find(Boolean); if(cmd==="undo"){ undo(); return say("Undone. Say the next line."); } if(cmd==="stop") return stop();
    const got = MathsSpeech.best(said), quote = `I heard “${said[0].trim()}”.`; if(!got.length) return say(quote+" I couldn't turn that into a line. Try again.");
    if(field && !lines[editing]) finish(true); change([...lines, ...got]); note = quote+" Say the next line, or “undo”."; draw();
  }
  function askBox(){
    const p = make("div", "wk-ask");
    p.innerHTML = `<p><strong>Before you speak your working</strong></p><p>The microphone is on from when you tap the microphone until you tap it again. It also turns off when you change question, leave the page, or stay quiet for a minute.</p><p>Your browser turns what you say into text. Some browsers send the recording to their own company to do that. Chrome sends it to Google, for example. That can include other voices near you. kelvincard never gets the recording.</p><p>Just say your maths, not your name or anything personal.</p><div class="row"><button type="button" class="yes">Switch on the microphone</button><button type="button" class="no">Not now</button></div>`;
    p.querySelector(".yes").onclick = ()=>{ put(VOICE_OK, true); start(); }; p.querySelector(".no").onclick = ()=>{ asking = false; draw(); }; return p;
  }

  // ---- the maths keyboard ----
  // [what it shows, what it types into working, what it types into an answer box (missing: not usable there), its name]
  const F = (a, b)=>`<span class="mf"><b>${a}</b><i>${b}</i></span>`, same = (c, name)=>[c, c, c, name], go = (c, act, name)=>({ show:c, act, name });
  const MOVE = [go("◀", "left", "Move left"), go("▶", "right", "Move right"), go("⌫", "back", "Delete"), go("↵", "enter", "Enter")];
  const TABS = {
    "123":{ cols:8, keys:[same("x"), same("y"), same("7"), same("8"), same("9"), ["÷", "\\div", "÷", "Divide"], [F("a", "b"), "\\frac{#@}{#?}", "/", "Fraction"], MOVE[2],
      ["x²", "#@^{2}", "²", "Squared"], ["x<sup>n</sup>", "#@^{#?}", "SUP", "Power"], same("4"), same("5"), same("6"), ["×", "\\times", "×", "Times"], ["√", "\\sqrt{#0}", "√", "Square root"], ["<sup>n</sup>√", "\\sqrt[#?]{#0}", null, "Other root"],
      same("(", "Open bracket"), same(")", "Close bracket"), same("1"), same("2"), same("3"), ["−", "-", "-", "Minus"], [`1${F("a", "b")}`, "#?\\frac{#?}{#?}", " ", "Mixed number"], ["π", "\\pi", "π", "Pi"],
      same("=", "Equals"), same(",", "Comma"), same("0"), same(".", "Decimal point"), same("+", "Plus"), MOVE[0], MOVE[1], MOVE[3]] },
    "sin log":{ cols:6, keys:[["sin", "\\sin", null], ["cos", "\\cos", null], ["tan", "\\tan", null], ["sin⁻¹", "\\sin^{-1}", null, "Inverse sine"], ["cos⁻¹", "\\cos^{-1}", null, "Inverse cos"], ["tan⁻¹", "\\tan^{-1}", null, "Inverse tan"],
      ["ln", "\\ln", null], ["log", "\\log", null], ["log<sub>a</sub>", "\\log_{#?}", null, "Log with a base"], ["e<sup>x</sup>", "e^{#?}", null, "e to a power"], ["10<sup>x</sup>", "\\times10^{#?}", "×10", "Times ten to a power"], ["|x|", "\\left|#0\\right|", null, "Modulus"],
      ["sec", "\\sec", null], ["cosec", "\\operatorname{cosec}", null], ["cot", "\\cot", null], ["f(x)", "f\\left(x\\right)", null, "f of x"], ["x<sub>n</sub>", "#@_{#?}", null, "Subscript"], ["θ", "\\theta", "θ", "Theta"],
      same("!", "Factorial"), ["°", "^{\\circ}", "°", "Degrees"], ...MOVE] },
    "∫ Σ":{ cols:6, keys:[[F("dy", "dx"), "\\frac{dy}{dx}", null, "dy by dx"], [F("d²y", "dx²"), "\\frac{d^{2}y}{dx^{2}}", null, "Second derivative"], [F("d", "dx"), "\\frac{d}{dx}", null, "d by dx"], ["f′(x)", "f'\\left(x\\right)", null, "f dash of x"], ["∫", "\\int", null, "Integral"], ["∫<sub>a</sub><sup>b</sup>", "\\int_{#?}^{#?}", null, "Integral with limits"],
      ["dx", "\\,dx", null], ["[ ]<sub>a</sub><sup>b</sup>", "\\left[#0\\right]_{#?}^{#?}", null, "Square brackets with limits"], ["Σ", "\\sum_{#?}^{#?}", null, "Sum"], ["lim", "\\lim_{#?\\to#?}", null, "Limit"], ["∞", "\\infty", null, "Infinity"], ["→", "\\to", null, "Tends to"],
      [`(<span class="mf"><i>a</i><i>b</i></span>)`, "\\begin{pmatrix}#?\\\\#?\\end{pmatrix}", null, "Column vector"], ["2×2", "\\begin{pmatrix}#?&#?\\\\#?&#?\\end{pmatrix}", null, "Two by two matrix"], [`<span class="mf">→<i>AB</i></span>`, "\\overrightarrow{#?}", null, "Vector arrow"], ["<b>a</b>", "\\mathbf{#?}", null, "Bold vector"], ["ⁿCᵣ", "\\binom{#?}{#?}", null, "n choose r"], ["+c", "+c", "+c", "Plus c"],
      ["∂", "\\partial", null, "Partial d"], ["·", "\\cdot", null, "Dot"], ...MOVE] },
    "≤ £ α":{ cols:8, keys:[same("<", "Less than"), same(">", "Greater than"), ["≤", "\\le", "≤", "Less than or equal to"], ["≥", "\\ge", "≥", "Greater than or equal to"], ["≠", "\\ne", "≠", "Not equal to"], ["≈", "\\approx", null, "Approximately"], ["≡", "\\equiv", null, "Identical to"], ["±", "\\pm", "±", "Plus or minus"],
      ["£", "\\pounds", "£", "Pounds"], ["%", "\\%", "%", "Percent"], ["∴", "\\therefore", null, "Therefore"], ["⇒", "\\Rightarrow", null, "Implies"], ["∝", "\\propto", null, "Proportional to"], ["∠", "\\angle", null, "Angle"], ["△", "\\triangle", null, "Triangle"], same(":", "Ratio"),
      ["∈", "\\in", null, "In the set"], ["∪", "\\cup", null, "Union"], ["∩", "\\cap", null, "Intersection"], ["∅", "\\varnothing", null, "Empty set"], ["∥", "\\parallel", null, "Parallel to"], ["⊥", "\\perp", null, "Perpendicular to"], ["{ }", "\\left\\{#0\\right\\}", null, "Curly brackets"], ["ẋ", "\\dot{#@}", null, "Recurring dot"],
      ["α", "\\alpha", "α", "Alpha"], ["β", "\\beta", "β", "Beta"], ["λ", "\\lambda", "λ", "Lambda"], ["μ", "\\mu", "μ", "Mu"], ["σ", "\\sigma", null, "Sigma"], ["ω", "\\omega", null, "Omega"], ["φ", "\\phi", null, "Phi"], ["Δ", "\\Delta", null, "Delta"], ["ρ", "\\rho", null, "Rho"], ["ε", "\\epsilon", null, "Epsilon"], ["γ", "\\gamma", null, "Gamma"], ["θ", "\\theta", "θ", "Theta"], ...MOVE] },
    "abc":{ cols:20, keys:null }
  };
  let tab = "123", shift = false, target = null, board = null;       // target: the answer box last used, or null for working
  const isAnswer = el=>!!el && el.matches && el.matches("input[data-ans]");
  const answerBox = ()=>target && target.isConnected && !target.disabled ? target : null;
  function letters(){
    const row = s=>[...s].map(c=>shift ? c.toUpperCase() : c).map(c=>({ k:[c, c, c, shift ? "Capital "+c : c], w:2 }));
    return [...row("qwertyuiop"), { k:null, w:1 }, ...row("asdfghjkl"), { k:null, w:1 }, { k:go("⇧", "shift", "Capitals"), w:3 }, ...row("zxcvbnm"), { k:MOVE[2], w:3 }, { k:MOVE[0], w:3 }, { k:MOVE[1], w:3 }, { k:["space", "\\ ", " ", "Space"], w:10 }, { k:MOVE[3], w:4 }];
  }
  function drawKeys(){
    if(!board){ board = make("div", "mkb no-print"); board.id = "mathsKeys"; board.hidden = true; board.setAttribute("role", "group"); board.setAttribute("aria-label", "Maths keyboard"); board.addEventListener("pointerdown", e=>{ if(e.target.closest("button")) e.preventDefault(); }); board.addEventListener("mousedown", e=>e.preventDefault()); document.body.append(board); }
    const wrap = make("div", "mkb-in"), tabs = make("div", "mkb-tabs"), grid = make("div", "mkb-keys");
    Object.keys(TABS).forEach(t=>{ const b = make("button", "", t); b.setAttribute("aria-label", { "123":"Numbers", "sin log":"Functions", "∫ Σ":"Calculus and vectors", "≤ £ α":"Symbols and Greek letters", abc:"Letters" }[t]); b.setAttribute("aria-pressed", String(t===tab)); b.onclick = ()=>{ tab = t; drawKeys(); const el = field || answerBox(); if(el) reveal(el); }; tabs.append(b); });
    const shut = make("button"); shut.innerHTML = toolIcon("hide"); shut.title = "Hide the maths keyboard"; shut.setAttribute("aria-label", "Hide the maths keyboard"); shut.onclick = ()=>switchKeys(false); tabs.append(shut);
    const { cols } = TABS[tab], keys = tab==="abc" ? letters() : TABS[tab].keys.map(k=>({ k, w:1 })); grid.style.gridTemplateColumns = `repeat(${cols},minmax(0,1fr))`;
    keys.forEach(({ k, w })=>{ if(!k){ const gap = make("span"); gap.style.gridColumn = `span ${w}`; return grid.append(gap); }
      const b = make("button"), act = !Array.isArray(k), show = act ? k.show : k[0]; b.innerHTML = `<span>${show}</span>`; b.style.gridColumn = `span ${w}`; b.setAttribute("aria-label", act ? k.name : k[3] || show); if(act) b.classList.add("act"); if(show.replace(/<[^>]+>/g, "").length>3) b.classList.add("sm");
      if(act && k.act==="shift") b.setAttribute("aria-pressed", String(shift)); if(!act && k[2]===null) b.dataset.wkOnly = "1"; b.onclick = ()=>act ? press(k.act) : type(k); grid.append(b); });
    wrap.append(tabs, grid); board.replaceChildren(wrap); paintKeys(); if(board.offsetHeight) document.documentElement.style.setProperty("--mk-h", board.offsetHeight+"px");
  }
  function paintKeys(){ if(!board) return; const plain = !!answerBox() || !!(field && field.dataset.words); board.querySelectorAll("[data-wk-only]").forEach(b=>{ b.disabled = plain; }); }
  function reveal(el){ if(!keysOn || !board) return; const r = el.getBoundingClientRect(), bar = app.querySelector(".prac-bar"), low = innerHeight-board.offsetHeight-(bar && getComputedStyle(bar).position==="sticky" ? bar.offsetHeight : 0)-10; if(r.bottom>low || r.top<0) scrollBy({ top:r.bottom-low+20, behavior:"smooth" }); }
  function insertPlain(el, text){
    const a = el.selectionStart ?? el.value.length, b = el.selectionEnd ?? a, raised = isAnswer(el) && state.ans && state.ans.sup[el.dataset.ans] && !el.dataset.field;
    if(raised) text = [...text].map(c=>SUP[c.toLowerCase()] || c).join("");
    el.value = el.value.slice(0, a)+text+el.value.slice(b); el.focus({ preventScroll:true }); el.setSelectionRange(a+text.length, a+text.length); el.dispatchEvent(new Event("input", { bubbles:true }));
  }
  function type(k){
    if(shift && tab==="abc"){ shift = false; drawKeys(); }
    const box = answerBox(), plain = box || (field && field.dataset.words ? field : null);
    if(plain){ if(k[2]===null) return;
      if(k[2]==="SUP"){ const t = isAnswer(plain) && document.querySelector(`[data-toggle-sup="${plain.dataset.ans}"]`); return t ? t.click() : insertPlain(plain, "^"); }
      if(k[2]==="/" && plain.dataset.field){ const d = document.querySelector(`[data-ans="${plain.dataset.ans}"][data-field="d"]`); return d && d.focus(); }      // already a fraction: go to the bottom box
      return insertPlain(plain, k[2]); }
    if(!field){ if(editing<0) newLine(); return waiting.push(()=>type(k)); }
    field.focus(); if(field.mode!=="math") field.executeCommand(["switchMode", "math"]);       // words and £ leave it typing plain text
    field.insert(/^\\[a-zA-Z]+$/.test(k[1]) ? k[1]+" " : k[1], { format:"latex", focus:true, selectionMode:/#\?/.test(k[1]) ? "placeholder" : "after" });
  }
  let waiting = [];                        // keys pressed while the editor is still downloading, played back in order once it opens
  function whenReady(run){ waiting.push(run); if(waitTimer) return; waitTimer = setInterval(()=>{ if(field || editing<0){ clearInterval(waitTimer); waitTimer = 0; const w = waiting; waiting = []; if(field) w.forEach(f=>f()); } }, 40); }
  function press(act){
    if(act==="shift"){ shift = !shift; return drawKeys(); }
    const box = answerBox(), plain = box || (field && field.dataset.words ? field : null);
    if(plain){ const a = plain.selectionStart ?? plain.value.length, b = plain.selectionEnd ?? a; plain.focus({ preventScroll:true });
      if(act==="left" || act==="right"){ const to = Math.max(0, Math.min(plain.value.length, a+(act==="left" ? -1 : 1))); return plain.setSelectionRange(to, to); }
      if(act==="back"){ if(a===b && a>0) plain.setSelectionRange(a-1, b); return insertPlain(plain, ""); }
      if(box){ const all = [...document.querySelectorAll("input[data-ans]:not([disabled])")], next = all[all.indexOf(box)+1]; return next ? next.focus() : document.getElementById("checkAnsBtn")?.focus(); }
      return enter(); }
    if(!field) return act==="enter" && editing<0 ? newLine() : undefined;
    if(act==="enter") return enter(); field.focus(); field.executeCommand({ left:"moveToPreviousChar", right:"moveToNextChar", back:"deleteBackward" }[act]);
  }
  // With our keyboard up, the phone's own one stays down.
  function phoneKeys(){ app.querySelectorAll("input[data-ans]").forEach(el=>{ if(el.dataset.mode===undefined) el.dataset.mode = el.getAttribute("inputmode") || ""; const m = keysOn && slot() ? "none" : el.dataset.mode; if(m) el.setAttribute("inputmode", m); else el.removeAttribute("inputmode"); }); }
  let canDisplayTrans, closeSeq = 0;
  function canTransitionDisplay(){
    if(canDisplayTrans!==undefined) return canDisplayTrans;
    if(!window.CSS?.supports?.("transition-behavior", "allow-discrete") || !document.body) return false;
    const probe = document.createElement("div");
    probe.style.cssText = "transition:display 1s allow-discrete !important;display:block;";
    document.body.appendChild(probe);
    getComputedStyle(probe).display;
    probe.style.display = "none";
    canDisplayTrans = getComputedStyle(probe).display==="block";
    probe.remove();
    return canDisplayTrans;
  }
  async function hideKeys(){
    if(!board || board.hidden || board.hasAttribute("data-closing")) return;
    const token = ++closeSeq;
    board.inert = true;
    if(canTransitionDisplay()){ board.hidden = true; return; }
    board.setAttribute("data-closing", "");
    const anims = board.getAnimations ? board.getAnimations() : [];
    if(anims.length) await Promise.race([Promise.allSettled(anims.map(a=>a.finished)), new Promise(r=>setTimeout(r, 600))]);
    if(token===closeSeq && board.hasAttribute("data-closing")){ board.removeAttribute("data-closing"); board.hidden = true; }
  }
  function showKeys(){
    const up = keysOn && !!slot();
    if(up){
      ++closeSeq;
      drawKeys();
      board.removeAttribute("data-closing");
      board.inert = false;
      board.hidden = false;
      if(board.offsetHeight) document.documentElement.style.setProperty("--mk-h", board.offsetHeight+"px");
    } else hideKeys();
    document.body.classList.toggle("maths-keys", up);
    phoneKeys();
  }
  function openKeys(){ if(!keysOn){ keysOn = auto = true; showKeys(); } }
  function switchKeys(to){ auto = false; keysOn = to; put(KEYS_ON, to); if(!to && field && matchMedia("(pointer:coarse)").matches) finish(true); showKeys(); if(field) return paint(); draw(); }
  app.addEventListener("focusin", e=>{ if(isAnswer(e.target)){ target = e.target; if(field) finish(); paintKeys(); reveal(e.target); } else if(e.target.classList.contains("wk-edit")){ target = null; paintKeys(); } });

  // ---- joining the page ----
  const buttons = ()=>`${Ear ? `<button type="button" data-wk="speak" aria-pressed="false" aria-label="Speak" title="Speak">${toolIcon("speak")}</button>` : ""}<button type="button" data-wk="keys" aria-pressed="false" aria-label="Maths keyboard" title="Maths keyboard">${toolIcon("keys")}</button>`;
  function paint(){ const s = app.querySelector('[data-wk="speak"]'), k = app.querySelector('[data-wk="keys"]'); if(s){ s.setAttribute("aria-pressed", String(on)); s.classList.toggle("live", on); s.innerHTML = toolIcon(on ? "stop" : "speak"); s.title = on ? "Stop listening" : "Speak"; s.setAttribute("aria-label", s.title); } if(k) k.setAttribute("aria-pressed", String(keysOn)); }
  app.addEventListener("click", e=>{ const b = e.target.closest("[data-wk]"); if(!b) return;
    if(b.dataset.wk==="keys") return switchKeys(!keysOn);
    if(on) return stop(); if(get(VOICE_OK, false)===true) return start(); asking = !asking; draw(); if(asking) slot()?.querySelector(".yes")?.focus(); });
  function restore(){                      // after every redraw of the page
    const box = slot(), next = box ? box.dataset.working : null;
    if(next!==id){ if(on) stop(); if(editing>=0) finish(true); id = next; const kept = id!==null && readAll()[id]; lines = kept && Array.isArray(kept.lines) ? kept.lines.filter(x=>typeof x==="string" && x) : []; past = []; note = ""; asking = false; }
    else if(editing>=0) finish(true);
    target = null; waiting = []; if(box) draw(false); showKeys();
  }
  document.addEventListener("visibilitychange", ()=>{ if(document.hidden && on) stop("The microphone went off when you left the page. Tap the microphone to carry on."); });
  addEventListener("pagehide", ()=>{ if(on) stop(); }); addEventListener("resize", ()=>{ if(board && !board.hidden && !board.hasAttribute("data-closing") && board.offsetHeight) document.documentElement.style.setProperty("--mk-h", board.offsetHeight+"px"); });
  return { buttons, restore };
})();

// Daily Extreme: one very hard question a day for A-Level Maths and Further Maths, with leaderboards.
// The questions and answers live only in the database (never put them in this folder: it's public).
// Loaded before the main script in index.html, so everything here may only use that script's names inside functions.
const EXTREME_FRESH = 60000, EXTREME_PATIENCE = 15000;      // ms: how long a loaded board counts as up to date; how long to wait for a reply
const extreme = { subject:null, board:"today", drafts:{}, data:{}, note:null, busy:false, timer:null, loading:{}, wait:{} };

// ---------- reading a typed answer ----------
// Turns "3/4 ln(1+√2)" into { value, reads }, or { error }. "reads" has every bracket written in, so people can see how it was understood.
function readExact(text){
  let s = String(text||"").replace(/[²³]/g, c=>c==="²" ? "^2" : "^3").replace(/[−–—]/g, "-").replace(/[×·]/g, "*").replace(/÷/g, "/").replace(/π/g, " pi ").replace(/∛/g, " cbrt ").replace(/√/g, " sqrt ").replace(/\[/g, "(").replace(/\]/g, ")").toLowerCase().trim().replace(/^[a-z]\s*=\s*/, "");
  if(!s) return { error:"Type an answer first." };
  if(s.length>200) return { error:"That's too long to read." };
  const FN = { sqrt:[Math.sqrt, "√"], cbrt:[Math.cbrt, "∛"], ln:[Math.log, "ln"], exp:[Math.exp, "exp"], arctan:[Math.atan, "arctan"], arcsin:[Math.asin, "arcsin"], arccos:[Math.acos, "arccos"], sin:[Math.sin, "sin"], cos:[Math.cos, "cos"], tan:[Math.tan, "tan"] };
  const tokens = [], word = /^(sqrt|cbrt|ln|exp|arctan|arcsin|arccos|sin|cos|tan|pi|e)/;
  while((s = s.trimStart())){
    const n = s.match(/^(\d+\.?\d*|\.\d+)/), w = s.match(word), c = s[0];
    if(n){ if(tokens.length && tokens[tokens.length-1].n!==undefined) return { error:"Put + or × between those two numbers." }; tokens.push({ n:+n[0], t:n[0] }); s = s.slice(n[0].length); }
    else if(w){ tokens.push({ w:w[0] }); s = s.slice(w[0].length); }
    else if("+-*/^()".includes(c)){ tokens.push({ o:c }); s = s.slice(1); }
    else return { error:`Can't read “${c}”. Use numbers, brackets, + - * / ^, sqrt, ln, cos, arctan, e and pi.` };
  }
  let i = 0; const at = o=>tokens[i] && tokens[i].o===o, bad = ()=>{ throw new Error("read"); };
  const wrap = x=>x.simple ? x.reads : `(${x.reads})`;
  const sum = ()=>{ let a = product(); while(at("+") || at("-")){ const o = tokens[i++].o, b = product(); a = { value:o==="+" ? a.value+b.value : a.value-b.value, reads:`${a.reads} ${o==="+" ? "+" : "−"} ${b.reads}` }; } return a; };
  const product = ()=>{ let a = signed(); for(;;){ const o = at("*") || at("/") ? tokens[i++].o : tokens[i] && (tokens[i].n!==undefined || tokens[i].w || at("(")) ? "*" : null; if(!o) return a; const b = signed(); a = { value:o==="*" ? a.value*b.value : a.value/b.value, reads:`${a.flat ? a.reads : wrap(a)}${o==="*" ? "×" : "/"}${wrap(b)}`, flat:true }; } };
  const signed = ()=>{ if(at("-")){ i++; const a = signed(); return { value:-a.value, reads:`−${a.flat ? a.reads : wrap(a)}` }; } if(at("+")){ i++; return signed(); } return power(); };
  const power = ()=>{ const a = atom(); if(!at("^")) return a; i++; const b = signed(); return { value:Math.pow(a.value, b.value), reads:`${wrap(a)}^${wrap(b)}`, simple:true }; };
  const atom = ()=>{
    const t = tokens[i++]; if(!t) bad();
    if(t.n!==undefined) return { value:t.n, reads:t.t, simple:true };
    if(t.o==="("){ const a = sum(); if(!at(")")) bad(); i++; return a.simple ? a : { value:a.value, reads:`(${a.reads})`, inner:a.reads, simple:true }; }
    if(t.w==="pi") return { value:Math.PI, reads:"π", simple:true };
    if(t.w==="e") return { value:Math.E, reads:"e", simple:true };
    if(t.w){ if(at("^")) bad(); const a = atom(), [f, sign] = FN[t.w]; return { value:f(a.value), reads:`${sign}(${a.inner || a.reads})`, simple:true }; }
    bad();
  };
  try{ const a = sum(); if(i<tokens.length) bad(); return Number.isFinite(a.value) ? { value:a.value, reads:a.reads } : { error:"That doesn't work out to a real number." }; }
  catch(e){ return { error:"Can't read that yet. Check the brackets and signs." }; }
}

// ---------- loading ----------
function extremeSubjects(){ const ids = openCourses().map(c=>c.id), out = []; if(ids.some(id=>/^alevel-maths/.test(id))) out.push("maths"); if(ids.some(id=>/^alevel-further-maths/.test(id))) out.push("further"); return out; }
const extremeKey = s=>s+"|"+(user ? user.id : "");
const extremeNow = ()=>extreme.data[extremeKey(extreme.subject)];
const withTimeout = p=>Promise.race([p, new Promise((_, no)=>setTimeout(()=>no(new Error("Failed to fetch")), EXTREME_PATIENCE))]);
async function loadExtreme(force){
  const s = extreme.subject, key = extremeKey(s), had = extreme.data[key];
  if(!s || extreme.loading[key] || (!force && had && Date.now()-had.at<EXTREME_FRESH)) return;
  extreme.loading[key] = true;
  try{
    for(const end = Date.now()+EXTREME_PATIENCE; !sb;){ if(barStatus==="unavailable" || Date.now()>end) throw new Error("Failed to fetch"); await new Promise(r=>setTimeout(r, 200)); }
    const d = await withTimeout(rpc("extreme_today", { p_subject:s }));
    extreme.data[key] = { ...d, at:Date.now(), ends:Date.now()+d.ends_in*1000 };
    if(d.me) extreme.wait[key] = Date.now()+d.me.wait*1000;
  }catch(e){ extreme.data[key] = /could not find the function|does not exist/i.test(e.message||"") ? { missing:true, at:Date.now() } : had && had.question && Date.now()<had.ends ? { ...had, at:Date.now() } : { error:true, at:Date.now() }; }      // a dropped connection keeps what's on screen
  delete extreme.loading[key];
  drawExtreme();
}
function drawExtreme(){
  const el = document.getElementById("extremeCard"); if(!el) return;
  const active = document.activeElement, typing = active && active.id==="extremeAnswer" ? [active.selectionStart, active.selectionEnd] : null;
  clearTypesetMath(el); el.outerHTML = extremeHtml(); attachExtreme();
  if(typing){ const box = document.getElementById("extremeAnswer"); if(box){ box.focus({ preventScroll:true }); box.setSelectionRange(...typing); } }
  typesetMath();
}
function extremeTick(){      // once a second while the card is showing; changes text only
  const left = document.getElementById("extremeLeft"), d = extremeNow(), check = document.getElementById("extremeCheck"); if(!left || !d || !d.ends) return;
  const ms = d.ends-Date.now(); left.textContent = extremeLeft(ms);
  if(ms<=0 && !d.over){ d.over = true; setTimeout(()=>{ extreme.note = null; loadExtreme(true); }, 1000+Math.random()*20000); }      // spread out, so everyone doesn't ask at midnight exactly
  if(check && !extreme.busy){ const wait = extremeWait(); check.disabled = wait>0; check.textContent = wait>0 ? `Wait ${wait}s` : "Check"; }
}
const extremeWait = ()=>Math.max(0, Math.ceil(((extreme.wait[extremeKey(extreme.subject)] || 0)-Date.now())/1000));
function extremeLeft(ms){ const m = Math.ceil(ms/60000); return ms<=0 ? "Next question on its way" : m<60 ? `${plural(m, "minute")} left` : `${Math.floor(m/60)}h ${m%60}m left`; }

// ---------- the card ----------
const extremeText = t=>esc(t).split(/(\$\$[\s\S]*?\$\$)/).map((p, i)=>i%2 ? p : p.replace(/\n/g, "<br>")).join("");
function extremeBoardHtml(d){
  const all = extreme.board==="all", rows = all ? d.all_board : d.today_board, place = all ? d.me.total_place : d.me.place, score = all ? plural(d.me.total, "question") : "";
  const row = (n, name, me, right)=>`<li class="${me ? "me" : ""}"><b>${n}</b><span>${name ? "@"+esc(name) : "Hidden name"}${me ? " (you)" : ""}</span><i>${right}</i></li>`;
  const time = at=>new Date(at).toLocaleTimeString("en-GB", { hour:"2-digit", minute:"2-digit", timeZone:"Europe/London" });
  const list = rows.map((r, i)=>row(i+1, r.name, r.me, all ? r.solves : time(r.at))).join("");
  const mine = place && !rows.some(r=>r.me) ? `<ol class="extreme-mine">${row(place, user.username, true, score)}</ol>` : "";
  return `${segHtml("Leaderboard", "data-extreme-board", [["today", "Today"], ["all", "All time"]], extreme.board)}
    ${list ? `<ol class="extreme-rows" tabindex="0" aria-label="${all ? "Most questions solved" : "Solved today, in order"}">${list}</ol>${mine}` : `<p class="extreme-empty">${all ? "Nobody has solved one yet." : "Nobody has solved today's yet. Be the first."}</p>`}
    ${all && list ? `<p class="extreme-small">Ranked by questions solved. Ties go to whoever got there first.</p>` : ""}`;
}
function extremeSideHtml(d){
  const n = d.solved_count, solved = `<p class="extreme-count"><b>${n.toLocaleString("en-GB")}</b> solved today</p>`;
  if(!d.me) return `${solved}<p class="extreme-small">Log in to see the leaderboard and get your name on it.</p><button type="button" class="btn-ghost" id="extremeLogin">Log in or sign up</button>`;
  const asked = d.me.show_name!==null, played = d.me.solved || d.me.total>0;
  const ask = !played ? "" : !asked
    ? `<div class="extreme-ask"><p>Show @${esc(user.username||"")} on the leaderboard? Anyone logged in could see it.</p><div><button type="button" class="btn-primary" data-extreme-show="1">Show my username</button><button type="button" class="btn-ghost" data-extreme-show="0">Keep it hidden</button></div></div>`
    : `<p class="extreme-small">Your username is ${d.me.show_name ? "showing" : "hidden"}. <button type="button" class="link-btn" data-extreme-show="${d.me.show_name ? 0 : 1}">${d.me.show_name ? "Hide it" : "Show it"}</button></p>`;
  return solved+ask+extremeBoardHtml(d);
}
function extremeHtml(){
  const subjects = extremeSubjects(); if(!subjects.length || !accountsEnabled()) return "";
  if(!subjects.includes(extreme.subject)) extreme.subject = subjects[0];
  if(extremeNow()?.missing) return "";      // the database isn't set up yet: daily-extreme/setup.sql
  const s = extreme.subject, d = extremeNow(), names = { maths:"Maths", further:"Further Maths" };
  const pick = subjects.length>1 ? segHtml("Subject", "data-extreme-subject", subjects.map(x=>[x, names[x]]), s) : "";
  const shell = (line, body, busy)=>`<section class="extreme" id="extremeCard" aria-labelledby="extremeTitle"${busy ? ` aria-busy="true"` : ""}><header><div><h2 id="extremeTitle">Daily Extreme</h2><p>${line}</p></div>${pick}</header>${body}</section>`;
  if(!d) return shell(names[s], `<div class="extreme-wait"></div>`, true);
  if(d.error) return shell(names[s], `<div class="extreme-main"><p>Couldn't load today's question. Check your internet connection.</p><button type="button" class="btn-ghost" id="extremeRetry">Try again</button></div>`);
  const line = d.question ? `${names[s]} · <span id="extremeLeft">${extremeLeft(d.ends-Date.now())}</span>` : names[s];
  const solved = d.question && ((d.me && d.me.solved) || d.guestSolved), note = extreme.note && extreme.note.key===extremeKey(s) ? extreme.note : null, wait = extremeWait();
  const work = !d.question ? `<p>There's no question today. New ones are being written.</p>`
    : `<div class="extreme-q">${extremeText(d.question.prompt)}</div>${solved
      ? `<p class="auth-msg ok" role="status"><b>Solved.</b> ${d.me ? `You were number ${d.me.place} today.` : "Log in and check it again to join the leaderboard."} The full solution unlocks tomorrow.</p>` : ""}${solved && d.me ? ""
      : `<form id="extremeForm"><label for="extremeAnswer">Exact answer</label><div><input id="extremeAnswer" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="200" placeholder="e.g. 3pi/4 - ln(2)" value="${esc(extreme.drafts[d.question.id]||"")}" aria-describedby="extremeReads"><button class="btn-primary" id="extremeCheck"${wait || extreme.busy ? " disabled" : ""}>${extreme.busy ? "Checking…" : wait ? `Wait ${wait}s` : "Check"}</button></div><p class="extreme-small" id="extremeReads">${extremeReads(extreme.drafts[d.question.id])}</p></form>`}${note ? `<p class="auth-msg err" role="alert">${esc(note.text)}</p>` : ""}`;
  const y = d.yesterday, last = y ? `<details class="extreme-last"${extreme.lastOpen ? " open" : ""}><summary>Yesterday's question and solution</summary><p class="extreme-small">${esc(y.topic)}</p><div class="extreme-q">${extremeText(y.prompt)}</div><p><b>Answer:</b> $${esc(y.answer)}$</p><div class="extreme-sol">${extremeText(y.solution)}</div><p class="extreme-small">${y.solved_count===1 ? "1 person" : `${y.solved_count.toLocaleString("en-GB")} people`} solved it.</p></details>` : "";
  return shell(line, `<div class="extreme-main">${work}${last}</div><aside class="extreme-side">${extremeSideHtml(d)}</aside>`);
}
function extremeReads(text){ if(!String(text||"").trim()) return "Use sqrt, cbrt, ln, cos, arctan, e, pi and ^ for powers, with angles in radians. Rounded decimals won't count."; const r = readExact(text); return esc(r.error || `Reads as ${r.reads} ≈ ${+r.value.toPrecision(6)}`); }

// ---------- answering ----------
async function checkExtreme(){
  const s = extreme.subject, key = extremeKey(s), d = extremeNow(); if(extreme.busy || !d || !d.question || extremeWait()) return;
  const r = readExact(extreme.drafts[d.question.id]), say = text=>{ extreme.note = { key, text }; };
  if(r.error){ say(r.error); drawExtreme(); return; }
  extreme.busy = true; extreme.note = null; drawExtreme();
  try{
    const a = await withTimeout(rpc("extreme_check", { p_question:d.question.id, p_value:r.value }));
    if(a.wait) extreme.wait[key] = Date.now()+a.wait*1000;
    if(a.result==="correct"){ if(d.me) await loadExtreme(true); else d.guestSolved = true; if(typeof pixelConfetti==="function") try{ pixelConfetti(); }catch(e){} }
    else if(a.result==="expired"){ say("The day has changed, so here's the new question."); await loadExtreme(true); }
    else say(a.result==="wait" ? "You can try again in a moment." : "Not right. Have another look, then try again in a minute.");
  }catch(e){ say(socialErr(e)); }
  extreme.busy = false; drawExtreme();
}
async function showExtremeName(on){
  const d = extremeNow(); if(!d || !d.me || extreme.busy) return;
  extreme.busy = true;
  try{ await withTimeout(rpc("extreme_show_name", { p_show:on })); d.me.show_name = on; }
  catch(e){ extreme.note = { key:extremeKey(extreme.subject), text:socialErr(e) }; }
  extreme.busy = false; drawExtreme();
}
function attachExtreme(){
  const el = document.getElementById("extremeCard"); if(!el){ clearInterval(extreme.timer); extreme.timer = null; return; }
  const on = (id, fn)=>{ const x = document.getElementById(id); if(x) x.onclick = fn; }, each = (attr, fn)=>el.querySelectorAll(`[${attr}]`).forEach(b=>{ b.onclick = ()=>fn(b.getAttribute(attr)); });
  each("data-extreme-subject", v=>{ extreme.subject = v; extreme.note = null; drawExtreme(); el.isConnected || document.querySelector(`[data-extreme-subject="${v}"]`)?.focus(); });
  each("data-extreme-board", v=>{ extreme.board = v; drawExtreme(); document.querySelector(`[data-extreme-board="${v}"]`)?.focus(); });
  each("data-extreme-show", v=>showExtremeName(v==="1"));
  on("extremeLogin", ()=>showAuth("login")); on("extremeRetry", ()=>{ delete extreme.data[extremeKey(extreme.subject)]; drawExtreme(); });
  const box = document.getElementById("extremeAnswer"), form = document.getElementById("extremeForm"), last = el.querySelector(".extreme-last");
  if(box) box.oninput = ()=>{ extreme.drafts[extremeNow().question.id] = box.value; document.getElementById("extremeReads").textContent = String(box.value).trim() ? (r=>r.error || `Reads as ${r.reads} ≈ ${+r.value.toPrecision(6)}`)(readExact(box.value)) : "Use sqrt, cbrt, ln, cos, arctan, e, pi and ^ for powers, with angles in radians. Rounded decimals won't count."; };
  if(form) form.onsubmit = e=>{ e.preventDefault(); checkExtreme(); };
  if(last) last.ontoggle = ()=>{ extreme.lastOpen = last.open; };
  extreme.timer ??= setInterval(()=>{ if(!document.getElementById("extremeCard")){ clearInterval(extreme.timer); extreme.timer = null; } else extremeTick(); }, 1000);
  const d = extremeNow(); if(!d || !d.error) loadExtreme();
}

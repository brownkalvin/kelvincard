// Answering a lesson question by speaking. The browser turns speech into text; this file turns the text into an answer.
// Nothing is marked until the student presses Check (or says "check"), so a mishearing never counts against them.
const Voice = (()=>{
  const KEY = "lesson_voice_v1", UNITS = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(" ");
  const SMALL = { ...Object.fromEntries(UNITS.map((w, n)=>[w, n])), nought:0, naught:0 }, TENS = Object.fromEntries("twenty thirty forty fifty sixty seventy eighty ninety".split(" ").map((w, n)=>[w, 20+10*n])), BIG = { hundred:100, thousand:1e3, million:1e6 };
  const PARTS = {}; "half third quarter fifth sixth seventh eighth ninth tenth".split(" ").forEach((w, n)=>{ PARTS[w] = PARTS[w+"s"] = n+2; }); Object.assign(PARTS, { halves:2, fourth:4, fourths:4, hundredth:100, hundredths:100 });
  const SOUNDS_LIKE = { to:2, too:2, for:4, won:1, ate:8, free:3, tree:3, oh:0, o:0 };            // only where a number has to come next
  const GLYPHS = { "½":"1/2", "¼":"1/4", "¾":"3/4", "⅓":"1/3", "⅔":"2/3", "⅕":"1/5", "⅛":"1/8" };
  const has = (o, k)=>Object.prototype.hasOwnProperty.call(o, k), isNum = t=>/^(\d+\.?\d*|\.\d+)$/.test(t||"");
  const tokens = text=>(String(text).toLowerCase().replace(/[½¼¾⅓⅔⅕⅛]/g, c=>" "+GLYPHS[c]).replace(/[−–]/g, "-").replace(/(\d),(?=\d{3}(?!\d))/g, "$1").replace(/([a-z])-(?=[a-z])/g, "$1 ").replace(/['’]/g, "").replace(/\bequal to\b/g, "equals").match(/\d+\/\d+|\d*\.\d+|\d+|[a-zθ]+|[=+\-/]/g) || []);

  // A whole number in words or digits starting at t[i]: { n, text, end }.
  function whole(t, i){
    if(isNum(t[i]) || has(SMALL, t[i]) || has(TENS, t[i])){
      let total = 0, now = 0, end = i, text = null;
      if(isNum(t[i])){ now = +t[i]; text = t[i]; end++; }
      for(;;){ const w = t[end];
        if(text===null && has(SMALL, w) && (end===i || now%100===0 && now>0 || now%100>=20 && now%10===0 && SMALL[w]>0 && SMALL[w]<10)){ now += SMALL[w]; end++; }
        else if(text===null && has(TENS, w) && now%100===0){ now += TENS[w]; end++; }
        else if(w==="hundred"){ now *= 100; text = null; end++; }
        else if(w==="thousand" || w==="million"){ total += now*BIG[w]; now = 0; text = null; end++; if(isNum(t[end])){ now = +t[end]; end++; } }
        else if(w==="and" && end>i && has(BIG, t[end-1]) && (has(SMALL, t[end+1]) || has(TENS, t[end+1]) || isNum(t[end+1])) && !has(PARTS, t[end+2]) && t[end+2]!=="over"){ end++; if(isNum(t[end])){ now += +t[end]; end++; } }
        else break; }
      return { n:total+now, text:text ?? String(total+now), end };
    }
    return null;
  }
  // A fraction at t[i]: 3/4, "three quarters", "three over four", "a half".
  function fraction(t, i){
    const m = /^(\d+)\/(\d+)$/.exec(t[i]||""); if(m) return { top:m[1], bottom:m[2], end:i+1 };
    if((t[i]==="a" || t[i]==="an") && has(PARTS, t[i+1])) return { top:1, bottom:PARTS[t[i+1]], end:i+2 };
    if(t[i]==="half") return { top:1, bottom:2, end:i+1 };
    const a = whole(t, i); if(!a || !/^\d+$/.test(a.text)) return null;
    if(has(PARTS, t[a.end])) return { top:a.text, bottom:PARTS[t[a.end]], end:a.end+1 };
    if(t[a.end]==="over" || t[a.end]==="/"){ const b = whole(t, a.end+1); if(b && /^\d+$/.test(b.text)) return { top:a.text, bottom:b.text, end:b.end }; }
    return null;
  }
  // Any number at t[i], as text the answer boxes understand: { text:"-3/4", end }.
  function numberAt(t, i, signs = true){
    let sign = ""; if(signs && /^(minus|negative|-)$/.test(t[i]||"")){ sign = "-"; i++; }
    const f = fraction(t, i); if(f) return { text:`${sign}${f.top}/${f.bottom}`, end:f.end };
    let a = whole(t, i); if(!a && (t[i]==="point" || t[i]==="oh" && t[i+1]==="point")) a = { text:"0", end:t[i]==="oh" ? i+1 : i };
    if(!a) return null;
    if((t[a.end]==="point" || t[a.end]==="dot") && /^\d+$/.test(a.text)){
      let digits = "", end = a.end+1; for(;; end++){ const w = t[end]; if(/^\d+$/.test(w||"")) digits += w; else if(has(SMALL, w) && SMALL[w]<10) digits += SMALL[w]; else if(w==="oh" || w==="o") digits += "0"; else if(!digits && has(TENS, w)) digits += TENS[w]; else break; }
      if(digits) return { text:`${sign}${a.text}.${digits}`, end };
    }
    if(a.n===undefined) return null;                                    // "point" with no digits after it
    if(/^\d+$/.test(a.text)){ const g = t[a.end]==="and" ? fraction(t, a.end+1) : /^\d+\/\d+$/.test(t[a.end]||"") ? fraction(t, a.end) : null; if(g) return { text:`${sign}${a.text} ${g.top}/${g.bottom}`, end:g.end }; }
    return { text:sign+a.text, end:a.end };
  }
  // The same, but where a number has to come next, so "y is for" can be 4.
  function numberDue(t, i){ const n = numberAt(t, i); if(n) return n; const s = /^(minus|negative|-)$/.test(t[i]||"") ? 1 : 0; return has(SOUNDS_LIKE, t[i+s]) ? { text:(s ? "-" : "")+SOUNDS_LIKE[t[i+s]], end:i+s+1 } : null; }
  const IS = /^(is|equals|=|was|costs?|be)$/;

  // One answer: takes the number after "is" or "equals" if there is one, and the last thing said if they corrected themselves.
  function one(text, label = ""){
    let t = tokens(text); if(!t.length) return null;
    for(let i = t.length-1; i>0; i--) if(/^(no|sorry|actually|wait)$/.test(t[i]) && (numberDue(t, i+1) || t.slice(i+1).some((_, k)=>numberAt(t, i+1+k)))){ t = t.slice(i+1); break; }
    let hit = null; for(let i = t.length-2; i>=0 && !hit; i--) if(IS.test(t[i])) hit = numberDue(t, i+1);
    for(let i = 0; i<t.length && !hit; i++) hit = numberAt(t, i);
    if(!hit && t.length<=2) hit = numberDue(t, 0); if(!hit) return null;
    if(/£/.test(label) && /^\d+$/.test(hit.text)){ const w = t[hit.end];
      if(w==="pence" || w==="p") return (hit.text/100).toFixed(2);
      if(/^pounds?$/.test(w||"")){ const p = whole(t, hit.end+(t[hit.end+1]==="and" ? 2 : 1)); if(p && p.n<100) return (+hit.text+p.n/100).toFixed(2); } }
    return hit.text;
  }
  const ALIAS = { x:["x", "ex", "eggs", "axe"], y:["y", "why", "wye"], a:["a", "eh", "ay"], b:["b", "be", "bee"], c:["c", "see", "sea"], p:["p", "pea", "pee"], t:["t", "tea", "tee"], n:["n", "en"], m:["m", "em"] };
  // Several boxes: "x is five and y is four", "five and four", or just "y is four". Gives one entry a box, null where nothing was said.
  function many(text, labels){
    const t = tokens(text), names = labels.map(l=>l.toLowerCase().replace(/[^a-zθ ]/g, "").trim()), out = labels.map(()=>null), seen = [];
    const box = w=>names.findIndex(n=>has(ALIAS, n) ? ALIAS[n].includes(w) : n.split(" ").some(k=>k.length>2 && w && (w===k || w===k+"s" || k==="child" && w==="children")));
    for(let i = 0; i<t.length;){
      const k = box(t[i]), n = seen.length && seen[seen.length-1].k!==undefined || IS.test(t[i-1]||"") ? numberDue(t, i) : numberAt(t, i);
      if(n && !(k>=0 && IS.test(t[i+1]||""))){ seen.push({ n:n.text }); i = n.end; } else { if(k>=0) seen.push({ k }); i++; }
    }
    const nums = seen.filter(s=>s.n!==undefined), named = seen.filter(s=>s.k!==undefined);
    if(!nums.length) return null;
    if(!named.length) return nums.length===labels.length ? nums.map(s=>s.n) : null;
    const order = seen[0].n!==undefined ? [...seen].reverse() : seen; let due = -1;           // "five for x" puts the number first
    order.forEach(s=>{ if(s.k!==undefined) due = s.k; else if(due>=0){ out[due] = s.n; due = -1; } });
    return out.some(Boolean) ? out : null;
  }

  // Multiple choice: turns both sides into the same plain words, then finds the option that shares the most, in order.
  function plain(text, say){
    const t = tokens(say(String(text))), out = [];
    for(let i = 0; i<t.length;){ const n = numberAt(t, i, false); if(n){ out.push(n.text); i = n.end; continue; }
      const w = { "=":"equals", "+":"plus", "-":"minus", "/":"over", negative:"minus", ex:"x", why:"y", is:"equals", eh:"a", its:"" }[t[i]] ?? t[i]; if(w && !/^(the|um|uh|er|erm)$/.test(w)) out.push(w); i++; }
    return out;
  }
  function shared(a, b){ let row = Array(b.length+1).fill(0); for(const x of a){ const next = [0]; b.forEach((y, j)=>next.push(x===y ? row[j]+1 : Math.max(row[j+1], next[j]))); row = next; } return row[b.length]; }
  function choice(text, options, say = x=>x){
    const said = plain(text, say); if(!said.length) return -1; const opts = options.map(o=>plain(o, say)), same = opts.map((o, k)=>o.join(" ")===said.join(" ") ? k : -1).filter(k=>k>=0); if(same.length) return same.length===1 ? same[0] : -1;      // options that differ only by brackets sound the same, so ask for the number
    const raw = tokens(text), at = raw.findIndex(w=>/^(option|number|answer|choice)$/.test(w)), order = ["first", "second", "third", "fourth"];
    if(at>=0){ const n = numberDue(raw, at+1); if(n && options[n.text-1]!==undefined && n.end>=raw.length) return n.text-1; }
    if(/^(the )?(first|second|third|fourth|last)( (one|option|answer))?$/.test(raw.join(" "))){ const w = raw.find(x=>x==="last" || order.includes(x)), k = w==="last" ? options.length-1 : order.indexOf(w); return k<options.length ? k : -1; }
    const marks = opts.map((o, k)=>{ const n = shared(said, o); return { k, m:o.length ? Math.max(2*n/(said.length+o.length), .85*n/said.length) : 0 }; }).sort((a, b)=>b.m-a.m);
    return marks[0].m>=.7 && (!marks[1] || marks[0].m-marks[1].m>=.08) ? marks[0].k : -1;
  }
  const command = text=>{ const s = tokens(text).join(" "); return /^(please )?(show me|show me (the )?answer|skip)( please)?$/.test(s) ? "show" : /^(check|check (it|that|this|my answer|answer))( please)?$/.test(s) ? "check" : /^(ok |okay )?(carry on|next|continue|go on|next question)( please)?$/.test(s) ? "next" : ""; };
  const parse = { one, many, choice, command };
  if(typeof window==="undefined") return parse;

  // ---- listening ----
  // One switch, "Listening". While it's on, the microphone opens by itself whenever a question is waiting, and closes for everything else:
  // while the lesson plays, while feedback is read aloud, while the student types, when the tab is hidden, and after two quiet minutes.
  const Ear = window.SpeechRecognition || window.webkitSpeechRecognition, mouth = window.speechSynthesis, keep = c=>save(KEY, { ...load(KEY, {}), ...c }), QUIET = 120000;
  const ICON = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V22h2v-3.1A7 7 0 0 0 19 12z"/></svg>`;
  const TROUBLE = { "not-allowed":"The microphone is blocked. Allow it in your browser's site settings, or type your answer.", "service-not-allowed":"Speech isn't switched on in this browser. Type your answer instead.", "audio-capture":"No microphone was found. Type your answer instead.", network:"Speech needs an internet connection. Type your answer instead." };
  let on = !!(Ear && load(KEY, {}).ok && load(KEY, {}).on), ear = null, now = null, wait = 0, quietFrom = 0, resting = false, talkUntil = 0;       // now: the question on screen
  const hush = ()=>{ talkUntil = 0; if(mouth) mouth.cancel(); };
  function shut(){ clearTimeout(wait); if(ear){ const e = ear; ear = null; e.onstart = e.onresult = e.onerror = e.onend = null; try{ e.abort(); }catch(x){} } paint(); }
  function stop(){ now = null; shut(); hush(); }
  function paint(){
    document.querySelectorAll(".listen").forEach(b=>{ b.setAttribute("aria-pressed", String(on)); b.classList.toggle("live", !!ear); const t = b.querySelector("span"); if(t) t.textContent = !on ? "Listening: off" : resting ? "Paused. Tap to listen" : "Listening: on"; });
    if(now && now.mute) now.mute.hidden = !on;
  }
  function soon(ms = 250){           // opens the microphone once it's needed and nobody is talking
    clearTimeout(wait); if(!on || !now || resting || document.hidden) return;
    wait = setTimeout(()=>{ if(mouth && mouth.speaking && Date.now()<talkUntil) return soon(); if(talkUntil && mouth && mouth.speaking) hush(); if(!ear) open(); }, ms);
  }
  function open(){
    const e = ear = new Ear(); e.lang = "en-GB"; e.maxAlternatives = 4; e.interimResults = false; e.continuous = false; if(!quietFrom) quietFrom = Date.now();
    const over = ()=>{ if(ear!==e) return false; ear = null; paint(); return true; };
    e.onresult = r=>{ if(!over()) return; quietFrom = 0; if(now) now.use([...r.results[0]].map(a=>a.transcript)); soon(); };
    e.onerror = r=>{ if(r.error==="no-speech" || !over()) return; if(TROUBLE[r.error]) fail(TROUBLE[r.error]); else soon(1000); };
    e.onend = ()=>{ if(!over()) return; if(Date.now()-quietFrom>QUIET){ resting = true; quietFrom = 0; if(now) now.note("It's been quiet for a while, so the microphone is off. Tap to listen again."); return paint(); } soon(400); };
    try{ e.start(); }catch(x){ over(); return fail(TROUBLE["service-not-allowed"]); }
    paint();
  }
  function tellThem(text){ if(now) now.note(text); else { const n = document.querySelector("#note"); if(n) n.textContent = text; } }
  function fail(text){ on = false; shut(); tellThem(text); }          // only for now: the switch stays as they left it for the next lesson
  function turn(to){ on = to; resting = false; quietFrom = 0; keep({ on }); if(!on){ shut(); hush(); if(now) now.note(""); return; } if(now) now.start(); else prime(); paint(); }
  function prime(){                  // switched on between questions: get the browser's permission question out of the way now
    const e = ear = new Ear(); e.onstart = ()=>{ if(ear===e) shut(); }; e.onerror = r=>{ if(ear!==e) return; shut(); if(TROUBLE[r.error]) fail(TROUBLE[r.error]); }; try{ e.start(); }catch(x){ fail(TROUBLE["service-not-allowed"]); }
  }
  function press(b){
    const old = document.querySelector(".ask-mic"); if(old){ old.remove(); if(!load(KEY, {}).ok) return; }
    if(on && resting){ resting = false; quietFrom = 0; paint(); return now ? now.start() : 0; }
    if(on) return turn(false); if(load(KEY, {}).ok) return turn(true);
    const p = document.createElement("div"); p.className = "ask-mic"; p.innerHTML = `<p><strong>Before you switch on listening</strong></p><p>The microphone will turn itself on whenever a question is waiting, and off again when you've answered. It's never on while the lesson is playing. You can switch it off at any time, and it stays how you left it for your next lesson.</p><p>Your browser turns what you say into text. Some browsers send the recording to their own company to do that. Chrome sends it to Google, for example. That can include other voices near you. kelvincard never gets the recording.</p><p>Just say your answers, not your name or anything personal. You can always type instead.</p><div class="row"><button type="button" class="btn yes">Switch on listening</button><button type="button" class="btn quiet no">Not now</button></div>`;
    b.closest(".controls,.voice").after(p); p.querySelector(".yes").onclick = ()=>{ keep({ ok:true }); p.remove(); b.focus({ preventScroll:true }); turn(true); }; p.querySelector(".no").onclick = ()=>{ p.remove(); b.focus({ preventScroll:true }); }; p.querySelector(".yes").focus();
  }
  function tell(text){               // reads feedback aloud while listening is on, with the microphone closed so it can't hear itself
    if(!on) return; shut(); hush();
    if(mouth && !load(KEY, {}).mute){ const u = new SpeechSynthesisUtterance(spoken(text)), v = mouth.getVoices(); u.lang = "en-GB"; u.voice = v.find(x=>x.lang==="en-GB" && x.localService) || v.find(x=>/^en[-_]GB/.test(x.lang)) || null; u.onend = ()=>soon(); talkUntil = Date.now()+3000+text.length*120; mouth.speak(u); }
    soon(500);
  }
  function button(){                 // the switch in the player's row of controls
    if(!Ear) return; const b = document.createElement("button"); b.className = "ctl listen"; b.type = "button"; b.setAttribute("aria-label", "Listening: answer questions by speaking"); b.title = "Listen for spoken answers"; b.innerHTML = ICON; b.onclick = ()=>press(b); document.querySelector("#subs").before(b); paint();
  }
  function attach(box, q){
    stop(); resting = false; quietFrom = 0; if(!Ear || q.sliders) return { done(){} };
    const row = document.createElement("div"), form = box.querySelector("form"), opts = [...box.querySelectorAll(".opt")], labels = q.answer && typeof q.answer==="object" ? Object.keys(q.answer) : null, bare = l=>l.replace(/[=£]/g, "").trim(); let picked = null;
    row.className = "voice"; row.innerHTML = `<div class="row"><button type="button" class="btn quiet listen">${ICON}<span></span></button><button type="button" class="btn sure" hidden>Check</button>${mouth ? `<button type="button" class="btn quiet mute" hidden></button>` : ""}</div><p class="heard" role="status"></p>`;
    (form || box.querySelector(".opts")).after(row);
    const sure = row.querySelector(".sure"), mute = row.querySelector(".mute"), note = t=>{ row.querySelector(".heard").textContent = t; }, skip = ()=>box.querySelector("#skip");
    const muteText = ()=>{ if(!mute) return; const off = !!load(KEY, {}).mute; mute.textContent = off ? "Read feedback aloud: off" : "Read feedback aloud: on"; mute.setAttribute("aria-pressed", String(!off)); };
    if(mute) mute.onclick = ()=>{ keep({ mute:!load(KEY, {}).mute }); hush(); muteText(); soon(); }; muteText();
    row.querySelector(".listen").onclick = e=>press(e.currentTarget);
    const unpick = ()=>{ picked = null; sure.hidden = true; opts.forEach(o=>o.classList.remove("heard-opt")); };
    const check = ()=>{ if(form) return form.requestSubmit(); if(!picked) return; const o = picked; unpick(); note(""); o.click(); }; sure.onclick = check;
    opts.forEach(o=>o.addEventListener("click", ()=>{ unpick(); note(""); }));
    if(form) form.addEventListener("input", ()=>{ shut(); soon(4000); });          // typing: don't listen over them
    function use(said){                // said is the browser's best few guesses; the first that makes sense wins
      const quote = `I heard “${said[0].trim()}”. `, cmd = said.map(command).find(Boolean), revealed = skip().textContent==="Carry on";
      if(cmd==="next" && revealed || cmd==="show" && !revealed) return skip().click();
      if(self.finished) return;
      if(cmd==="check" && (picked || form && [...form.querySelectorAll("input")].every(x=>x.value.trim()))) return check();
      if(form){ const ins = [...form.querySelectorAll("input")], got = said.map(s=>labels ? many(s, labels) : [one(s, q.label)]).find(g=>g && g.some(Boolean));
        if(!got) return note(quote+(labels ? `Try saying a number for each box, such as “${bare(labels[0])} is 5”.` : "Try saying just the number."));
        got.forEach((v, k)=>{ if(v!==null){ ins[k].value = v.replace(/^-/, "−"); ins[k].classList.remove("no", "ok"); } });
        return note(quote+(ins.some(x=>!x.value.trim()) ? "Now say or type the other one." : "If that's right, say “check” or press Check. If not, say it again.")); }
      unpick(); const words = opts.map(o=>o.textContent), k = said.map(s=>choice(s, words, spoken)).find(n=>n>=0 && !opts[n].disabled);
      if(k===undefined) return note(quote+"I couldn't match that to one answer. Try its number, such as “option 2”.");
      picked = opts[k]; picked.classList.add("heard-opt"); sure.hidden = false; note(quote+`That's option ${k+1}. Say “check” or press Check if that's the one you mean.`);
    }
    function start(){ box.classList.add("spoken-to"); if(!self.finished) note(opts.length ? "Say the answer, or its number, such as “option 2”." : labels ? `Say all the answers, such as “${labels.map((l, k)=>bare(l)+" is "+(k+7)).join(", ")}”.` : "Say the number."); soon(); }
    const self = now = { use, note, start, mute, finished:false, done(){ self.finished = true; unpick(); if(!on) return row.remove(); note("Say “carry on” when you're ready."); } };
    paint(); if(on) start(); return self;
  }
  addEventListener("pagehide", stop); document.addEventListener("visibilitychange", ()=>{ if(document.hidden){ shut(); hush(); } else soon(); });
  return { ...parse, attach, tell, stop, button };
})();
if(typeof module==="object") module.exports = Voice;

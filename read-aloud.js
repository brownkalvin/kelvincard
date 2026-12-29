// Reads a practice question out loud with the device's own voice. Silent until its button is tapped.
// read-words.js turns the question into words. Answer choices, hints and solutions are never read.
const readAloud = (()=>{
  const SLOW = "read_slow_v1", synth = window.speechSynthesis, can = !!synth && "SpeechSynthesisUtterance" in window;
  const app = document.getElementById("app"), questions = new Map();
  let slow = false, playing = null, parts = [], at = 0, run = 0, current = null;       // run: goes up on every stop, so late events from old speech are ignored
  try{ slow = localStorage.getItem(SLOW)==="1"; }catch(e){}

  // British first, and one that lives on the device before one that sends the words away.
  function voice(){
    const score = v=>(/^en[-_]GB/i.test(v.lang) ? 4 : 0)+(v.localService ? 2 : 0)+(v.default ? 1 : 0);
    return synth.getVoices().filter(v=>/^en/i.test(v.lang)).sort((a, b)=>score(b)-score(a))[0] || null;
  }
  function next(){
    if(at>=parts.length) return stop();
    const mine = run, u = current = new SpeechSynthesisUtterance(parts[at]), v = voice();       // "current" keeps it alive: some browsers drop speech nobody holds on to
    if(v) u.voice = v; u.lang = v ? v.lang : "en-GB"; u.rate = slow ? .7 : .95;
    u.onend = ()=>{ if(mine===run){ at++; next(); } };
    u.onerror = ()=>{ if(mine===run) stop(); };
    synth.speak(u);
  }
  function stop(){ run++; playing = null; parts = []; at = 0; current = null; if(can) synth.cancel(); paint(); }
  function start(id){
    stop(); const q = questions.get(id); if(!q) return;
    const mic = app.querySelector('[data-wk="speak"][aria-pressed="true"]'); if(mic) mic.click();       // so the microphone doesn't hear the voice
    parts = ReadWords.question({ prompt:q.prompt, table:q.table, diagram:q.diagram }); playing = id; at = 0; paint(); next();
  }
  function setSlow(){
    slow = !slow; try{ localStorage.setItem(SLOW, slow ? "1" : "0"); }catch(e){}
    if(playing!==null){ run++; synth.cancel(); next(); } paint();       // starts the same sentence again at the new speed
  }

  const icon = (b, name, label)=>{ b.innerHTML = toolIcon(name); b.title = label; b.setAttribute("aria-label", label); };
  function paint(){
    app.querySelectorAll("[data-read]").forEach(b=>{ const on = b.dataset.read===playing; b.setAttribute("aria-pressed", String(on)); icon(b, on ? "stop" : "listen", on ? "Stop reading" : "Read the question out loud"); });
    app.querySelectorAll("[data-read-slow]").forEach(b=>{ b.hidden = b.dataset.readSlow!==playing; b.setAttribute("aria-pressed", String(slow)); });
  }
  const esc = s=>String(s).replace(/[&<>"]/g, c=>({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;" }[c]));
  // table: rows of words, null where the student fills in a cell. diagram: whether one is shown.
  function buttons(q, table, diagram){
    if(!can) return ""; const id = String(q.id); questions.set(id, { prompt:q.prompt, table, diagram });
    return `<button type="button" data-read="${esc(id)}" aria-pressed="false" aria-label="Read the question out loud" title="Read the question out loud">${toolIcon("listen")}</button><button type="button" data-read-slow="${esc(id)}" aria-pressed="${slow}" aria-label="Read slowly" title="Read slowly" hidden>${toolIcon("slow")}</button>`;
  }
  function restore(){                      // after every redraw of the page
    if(playing!==null && ![...app.querySelectorAll("[data-read]")].some(b=>b.dataset.read===playing)) return stop();
    paint();
  }
  if(can){
    synth.getVoices();                     // browsers load the list of voices the first time it is asked for
    app.addEventListener("click", e=>{
      const b = e.target.closest("[data-read],[data-read-slow]"); if(!b) return;
      if(b.dataset.readSlow!==undefined) return setSlow();
      if(b.dataset.read===playing) stop(); else start(b.dataset.read);
    });
    // Turning the microphone on, or agreeing to it, stops the voice.
    app.addEventListener("click", e=>{ if(playing!==null && e.target.closest('[data-wk="speak"],[data-working] .yes')) stop(); }, true);
    document.addEventListener("visibilitychange", ()=>{ if(document.hidden && playing!==null) stop(); });
    addEventListener("pagehide", ()=>synth.cancel());
  }
  return { buttons, restore, stop };
})();

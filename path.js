// Today, Learn, Videos, My courses, More and the tour.
// Each course's order of small lessons ("stops") comes from courses/paths/<subject id>.json, made by courses/build-paths.mjs.
// Loaded before the main script in index.html, so everything here may only use that script's names inside functions.
const PLAN_KEY = "alevel_maths_plan_v1";        // open courses, exam and test dates, moved stops. Saved to the account.
const TODAY_KEY = "alevel_maths_today_v1";      // today's stops, on this device only
const STOP_TIMES = { 10:1, 25:3, 45:5 };        // minutes a day: how many stops
const CHECK_AFTER = 21, TEST_SOON = 21;         // days until a finished lesson comes back as a check; days before a test when its lessons come first
const PATCH_COLOUR = "#b3265e", CHECK_COLOUR = "#17784a";

// ---------- saved plan ----------
function loadPlan(){ const p = loadJSON(PLAN_KEY, {}) || {}; return { courses:Array.isArray(p.courses) ? p.courses : null, dates:Array.isArray(p.dates) ? p.dates : [], moved:p.moved || {}, options:p.options || {}, minutes:STOP_TIMES[p.minutes] ? p.minutes : 25, tour:p.tour || 0, t:p.t || 0 }; }
function savePlan(change){ saveJSON(PLAN_KEY, { ...loadPlan(), ...change, t:Date.now() }); }
function mergePlans(a, b){ a = a || {}; b = b || {}; const w = (b.t||0)>(a.t||0) ? b : a, tour = Math.max(a.tour||0, b.tour||0); return tour && w.tour!==tour ? { ...w, tour } : w; }
function mergeLearn(a, b, resetAt = 0){        // what's finished on either device counts; sorted so equal data always compares equal
  a = a || {}; b = b || {}; const out = {};
  [...new Set([...Object.keys(a), ...Object.keys(b)])].sort().forEach(sid=>{
    const x = a[sid] || {}, y = b[sid] || {}, xc = x.completed || {}, yc = y.completed || {}, completed = {}, base = [x.baseline, y.baseline].filter(z=>z && (z.ts||0)>=resetAt).sort((m, n)=>(n.ts||0)-(m.ts||0))[0] || null;
    [...new Set([...Object.keys(xc), ...Object.keys(yc)])].sort().forEach(k=>{ const w = !yc[k] || (xc[k] && (xc[k].ts||0)>=(yc[k].ts||0)) ? xc[k] : yc[k]; if((w.ts||0)>=resetAt) completed[k] = w; });
    out[sid] = { baseline:base, completed, t:Math.max(x.t||0, y.t||0) };
  });
  return out;
}
const isoDay = ts=>{ const d = new Date(ts); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const dayFrom = iso=>new Date(iso+"T00:00").getTime();
const addDays = (ts, n)=>{ const d = new Date(ts); d.setDate(d.getDate()+n); return d.getTime(); };
const daysTo = iso=>Math.round((dayFrom(iso)-dayStart(Date.now()))/DAY_MS);
const isAL = sid=>/^alevel/.test(sid);
const isAdm = sid=>/^admissions-/.test(sid), isComp = sid=>/^comp-/.test(sid);
const yearChoices = sid=>isComp(sid) ? [["next", "Next one"], ["after", "Year after"]] : isAdm(sid) ? [["oct", "October sitting"], ["jan", "January sitting"]] : isAL(sid) ? [["12", "Year 12"], ["13", "Year 13"]] : [["10", "Year 10"], ["11", "Year 11"]];
function defaultYear(sid){
  if(isAdm(sid)){
    const d = new Date(), m = d.getMonth(), day = d.getDate();
    const janBookingOpen = (m===8 && day>=29) || m===9 || m===10 || (m===11 && day<=21);
    return janBookingOpen ? "jan" : "oct";
  }
  return yearChoices(sid)[isComp(sid) ? 0 : 1][0];
}
function defaultExam(sid, year){
  const now = new Date();
  if(isComp(sid)){      // our estimate, from the 2026 dates: the first Wednesday of October, or the third of November for the other two
    const smc = sid==="comp-maths-smc", day = y=>{ const d = new Date(y, smc ? 9 : 10, 1); d.setDate(1+(10-d.getDay())%7+(smc ? 0 : 14)); return d; };
    let y = now.getFullYear(); if(day(y).getTime()<dayStart(Date.now())) y++; return isoDay(day(y+(year==="after" ? 1 : 0)).getTime());
  }
  if(isAdm(sid)){
    const oct = year==="oct", m = oct ? 9 : 0, endDay = oct ? 16 : 8;
    const y = now.getFullYear()+(now.getMonth()>m || (now.getMonth()===m && now.getDate()>endDay) ? 1 : 0);
    return `${y}-${oct ? "10-15" : "01-04"}`;
  }
  const y = now.getFullYear()+(now.getMonth()>5 ? 1 : 0)+(year==="12" || year==="10" ? 1 : 0);
  return `${y}-05-15`;
}
// Until you choose, your courses are the subjects you've practised most lately.
function openCourses(){
  const p = loadPlan(), known = c=>c && SUBJECTS.some(s=>s.id===c.id);
  if(p.courses) return p.courses.filter(known);
  const seen = new Map(); loadAttempts().forEach(a=>{ const s = subjectOf(a); if((a.ts||0)>=(seen.get(s)||0)) seen.set(s, a.ts||0); });
  return [...seen].sort((a, b)=>b[1]-a[1]).map(([id])=>({ id })).filter(known).slice(0, 3);
}
const courseIsOpen = sid=>openCourses().some(c=>c.id===sid);
function addCourse(id, year){ if(courseIsOpen(id)) return; savePlan({ courses:[...openCourses(), { id, year:year || defaultYear(id) }] }); }
function changeCourse(id, change){ savePlan({ courses:openCourses().map(c=>c.id===id ? { ...c, ...change } : c) }); }
function removeCourse(id){ savePlan({ courses:openCourses().filter(c=>c.id!==id) }); }
function courseExam(sid){ const c = openCourses().find(c=>c.id===sid) || {}; return /^\d{4}-\d\d-\d\d$/.test(c.exam||"") ? c.exam : defaultExam(sid, c.year); }
function comingDates(sid){ return loadPlan().dates.filter(d=>(!sid || d.sid===sid) && daysTo(d.d)>=0).sort((a, b)=>a.d<b.d ? -1 : 1); }
const inDays = n=>n===0 ? "today" : n===1 ? "tomorrow" : `in ${n} days`;
const shortDate = ts=>new Date(ts).toLocaleDateString("en-GB", { weekday:"short", day:"numeric", month:"short" });
const dayMonth = ts=>new Date(ts).toLocaleDateString("en-GB", { day:"numeric", month:"short" });
const shortCourse = sid=>subjectInfo(sid).name;

// ---------- the path ----------
const coursePaths = {}, pathErrors = {};
function coursePath(sid){          // null while it loads
  if(coursePaths[sid]?.units) return coursePaths[sid].units;
  if(!coursePaths[sid] && !pathErrors[sid]){
    coursePaths[sid] = {};
    fetch(`courses/paths/${sid}.json?v=${QUESTIONS_VERSION}`).then(r=>{ if(!r.ok) throw new Error(r.status); return r.json(); }).then(units=>{ coursePaths[sid] = { units }; })
      .catch(()=>{ delete coursePaths[sid]; pathErrors[sid] = true; }).finally(()=>{ if(["home", "learn", "learnStop", "videos", "courses"].includes(state.screen)) render(); });
  }
  return null;
}
let attemptMemo = { raw:null };
function attemptIndex(){           // question id: how it last went, and when
  let raw = null; try{ raw = localStorage.getItem(ATTEMPTS_KEY); }catch(e){}
  if(attemptMemo.raw===raw && attemptMemo.map) return attemptMemo.map;
  const map = new Map(); loadAttempts().forEach(a=>{ const old = map.get(a.qid); if(!old || (a.ts||0)>=old.ts) map.set(a.qid, { r:a.rating, ts:a.ts||0 }); });
  attemptMemo = { raw, map }; return map;
}
// Works out where the student is on a course: every stop with its state, the next one, and what needs another look.
function pathState(sid){
  const units = coursePath(sid); if(!units) return null;
  const plan = loadPlan(), did = attemptIndex(), completed = learnCourseFor(sid).completed, today = dayStart(Date.now()), chosen = plan.options[sid] || [], families = {}, stops = [];
  const list = units.map((u, ui)=>{
    const family = u.k || u.n, skip = !!u.o && !chosen.includes(u.n);
    return { ...u, index:ui, family, skip, stops:u.s.map(s=>{
      const tried = s.q.filter(q=>did.has(q)), score = tried.reduce((n, q)=>n+(did.get(q).r==="correct" ? 1 : did.get(q).r==="silly" ? .5 : 0), 0), mark = completed["#"+s.i] || completed[s.t];
      const practised = tried.length>0 && tried.length>=Math.min(3, s.q.length) && score/tried.length>=.7, wrong = tried.filter(q=>did.get(q).r==="wrong"), seen = Math.max(mark?.ts||0, ...tried.map(q=>did.get(q).ts));
      const o = { ...s, sid, unit:ui, family, skip, done:!!mark || practised, via:mark?.via, tried:tried.length, wrong, wrongAt:Math.max(0, ...wrong.map(q=>did.get(q).ts)), seen, num:(families[family] = (families[family]||0)+1) };
      stops.push(o); return o;
    }) };
  });
  const main = stops.filter(s=>!s.skip), left = main.filter(s=>!s.done), moved = s=>{ const d = plan.moved[sid+"|"+s.i]; return d && dayFrom(d)>today ? dayFrom(d) : 0; };
  // Lessons for a test that's coming up go first.
  const test = comingDates(sid).find(d=>d.unit && daysTo(d.d)<=TEST_SOON && left.some(s=>s.family===d.unit));
  const order = [...left.filter(s=>test && s.family===test.unit), ...left.filter(s=>!test || s.family!==test.unit)], free = order.filter(s=>!moved(s));
  const end = addDays(dayFrom(courseExam(sid)), isAdm(sid) ? -7 : -28), gap = Math.max(0, Math.min(7, (end-today)/DAY_MS/Math.max(1, free.length)));
  free.forEach((s, i)=>{ s.date = addDays(today, Math.floor(i*gap)); }); order.forEach(s=>{ if(moved(s)) s.date = moved(s); });
  const patches = main.filter(s=>s.wrong.length && s.wrongAt<today).sort((a, b)=>b.wrong.length-a.wrong.length || a.wrongAt-b.wrongAt);
  const checks = main.filter(s=>s.done && s.seen && !patches.includes(s) && Date.now()-s.seen>=CHECK_AFTER*DAY_MS).sort((a, b)=>a.seen-b.seen);
  return { sid, units:list, stops, main, done:main.length-left.length, order:free, next:free[0] || order[0] || null, test, patches, checks };
}
const findStop = (sid, i)=>pathState(sid)?.stops.find(s=>s.i===i) || null;
function agoText(ts){ const d = Math.floor((Date.now()-ts)/DAY_MS); return d<14 ? plural(d, "day") : d<70 ? plural(Math.floor(d/7), "week") : plural(Math.floor(d/30), "month"); }
const stopSub = (s, kind)=>kind==="p" ? "You got these wrong before" : kind==="c" ? `Not seen for ${agoText(s.seen)}` : "";
const stopName = (s, kind)=>(kind==="p" ? "Patch: " : kind==="c" ? "Check: " : "")+s.n;

// ---------- today ----------
function todayPlan(){              // null while a course's path is loading
  const plan = loadPlan(), courses = openCourses(), states = courses.map(c=>pathState(c.id)); if(states.some((s, i)=>!s && !pathErrors[courses[i].id])) return null;
  const ready = states.filter(Boolean), day = isoDay(Date.now()); let t = loadJSON(TODAY_KEY, null); if(!t || t.d!==day || !Array.isArray(t.items)) t = { d:day, items:[], extra:0 };
  const stopOf = x=>ready.find(s=>s.sid===x.s)?.stops.find(s=>s.i===x.i), isDone = x=>!!x.ok || (x.k==="l" && !!stopOf(x)?.done), later = x=>{ const d = plan.moved[x.s+"|"+x.i]; return d && daysTo(d)>0; };
  const all = t.items.filter(x=>stopOf(x) && (isDone(x) || !later(x))), finished = all.filter(isDone), want = STOP_TIMES[plan.minutes]+(t.extra||0);
  const items = [...finished, ...all.filter(x=>!isDone(x)).slice(0, Math.max(0, want-finished.length))];
  const soon = s=>{ const d = comingDates(s.sid)[0]; return Math.min(d ? daysTo(d.d) : 999, daysTo(courseExam(s.sid))); }, sorted = [...ready].sort((a, b)=>soon(a)-soon(b));
  const queues = sorted.map(s=>({ l:s.order.map(x=>["l", x]), r:[...s.patches.slice(0, 2).map(x=>["p", x]), ...s.checks.slice(0, 2).map(x=>["c", x])] }));
  for(let round = 0; items.length<want && round<want+6; round++) sorted.forEach((s, ci)=>{
    if(items.length>=want) return; const q = queues[ci], fresh = ([, x])=>!items.some(y=>y.s===s.sid && y.i===x.i), repair = (ci+round)%3===2;
    q.l = q.l.filter(fresh); q.r = q.r.filter(fresh); const pick = (repair ? q.r.shift() || q.l.shift() : q.l.shift() || q.r.shift()); if(pick) items.push({ s:s.sid, i:pick[1].i, k:pick[0] });
  });
  const next = JSON.stringify({ d:day, items, extra:t.extra||0 }); try{ if(localStorage.getItem(TODAY_KEY)!==next) localStorage.setItem(TODAY_KEY, next); }catch(e){}
  return items.map(x=>({ ...x, stop:stopOf(x), done:isDone(x) }));
}
function changeToday(fn){ const t = loadJSON(TODAY_KEY, null); if(!t) return; fn(t); try{ localStorage.setItem(TODAY_KEY, JSON.stringify(t)); }catch(e){} }

function roadStopHtml(s, o){       // one stop on a pixel road
  return `<li class="road-stop hue${o.x>50 ? " left" : ""}${o.done ? " done" : ""}${o.next ? " next" : ""}${o.today ? " today" : ""}${o.on ? " picked" : ""}" style="--x:${o.x};--c:${o.c}">
    <button type="button" class="road-level" ${o.attrs} aria-label="${esc(o.name)}. ${esc(o.sub)}${o.done ? ". Done" : ""}">${ROAD_BUTTON}<b aria-hidden="true">${o.badge}</b>${o.done ? ROAD_STAR : ""}${o.next ? `<span class="road-me" aria-hidden="true">${avatarHtml(myAvatar())}</span>` : ""}</button>
    <div class="road-sign">${o.stamp ? stampHtml(o.stamp) : ""}<div class="tile-text"><span class="topic-name">${esc(o.name)}</span><span class="mastery">${esc(o.sub)}</span>${o.go ? `<button type="button" class="btn-primary" ${o.attrs}>Start</button>` : ""}</div></div></li>`;
}
function roadHtml(world, rows, from = "", to = ""){ return `<div class="road-map" data-world="${world}" data-from="${from}" data-to="${to}"><canvas aria-hidden="true"></canvas><ol>${rows.join("")}</ol></div>`; }
function todayHtml(){
  const plan = loadPlan(), courses = openCourses(), head = (title, line, seg = "")=>`<div class="quest-bar"><div><h2>${title}</h2><p>${line}</p></div>${seg}</div>`;
  if(!courses.length) return `<section class="quest">${head("Today's road", "Pick your courses and each day's work appears here.")}${roadHtml(0, [roadStopHtml(null, { x:26, c:"#2456c7", badge:1, name:"Pick your courses", sub:"Open as many as you're taking", today:true, next:true, go:true, attrs:`data-go-courses="add"` }), roadStopHtml(null, { x:72, c:"#17784a", badge:2, name:"Do your first stop", sub:"A short lesson, then a few questions", today:true, attrs:`data-go-courses="add"` })])}</section>`;
  const items = todayPlan(), seg = segHtml("Time today", "data-today-min", [[10, "10 min"], [25, "25 min"], [45, "45 min"]], plan.minutes);
  if(!items) return `<section class="quest" aria-busy="true">${head("Today's road", "Finding your next lessons…", seg)}<div class="quest-wait"></div></section>`;
  if(!items.length) return `<section class="quest">${head("Today's road", courses.some(c=>pathErrors[c.id]) ? "Couldn't load your lessons. Check your internet connection and refresh the page." : "You've finished every lesson on your courses. Try a full paper next.", seg)}</section>`;
  const now = items.findIndex(x=>!x.done), left = items.filter(x=>!x.done).length, bends = [22, 74, 30, 70, 26, 66];
  const sub = x=>x.k!=="l" ? stopSub(x.stop, x.k) : (()=>{ const st = pathState(x.s), name = shortCourse(x.s); return st.test && st.test.unit===x.stop.family ? `${name}, ${st.test.n} ${inDays(daysTo(st.test.d))}` : name; })();
  const rows = items.map((x, i)=>roadStopHtml(x.stop, { x:bends[i%6], c:subjectLook(x.s).c, badge:x.k==="p" ? "+" : x.k==="c" ? "?" : i+1, name:stopName(x.stop, x.k), sub:x.done ? "Done" : x.k==="l" ? sub(x) : `${shortCourse(x.s)}. ${sub(x)}`, stamp:topicSymbol(x.stop.t, x.s), done:x.done, next:i===now, go:i===now, today:true, attrs:`data-stop="${esc(x.i)}" data-stop-sid="${esc(x.s)}" data-stop-kind="${x.k}" data-stop-from="home"` }));
  return `<section class="quest">${head(left ? "Today's road" : "Road finished ★", left ? `${plural(left, "stop")}${left<items.length ? " left" : ""}, about ${[0, 10, 15, 25, 35, 45][left] || left*9} minutes` : "That's everything for today. Come back tomorrow for the next one.", seg)}${roadHtml(0, rows)}${left ? "" : `<div class="quest-foot"><button type="button" class="btn-ghost" id="moreStopsBtn">Add another stop</button></div>`}</section>`;
}
function soonHtml(){
  const exams = openCourses().filter(c=>c.exam).map(c=>({ n:`${shortCourse(c.id)}, ${isAdm(c.id) ? "test date" : "first exam"}`, d:c.exam })), all = [...comingDates(), ...exams].filter(d=>daysTo(d.d)>=0).sort((a, b)=>a.d<b.d ? -1 : 1).slice(0, 3);
  if(!openCourses().length) return "";
  return `<div class="soon">${all.map(d=>`<span><b>${daysTo(d.d)===0 ? "Today" : plural(daysTo(d.d), "day")}</b>${esc(d.n)}</span>`).join("") || `<span>Got a class test or mock coming up? Add it and its lessons come first.</span>`}<button type="button" class="link-btn" data-go-courses="dates">${all.length ? "Change dates" : "Add a date"}</button></div>`;
}
function courseTabsHtml(on, screen = "learn"){
  const list = openCourses(), extra = on && !list.some(c=>c.id===on) ? [{ id:on, extra:true }] : [];
  return `<div class="course-tabs" role="group" aria-label="My courses">${[...list, ...extra].map(c=>{ const look = subjectLook(c.id), st = pathState(c.id);
    return `<button type="button" class="course-tab hue${c.id===on ? " on" : ""}" style="--c:${look.c}" data-course="${esc(c.id)}" data-course-to="${screen}" ${c.id===on ? 'aria-current="true"' : ""}>${stampHtml(look.g)}<span>${esc(shortCourse(c.id))}<small>${c.extra ? "Not in your courses yet" : st ? st.next ? `Next: ${esc(st.next.n)}` : "Finished ★" : "&nbsp;"}</small></span></button>`; }).join("")}<button type="button" class="course-tab add" data-go-courses="add">+ Add</button></div>`;
}

// ---------- the streak ----------
const RESTORE_PRICE = 100, RESTORE_MAX = 3;     // coins for each missed day, and the most days. The server has its own copy and sets the real price.
// Days in a row with at least one question answered. A restored day joins the days either side of it without adding to the count.
function streakInfo(){
  const DAY = 86400000, num = iso=>Math.round(Date.parse(iso+"T00:00Z")/DAY), iso = n=>new Date(n*DAY).toISOString().slice(0, 10), days = new Set(), today = num(isoDay(Date.now())); let answered = 0;
  loadAttempts().forEach(a=>{ if(Number.isFinite(a.ts)){ const n = num(isoDay(a.ts)); days.add(n); if(n===today) answered++; } });
  const filled = new Set((walletCache().restored||[]).map(num)), on = n=>days.has(n) || filled.has(n), runBack = n=>{ let count = 0; for(; on(n); n--) if(days.has(n)) count++; return { count, before:n }; };
  let best = 0, run = 0, last = null; [...new Set([...days, ...filled])].sort((a, b)=>a-b).forEach(n=>{ if(last===null || n!==last+1) run = 0; if(days.has(n)) run++; best = Math.max(best, run); last = n; });
  const now = runBack(days.has(today) ? today : today-1), state = answered ? "lit" : now.count ? "due" : "off";
  // The gap before the current run, if it's short and recent enough to fill in.
  let end = now.before, start = end; while(end-start<RESTORE_MAX && !on(start)) start--; const old = on(start) ? runBack(start).count : 0, gap = end-start, missed = old>1 && gap>0 && gap<=RESTORE_MAX && start+1>=today-RESTORE_MAX-1 ? Array.from({ length:gap }, (_, i)=>iso(start+1+i)) : null;
  const monday = today-(new Date(today*DAY).getUTCDay()+6)%7, week = Array.from({ length:7 }, (_, i)=>({ on:days.has(monday+i), filled:filled.has(monday+i), today:monday+i===today, later:monday+i>today }));
  return { count:now.count, best, state, answered, week, missed, was:old+now.count };
}
// The flame is drawn a row of pixels at a time, [y, left, right], so each frame can bend the tip. A lit one flickers through four frames (.flame in index.html); a grey one is only the first.
const FLAME_ROWS = [
  ["#c2330f", "#6d7180", [[0,6,8],[1,6,8],[2,6,9],[3,5,9],[4,5,10],[5,4,11],[6,2,3],[6,4,11],[7,1,12],[8,1,12],[9,0,13],[10,0,13],[11,0,13],[12,0,13],[13,1,12],[14,2,11],[15,4,9]]],
  ["#ff8c1a", "#a5a9b6", [[3,6,7],[4,6,7],[5,6,8],[6,5,9],[7,5,9],[8,3,10],[9,2,10],[10,2,11],[11,2,11],[12,2,11],[13,3,10],[14,4,9]]],
  ["#ffe14a", "#d3d6de", [[8,6,7],[9,6,8],[10,5,8],[11,4,9],[12,4,9],[13,5,8]]]
];
// For each frame: how far rows 0-1 and rows 2-4 lean, the first row of the outside and of the yellow middle, and a spark.
const FLAME_FRAMES = [[0, 0, 0, 8], [2, 1, 0, 9, [3, 3]], [0, 0, 1, 8, [2, 1]], [-1, -1, 0, 10, [11, 3]]];
const FLAME = lit=>{
  const px = (y, a, b)=>`M${a} ${y}h${b-a}v1h${a-b}z`;
  const frame = ([tip, neck, top, core, spark])=>`<g>${FLAME_ROWS.map(([on, off, rows], i)=>`<path fill="${lit ? on : off}" d="${rows.filter(([y])=>y>=(i===2 ? core : top)).map(([y, a, b])=>{ const d = y<2 ? tip : y<5 ? neck : 0; return px(y, a+d, b+d); }).join("")}"/>`).join("")}${spark ? `<path fill="#ff8c1a" d="${px(spark[1], spark[0], spark[0]+1)}"/>` : ""}</g>`;
  return `<svg class="flame${lit ? " lit" : ""}" viewBox="0 0 13 16" shape-rendering="crispEdges" aria-hidden="true">${(lit ? FLAME_FRAMES : FLAME_FRAMES.slice(0, 1)).map(frame).join("")}</svg>`;
};
const canRestore = ()=>!!user && Array.isArray(walletCache().restored);      // until the database has streak-restore-setup.sql, the shop says it's coming
function streakHtml(){
  const s = streakInfo(), line = s.state==="lit" ? "Done for today" : s.state==="due" ? "Do one stop today to keep it" : "Answer one question to start", letters = ["M", "T", "W", "T", "F", "S", "S"], names = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  return `<section class="streak" data-state="${s.state}" aria-label="Your streak">${FLAME(s.state!=="off")}<div class="streak-text"><h2><b>${s.count}</b> day streak</h2><p>${line}${s.best>s.count ? `. Best: ${s.best}` : ""}</p></div>
    <ol class="streak-week">${s.week.map((d, i)=>`<li class="${d.on ? "on" : d.filled ? "filled" : ""}${d.today ? " today" : ""}" aria-label="${names[i]}: ${d.on ? "done" : d.filled ? "restored" : d.later ? "not yet" : "nothing answered"}"><i aria-hidden="true">${d.on ? "✓" : d.filled ? "+" : ""}</i><span aria-hidden="true">${letters[i]}</span></li>`).join("")}</ol>
    ${s.missed && canRestore() ? `<button type="button" class="btn-ghost" id="streakRestore">Restore your ${s.was}-day streak</button>` : ""}</section>`;
}
function streakShopHtml(){
  const s = streakInfo(), n = s.missed?.length || 0, free = walletCache().is_admin, price = free ? 0 : n*RESTORE_PRICE, bal = coinBalance(), off = t=>`<button class="btn-ghost shop-btn" disabled>${t}</button>`;
  const action = !user ? off(`🪙 ${RESTORE_PRICE} a day`) : !canRestore() ? off("Coming soon") : !n ? off("Nothing to restore") : bal>=price ? `<button class="btn-primary shop-btn" id="streakBuy">Restore · 🪙 ${price}</button>` : off(`🪙 ${price} · need ${price-bal} more`);
  return `<div class="card streak-shop">${FLAME(true)}<div><div class="shop-name">Streak restore</div><p>${n ? `You missed ${plural(n, "day")}. Fill ${n===1 ? "it" : "them"} in and your streak goes back to ${plural(s.was, "day")}.` : s.count ? `Your ${s.count}-day streak is safe. If you miss a day, you can fill it in here.` : "Missed a day? Fill it in here and carry on with your old streak."}</p><p class="sub">${RESTORE_PRICE} coins for each missed day, up to ${RESTORE_MAX} days in a row. You have ${RESTORE_MAX+1} days to do it, and the streak has to be at least 2 days long.</p></div>${action}</div>`;
}
async function buyStreakRestore(){
  const s = streakInfo(); if(!s.missed || buying) return; const price = walletCache().is_admin ? 0 : s.missed.length*RESTORE_PRICE;
  if(!confirm(`Restore your ${s.was}-day streak for ${price} coins?`)) return;
  buying = true; let message = `Your ${s.was}-day streak is back.`, good = true;
  try{ storeWallet(await rpc("buy_streak_restore", { p_days:s.missed })); }
  catch(e){ good = false; message = /not enough/i.test(e.message||"") ? "You don't have enough coins for that yet." : /too late/i.test(e.message||"") ? "It's too late to restore that streak." : "That didn't go through. Check your connection and try again."; refreshWallet(); }
  buying = false; socialToast(message); if(good) pixelConfetti();
}

// ---------- learn: the course path ----------
const wideLearn = ()=>matchMedia("(min-width:1000px)").matches;
const COMP_STAGES = { "comp-maths-smc":[[0, "Questions 1 to 7"], [1, "8 to 14"], [3, "15 to 20"], [4, "21 to 25"]], "comp-maths-kangaroo":[[0, "All 20 questions"]], "comp-maths-bmo":[[0, "First proofs"], [1, "Number theory"], [2, "Algebra"], [3, "Geometry"], [4, "Combinatorics"]] };
const COMP_NOTES = { "comp-maths-smc":"25 questions in 90 minutes. Every question from number 15 up has a video.", "comp-maths-kangaroo":"20 questions in 60 minutes. Every answer is a number from 000 to 999, so type it in.", "comp-maths-bmo":"Six problems in three and a half hours, with full proofs. Every problem has a video and a guide to marking yourself. It's best to do the Senior Maths Challenge course first." };
function courseTerms(sid, st){
  if(isComp(sid)) return COMP_STAGES[sid].map(([t, name])=>({ t, name, stops:st.main.filter(s=>st.units[s.unit].y===t) }));
  if(sid==="admissions-tmua") return ["1. Algebra & graphs", "2. Geometry & trig", "3. Calculus & logs", "4. Logic & quantifiers", "5. Proof & flaws"].map((name, t)=>({ t, name, stops:st.main.filter(s=>st.units[s.unit].y===t) }));
  if(sid==="admissions-esat") return ["Maths 1", "Maths 2", "Physics", "Chemistry", "Biology"].map((name, t)=>({ t, name, stops:st.stops.filter(s=>st.units[s.unit].y===t) }));
  const years = isAL(sid) ? ["Y12", "Y13"] : ["Y10", "Y11"];
  return [0, 1, 2, 3, 4, 5].map(t=>({ t, name:`${years[t>2 ? 1 : 0]} ${["autumn", "spring", "summer"][t%3]}`, stops:st.main.filter(s=>st.units[s.unit].y===t) }));
}
function esatModulesHtml(){
  const chosen = loadPlan().options["admissions-esat"] || [];
  const keyOf = arr=>[...arr].sort().join(",");
  const activeKey = keyOf(chosen);
  const mods = ["Mathematics 2", "Physics", "Chemistry", "Biology"];
  const presets = [
    ["Engineering / Physics / Ox. Chem Eng", "Mathematics 2,Physics"],
    ["Chem Eng (Cam / Imperial)", "Mathematics 2,Chemistry"],
    ["NatSci (Bio & Chem)", "Biology,Chemistry"],
    ["NatSci (Phys & Chem)", "Physics,Chemistry"]
  ];
  const note = chosen.length ? `${chosen.length} optional module${chosen.length===1 ? "" : "s"} active` : "Maths 1 is compulsory — pick your 2 optional modules (check your course list at esat-tmua.ac.uk)";
  return `<section class="esat-mods" aria-label="ESAT module choices"><div class="esat-mods-head"><strong>Your ESAT modules</strong><small>${note}</small></div>
    <div class="esat-presets">${presets.map(([label, val])=>{ const on = activeKey===keyOf(val.split(",")); return `<button type="button" class="esat-preset" data-esat-preset="${val}" aria-pressed="${on}">${esc(label)}</button>`; }).join("")}</div>
    <div class="esat-pills" role="group" aria-label="Optional modules"><span class="esat-mod-btn req">✓ Mathematics 1 (compulsory)</span>${mods.map(m=>{ const on = chosen.includes(m); return `<button type="button" class="esat-mod-btn" data-path-option="${esc(m)}" aria-pressed="${on}">${on ? "✓ " : "+ "}${esc(m)}</button>`; }).join("")}</div></section>`;
}
function renderLearn(){
  const sid = currentSubject(), st = pathState(sid), look = subjectLook(sid), tabs = courseTabsHtml(sid);
  if(!st) return `${tabs}${pathErrors[sid] ? `<div class="card"><p style="margin-top:0;">Couldn't load this course. Check your internet connection.</p><button type="button" class="btn-primary" id="pathRetry">Try again</button></div>` : `<p class="sub" role="status">Loading ${esc(shortCourse(sid))}…</p>`}`;
  const terms = courseTerms(sid, st);
  const nextTerm = st.next ? st.units[st.next.unit].y : terms[terms.length-1].t, picked = st.stops.find(s=>s.i===state.pathStop?.i && state.pathStop.sid===sid), term = state.pathTerm?.sid===sid ? state.pathTerm.t : picked ? st.units[picked.unit].y : nextTerm;
  const units = st.units.filter(u=>u.y===term), inTerm = s=>!!s && units.some(u=>u.index===s.unit);
  const show = inTerm(picked) ? picked : inTerm(st.next) ? st.next : units[0]?.stops[0] || picked || st.next || st.main[0], kind = picked && show===picked ? state.pathStop.kind || "l" : "l", openUnit = units.some(u=>u.index===show?.unit) ? show.unit : units[0]?.index;
  const esatSkipNote = sid==="admissions-esat" && units.length && units.every(u=>u.skip) ? `<div class="road-note"><span>${esc(units[0].n)} isn't on your active ESAT path yet — add it to include it in Today's road, or open any lesson below.</span><button type="button" class="btn-primary" style="width:auto;" data-path-option="${esc(units[0].n)}">Add ${esc(units[0].n)}</button></div>` : "";
  const unitHtml = u=>{
    const open = state.pathOpen?.[sid+u.index] ?? u.index===openUnit, done = u.stops.filter(s=>s.done).length, dates = u.stops.filter(s=>!s.done && s.date).map(s=>s.date), nums = u.stops.map(s=>s.num);
    const rows = []; u.stops.forEach(s=>{ rows.push(["l", s]); });
    if(st.next && u.index===st.next.unit){ const at = rows.findIndex(([, s])=>s===st.next); if(st.checks[0]) rows.splice(Math.min(rows.length, at+3), 0, ["c", st.checks[0]]); if(st.patches[0]) rows.splice(Math.min(rows.length, at+1), 0, ["p", st.patches[0]]); }
    const map = ()=>roadHtml(u.index, rows.map(([k, s], j)=>roadStopHtml(s, { x:ROAD_BENDS[j%ROAD_BENDS.length], c:k==="p" ? PATCH_COLOUR : k==="c" ? CHECK_COLOUR : look.c, badge:k==="p" ? "+" : k==="c" ? "?" : s.num, name:stopName(s, k), done:k==="l" && s.done, next:k==="l" && s===st.next, on:wideLearn() && s===show && k===kind,
      sub:k!=="l" ? stopSub(s, k) : s.done ? ({ baseline:"Placed past", jump:"Skipped ahead", quiz:"Passed the quiz" }[s.via] || "Done") : s===st.next ? "Today" : s.date ? shortDate(s.date) : s.v ? "Video and questions" : isComp(sid) ? plural(s.q.length, "question") : "Examples and questions", attrs:`data-pick-stop="${esc(s.i)}" data-pick-kind="${k}"` })), u.index===units[0].index ? "" : 50, u.index===units[units.length-1].index ? "" : 50);
    return `<details class="road-week" data-path-unit="${u.index}" ${open ? "open" : ""}><summary><h3>${esc(u.n)}</h3><span>${nums.length>1 ? `Lessons ${nums[0]} to ${nums[nums.length-1]}` : `Lesson ${nums[0]}`}${dates.length ? `, ${dayMonth(Math.min(...dates))}${dates.length>1 && Math.max(...dates)!==Math.min(...dates) ? ` to ${dayMonth(Math.max(...dates))}` : ""}` : ""}</span>${u.o ? `<button type="button" class="learn-unit-jump" data-path-option="${esc(u.n)}">${u.skip ? "Add to my path" : "Remove from my path"}</button>` : ""}<b>${done===u.stops.length ? "Done ★" : `${done} of ${u.stops.length}`}</b></summary>${open ? map() : ""}</details>`;
  };
  const course = learnCourseFor(sid), fresh = !course.baseline?.done && st.done<3 && st.main.length>5;
  return `${tabs}${courseIsOpen(sid) ? "" : `<div class="road-note"><span>Add this course to see it on your Today page.</span><button type="button" class="btn-primary" style="width:auto;" id="keepCourse">Add to my courses</button></div>`}
    ${sid==="admissions-esat" ? esatModulesHtml() : ""}${isComp(sid) ? `<p class="sub">${COMP_NOTES[sid]} We wrote all the questions, and the organisers aren't involved. The competition date is our estimate, so check it with your school.</p>` : ""}
    ${fresh ? `<section class="learn-banner"><div><h2>Already done some of this?</h2><p>Six quick questions find the right place to start.</p></div><div class="btn-row"><button type="button" class="btn-primary" id="placeBtn">Find my place</button><button type="button" class="btn-ghost" id="scratchBtn">Start from lesson 1</button></div></section>` : ""}
    <div class="term-row hue" role="group" aria-label="${isAdm(sid) || isComp(sid) ? (sid==="admissions-esat" ? "Modules" : "Stages") : "Terms"}" style="--c:${look.c}">${terms.map(t=>{ const d = t.stops.filter(s=>s.done).length; return `<button type="button" class="${t.t===term ? "on" : ""}" aria-pressed="${t.t===term}" data-term="${t.t}">${t.name}<i style="--p:${t.stops.length ? Math.round(100*d/t.stops.length) : 0}%" role="img" aria-label="${d} of ${t.stops.length} done"></i></button>`; }).join("")}</div>
    <div class="learn-cols"><div class="learn-path"><div class="learn-search-row"><input type="search" id="stopSearch" placeholder="Find any of ${st.stops.length} lessons" aria-label="Find a lesson" value="${esc(state.stopSearch || "")}"></div><div id="stopFound"></div><div id="stopUnits">${esatSkipNote}${units.map(unitHtml).join("") || `<div class="card">There are no lessons in this term.</div>`}</div></div>
    ${show ? `<aside class="card stop-side hue" style="--c:${look.c}" aria-label="Chosen lesson">${stopPanelHtml(st, show, kind)}</aside>` : ""}</div>
    <nav class="course-more" aria-label="More for this course"><button type="button" data-course-tab="paperSetup">Practice papers</button><button type="button" data-course-tab="stats">Stats</button><button type="button" data-course-tab="roadmap">${COURSE_SUBJECTS.includes(sid) ? "Revision courses" : "Revision roadmap"}</button><button type="button" data-go-courses="dates">Exam and test dates</button><button type="button" id="placeAgain">${course.baseline?.done ? "Find my place again" : "Find my place"}</button></nav>`;
}
function stopPanelHtml(st, s, kind = "l"){
  const family = st.stops.filter(x=>x.family===s.family), today = s.date && s.date<=dayStart(Date.now()), vids = (s.v||[]).filter(([id])=>LESSON_LIST.some(l=>l.id===id)), attrs = `data-stop-sid="${esc(st.sid)}"`;
  const line = kind==="p" ? `You got ${plural(s.wrong.length, "question")} wrong here before. Have another go.` : kind==="c" ? `${stopSub(s, "c")}. A few questions to check it's still there.` : `Lesson ${s.num} of ${family.length} in ${esc(s.family)}`;
  const title = ([id])=>LESSON_LIST.find(l=>l.id===id).title, play = (v, i)=>`<a class="${i || kind!=="l" ? "btn-ghost" : "btn-primary"}" href="${esc(stopVideoHref(st.sid, s, v))}">▶ ${vids.length>1 ? esc(title(v)) : "Watch lesson"}</a>`;
  return `<h2>${esc(stopName(s, kind))}</h2><p>${line}</p>
    ${family.length>1 ? `<div class="stop-nums" role="group" aria-label="Lessons in ${esc(s.family)}">${family.map(x=>`<button type="button" class="${x.i===s.i ? "n" : x.done ? "d" : ""}" data-pick-stop="${esc(x.i)}" data-pick-kind="l" aria-label="Lesson ${x.num}: ${esc(x.n)}${x.done ? ", done" : ""}" title="${esc(x.n)}">${x.num}</button>`).join("")}</div>` : ""}
    ${kind==="l" ? vids.map(play).join("") : ""}${vids.length && kind==="l" ? "" : kind!=="l" ? `<button type="button" class="btn-primary" data-stop-go="${esc(s.i)}" data-kind="${kind}" ${attrs}>Start</button>` : ""}
    ${kind==="l" ? `<button type="button" ${isComp(st.sid) ? "hidden" : ""} class="${vids.length ? "btn-ghost" : "btn-primary"}" data-stop-learn="${esc(s.i)}" ${attrs}>Worked examples</button><button type="button" class="${isComp(st.sid) ? "btn-primary" : "btn-ghost"}" data-stop-go="${esc(s.i)}" data-kind="l" ${attrs}>Practise</button>${s.done ? "" : `<button type="button" class="btn-ghost" data-stop-quiz="${esc(s.i)}" ${attrs}>Skip with a quiz</button>`}` : vids.map(play).join("")}
    ${kind==="l" && !s.done && s.date ? `<p class="stop-when">Planned for ${today ? "today" : shortDate(s.date)}. <button type="button" class="link-btn" id="moveStop">Move it</button></p><div class="move-row" id="moveRow" hidden>${[[1, "Tomorrow"], [3, "In 3 days"], [7, "Next week"]].map(([n, l])=>`<button type="button" class="icon-btn" data-move="${isoDay(addDays(dayStart(Date.now()), n))}">${l}</button>`).join("")}<input type="date" id="moveDate" aria-label="Move to another day" min="${isoDay(Date.now())}" value="${isoDay(s.date)}"></div>` : ""}`;
}
function stopVideoHref(sid, s, [id, scene]){ return `lessons/index.html?${new URLSearchParams({ lesson:id, subject:sid, stop:s.i, name:s.n, ...(scene ? { scene } : {}) })}`; }
function renderLearnStop(){        // one lesson on its own page: how phones open a stop, and where a video comes back to
  const { sid, i, kind } = state.pathStop || {}, st = sid && pathState(sid), s = st?.stops.find(x=>x.i===i);
  if(sid && !st && !pathErrors[sid]) return `<p class="sub" role="status">Loading…</p>`;
  if(!s){ state.screen = "learn"; return renderLearn(); }
  return `<div class="learn-top"><button type="button" class="link-btn" id="stopBack">‹ ${state.pathStop.from==="home" ? "Today" : "Course path"}</button></div><section class="card stop-side stop-page hue" style="--c:${subjectLook(sid).c}"><p class="stop-course">${esc(shortCourse(sid))}</p>${stopPanelHtml(st, s, kind || "l")}</section>`;
}
function openStop(sid, i, kind = "l", from = "learn"){ if(currentSubject()!==sid) quietSubject(sid); state.pathStop = { sid, i, kind, from }; state.screen = "learnStop"; document.title = "Learn · "+shortCourse(sid); render(); window.scrollTo(0,0); }
function quietSubject(sid){ switchSubjectData(sid); loadSubject(sid).catch(()=>{}); }      // changes subject without opening its page
async function withBank(sid, fn){ if(currentSubject()!==sid) switchSubjectData(sid); if(!bankLoaded(sid)) socialToast("Loading questions…"); try{ await loadSubject(sid); }catch(e){ alert("Couldn't load the questions. Check your internet connection and try again."); return; } state.toast = null; fn(); }
function stopQuestions(sid, s){ const all = getAllTopics(sid), t = all.find(t=>t.topic===s.t), mine = t ? t.questions.filter(q=>s.q.includes(q.id)) : []; return (mine.length ? mine : t?.questions || []).filter(q=>q.prompt && q.solution); }
// The questions for one stop: new ones first, easier to harder. A patch is the ones you got wrong; a check is a few you haven't seen lately.
function startStop(sid, i, kind = "l", from = "learn"){
  const s = findStop(sid, i); if(!s) return;
  withBank(sid, ()=>{
    const did = attemptIndex(), pool = stopQuestions(sid, s).filter(q=>!getQState(q.id).suspended), wrong = pool.filter(q=>s.wrong.includes(q.id)), at = q=>did.get(q.id)?.ts || 0, rank = q=>({ easy:1, medium:2, hard:3 }[q.level] || q.marks || 1), marks = (a, b)=>rank(a)-rank(b);
    const old = [...pool].sort((a, b)=>at(a)-at(b)), list = kind==="p" && wrong.length ? wrong.slice(0, 6) : kind==="c" ? old.slice(0, 4) : [...new Set([...pool.filter(q=>!at(q)).sort(marks), ...wrong, ...old])].slice(0, 6);
    if(!list.length){ alert("There are no questions left for this lesson. You may have hidden them all."); return; }
    list.sort(marks); Object.assign(state, { queue:list.map(q=>({ ...q, topic:s.t, subject:sid })), screen:"practice", lastAnswered:null, reviewing:null, practiceOrigin:"stop", stopRun:{ sid, i, kind, from }, session:{ possibleMarks:0, earnedPoints:0, answered:0 } });
    nextQuestion(); render(); window.scrollTo(0,0);
  });
}
function finishStop(){             // called when the last question of a stop is answered
  const run = state.stopRun, s = state.session; if(!run || run.pct!==undefined) return; run.pct = s.possibleMarks ? Math.round(100*s.earnedPoints/s.possibleMarks) : 0; run.good = run.pct>=60;
  if(run.good && run.kind==="l") completeStops(run.sid, [run.i], "practice", run.pct);
  changeToday(t=>{ const x = t.items.find(x=>x.s===run.sid && x.i===run.i && x.k===run.kind); if(x && (run.good || run.kind!=="l")) x.ok = 1; });
  if(run.good) setTimeout(pixelConfetti, 60);
}
function completeStops(sid, ids, via, pct){ const c = learnCourseFor(sid), completed = { ...c.completed }; let n = 0; ids.forEach(i=>{ if(!completed["#"+i]){ completed["#"+i] = { via, pct, ts:Date.now() }; n++; } }); saveLearnCourse(sid, { ...c, completed }); return n; }
function nextStopFor(run){         // where "Next stop" goes: the rest of today's road, or the next lesson on the path
  if(run.from==="home"){ const x = todayPlan()?.find(x=>!x.done); return x ? { sid:x.s, i:x.i, kind:x.k, n:stopName(x.stop, x.k) } : null; }
  const s = pathState(run.sid)?.next; return s && s.i!==run.i ? { sid:run.sid, i:s.i, kind:"l", n:s.n } : null;
}
function stopSummaryHtml(){
  const run = state.stopRun, s = findStop(run.sid, run.i), nx = nextStopFor(run), back = run.from==="home" ? "Back to today" : "Course path";
  return `<section class="card learn-result" role="status"><p class="pill" style="margin:0 0 8px;">${esc(s ? stopName(s, run.kind) : "Lesson")}</p><h2>${run.good ? "Stop done ★" : "Nearly there"}</h2><p>You scored ${fmtPoints(state.session.earnedPoints)} of ${plural(state.session.possibleMarks, "mark")} (${run.pct}%). ${run.good ? run.kind==="l" ? "It's marked as done on your path. We'll check it again in a few weeks." : "That one's fixed for now." : "Look at the examples again, then have another go. The ones you missed will come back as a patch."}</p>
    <div class="btn-row">${run.good ? "" : `<button type="button" class="btn-primary" id="stopStudy">Study it again</button>`}${nx ? `<button type="button" class="${run.good ? "btn-primary" : "btn-ghost"}" id="stopNext">Next: ${esc(nx.n)}</button>` : ""}<button type="button" class="${run.good && !nx ? "btn-primary" : "btn-ghost"}" id="backBtn">${back}</button></div></section>`;
}
function pixelConfetti(){          // small squares in the theme's colours
  if(matchMedia("(prefers-reduced-motion: reduce)").matches || !document.body.animate) return;
  const box = document.createElement("div"); box.className = "px-confetti"; box.setAttribute("aria-hidden", "true"); document.body.append(box); const c = ["#ffd23f", "#e8434f", "#5fd3ea", "#7fd069", "#9b6ae0", "var(--accent)"];
  for(let i = 0; i<44; i++){ const d = document.createElement("i"), x = 50+(Math.random()-.5)*30, dx = (Math.random()-.5)*70; d.style.cssText = `left:${x}%;background:${c[i%6]}`; box.append(d);
    d.animate([{ transform:"translate(0,0)", opacity:1 }, { transform:`translate(${dx*.6}vw,-${18+Math.random()*26}vh) rotate(180deg)`, opacity:1, offset:.35, easing:"ease-in" }, { transform:`translate(${dx}vw,60vh) rotate(540deg)`, opacity:0 }], { duration:1500+Math.random()*900, easing:"ease-out", fill:"forwards" }); }
  setTimeout(()=>box.remove(), 2600);
}

// ---------- placement quiz, stop quizzes ----------
function startPathQuiz(kind, i){
  const sid = currentSubject(); withBank(sid, ()=>{
    const st = pathState(sid); if(!st) return; const asTopic = s=>({ topic:s.t, name:s.n, key:s.i, questions:stopQuestions(sid, s) }); let items, title, subtitle, passPct = 67, s = null;
    if(kind==="baseline"){ items = pickQuizQuestions(st.main.filter(s=>s.q.length).map(asTopic), 6, sid); title = "Find my place"; subtitle = "These get harder as you go. It's fine not to know them."; passPct = 0; }
    else { s = st.stops.find(x=>x.i===i); if(!s) return; items = pickQuizQuestions([asTopic(s)], 3, sid); title = `Quiz: ${s.n}`; passPct = items.length===1 ? 100 : 67; subtitle = `Score ${passPct}% or more to skip this lesson.`; }
    if(!items.length){ alert("There are no questions for this quiz yet."); return; }
    state.learnQuiz = { kind:kind==="baseline" ? kind : "topic", sid, title, subtitle, topic:s?.n || null, stop:s?.i || null, passPct, items, index:0, results:[], done:false, summary:null };
    state.current = items[0].q; state.hintIndex = 0; state.solutionShown = false; state.reportOpen = false; resetAnswerState(); state.screen = "learnQuiz"; render(); window.scrollTo(0,0);
  });
}

// ---------- videos ----------
function renderVideos(){
  const cur = openCourses()[0]?.id || currentSubject(), level = state.videoLevel ??= isComp(cur) ? "C" : (isAL(cur) || isAdm(cur)) ? "A" : "G", term = (state.videoSearch||"").trim().toLowerCase(), done = loadJSON("alevel_maths_lessons_v1", {}) || {};
  const course = l=>[...openCourses().map(c=>c.id), currentSubject(), ...SUBJECTS.map(s=>s.id)].find(id=>l.on.test(id)), href = l=>`lessons/index.html?${new URLSearchParams({ lesson:l.id, subject:course(l), from:"videos" })}`;
  const card = l=>{ const sid = course(l), t = l.topics[0]; if(!t) return `<button type="button" class="video-card hue" style="--c:${subjectLook(sid).c};font:inherit;text-align:left;cursor:pointer;" data-walk="${esc(l.walks[0])}" data-video-name="${esc(l.title.toLowerCase())}">${stampHtml(subjectLook(sid).g)}<span><strong>${esc(l.title)}</strong><small>${l.mins} min${done[l.id] ? ". Watched ✓" : ""}</small></span></button>`;      // opens the question first, then its video
    return `<a class="video-card hue" style="--c:${subjectLook(sid).c}" href="${esc(href(l))}" data-video-name="${esc((l.title+" "+l.topics.join(" ")).toLowerCase())}">${stampHtml(topicSymbol(t, sid))}<span><strong>${esc(l.title)}</strong><small>${l.mins ? `${l.mins} min` : "Animated lesson"}${done[l.id] ? ". Watched ✓" : ""}</small></span></a>`; };
  const up = openCourses().map(c=>pathState(c.id)?.order.find(s=>s.v)).filter(Boolean).map(s=>[LESSON_LIST.find(l=>l.id===s.v[0][0]), s]).filter(([l])=>l), lists = {};
  LESSON_LIST.filter(l=>(l.on.test("comp-maths-smc") || l.on.test("comp-maths-bmo") ? "C" : l.id.startsWith("al-") ? "A" : "G")===level).forEach(l=>{ (lists[l.group || "Lessons"] ??= []).push(l); });
  return `<div class="page-head"><h1>Videos</h1></div>
    ${up.length ? `<h2 class="shelf-name">Next in your courses</h2><div class="video-grid">${up.map(([l, s])=>`<a class="video-card next hue" style="--c:${subjectLook(s.sid).c}" href="${esc(stopVideoHref(s.sid, s, s.v[0]))}">${stampHtml(topicSymbol(s.t, s.sid))}<span><strong>${esc(s.n)}</strong><small>${esc(shortCourse(s.sid))}</small></span></a>`).join("")}</div>` : ""}
    <div class="video-tools">${segHtml("Level", "data-video-level", [["G", "GCSE"], ["A", "A-Level"], ["C", "Competitions"]], level)}<input type="search" id="videoSearch" placeholder="Find a video" aria-label="Find a video" value="${esc(state.videoSearch||"")}"></div>
    ${Object.entries(lists).map(([g, ls])=>`<section data-video-group><h2 class="shelf-name">${esc(g)}</h2><div class="video-grid">${ls.map(card).join("")}</div></section>`).join("")}
    <p class="sub" id="videoNone" hidden>No video has that in its name.</p><p class="sub">The animated lessons are for maths so far. Other subjects have worked examples in Learn.</p>`;
}

// ---------- my courses and dates ----------
function renderCourses(){
  const list = openCourses(), plan = loadPlan(), groups = [...new Set(SUBJECTS.map(s=>s.group))], sids = list.map(c=>c.id), dateSid = sids.includes(state.dateSid) ? state.dateSid : sids[0], fams = dateSid ? [...new Set((coursePath(dateSid)||[]).map(u=>u.k || u.n))] : [];
  return `<div class="learn-top"><button type="button" class="link-btn" id="coursesBack">‹ Back</button></div><div class="page-head"><h1>My courses</h1></div>
    ${list.length ? `<section class="card my-courses">${list.map(c=>`<div class="my-course hue" style="--c:${subjectLook(c.id).c}">${stampHtml(subjectLook(c.id).g)}<div class="tile-text"><strong>${esc(shortCourse(c.id))}</strong></div>${segHtml(`Year for ${shortCourse(c.id)}`, `data-year-of="${esc(c.id)}" data-year`, yearChoices(c.id), c.exam ? "" : c.year || defaultYear(c.id))}<label>${isAdm(c.id) ? "Test date" : "First exam"}<input type="date" data-exam-of="${esc(c.id)}" value="${courseExam(c.id)}" min="${isoDay(Date.now())}"></label><button type="button" class="icon-btn" data-course-remove="${esc(c.id)}" aria-label="Remove ${esc(shortCourse(c.id))}">Remove</button></div>`).join("")}<p class="sub" style="margin:12px 0 0;">Your lessons are spread out so you finish about four weeks before the first exam (one week for admissions tests). Removing a course keeps your progress.${list.some(c=>isAdm(c.id)) ? " Admissions test dates for October 2027 haven't been published yet — check esat-tmua.ac.uk and update the date if needed." : ""}</p></section>` : ""}
    ${list.length ? `<section class="card" id="datesCard"><h2>Tests and mocks</h2>${plan.dates.length ? `<ul class="date-list">${[...plan.dates].sort((a, b)=>a.d<b.d ? -1 : 1).map(d=>`<li><b>${daysTo(d.d)<0 ? "Past" : daysTo(d.d)===0 ? "Today" : plural(daysTo(d.d), "day")}</b><span>${esc(d.n)}<small>${longDate(dayFrom(d.d))}, ${esc(shortCourse(d.sid))}${d.unit ? `. ${esc(d.unit)} comes first` : ""}</small></span><button type="button" class="icon-btn" data-date-remove="${esc(d.id)}" aria-label="Remove ${esc(d.n)}">Remove</button></li>`).join("")}</ul>` : ""}
      <form id="dateForm" class="date-form"><label>Name<input type="text" id="dateName" maxlength="60" placeholder="e.g. Integration class test" value="${esc(state.dateName||"")}" required></label><label>Date<input type="date" id="dateDay" min="${isoDay(Date.now())}" value="${esc(state.dateDay||"")}" required></label><label>Course<select id="dateSid">${sids.map(id=>`<option value="${esc(id)}" ${id===dateSid ? "selected" : ""}>${esc(shortCourse(id))}</option>`).join("")}</select></label><label>What it's on<select id="dateUnit"><option value="">Everything so far</option>${fams.map(f=>`<option ${f===state.dateUnit ? "selected" : ""}>${esc(f)}</option>`).join("")}</select></label><button class="btn-primary">Add date</button></form></section>` : ""}
    <h2 class="shelf-name" id="addCourses">Add a course</h2>${["GCSE", "A-Level", "Admissions", "Competitions"].map(lv=>`<div class="add-courses">${groups.filter(g=>g.startsWith(lv)).map(g=>`<section class="hue" style="--c:${groupLook(g).c}"><h3>${esc(g)}</h3>${SUBJECTS.filter(s=>s.group===g).map(s=>`<button type="button" class="add-course${sids.includes(s.id) ? " on" : ""}" data-course-toggle="${esc(s.id)}" aria-pressed="${sids.includes(s.id)}">${esc(s.name.replace(/^(GCSE|A-Level|Admissions|Competitions) /, ""))}<b aria-hidden="true">${sids.includes(s.id) ? "✓" : "+"}</b></button>`).join("")}</section>`).join("")}</div>`).join("")}`;
}
function renderMore(){
  const friends = user ? social.invites.length+social.friends.filter(f=>f.status==="incoming").length+inboxBadge() : 0, row = (attr, icon, name, text, n)=>`<button type="button" class="more-row" ${attr}><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icon}</svg><span><strong>${name}</strong><small>${text}</small></span>${n ? `<b class="new-pill">${n}</b>` : ""}<i aria-hidden="true">›</i></button>`;
  return `<div class="page-head"><h1>More</h1></div><div class="card more-list">${row('data-more-tab="decks"', TAB_ICONS.decks, "Decks", "Your own sets of questions")}${row('data-more-tab="friends"', TAB_ICONS.friends, "Friends", "Groups, scores and things shared with you", friends)}${row('data-more-tab="shop"', TAB_ICONS.shop, "Shop", "Spend your coins on themes")}${row('data-go-courses="dates"', '<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>', "Courses and dates", "Add a course, a test or an exam date")}${row("data-go-account", '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>', "Settings", "Your account, avatar and colours")}${row('id="tourAgain"', '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.4 2.3c-.6.3-.9.8-.9 1.7M12 17h.01"/>', "Show me around", "A quick tour of the site")}</div>`;
}

// ---------- the tour ----------
const TOUR = [["home", "Today", "Your road for the day, a few short stops from each course. Finish them and you're done."], ["learn", "Learn", "Every lesson in order, for two years. Tap a stop to watch it, practise it, or skip it with a quiz."], ["select", "Practise", "Pick your own topics, print a paper, or check your stats."], ["videos", "Videos", "Every animated lesson in one place."], ["friends", "Friends", "Compare scores, join groups, and open decks people send you."], ["shop", "Shop", "Marks earn coins. Spend them on themes that change the whole site."], ["more", "More", "Decks, friends, the shop and your settings live in here."]];
function tourOfferHtml(){ if(loadPlan().tour) return ""; const old = loadAttempts().length>0; return `<div class="road-note tour-note"><span><strong>${old ? "The site has a new layout." : "New here?"}</strong> ${old ? "Your progress is all still here." : "See how it works in under a minute."}</span><button type="button" class="btn-primary" id="tourGo">Show me around</button><button type="button" class="link-btn" id="tourNo">No thanks</button></div>`; }
function startTour(){
  if(state.screen!=="home") goTab("home"); const back = document.activeElement, box = document.createElement("div"); box.className = "tour"; box.innerHTML = `<div class="tour-hole"></div><div class="tour-box" role="dialog" aria-modal="true" aria-labelledby="tourName" aria-describedby="tourText"><h2 id="tourName"></h2><p id="tourText"></p><div class="tour-foot"><span></span><button type="button" class="link-btn" data-t="end">Skip</button><button type="button" class="btn-primary" data-t="next"></button></div></div>`; document.body.append(box);
  const shown = k=>{ const b = document.querySelector(`#tabBar [data-tab="${k}"]`); return b && b.offsetWidth ? b : null; }, steps = TOUR.filter(([k])=>shown(k)), hole = box.querySelector(".tour-hole"), card = box.querySelector(".tour-box"), next = box.querySelector('[data-t="next"]'); let at = 0;
  const draw = ()=>{ const [k, name, text] = steps[at], b = shown(k); if(!b) return end(); const r = b.getBoundingClientRect(), top = r.top<innerHeight/2; hole.style.cssText = `left:${r.left-4}px;top:${r.top-4}px;width:${r.width+8}px;height:${r.height+8}px`;
    box.querySelector("h2").textContent = name; box.querySelector("p").textContent = text; box.querySelector("span").textContent = `${at+1} of ${steps.length}`; next.textContent = at===steps.length-1 ? "Done" : "Next"; const w = Math.min(330, innerWidth-24); card.style.width = w+"px"; card.style.left = Math.max(12, Math.min(innerWidth-w-12, r.left+r.width/2-w/2))+"px"; card.style.top = top ? r.bottom+16+"px" : "auto"; card.style.bottom = top ? "auto" : innerHeight-r.top+16+"px"; next.focus({ preventScroll:true }); };
  const end = ()=>{ box.remove(); removeEventListener("resize", draw); savePlan({ tour:1 }); render(); back?.isConnected && back.focus({ preventScroll:true }); };
  next.onclick = ()=>{ if(++at>=steps.length) end(); else draw(); }; box.querySelector('[data-t="end"]').onclick = end; box.onkeydown = e=>{ if(e.key==="Escape") end(); if(e.key==="Tab"){ e.preventDefault(); (document.activeElement===next ? box.querySelector('[data-t="end"]') : next).focus(); } }; addEventListener("resize", draw); draw();
}

// ---------- buttons ----------
function openCoursesPage(section){ state.coursesFrom = state.screen==="courses" ? state.coursesFrom : state.screen; state.screen = "courses"; document.title = "My courses"; render(); window.scrollTo(0,0); const el = document.getElementById(section==="dates" ? "datesCard" : "addCourses"); if(el && openCourses().length) el.scrollIntoView({ block:"start" }); }
function attachPath(){
  const on = (id, fn)=>{ const el = document.getElementById(id); if(el) el.onclick = fn; }, each = (attr, fn)=>document.querySelectorAll(`#app [${attr}]`).forEach(b=>{ b.onclick = e=>{ e.preventDefault(); e.stopPropagation(); fn(b.getAttribute(attr), b); }; }), redraw = ()=>{ render(); }, sid = currentSubject();
  if(["home", "learn"].includes(state.screen)) document.querySelectorAll(".road-map").forEach(m=>{ if(roadSizes) roadSizes.observe(m); else drawRoadMap(m); });
  each("data-go-courses", openCoursesPage);
  each("data-course", (id, b)=>{ if(id===sid && state.screen!=="home") return; switchSubjectData(id); state.stopSearch = ""; state.pathTerm = null; state.pathStop = null; state.screen = b.dataset.courseTo; document.title = (state.screen==="learn" ? "Learn · " : "Practise · ")+shortCourse(id); render(); if(b.dataset.courseTo==="learn") loadSubject(id).catch(()=>{}); });
  each("data-today-min", v=>{ savePlan({ minutes:+v }); redraw(); });
  each("data-stop", (i, b)=>openStop(b.dataset.stopSid, i, b.dataset.stopKind, b.dataset.stopFrom));
  each("data-pick-stop", (i, b)=>{ const kind = b.dataset.pickKind; if(state.screen==="learnStop") return openStop(sid, i, kind, state.pathStop.from); if(!wideLearn()) return openStop(sid, i, kind); state.pathStop = { sid, i, kind, from:"learn" }; const y = scrollY, u = findStop(sid, i).unit; if(!b.closest("[data-path-unit]")){ state.pathTerm = null; (state.pathOpen ??= {})[sid+u] = true; } render(); scrollTo(0, y); document.querySelector(`#app [data-pick-stop="${CSS.escape(i)}"][data-pick-kind="${kind}"]`)?.focus({ preventScroll:true }); });
  each("data-stop-go", (i, b)=>startStop(b.dataset.stopSid, i, b.dataset.kind, state.pathStop?.i===i ? state.pathStop.from : "learn"));
  each("data-stop-learn", (i, b)=>{ const id = b.dataset.stopSid, s = findStop(id, i), from = state.pathStop?.i===i ? state.pathStop.from : "learn"; withBank(id, ()=>{ state.learn = { topic:s.t, level:null, ex:0, stop:i, sid:id, from, name:s.n }; state.screen = "learnTopic"; render(); window.scrollTo(0,0); }); });
  each("data-stop-quiz", i=>startPathQuiz("stop", i));
  each("data-term", v=>{ state.pathTerm = { sid, t:+v }; state.pathOpen = {}; const y = scrollY; render(); scrollTo(0, y); });
  each("data-path-option", n=>{ const o = loadPlan().options, mine = o[sid] || []; savePlan({ options:{ ...o, [sid]:mine.includes(n) ? mine.filter(x=>x!==n) : [...mine, n] } }); render(); });
  each("data-esat-preset", v=>{ const o = loadPlan().options; savePlan({ options:{ ...o, [sid]:v.split(",").filter(Boolean) } }); render(); socialToast("ESAT modules updated."); });
  each("data-course-tab", tab=>{ openSubjectTab(tab); window.scrollTo(0,0); });
  each("data-more-tab", goTab);
  document.querySelectorAll("[data-path-unit]").forEach(d=>{ d.querySelector("summary").onclick = e=>{ if(e.target.closest("button")) return; e.preventDefault(); const y = scrollY; (state.pathOpen ??= {})[sid+d.dataset.pathUnit] = !d.open; render(); scrollTo(0, y); document.querySelector(`[data-path-unit="${d.dataset.pathUnit}"] summary`)?.focus({ preventScroll:true }); }; });
  on("streakRestore", ()=>{ state.backTo = "home"; state.shopTab = "streak"; state.screen = "shop"; render(); window.scrollTo(0,0); refreshWallet(); });
  on("moreStopsBtn", ()=>{ changeToday(t=>{ t.extra = (t.extra||0)+1; }); render(); });
  on("pathRetry", ()=>{ delete pathErrors[sid]; render(); }); on("keepCourse", ()=>{ addCourse(sid); render(); });
  on("placeBtn", ()=>startPathQuiz("baseline")); on("placeAgain", ()=>startPathQuiz("baseline"));
  on("scratchBtn", ()=>{ saveLearnCourse(sid, { ...learnCourseFor(sid), baseline:{ done:true, skipped:true, ts:Date.now() } }); render(); });
  on("stopBack", ()=>{ state.screen = state.pathStop?.from==="home" ? "home" : "learn"; render(); window.scrollTo(0,0); });
  // moving a stop to another day
  const moveTo = iso=>{ const i = state.screen==="learnStop" ? state.pathStop.i : document.querySelector(".stop-side [data-stop-go]")?.dataset.stopGo; if(!i || !/^\d{4}-\d\d-\d\d$/.test(iso)) return; const moved = Object.fromEntries(Object.entries(loadPlan().moved).filter(([, d])=>daysTo(d)>0)); if(daysTo(iso)>0) moved[sid+"|"+i] = iso; else delete moved[sid+"|"+i]; savePlan({ moved }); if(state.screen==="learn") state.pathStop = { sid, i, kind:"l", from:"learn" }; render(); socialToast(daysTo(iso)>0 ? `Moved to ${shortDate(dayFrom(iso))}.` : "Moved to today."); };
  on("moveStop", ()=>{ const r = document.getElementById("moveRow"); r.hidden = !r.hidden; if(!r.hidden) r.querySelector("button").focus(); }); each("data-move", moveTo);
  const md = document.getElementById("moveDate"); if(md) md.onchange = ()=>moveTo(md.value);
  // finding a lesson
  const find = document.getElementById("stopSearch"); if(find){ const run = ()=>{ const q = (state.stopSearch = find.value).trim().toLowerCase(), box = document.getElementById("stopFound"); document.getElementById("stopUnits").hidden = !!q; if(!q){ box.innerHTML = ""; return; }
    const hits = pathState(sid).stops.filter(s=>`${s.n} ${s.t} ${s.family}`.toLowerCase().includes(q)); box.innerHTML = hits.length ? `<ul class="found">${hits.slice(0, 40).map(s=>`<li><button type="button" data-found="${esc(s.i)}"><b>${esc(s.n)}</b><small>${esc(s.family)}, lesson ${s.num}${s.done ? ". Done ★" : ""}</small></button></li>`).join("")}</ul>${hits.length>40 ? `<p class="sub">${hits.length-40} more. Type a bit more to narrow it down.</p>` : ""}` : `<p class="sub">No lesson has that in its name.</p>`;
    box.querySelectorAll("[data-found]").forEach(b=>{ b.onclick = ()=>{ const i = b.dataset.found; state.stopSearch = ""; if(!wideLearn()) return openStop(sid, i); state.pathTerm = null; state.pathOpen = {}; state.pathStop = { sid, i, kind:"l", from:"learn" }; render(); window.scrollTo(0,0); }; }); }; find.oninput = run; if(find.value) run(); }
  // videos
  each("data-video-level", v=>{ state.videoLevel = v; render(); });
  each("data-walk", async id=>{ await practiseIds([id], "browse"); const q = state.current; if(state.screen==="practice" && q?.id===id){ state.video = { qid:id, id:videosFor(q)[0].id }; render(); } });
  const vs = document.getElementById("videoSearch"); if(vs){ const run = ()=>{ const q = (state.videoSearch = vs.value).trim().toLowerCase(); let any = false; document.querySelectorAll("[data-video-group]").forEach(g=>{ let n = 0; g.querySelectorAll("[data-video-name]").forEach(a=>{ a.hidden = !!q && !a.dataset.videoName.includes(q); if(!a.hidden) n++; }); g.hidden = !n; any = any || !!n; }); document.getElementById("videoNone").hidden = any; }; vs.oninput = run; run(); }
  // courses and dates
  on("coursesBack", ()=>{ const to = state.coursesFrom; state.screen = ["learn", "more", "select"].includes(to) ? to : "home"; if(state.screen==="home") document.title = SITE_NAME; if(state.screen==="learn" && !courseIsOpen(sid) && openCourses().length) switchSubjectData(openCourses()[0].id); render(); window.scrollTo(0,0); });
  const stay = fn=>{ const y = scrollY; fn(); render(); scrollTo(0, y); };
  each("data-course-toggle", (id, b)=>stay(()=>{ const add = !courseIsOpen(id); add ? addCourse(id) : removeCourse(id); if(add && openCourses().length===1) switchSubjectData(id); }) || document.querySelector(`[data-course-toggle="${id}"]`)?.focus({ preventScroll:true }));
  each("data-course-remove", id=>stay(()=>removeCourse(id)));
  each("data-year", (y, b)=>stay(()=>changeCourse(b.dataset.yearOf, { year:y, exam:undefined })));
  document.querySelectorAll("[data-exam-of]").forEach(d=>{ d.onchange = ()=>{ if(d.value && daysTo(d.value)>=0) stay(()=>changeCourse(d.dataset.examOf, { exam:d.value })); }; });
  each("data-date-remove", id=>stay(()=>savePlan({ dates:loadPlan().dates.filter(d=>d.id!==id) })));
  const form = document.getElementById("dateForm"); if(form){ const val = id=>document.getElementById(id).value, keep = ()=>{ state.dateName = val("dateName"); state.dateDay = val("dateDay"); state.dateUnit = val("dateUnit"); }; document.getElementById("dateSid").onchange = e=>{ keep(); state.dateUnit = ""; state.dateSid = e.target.value; stay(()=>{}); };
    form.onsubmit = e=>{ e.preventDefault(); const n = val("dateName").trim(), d = val("dateDay"); if(!n || !(daysTo(d)>=0)) return; savePlan({ dates:[...loadPlan().dates, { id:"d"+Date.now().toString(36), n, d, sid:val("dateSid"), ...(val("dateUnit") ? { unit:val("dateUnit") } : {}) }] }); state.dateName = state.dateDay = state.dateUnit = ""; stay(()=>{}); socialToast("Date added."); }; }
  // the tour, and the end of a stop
  on("tourGo", startTour); on("tourAgain", startTour); on("tourNo", ()=>{ savePlan({ tour:1 }); render(); });
  if(state.screen==="practice" && state.practiceOrigin==="stop" && !state.current && state.stopRun){ const run = state.stopRun; on("stopStudy", ()=>{ state.session = state.practiceOrigin = null; openStop(run.sid, run.i, "l", run.from); }); on("stopNext", ()=>{ const nx = nextStopFor(run); state.session = state.practiceOrigin = null; if(nx) openStop(nx.sid, nx.i, nx.kind, run.from); }); }
}

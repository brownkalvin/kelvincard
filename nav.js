// Back and Forward. Every page the student opens becomes a step in the browser's history, so the browser's Back button,
// a phone's back swipe and the Back buttons on the page all go to the page they were really on before.
// render() and showAuth() call navTrack(), which notices when the page has changed. Nothing else has to record anything:
// a new page only needs a line in NAV_NAMES, plus navKey() if the same screen can show different things.
const NAV_NAMES = { home:"Today", learn:"Course path", select:"Practise", videos:"Videos", more:"More", decks:"Decks", friends:"Friends", inbox:"Shared", shop:"Shop", account:"Settings", courses:"My courses", stats:"Stats", browse:"Questions", manage:"Manage", paperSetup:"Papers", paperView:"Paper", lessonSetup:"Lesson planner", roadmap:"Roadmap", admin:"Admin", adminUser:"Student", shareDeck:"Share a deck", sharedItem:"Shared item", report:"Report" };
const NAV_TEMP = ["practice", "learnQuiz", "report", "auth"];          // finished with once left from the page itself, so Back doesn't reopen them
const NAV_MEMORY = ["practice", "learnQuiz", "report", "paperView", "group", "sharedItem", "shareDeck", "admin", "adminUser"];      // can't be rebuilt after a refresh
const NAV_VIEW = ["browseTopic", "browseSearch", "browseSort", "viewDeckId", "learn", "roadLevel", "pathStop", "pathTerm", "pathOpen", "topicCat", "topicSearch", "stopSearch", "selected", "shopTab", "statsRange", "coursesFrom", "homeLevel", "videoLevel", "videoSearch", "backTo"];
const NAV_RUN = ["queue", "current", "hintIndex", "solutionShown", "lastAnswered", "reviewing", "reviewEditing", "reportOpen", "practiceOrigin", "session", "ans", "stopRun", "roadSession", "learnQuiz"];
const NAV_BACK = ["homeBtn", "backSelectBtn", "studentBackBtn", "learnBack", "levelBack", "groupBackBtn", "sharedBackBtn", "reportBackBtn", "accountBackBtn", "shareBackBtn", "stopBack", "coursesBack", "quitBtn", "lqExitBtn", "backBtn", "paperEditBtn"];
let navNow = null, navTap = 0, navGoing = false, navY = null;          // navNow: this step. navTap: counts taps, so one tap never makes two steps. navGoing: waiting for history.back()
const navMemory = new Map();                                           // step id -> what it needs that history.state can't hold

const navAuthShown = ()=>document.getElementById("authScreen").style.display==="block";
function navKey(){
  if(navAuthShown()) return ["login", "signup", "forgot"].includes(authMode) ? "auth" : null;     // choosing a username or password can't be skipped with Back
  const s = state.screen, l = state.learn || {}, p = state.pathStop || {};
  if(["home", "videos", "more", "courses", "decks", "friends", "inbox", "shop", "account", "admin", "practice", "learnQuiz", "paperView", "shareDeck", "report"].includes(s)) return s;
  return [s, ...({ learnStop:[p.sid, p.i, p.kind], group:[social.group?.id], sharedItem:[inbox.view?.item_key], adminUser:[students.view?.username] }[s]
    || [currentSubject(), ...({ learnTopic:[l.topic, l.level, l.stop], roadLevel:[state.roadLevel], browse:[state.browseTopic] }[s] || [])])].join("|");
}
function navName(){
  const s = state.screen, p = state.pathStop || {};
  if(navAuthShown()) return "Log in";
  const n = s==="learnStop" ? findStop(p.sid, p.i)?.n || "Lesson" : s==="learnTopic" ? state.learn?.name || state.learn?.topic : s==="roadLevel" ? `Level ${state.roadLevel+1}` : s==="group" ? social.group?.name : NAV_NAMES[s];
  return n && n.length>32 ? n.slice(0, 30).trim()+"…" : n || "Back";
}
function navPlace(){ return { screen:state.screen, sid:currentSubject(), title:document.title, view:Object.fromEntries(NAV_VIEW.map(k=>[k, state[k]])) }; }
// Remembers how the current page looks, to put it back the same way.
function navSave(){
  if(!navNow || navGoing) return;
  navNow.y = scrollY; navKeep(); navWrite("replaceState");
}
function navKeep(){
  if(navKey()===navNow.key){
    navNow.place = structuredClone(navPlace()); navNow.name = navName();
    navMemory.set(navNow.id, { place:navNow.place, y:navNow.y, user:user?.id, run:Object.fromEntries(NAV_RUN.map(k=>[k, state[k]])), doc:paper.doc, paperView:paper.view, group:social.group, socialTab:social.tab, item:inbox.view, itemFrom:inbox.viewFrom, student:students.view, report:reportCtx, deck:shareUI.deckId });
  }
}
function navWrite(how){
  const { id, key, name, place, prev, y } = navNow;
  try{ history[how]({ nav:{ id, key, name, place, prev, y } }, ""); }catch(e){}       // Safari refuses if this is done very often; Back still works
}
function navTrack(){
  if(navGoing) return;
  const key = navKey(); if(!key) return;
  if(navNow?.key===key){ navKeep(); if(!history.state?.nav) navWrite("replaceState"); navLabels(); navScroll(); return; }
  const old = navNow, swap = !old || old.tap===navTap || NAV_TEMP.includes(old.key);
  if(swap && old?.prev?.key===key){ navBack(true); return; }
  navNow = { id:Date.now().toString(36)+Math.random().toString(36).slice(2, 7), key, name:navName(), place:structuredClone(navPlace()), y:0, tap:navTap, prev:!old ? null : swap ? old.prev : { key:old.key, name:old.name, place:old.place } };
  navY = null; navKeep(); navWrite(swap ? "replaceState" : "pushState"); navLabels();
}
// already: the page before is on screen, so only the history has to catch up.
function navBack(already){
  if(navGoing) return;
  if(already){ navGoing = true; setTimeout(()=>{ if(navGoing){ navGoing = false; navTrack(); } }, 800); }
  history.back();
}
// The Back buttons on a page say where they go. With nothing before this page they keep their own words and their own action.
function navLabels(){
  const prev = navNow?.prev; if(!prev) return;
  NAV_BACK.forEach(id=>{ const b = document.getElementById(id); if(!b) return;
    const text = b.textContent.trim();
    if(id==="backBtn" && state.practiceOrigin==="stop" || id==="paperEditBtn" && text!=="Back" && b.dataset.navBack===undefined) return;      // these say where they go already
    b.dataset.navBack = "";
    if(["quitBtn", "lqExitBtn", "reportBackBtn"].includes(id)) return;
    b.textContent = id==="backBtn" ? `Back to ${prev.name}` : `‹ ${prev.name}`; });
}
function navScroll(){ if(navY===null) return; scrollTo({ top:navY, behavior:"instant" }); if(Math.abs(scrollY-navY)<2) navY = null; }

// Puts a remembered page back on screen. Returns false if it can't be, and shows the one before it instead.
function navShow(step){
  const kept = navMemory.get(step.id), screen = step.key==="auth" ? "auth" : step.place.screen;
  const ok = screen==="auth" ? !user : !NAV_MEMORY.includes(screen) || (!!kept && kept.user===user?.id);
  const place = ok || screen==="auth" ? kept?.place || step.place : step.prev?.place;
  Object.assign(state, { editForm:null, session:null, practiceOrigin:null, learnQuiz:null, reviewing:null, screen:"home" });
  if(!place || !ok && NAV_MEMORY.includes(place.screen)){ document.title = SITE_NAME; return false; }
  if(SUBJECTS.some(s=>s.id===place.sid)){ if(currentSubject()!==place.sid) switchSubjectData(place.sid); loadSubject(place.sid).catch(()=>{}); }
  Object.assign(state, structuredClone(place.view), { screen:place.screen }); document.title = place.title;
  if(ok && kept){
    if(["practice", "learnQuiz"].includes(place.screen)) Object.assign(state, kept.run);
    paper.doc = kept.doc; paper.view = kept.paperView; social.group = kept.group; social.tab = kept.socialTab; inbox.view = kept.item; inbox.viewFrom = kept.itemFrom; students.view = kept.student; reportCtx = kept.report; shareUI.deckId = kept.deck;
  }
  return ok;
}
function navLoad(){         // the pages that fetch something when they open
  const s = state.screen; if(!user) return;
  if(s==="friends" || s==="shareDeck") loadSocial(); else if(s==="inbox") loadInbox(); else if(s==="group") loadGroupTab(); else if(s==="shop") refreshWallet(); else if(s==="account") loadAccount(); else if(s==="admin" && isAdmin) loadAdminReports();
}
// On loading: a refresh, or Back from an animated lesson, opens the page they were on.
function navStart(){
  history.scrollRestoration = "manual";
  const step = history.state?.nav; if(!step?.place) return;
  navNow = { ...step, tap:navTap };
  if(navShow(step)) navY = step.y || 0;
}
addEventListener("popstate", e=>{
  const step = e.state?.nav;
  if(navGoing){ navGoing = false; if(step) navNow = { ...step, tap:navTap }; navTrack(); return; }
  if(!step) return;
  document.querySelector('.tour [data-t="end"]')?.click();
  const auth = navAuthShown();
  if(navNow && !auth){ if(state.screen==="select") syncSelectionFromDOM(); navNow.y = scrollY; navKeep(); }
  navNow = { ...step, tap:navTap };
  const ok = navShow(step);
  if(ok && step.key==="auth"){ showAuth("login"); return; }
  navY = ok ? navMemory.get(step.id)?.y ?? step.y ?? 0 : 0;
  if(auth && navKey()==="auth"){ hideAuth(); if(!user) setBar(barStatus==="unavailable" ? barStatus : "guest"); } else render();
  navLoad(); navScroll(); requestAnimationFrame(navScroll); setTimeout(navScroll, 200);
});
// Runs before the button's own action, while the old page is still as the student left it.
addEventListener("click", e=>{
  if(state.screen==="select" && !navAuthShown()) syncSelectionFromDOM();
  navSave(); navTap++; navY = null;
  if(navNow?.prev && e.target.closest?.("[data-nav-back]")){ e.preventDefault(); e.stopPropagation(); navBack(); }
}, true);
["submit", "change"].forEach(t=>addEventListener(t, ()=>{ navSave(); navTap++; }, true));
["wheel", "touchstart", "keydown"].forEach(t=>addEventListener(t, ()=>{ navY = null; }, { capture:true, passive:true }));
addEventListener("pagehide", navSave);
addEventListener("pageshow", e=>{ if(e.persisted) render(); });       // back from a lesson: show it as watched

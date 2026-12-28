// Puts the shop look chosen on the homepage onto the lesson pages. It only reads what the homepage saved. The maths stage keeps its own plain colours (see player.css).
(()=>{
  // <shop>
  const VERSION = "12", THEMES = [
    {"id":"classic","light":{"accent":"#007aff","ink":"#ffffff","bg":"#f2f2f7"},"dark":{"accent":"#0a84ff","ink":"#ffffff","bg":"#000000"}},
    {"id":"red","price":100,"light":{"accent":"#ff3b30","ink":"#ffffff","bg":"#faf2f2"},"dark":{"accent":"#ff453a","ink":"#ffffff","bg":"#0c0707"}},
    {"id":"orange","price":200,"light":{"accent":"#e06800","ink":"#ffffff","bg":"#faf4ee"},"dark":{"accent":"#ff9f0a","ink":"#1c1200","bg":"#0c0905"}},
    {"id":"yellow","price":300,"light":{"accent":"#b38300","ink":"#ffffff","bg":"#faf7ea"},"dark":{"accent":"#ffd60a","ink":"#1f1800","bg":"#0c0b05"}},
    {"id":"green","price":400,"light":{"accent":"#248a3d","ink":"#ffffff","bg":"#f1f8f3"},"dark":{"accent":"#30d158","ink":"#00210a","bg":"#060c08"}},
    {"id":"blue","price":500,"light":{"accent":"#0066d6","ink":"#ffffff","bg":"#f0f5fc"},"dark":{"accent":"#409cff","ink":"#001833","bg":"#06090f"}},
    {"id":"indigo","price":600,"light":{"accent":"#5856d6","ink":"#ffffff","bg":"#f3f3fc"},"dark":{"accent":"#5e5ce6","ink":"#ffffff","bg":"#080810"}},
    {"id":"violet","price":700,"light":{"accent":"#af52de","ink":"#ffffff","bg":"#f8f2fc"},"dark":{"accent":"#bf5af2","ink":"#ffffff","bg":"#0b070e"}},
    {"id":"rainbow","price":800,"style":1},
    {"id":"blocks","price":1500,"style":1},
    {"id":"nether","price":1500,"style":1,"base":"blocks"},
    {"id":"end","price":1500,"style":1,"base":"blocks"},
    {"id":"arcade","price":1500,"style":1},
    {"id":"balloons","style":1,"base":"scenic","first":1},
    {"id":"summit","style":1,"base":"scenic","first":1},
    {"id":"winter","style":1,"base":"scenic","first":1},
    {"id":"boba","price":1500,"style":1,"base":"scenic"},
    {"id":"falls","style":1,"base":"scenic","first":1},
    {"id":"beach","style":1,"base":"scenic","first":1},
    {"id":"city","style":1,"base":"scenic","first":1},
    {"id":"bunnies","style":1,"base":"scenic"},
    {"id":"spires","style":1,"base":"scenic"},
    {"id":"chess","price":1500,"style":1,"base":"scenic"},
    {"id":"claude","price":1500,"style":1,"base":"scenic"}
  ];
  // </shop>
  const read = (k, d)=>{ try{ return JSON.parse(localStorage.getItem(k)) ?? d; }catch(e){ return d; } }, plain = k=>{ try{ return localStorage.getItem(k); }catch(e){ return null; } };
  const root = document.documentElement, mode = plain("alevel_maths_theme_v1"), night = matchMedia("(prefers-color-scheme: dark)");
  if(mode==="dark" || mode==="light") root.dataset.theme = mode;
  const active = (read("alevel_maths_shop_v1", {}) || {}).active || {}, wallet = read("alevel_maths_wallet_v1", {}) || {}, find = id=>THEMES.find(t=>t.id===id);
  const owns = t=>!t.price || wallet.is_admin || (wallet.owned||[]).includes(t.id), chosen = find(active.t ? active.id : plain("alevel_maths_first_look_v1"));
  const t = chosen && owns(chosen) && (active.t || chosen.first) ? chosen : THEMES[0];
  const dark = ()=>root.toggleAttribute("data-dark", root.dataset.theme ? root.dataset.theme==="dark" : night.matches); dark(); night.addEventListener("change", dark);
  const link = href=>{ const l = document.createElement("link"); l.rel = "stylesheet"; l.href = href; document.head.appendChild(l); };
  if(t.style){
    root.dataset.style = t.base || t.id; root.dataset.world = t.id;
    ["pixel", t.base, t.id].filter(Boolean).forEach(id=>link(`../styles/${id}.css?v=${VERSION}`));
    link(`https://fonts.googleapis.com/css2?${t.id==="arcade" ? "family=Chakra+Petch:wght@500;600;700&family=Press+Start+2P" : "family=Jersey+10"}&display=swap`);
  }else if(t.id!=="classic"){
    const vars = v=>`--accent:${v.accent};--accent-ink:${v.ink};--bg:${v.bg};`, s = document.createElement("style");
    s.textContent = `:root{${vars(t.light)}} @media (prefers-color-scheme:dark){ :root:not([data-theme="light"]){${vars(t.dark)}} } :root[data-theme="dark"]{${vars(t.dark)}}`; document.head.appendChild(s);
  }
})();

// Keep strokes as vectors so they survive a redraw and appear in printed papers.
//
// Pens: a stylus side button or eraser end (S Pen, Surface Pen, Wacom) rubs out while it is held.
// Safari does not tell web pages about Apple Pencil double-tap or squeeze, so on iPad the
// eraser is the button in the toolbar. Once a pen has been used, fingers scroll the page
// instead of drawing, unless "Finger draws" is switched on.
// Toolbar buttons are pictures without words. Each one still needs an aria-label and a title that say what it does.
const toolIcon = (() => {
  const shapes = {
    draw:'<path d="M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19z"/><path d="M14.5 6.5l3 3"/>',
    done:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    pen:'<path d="M3 16.500c2.500-9 6-11 7-8.500s-3.500 8-1 8.500 4-6 6-5.500-.5 4.500 1.500 5 3-1.500 4.500-3"/>',
    eraser:'<path d="M8.500 19.500L3.800 14.800a1.500 1.500 0 0 1 0-2.100l8.400-8.400a1.500 1.500 0 0 1 2.100 0l5 5a1.500 1.500 0 0 1 0 2.100L11.200 19.500z"/><path d="M8.500 8.500l6.700 6.700M8 19.500h12"/>',
    undo:'<path d="M8 5L4 9l4 4"/><path d="M4 9h10a5.500 5.500 0 0 1 0 11H9"/>',
    clear:'<path d="M4 7h16M9.500 7V4.500h5V7M6.500 7l1 13h9l1-13M10.500 11v5.500M13.500 11v5.500"/>',
    finger:'<path d="M9 12.500V5a1.700 1.700 0 0 1 3.400 0v6l5 1.200a2 2 0 0 1 1.500 2.300l-.9 4.500a2 2 0 0 1-2 1.500h-4.300a2.500 2.500 0 0 1-2-1L5.500 14.800a1.600 1.600 0 0 1 2.400-2z"/>',
    speak:'<rect x="9" y="3" width="6" height="11.500" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"/>',
    stop:'<rect x="6.500" y="6.500" width="11" height="11" rx="1.500" fill="currentColor"/>',
    listen:'<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z"/><path d="M15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a7.800 7.800 0 0 1 0 11"/>',
    slow:'<path d="M4.500 17.500a8.500 8.500 0 1 1 15 0"/><path d="M12 14L7.500 10.500"/>',
    keys:'<rect x="2.500" y="6" width="19" height="12.500" rx="2"/><path d="M6.500 10h.01M10.200 10h.01M13.800 10h.01M17.500 10h.01M7.500 14.500h9"/>',
    hide:'<path d="M6 9.500l6 6 6-6"/>',
    add:'<path d="M12 5v14M5 12h14"/>',
    copy:'<rect x="8.500" y="8.500" width="11.500" height="11.500" rx="2"/><path d="M15.500 8.500V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7.500a2 2 0 0 0 2 2h2.500"/>'
  };
  return name => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${shapes[name]}</svg>`;
})();

const questionInk = (() => {
  const app = document.getElementById("app");
  const namespace = "http://www.w3.org/2000/svg";
  const COLORS = ["blue", "black", "red", "green", "purple", "orange"];
  const COLOR_KEY = "ink_color_v1";
  const ERASER_RADIUS = 11;                    // CSS pixels
  const drawings = new Map();                  // key -> {strokes, history}; strokes arrays are never changed in place
  let activeKey = null;
  let inProgress = null;
  let tool = "pen";
  let color = COLORS[0];
  let penSeen = false;
  let fingerDraws = false;
  let lastPointerType = "";
  try { const saved = localStorage.getItem(COLOR_KEY); if (COLORS.includes(saved)) color = saved; } catch (e) {}

  function drawingFor(key) {
    if (!drawings.has(key)) drawings.set(key, {strokes:[], history:[]});
    return drawings.get(key);
  }

  function commit(drawing, strokes) {
    drawing.history.push(drawing.strokes);
    if (drawing.history.length > 100) drawing.history.shift();
    drawing.strokes = strokes;
  }

  function pathData(points) {
    return `M${points[0][0]} ${points[0][1]}` + (points.length === 1 ? "l.01 0" : points.slice(1).map(p => `L${p[0]} ${p[1]}`).join(""));
  }

  function pathElement(stroke) {
    const path = document.createElementNS(namespace, "path");
    path.setAttribute("d", stroke.path || pathData(stroke.points));
    path.setAttribute("class", `ink-${stroke.color}`);
    return path;
  }

  function renderStrokes(group) {
    const strokes = drawings.get(group.dataset.inkGroup)?.strokes || [];
    for (const layer of group.querySelectorAll("[data-ink-layer]")) {
      layer.replaceChildren(...strokes.filter(stroke => stroke.area === layer.dataset.inkLayer).map(pathElement));
    }
  }

  function renderToolbar(group) {
    const key = group.dataset.inkGroup;
    const drawing = drawings.get(key);
    const active = key === activeKey;
    group.classList.toggle("ink-active", active);
    group.classList.toggle("ink-erasing", active && tool === "eraser");
    const toggle = group.querySelector("[data-ink-toggle]");
    toggle.setAttribute("aria-pressed", String(active));
    toggle.innerHTML = toolIcon(active ? "done" : "draw");
    toggle.title = active ? "Done drawing" : "Draw";
    toggle.setAttribute("aria-label", toggle.title);
    group.querySelectorAll("[data-ink-active]").forEach(el => { el.hidden = !active; });
    group.querySelectorAll("[data-ink-tool]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.inkTool === tool)));
    group.querySelectorAll("[data-ink-color]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.inkColor === color)));
    group.querySelector("[data-ink-undo]").disabled = !drawing?.history.length;
    group.querySelector("[data-ink-clear]").disabled = !drawing?.strokes.length;
    const finger = group.querySelector("[data-ink-finger]");
    finger.hidden = !active || !penSeen;
    finger.setAttribute("aria-pressed", String(fingerDraws));
    const working = group.querySelector("[data-ink-working]");
    if (working) working.hidden = !active && !drawing?.strokes.some(stroke => stroke.area === "working");
  }

  function renderGroup(group) {
    renderToolbar(group);
    renderStrokes(group);
  }

  function updatePenMode() {
    document.documentElement.classList.toggle("ink-pen-only", penSeen && !fingerDraws);
  }

  function restore(root) {
    if (inProgress && !inProgress.layer.isConnected) inProgress = null;
    root.querySelectorAll("[data-ink-group]").forEach(renderGroup);
  }

  app.addEventListener("click", event => {
    const button = event.target.closest(".ink-bar button");
    if (!button || inProgress) return;
    const group = button.closest("[data-ink-group]");
    const key = group.dataset.inkGroup;
    const drawing = drawings.get(key);
    const data = button.dataset;
    if ("inkToggle" in data) {
      const previous = app.querySelector(".ink-active");
      activeKey = activeKey === key ? null : key;
      tool = "pen";
      if (previous && previous !== group) renderGroup(previous);
    } else if (data.inkTool) {
      tool = data.inkTool;
    } else if (data.inkColor) {
      color = data.inkColor;
      tool = "pen";
      try { localStorage.setItem(COLOR_KEY, color); } catch (e) {}
    } else if ("inkFinger" in data) {
      fingerDraws = !fingerDraws;
      updatePenMode();
    } else if ("inkClear" in data && drawing?.strokes.length) {
      commit(drawing, []);
    } else if ("inkUndo" in data && drawing?.history.length) {
      drawing.strokes = drawing.history.pop();
    }
    renderGroup(group);
  });

  function point(event, rect) {
    const scale = (value, start, length) => Math.round(1000 * Math.max(0, Math.min(1, (value - start) / length)));
    return [scale(event.clientX, rect.left, rect.width), scale(event.clientY, rect.top, rect.height)];
  }

  function samplesOf(event) {
    const samples = event.getCoalescedEvents?.() || [];
    return samples.length ? samples : [event];
  }

  // Shortest distance between two line segments, each [x1, y1, x2, y2].
  function pointToSegment(px, py, [x1, y1, x2, y2]) {
    const dx = x2 - x1, dy = y2 - y1, length = dx * dx + dy * dy;
    const t = length ? Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / length)) : 0;
    return Math.hypot(px - x1 - t * dx, py - y1 - t * dy);
  }
  function segmentsCross(a, b) {
    const side = ([x1, y1, x2, y2], x, y) => Math.sign((x2 - x1) * (y - y1) - (y2 - y1) * (x - x1));
    return side(a, b[0], b[1]) * side(a, b[2], b[3]) < 0 && side(b, a[0], a[1]) * side(b, a[2], a[3]) < 0;
  }
  function segmentDistance(a, b) {
    if (segmentsCross(a, b)) return 0;
    return Math.min(pointToSegment(a[0], a[1], b), pointToSegment(a[2], a[3], b), pointToSegment(b[0], b[1], a), pointToSegment(b[2], b[3], a));
  }

  // Removes every stroke in the layer that the eraser passed over between two points.
  function eraseAlong(from, to, rect) {
    const {drawing, area, group} = inProgress;
    const sx = rect.width / 1000, sy = rect.height / 1000;
    const swipe = [from[0] * sx, from[1] * sy, to[0] * sx, to[1] * sy];
    const kept = drawing.strokes.filter(stroke => {
      if (stroke.area !== area) return true;
      const p = stroke.points;
      for (let i = 0; i < p.length; i++) {
        const q = p[Math.min(i + 1, p.length - 1)];
        if (segmentDistance([p[i][0] * sx, p[i][1] * sy, q[0] * sx, q[1] * sy], swipe) <= ERASER_RADIUS) return false;
      }
      return true;
    });
    if (kept.length === drawing.strokes.length) return;
    if (inProgress.erased) drawing.strokes = kept;      // one swipe is one undo step
    else { commit(drawing, kept); inProgress.erased = true; }
    renderStrokes(group);
  }

  app.addEventListener("pointerdown", event => {
    lastPointerType = event.pointerType;
    const layer = event.target.closest(".ink-active [data-ink-layer]");
    if (!layer || !event.isPrimary) return;
    const pen = event.pointerType === "pen";
    if (pen && !penSeen) { penSeen = true; updatePenMode(); renderToolbar(layer.closest("[data-ink-group]")); }
    if (event.pointerType === "touch" && penSeen && !fingerDraws) return;     // a resting palm or a scrolling finger
    if (matchesPointer(event)) finish();                                      // its lift was never reported
    if (inProgress) {
      if (!pen || inProgress.pointerType !== "touch") return;
      abandon();                                                              // the palm landed before the pen
    }
    const penEraser = pen && (event.button > 0 || (event.buttons & ~1) !== 0);
    if (event.button !== 0 && !penEraser) return;
    const rect = layer.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    event.preventDefault();
    layer.setPointerCapture(event.pointerId);
    const start = point(event, rect);
    const group = layer.closest("[data-ink-group]");
    inProgress = {layer, group, area:layer.dataset.inkLayer, pointerId:event.pointerId, pointerType:event.pointerType, last:start};
    if (tool === "eraser" || penEraser) {
      Object.assign(inProgress, {erasing:true, drawing:drawingFor(group.dataset.inkGroup), erased:false});
      group.classList.add("ink-erasing");
      eraseAlong(start, start, rect);
    } else {
      const points = [start];
      const stroke = {area:inProgress.area, color, points, path:pathData(points)};
      Object.assign(inProgress, {stroke, element:pathElement(stroke)});
      layer.append(inProgress.element);
    }
  });

  function extend(event) {
    const rect = inProgress.layer.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    for (const sample of samplesOf(event)) {
      const next = point(sample, rect), last = inProgress.last;
      if (next[0] === last[0] && next[1] === last[1]) continue;
      if (inProgress.erasing) eraseAlong(last, next, rect);
      else {
        inProgress.stroke.points.push(next);
        inProgress.stroke.path += `L${next[0]} ${next[1]}`;
      }
      inProgress.last = next;
    }
    if (!inProgress.erasing) inProgress.element.setAttribute("d", inProgress.stroke.path);
  }

  function matchesPointer(event) {
    return inProgress?.pointerId === event.pointerId;
  }

  // Move and up are heard on the window, so a stroke carries on even if the browser drops the
  // layer's pointer capture part-way through (Chrome sometimes does this just after pointerdown).
  window.addEventListener("pointermove", event => {
    if (!matchesPointer(event)) return;
    if (event.buttons) extend(event);
    else finish();                                    // lifted somewhere we could not see, such as outside the window
  });

  window.addEventListener("pointerup", event => {
    if (!matchesPointer(event)) return;
    extend(event);
    finish();
  });

  function finish() {
    const {group, stroke} = inProgress;
    inProgress = null;
    if (stroke) {
      const drawing = drawingFor(group.dataset.inkGroup);
      commit(drawing, [...drawing.strokes, stroke]);
    }
    renderGroup(group);
  }

  function abandon() {
    const {group, element} = inProgress;
    inProgress = null;
    element?.remove();
    renderToolbar(group);
  }
  window.addEventListener("pointercancel", event => { if (matchesPointer(event)) abandon(); });

  // In pen-only mode the layer lets fingers scroll, so stop the pen itself from scrolling the page.
  app.addEventListener("touchstart", event => {
    const stylus = lastPointerType === "pen" || [...event.changedTouches].some(touch => touch.touchType === "stylus");
    if (stylus && event.cancelable && event.target.closest(".ink-active [data-ink-layer]")) event.preventDefault();
  }, {passive:false});
  // A pen's side button would otherwise open the right-click menu.
  app.addEventListener("contextmenu", event => {
    if (event.target.closest(".ink-active [data-ink-layer]")) event.preventDefault();
  });

  return {restore, colors:COLORS};
})();

// Keep strokes as vectors so they survive a redraw and appear in printed papers.
const questionInk = (() => {
  const app = document.getElementById("app");
  const namespace = "http://www.w3.org/2000/svg";
  const drawings = new Map();
  let activeKey = null;
  let inProgress = null;

  function pathElement(pathData) {
    const path = document.createElementNS(namespace, "path");
    path.setAttribute("d", pathData);
    return path;
  }

  function renderGroup(group) {
    const key = group.dataset.inkGroup;
    const drawing = drawings.get(key);
    const active = key === activeKey;
    const hasStrokes = !!drawing?.strokes.length;
    group.classList.toggle("ink-active", active);
    group.querySelector("[data-ink-toggle]").setAttribute("aria-pressed", String(active));
    const undo = group.querySelector("[data-ink-undo]");
    const clear = group.querySelector("[data-ink-clear]");
    undo.hidden = clear.hidden = !active;
    undo.disabled = !hasStrokes && !drawing?.cleared;
    clear.disabled = !hasStrokes;
    const working = group.querySelector("[data-ink-working]");
    if (working) working.hidden = !active && !drawing?.strokes.some(stroke => stroke.area === "working");
    for (const layer of group.querySelectorAll("[data-ink-layer]")) {
      const paths = drawing?.strokes.filter(stroke => stroke.area === layer.dataset.inkLayer) || [];
      layer.replaceChildren(...paths.map(stroke => pathElement(stroke.path)));
    }
  }

  function restore(root) {
    if (inProgress && !inProgress.layer.isConnected) inProgress = null;
    root.querySelectorAll("[data-ink-group]").forEach(renderGroup);
  }

  app.addEventListener("click", event => {
    const button = event.target.closest("[data-ink-toggle], [data-ink-undo], [data-ink-clear]");
    if (!button || inProgress) return;
    const group = button.closest("[data-ink-group]");
    const key = group.dataset.inkGroup;
    const drawing = drawings.get(key);
    if (button.hasAttribute("data-ink-toggle")) {
      const previous = app.querySelector(".ink-active");
      activeKey = activeKey === key ? null : key;
      if (previous && previous !== group) renderGroup(previous);
    } else if (button.hasAttribute("data-ink-clear") && drawing?.strokes.length) {
      drawing.cleared = drawing.strokes;
      drawing.strokes = [];
    } else if (button.hasAttribute("data-ink-undo") && drawing) {
      if (drawing.strokes.length) drawing.strokes.pop();
      else if (drawing.cleared) {
        drawing.strokes = drawing.cleared;
        drawing.cleared = null;
      }
    }
    renderGroup(group);
  });

  function point(event, rect) {
    const scale = (value, start, length) => Math.round(1000 * Math.max(0, Math.min(1, (value - start) / length)));
    return [scale(event.clientX, rect.left, rect.width), scale(event.clientY, rect.top, rect.height)];
  }

  app.addEventListener("pointerdown", event => {
    const layer = event.target.closest(".ink-active [data-ink-layer]");
    if (!layer || inProgress || !event.isPrimary || event.button !== 0) return;
    const rect = layer.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    event.preventDefault();
    layer.setPointerCapture(event.pointerId);
    const [x, y] = point(event, rect);
    const path = `M${x} ${y}l.01 0`;
    const element = pathElement(path);
    layer.append(element);
    inProgress = {layer, element, pointerId:event.pointerId, path, x, y};
  });

  function extend(event) {
    const stroke = inProgress;
    const rect = stroke.layer.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const samples = event.getCoalescedEvents?.() || [];
    for (const sample of samples.length ? samples : [event]) {
      const [x, y] = point(sample, rect);
      if (x === stroke.x && y === stroke.y) continue;
      stroke.path += `L${x} ${y}`;
      stroke.x = x;
      stroke.y = y;
    }
    stroke.element.setAttribute("d", stroke.path);
  }

  function matchesPointer(event) {
    return inProgress?.pointerId === event.pointerId;
  }

  window.addEventListener("pointermove", event => {
    if (matchesPointer(event)) extend(event);
  });

  window.addEventListener("pointerup", event => {
    if (!matchesPointer(event)) return;
    extend(event);
    const {layer, path} = inProgress;
    inProgress = null;
    const group = layer.closest("[data-ink-group]");
    const key = group.dataset.inkGroup;
    if (!drawings.has(key)) drawings.set(key, {strokes:[], cleared:null});
    drawings.get(key).strokes.push({area:layer.dataset.inkLayer, path});
    renderGroup(group);
  });

  function cancel(event) {
    if (!matchesPointer(event)) return;
    inProgress.element.remove();
    inProgress = null;
  }
  window.addEventListener("pointercancel", cancel);
  app.addEventListener("lostpointercapture", event => {
    if (event.target === inProgress?.layer) cancel(event);
  });

  return {restore};
})();

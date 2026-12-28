// Drives a real headless Chrome over its debugging port, with nothing installed.
import { spawn } from "node:child_process"; import fs from "node:fs"; import path from "node:path"; import { pathToFileURL } from "node:url";
const CHROME = process.env.CHROME || "C:/Program Files/Google/Chrome/Application/chrome.exe";
export const sleep = ms=>new Promise(r=>setTimeout(r, ms));
export async function launch({ port, profile, downloads }){
  fs.mkdirSync(profile, { recursive:true });
  const proc = spawn(CHROME, ["--headless=new", `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, "--no-first-run", "--no-default-browser-check", "--disable-background-networking", "--disable-component-update", "--disable-sync", "--host-resolver-rules=MAP *.supabase.co ~NOTFOUND, MAP pagead2.googlesyndication.com ~NOTFOUND", "about:blank"], { stdio:"ignore" });
  let version; for(let i = 0; i<100; i++){ try{ version = await (await fetch(`http://127.0.0.1:${port}/json/version`)).json(); break; }catch(e){ await sleep(100); } }
  if(!version) throw new Error("Chrome didn't start");
  const ws = new WebSocket(version.webSocketDebuggerUrl); await new Promise(r=>{ ws.onopen = r; });
  let id = 0; const waits = new Map(), hears = new Set();
  ws.onmessage = m=>{ const d = JSON.parse(m.data); if(d.id){ const w = waits.get(d.id); waits.delete(d.id); d.error ? w.no(new Error(d.error.message)) : w.ok(d.result); } else hears.forEach(h=>h(d)); };
  const send = (method, params = {}, sessionId)=>new Promise((ok, no)=>{ waits.set(++id, { ok, no }); ws.send(JSON.stringify({ id, method, params, sessionId })); });
  if(downloads){ fs.mkdirSync(downloads, { recursive:true }); await send("Browser.setDownloadBehavior", { behavior:"allow", downloadPath:path.resolve(downloads) }); }
  return {
    async page(){
      const { targetId } = await send("Target.createTarget", { url:"about:blank" }), { sessionId } = await send("Target.attachToTarget", { targetId, flatten:true });
      const s = (m, p)=>send(m, p, sessionId), log = { remote:[], requests:0, errors:[], dialogs:[] }; let onLoad = ()=>{};
      hears.add(d=>{ if(d.sessionId!==sessionId) return; const p = d.params;
        if(d.method==="Network.requestWillBeSent"){ log.requests++; if(!/^(file|data|blob|about):/.test(p.request.url)) log.remote.push(p.request.url); }
        if(d.method==="Network.loadingFailed" && !p.canceled) log.errors.push("load failed: "+p.errorText+" "+(p.blockedReason||""));
        if(d.method==="Runtime.exceptionThrown") log.errors.push(p.exceptionDetails.exception?.description || p.exceptionDetails.text);
        if(d.method==="Runtime.consoleAPICalled" && /error|warning/.test(p.type)) log.errors.push("console: "+p.args.map(a=>a.value||a.description).join(" "));
        if(d.method==="Log.entryAdded" && /error|warning/.test(p.entry.level)) log.errors.push("log: "+p.entry.text+" "+(p.entry.url||""));
        if(d.method==="Page.javascriptDialogOpening"){ log.dialogs.push(p.message); s("Page.handleJavaScriptDialog", { accept:true }); }
        if(d.method==="Page.loadEventFired") onLoad(); });
      for(const m of ["Page.enable","Runtime.enable","Network.enable","Log.enable","DOM.enable"]) await s(m);
      const page = { s, log, hear(f){ hears.add(d=>{ if(d.sessionId===sessionId) f(d); }); },
        async size(width, height, touch = false, dark = false){ await s("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor:1, mobile:touch }); await s("Emulation.setTouchEmulationEnabled", { enabled:touch, maxTouchPoints:touch ? 5 : 1 });
          await s("Emulation.setEmulatedMedia", { features:[{ name:"prefers-color-scheme", value:dark ? "dark" : "light" }] }); },
        async go(file){ const done = new Promise(r=>{ onLoad = r; }); await s("Page.navigate", { url:/^\w+:\/\//.test(file) ? file : pathToFileURL(file).href }); await done; await sleep(250); },
        async js(code){ const r = await s("Runtime.evaluate", { expression:code, awaitPromise:true, returnByValue:true, userGesture:true }); if(r.exceptionDetails) throw new Error((r.exceptionDetails.exception?.description || r.exceptionDetails.text)+"\n  in: "+code.slice(0, 200)); return r.result.value; },
        async until(code, ms = 15000){ const end = Date.now()+ms; for(;;){ if(await page.js(code)) return true; if(Date.now()>end) throw new Error("Timed out: "+code); await sleep(100); } },
        async click(sel){ await page.js(`(()=>{ const e = document.querySelector(${JSON.stringify(sel)}); if(!e) throw new Error("Nothing matches: "+${JSON.stringify(sel)}); e.scrollIntoView({block:"center"}); e.click(); })()`); await sleep(80); },
        async math(){ await page.js("mathQueue.then(()=>0)"); await sleep(150); },
        async shot(file){ const r = await s("Page.captureScreenshot", { format:"png" }); fs.writeFileSync(file, Buffer.from(r.data, "base64")); },
        async setFile(sel, file){ const { root } = await s("DOM.getDocument"), { nodeId } = await s("DOM.querySelector", { nodeId:root.nodeId, selector:sel }); await s("DOM.setFileInputFiles", { nodeId, files:[path.resolve(file)] }); } };
      return page;
    },
    async close(){ try{ await Promise.race([send("Browser.close"), sleep(3000)]); }catch(e){} await sleep(300); try{ proc.kill(); }catch(e){} }
  };
}

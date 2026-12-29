"""Puts the mechanics diagrams into questions/*.json. Safe to run again: it replaces only its own diagrams.
Run: python _audit/diagrams/apply.py   (sheet.py makes pages for checking them by eye)"""
import json, re, glob, os
import specs
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "questions"); left = set(specs.S); total = 0
plain = {i for i in specs.S if "lr-accel" in i or "n031" in i}
strip = lambda o: [{k: v for k, v in q.items() if not (k == "diagram" and 'data-kit="mechanics"' in v.get("svg", ""))} for t in (o["topics"] if isinstance(o, dict) else o) for q in t.get("questions", [])]
for f in sorted(glob.glob(os.path.join(root, "*.json"))):
    raw = open(f, encoding="utf-8", newline="").read(); s = re.sub(r'\n[ \t]*"diagram": \{"svg": "<svg [^\n]*data-kit=\\"mechanics\\"[^\n]*', "", raw); k = 0
    own = {q["id"] for t in (lambda o: o["topics"] if isinstance(o, dict) else o)(json.loads(s)) for q in t.get("questions", []) if q.get("diagram")}      # drawn by someone else: leave alone
    for i, (svg, alt) in specs.S.items():
        if i in own: continue
        p = s.find(f'"id": "{i}"')
        if p < 0: continue
        m = re.compile(r'\n([ \t]*)"hints":').search(s, p); nxt = s.find('"id": "', p+6)
        assert m and (nxt < 0 or m.start() < nxt), i; assert '"diagram"' not in s[p:m.start()], i
        d = {"svg": svg, "alt": alt}
        if i not in plain: d["caption"] = "Not to scale"
        s = s[:m.start()+1]+m[1]+'"diagram": '+json.dumps(d, ensure_ascii=False)+","+("\r\n" if "\r\n" in raw else "\n")+s[m.start()+1:]; left.discard(i); k += 1
    if not k: continue
    a, b = json.loads(raw), json.loads(s); assert strip(a) == strip(b), f
    if s != raw:
        assert open(f, encoding="utf-8", newline="").read() == raw, "changed while running: "+f
        open(f, "w", encoding="utf-8", newline="").write(s)
    print(os.path.basename(f), k); total += k
print("total", total, "not found", sorted(left))

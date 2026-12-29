"""Contact sheets of the diagrams beside their questions, to check by eye. python sheet.py <folder>"""
import specs, json, glob, sys, os, html, re
Q = {}
for f in glob.glob(os.path.join(os.path.dirname(__file__), "../../questions/*.json")):
    d = json.load(open(f, encoding="utf-8"))
    for t in (d["topics"] if isinstance(d, dict) else d):
        for q in t.get("questions", []): Q[q["id"]] = q
missing = [i for i in specs.S if i not in Q]; print("missing", missing); print("already have one", [i for i in specs.S if i in Q and Q[i].get("diagram") and "data-kit" not in Q[i]["diagram"].get("svg", "")])
seen = {}
for i, (s, a) in specs.S.items(): seen.setdefault(s, i)
ids = [i for i in seen.values() if i in Q]; print(len(ids), "different pictures")
for k in range(0, len(ids), 20):
    c = "".join(f'<div><b>{i}</b><p>{html.escape(Q[i]["prompt"][:330])}</p>{specs.S[i][0]}</div>' for i in ids[k:k+20])
    open(f"{sys.argv[1]}/s{k//20:02}.html", "w", encoding="utf-8").write(f'<meta charset=utf-8><style>body{{margin:8px;background:#281c3a;color:#fff6ea;font:11px sans-serif;display:grid;grid-template-columns:repeat(5,300px);gap:10px}}div{{border:1px solid #665;padding:6px}}p{{margin:3px 0 8px;color:#cbb}}</style>{c}')

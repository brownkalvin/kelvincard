"""Line drawings for mechanics questions. Each function returns a finished SVG string.
They show only the set-up the question states: no working, no answers. Text like _A_ is set in italics."""
import re
from math import sin, cos, tan, radians, atan2, degrees, hypot, pi

n = lambda v: f"{round(v, 1):g}"
def esc(s): return s.replace("&", "&amp;").replace("<", "&lt;")

class D:
    def __init__(s, w=360): s.w, s.e, s.box = w, [], [1e9, 1e9, -1e9, -1e9]
    def _b(s, *pts):
        for x, y in pts: s.box = [min(s.box[0], x), min(s.box[1], y), max(s.box[2], x), max(s.box[3], y)]
    def line(s, x1, y1, x2, y2, w=None, dash=False, o=None):
        s._b((x1, y1), (x2, y2))
        s.e.append(f'<line x1="{n(x1)}" y1="{n(y1)}" x2="{n(x2)}" y2="{n(y2)}"' + (f' stroke-width="{w}"' if w else "") + (' stroke-dasharray="5 4"' if dash else "") + (f' stroke-opacity="{o}"' if o else "") + "/>"); return s
    def poly(s, pts, fill=False, closed=True, w=None, dash=False):
        s._b(*pts); p = " ".join(f"{n(x)},{n(y)}" for x, y in pts)
        s.e.append(f'<{"polygon" if closed else "polyline"} points="{p}"' + (' fill="currentColor"' if fill else "") + (' stroke="none"' if fill and closed else "") + (f' stroke-width="{w}"' if w else "") + (' stroke-dasharray="5 4"' if dash else "") + "/>"); return s
    def rect(s, x, y, w, h): return s.poly([(x, y), (x+w, y), (x+w, y+h), (x, y+h)])
    def circ(s, x, y, r, fill=False, dash=False, w=None):
        s._b((x-r, y-r), (x+r, y+r)); s.e.append(f'<circle cx="{n(x)}" cy="{n(y)}" r="{n(r)}"' + (' fill="currentColor"' if fill else "") + (' stroke-dasharray="5 4"' if dash else "") + (f' stroke-width="{w}"' if w else "") + "/>"); return s
    def path(s, d, pts, dash=False, w=None): s._b(*pts); s.e.append(f'<path d="{d}"' + (' stroke-dasharray="5 4"' if dash else "") + (f' stroke-width="{w}"' if w else "") + "/>"); return s
    def text(s, x, y, t, a="middle", size=14):
        if not t.strip(): return s
        wid = len(re.sub("_", "", t))*size*.54; x0 = x-(wid/2 if a == "middle" else wid if a == "end" else 0); s._b((x0, y-size*.8), (x0+wid, y+size*.25))
        t = re.sub(r"_(.+?)_", r'<tspan font-style="italic">\1</tspan>', esc(t))
        s.e.append(f'<text x="{n(x)}" y="{n(y)}" font-size="{size}" fill="currentColor" stroke="none" text-anchor="{a}">{t}</text>'); return s
    def head(s, x, y, ang, k=9):
        a = radians(ang); f = lambda d, l: (x-l*cos(a+d), y+l*sin(a+d)); return s.poly([(x, y), f(.42, k), f(-.42, k)], fill=True)
    def arrow(s, x1, y1, x2, y2, t=None, at=None, a="middle"):
        ang = degrees(atan2(y1-y2, x2-x1)); r = radians(ang); s.line(x1, y1, x2-5*cos(r), y2+5*sin(r)); s.head(x2, y2, ang)
        if t: s.text(*(at or ((x1+x2)/2, min(y1, y2)-8)), t, a)
        return s
    def dim(s, x1, y1, x2, y2, t, off=(0, 0), a="middle"):          # a length, with an arrow at each end
        ang = degrees(atan2(y1-y2, x2-x1)); s.line(x1, y1, x2, y2, w=1); s.head(x2, y2, ang, 7); s.head(x1, y1, ang+180, 7)
        return s.text((x1+x2)/2+off[0], (y1+y2)/2+off[1], t, a, 13)
    def hatch(s, x1, y1, x2, y2, side=1):                            # a fixed surface: line with strokes on one side
        s.line(x1, y1, x2, y2); L = hypot(x2-x1, y2-y1); ux, uy = (x2-x1)/L, (y2-y1)/L; k = 6
        while k < L: x, y = x1+ux*k, y1+uy*k; s.line(x, y, x-(ux*6)-uy*7*side, y-(uy*6)+ux*7*side, w=1, o=.6); k += 12
        return s
    def arc(s, cx, cy, r, a0, a1, t=None, tr=None, w=1.5):           # angles anticlockwise from the right, in degrees
        p = lambda a, q=r: (cx+q*cos(radians(a)), cy-q*sin(radians(a))); (xa, ya), (xb, yb) = p(a0), p(a1)
        s.path(f"M{n(xa)},{n(ya)} A{n(r)},{n(r)} 0 {1 if abs(a1-a0) > 180 else 0} {0 if a1 > a0 else 1} {n(xb)},{n(yb)}", [(xa, ya), (xb, yb)], w=w)
        if t: x, y = p((a0+a1)/2, tr or r+15); s.text(x, y+5, t)
        return s
    def spring(s, x1, y1, x2, y2, coils=8, w=7):
        L = hypot(x2-x1, y2-y1); ux, uy = (x2-x1)/L, (y2-y1)/L; e = min(10, L*.12); pts = [(x1, y1), (x1+ux*e, y1+uy*e)]; step = (L-2*e)/(2*coils)
        for k in range(2*coils): d = e+step*(k+.5); q = w if k % 2 else -w; pts.append((x1+ux*d-uy*q, y1+uy*d+ux*q))
        return s.poly(pts+[(x2-ux*e, y2-uy*e), (x2, y2)], closed=False, w=1.5)
    def person(s, x, y, k=1):                                        # standing, feet at x, y
        s.circ(x, y-36*k, 5*k); s.line(x, y-31*k, x, y-13*k); s.line(x-8*k, y-24*k, x+8*k, y-24*k); s.line(x, y-13*k, x-6*k, y); return s.line(x, y-13*k, x+6*k, y)
    def svg(s, pad=8):
        x0, y0, x1, y1 = s.box; x0 -= pad; y0 -= pad; w, h = x1+pad-x0, y1+pad-y0
        return (f'<svg viewBox="{n(x0)} {n(y0)} {n(w)} {n(h)}" xmlns="http://www.w3.org/2000/svg" data-kit="mechanics" font-family="sans-serif" font-size="14" fill="none" stroke="currentColor" stroke-width="2" style="width:100%;max-width:{round(w*1.2)}px">' + "".join(s.e) + "</svg>")

def beam(L, sup=(), ropes=(), loads=(), boxes=(), people=(), dims=(), ends=("", ""), note="", hinge=None, up=(), marks=(), table=None):
    """Level beam. Positions are distances from the left. dims: (from, to, words[, row])."""
    d = D(); X = lambda v: 40+290*v/L; y = 100; d.rect(X(0), y, X(L)-X(0), 9)
    on = lambda v: any(p[0] == v for p in list(boxes)+list(people))
    if ends[0]: d.text(X(0)-(22 if on(0) else 12), y+(10 if table is None else -4), f"_{ends[0]}_")
    if ends[1]: d.text(X(L)+(22 if on(L) else 12), y+10, f"_{ends[1]}_")
    low = y+9
    for v, t in sup:
        d.poly([(X(v), y+9), (X(v)-10, y+27), (X(v)+10, y+27)]); low = max(low, y+27)
        if t: d.text(X(v), y+43, t); low = y+45
    for v, t in ropes:
        d.line(X(v), y, X(v), y-52, w=1.5); d.hatch(X(v)-16, y-52, X(v)+16, y-52, -1)
        if t: d.text(X(v)+(9 if v < L*.8 else -9), y-24, t, "start" if v < L*.8 else "end")
    for v, t in loads:
        d.arrow(X(v), y+9, X(v), y+47); d.text(X(v), y+62, t); low = y+64
    for v, t in up: d.arrow(X(v), y, X(v), y-42); d.text(X(v), y-49, t)
    for v, t in boxes: d.rect(X(v)-13, y-22, 26, 22); d.text(X(v), y-29, t)
    for v, t in people: d.person(X(v), y); d.text(X(v), y-48, t)
    for v, t in marks: d.line(X(v), y-4, X(v), y+13, w=1.5); d.text(X(v), y-10, t)
    if hinge: d.hatch(X(0), y-32, X(0), y+38, 1); d.circ(X(0), y+4.5, 4, fill=True)
    if table is not None: d.hatch(X(0)-22, y+9, X(table), y+9, 1); d.line(X(table), y+9, X(table), y+50); low = y+66
    if note: d.text(X(L/2), y-72 if ropes or up or people or boxes else y-34, note)
    for k, m in enumerate(dims):
        r = low+18+26*(m[3] if len(m) > 3 else k)
        for v in m[:2]: d.line(X(v), r-7, X(v), r+5, w=1, o=.6)
        wide = X(m[1])-X(m[0]) > len(m[2])*8+18
        d.dim(X(m[0]), r, X(m[1]), r, m[2], (0, -5) if wide else (0, 16))
    return d.svg()

def ladder(ang, tag="", length="", person=None, dist="", foot="", ends=("", ""), mass="", wall="smooth wall", ground="rough ground", at=.62):
    d = D(); a = radians(ang); R = 200; gx, gy, wx = 80, 230, 80+R*cos(a); ty = gy-R*sin(a)
    d.hatch(gx-45, gy, wx, gy, 1); d.hatch(wx, gy, wx, ty-28, 1); d.line(gx, gy, wx, ty, w=4)
    if tag: d.arc(gx, gy, 32, 0, ang, tag, 50)
    if ends[0]: d.text(gx-(10 if not person else 26), gy-8, f"_{ends[0]}_"); d.text(wx-12, ty-6, f"_{ends[1]}_")
    P = lambda f, q: (gx+R*f*cos(a)-q*sin(a), gy-R*f*sin(a)-q*cos(a))
    if length and person: mass = f"{mass}, {length}"
    elif length: d.dim(*P(.06 if ends[0] else 0, 24), *P(1, 24), length, (-8, -6), "end")
    if person: x, y = P(at, 0); d.person(x-5, y-3, .9); d.text(x-20, y-22, person, "end")
    if dist: d.dim(*P(0, 13), *P(at-.05, 13), dist, (-8, -4), "end")
    if foot: d.dim(gx, gy+22, wx, gy+22, foot, (0, 17))
    d.text(wx+14, gy-70, wall, "start", 12); d.text(gx-42, gy+24 if not foot else gy+58, ground, "start", 12)
    if mass: d.text(wx+14, gy-94, mass, "start", 12)
    return d.svg()

def hinged(L, H, t="", ends="ABC", above=True, dims=(), cable="", ang="", at=1.0, vdim="", mass="", load=""):
    """Rod hinged to a wall on the left, held level by a cable from a point on it to the wall."""
    d = D(); s = 230/L; x0, y0 = 60, 170; xb = x0+230; xc = x0+230*at; yc = y0-H*s*(1 if above else -1); d.hatch(x0, min(yc, y0)-28, x0, max(yc, y0)+34, 1)
    d.line(x0, y0, xb, y0, w=5); d.line(x0, yc, xc, y0, w=1.5 if above else 3); d.circ(x0, y0, 4, fill=True)
    d.text(x0-24, y0+5, f"_{ends[0]}_"); d.text(xb+14, y0+5, f"_{ends[1]}_"); d.text(x0-24, yc+5, f"_{ends[2]}_")
    if len(ends) > 3: d.text(xc, y0-10, f"_{ends[3]}_")
    if cable: d.text((x0+xc)/2+10, (y0+yc)/2-10*(1 if above else -2.4), cable, "start")
    if ang: q = degrees(atan2(H, L*at)); d.arc(xb, y0, 46, 180-q, 180, ang, 66)
    if vdim: d.dim(x0-42, y0, x0-42, yc, vdim, (-6, 4), "end")
    base = y0 if above else max(y0, yc)
    if load: d.arrow(xb, y0+3, xb, y0+48); d.text(xb-8, y0+44, load, "end"); base += 36
    for k, (a, b, w) in enumerate(dims): d.dim(x0+a*s, base+24+28*k, x0+b*s, base+24+28*k, w, (0, 16))
    if mass: d.text(x0+150, y0-9 if not above else y0+18, mass, size=13)
    return d.svg()

def slope(ang, tag, body="", push=None, move=None, kind="block", length="", height="", note="", at=.5, rough=""):
    """push / move: (direction, words). Directions: up, down, right (level, into the slope)."""
    a = radians(ang); W = min(285, 165/tan(a)); d = D(); x0, y0 = 30, 210; H = W*tan(a); d.poly([(x0, y0), (x0+W, y0), (x0+W, y0-H)])
    R = W/cos(a); P = lambda l, q: (x0+l*cos(a)-q*sin(a), y0-l*sin(a)-q*cos(a)); c = R*at; B = lambda pts: [P(c+u, v) for u, v in pts]
    r = 52 if ang > 22 else 72 if ang > 15 else 92
    if tag: d.arc(x0, y0, r, 0, ang); d.text(x0+(r+9)*cos(a*.5), y0-(r+9)*sin(a*.5)+5+(2 if ang < 22 else 0), tag, "start", 14 if ang > 15 else 13)
    hw = 22
    if kind == "block": d.poly(B([(-20, 0), (20, 0), (20, 27), (-20, 27)])); top = 27
    elif kind == "car":
        d.poly(B([(-30, 6), (30, 6), (30, 16), (17, 19), (10, 29), (-15, 29), (-22, 18), (-30, 17)])); hw = 31; top = 29
        for u in (-17, 17): d.circ(*P(c+u, 6), 6)
    elif kind == "tall": d.poly(B([(-17, 0), (17, 0), (17, 62), (-17, 62)])); top = 62
    elif kind == "cone": d.poly(B([(-13, 0), (13, 0), (0, 78)])); top = 72
    elif kind == "trolley": d.poly(B([(-24, 8), (24, 8), (24, 22), (-24, 22)])); [d.circ(*P(c+u, 5), 4.5) for u in (-14, 14)]; hw = 25; top = 22
    else: d.circ(*P(c, 6), 6, fill=True); hw = 8; top = 12
    if body: x, y = P(c, top+13); d.text(x-4, y-2, body, "end" if ang > 9 else "middle")
    if push:
        k, t = push
        if k == "right": x, y = P(c-hw, 13 if kind == "block" else 6); d.arrow(x-52, y, x-3, y); d.text(x-58, y+5, t, "end")
        else: q = 1 if k == "up" else -1; h = 14 if kind != "bead" else 6; x, y = P(c+q*(hw+44), h); d.arrow(*P(c+q*hw, h), x, y); d.text(x+(-6 if q > 0 else 0), y-(10 if q > 0 else 12), t, "end")
    if move: q = 1 if move[0] == "up" else -1; l = c+q*(hw+14); d.arrow(*P(l, 44 if push else 20), *P(l+q*46, 44 if push else 20)); x, y = P(l+q*46, 58 if push else 32); d.text(x, y-2, move[1], "end")
    if length: d.text(*P(R*.64, -24), length, "start")
    if height: d.dim(x0+W+16, y0, x0+W+16, y0-H, height, (7, 5), "start")
    if note: d.text(x0+W/2, y0+20, note, size=12)
    return d.svg()

def slope_pulley(ang, tag, m1, m2, n1="", n2=""):
    a = radians(ang); d = D(); W, x0, y0 = 220, 30, 200; H = W*tan(a); d.poly([(x0, y0), (x0+W, y0), (x0+W, y0-H)]); R = W/cos(a)
    P = lambda l, q: (x0+l*cos(a)-q*sin(a), y0-l*sin(a)-q*cos(a)); c = R*.45; d.poly([P(c-18, 0), P(c+18, 0), P(c+18, 26), P(c-18, 26)])
    px, py = P(R+13, 2); d.circ(px, py, 12); d.line(x0+W, y0-H, px, py); d.line(*P(c+18, 14), *P(R+13, 14), w=1.5); d.line(px+12, py, px+12, py+70, w=1.5); d.rect(px-2, py+70, 28, 26)
    x, y = P(c, 38); d.text(x, y, m1, "end"); d.text(px+32, py+88, m2, "start"); d.arc(x0, y0, 48, 0, ang, tag, 66); return d.svg()

def table_pulley(m1, m2, top="", kind="block", lab=False):
    d = D(); d.hatch(20, 100, 225, 100, 1); d.line(225, 100, 225, 190); px, py = 238, 92; d.line(225, 100, px, py); d.circ(px, py, 12)
    if kind == "block": d.rect(70, 66, 46, 34); d.text(93, 57, m1); r = 116
    else: d.rect(62, 74, 62, 18); d.circ(76, 96, 4.5); d.circ(110, 96, 4.5); d.text(93, 64, m1); r = 124
    d.line(r, 80, px, 80, w=1.5); d.line(px+12, py, px+12, 158, w=1.5); d.rect(px-3, 158, 30, 28); d.text(px+34, 177, m2, "start")
    if top: d.text(110, 128, top, size=12)
    if lab: d.text(180, 71, "string", size=12); d.text(px+18, 84, "pulley", "start", 12); d.text(110, 128, "bench", size=12)
    return d.svg()

def atwood(m1, m2, floor=None):
    d = D(); px, py, r = 150, 50, 24; d.hatch(110, 12, 190, 12, -1); d.line(px, 12, px, py); d.circ(px, py, r); d.circ(px, py, 2, fill=True)
    y1, y2 = (190, 120) if floor else (130, 130); d.line(px-r, py, px-r, y1, w=1.5); d.line(px+r, py, px+r, y2, w=1.5); d.rect(px-r-15, y1, 30, 28); d.rect(px+r-15, y2, 30, 28)
    d.text(px-r-22, y1+19, m1, "end"); d.text(px+r+22, y2+19, m2, "start")
    if floor: d.hatch(50, 218, 270, 218, 1); d.dim(px+r+2, 218, px+r+2, 148, floor, (8, 10), "start")
    return d.svg()

def throw(ang, speed, tag="", path=True, start="", rng="", post=None, end=None, ground=True, thing=""):
    """post: (how far along 0-1, height in px, words, distance words). end: landing height in px and words."""
    d = D(); a = radians(ang); h0 = 48 if start else 0; ex = end[0] if end else 0; top = 4*105/max(tan(a), .2); W = min(270, top); x0, g = 45, 230; y0 = g-h0-4; x1 = x0+W; y1 = g-ex-4
    m = (x0+x1)/2; cy = y0-tan(a)*(m-x0)
    d.hatch(x0-25, g, x1+30, g, 1)
    if start: d.rect(x0-12, g-h0, 24, h0)
    if start.strip(): d.dim(x0-24, g, x0-24, g-h0, start, (-6, 5), "end")
    if path: d.path(f"M{n(x0)},{n(y0)} Q{n(m)},{n(cy)} {n(x1)},{n(y1)}", [(x0, y0), (x1, y1), (m, (y0+2*cy+y1)/4)], dash=True, w=1.5)
    d.circ(x0, y0, 4, fill=True); k = 66; d.arrow(x0, y0, x0+k*cos(a), y0-k*sin(a)); d.text(x0+k*cos(a)-(6 if ang > 25 else -2), y0-k*sin(a)-9, speed, "end" if ang > 60 else "middle")
    d.line(x0, y0, x0+70, y0, w=1, dash=True)
    if tag: d.arc(x0, y0, 34, 0, ang); d.text(x0+40*cos(a/2), y0-40*sin(a/2)+5, tag, "start")
    if post:
        f, h, w, w2 = post; px = x0+W*f; d.line(px, g, px, g-h, w=4)
        if w: d.text(px+8, min(g-h/2+5, g-8), w, "start")
        if w2: d.dim(x0, g+20, px, g+20, w2, (0, 16))
    if end and ex: d.rect(x1-10, g-ex, 45, ex); d.dim(x1+46, g, x1+46, g-ex, end[1], (7, 5), "start")
    if rng: d.dim(x0, g+20, x1, g+20, rng, (0, 16))
    return d.svg()

def cliff(speed, height, rng="", base="sea", who=""):
    d = D(); x0, y0, g = 110, 50, 210; x1 = 290; d.poly([(30, y0), (x0, y0), (x0, g), (30, g)], closed=False); d.line(x0, g, 320, g); [d.line(30+10*k, y0, 23+10*k, y0+7, w=1, o=.6) for k in range(1, 9)]
    d.circ(x0, y0-5, 4, fill=True); d.arrow(x0+4, y0-5, x0+62, y0-5, speed); d.path(f"M{x0},{y0-5} Q{(x0+x1)/2},{y0-5} {x1},{g}", [(x1, g)], dash=True, w=1.5)
    if height: d.dim(x0-18, y0, x0-18, g, height, (-7, 5), "end")
    if base: d.text(250, g+(18 if not rng else 44), base, size=12)
    if rng: d.dim(x0, g+16, x1, g+16, rng, (-20, 16))
    return d.svg()

def collide(bodies, wall=False, kind="sphere", note=""):
    """bodies: (name, mass, speed words, direction -1/0/1)."""
    d = D(); k = len(bodies); gap = 105 if k > 2 else 150; g = 120; X = lambda i: 60+gap*i; end = X(k-1)+(85 if wall else 50); d.hatch(15, g, end, g, 1)
    for i, (nm, m, v, q) in enumerate(bodies):
        x = X(i)
        if kind == "sphere": d.circ(x, g-19, 19); d.text(x, g-14, nm)
        else:
            d.rect(x-30, g-34, 60, 25); d.circ(x-17, g-5, 4.5); d.circ(x+17, g-5, 4.5); d.text(x, g-16, nm, size=13)
        d.text(x, g+24, m)
        if q: d.arrow(x-24*q, g-52, x+24*q, g-52, v)
        else: d.text(x, g-46, v)
    if wall: d.hatch(end, g, end, g-80, -1); d.text(end+14, g-60, "wall", "start", 12)
    return d.svg()

def flat(body, forces, kind="block", surface="", ang=None, note=""):
    """forces: (side 'l'/'r'/'u'/'d', words) or ('angle', degrees, words, angle words)."""
    d = D(); g = 150; x = 150; d.hatch(20, g, 300, g, 1); hw = 28
    if kind == "block": d.rect(x-28, g-36, 56, 36); mid = g-18
    elif kind == "car":
        hw = 38; d.poly([(x-38, g-8), (x+38, g-8), (x+38, g-21), (x+22, g-25), (x+12, g-39), (x-18, g-39), (x-27, g-24), (x-38, g-22)]); d.circ(x-21, g-8, 7.5); d.circ(x+21, g-8, 7.5); mid = g-18
    elif kind == "boat": hw = 40; d.poly([(x-40, g-24), (x+44, g-24), (x+26, g), (x-32, g)]); d.rect(x-18, g-38, 26, 14); mid = g-12
    seen = {"l": 0, "r": 0}
    for f in forces:
        if f[0] == "angle":
            _, q, t, tag = f; r = radians(q); sx, sy = x+hw, mid; ex, ey = sx+82*cos(r), sy-82*sin(r); d.arrow(sx, sy, ex, ey); d.text(ex+4, ey-7 if q > 0 else ey+18, t); d.line(sx, sy, sx+78, sy, w=1, dash=True); d.arc(sx, sy, 38, 0, q); d.text(sx+44*cos(r/2), sy-44*sin(r/2)+5, tag, "start")
        else:
            q = 1 if f[0] == "r" else -1; y = mid-12*(seen[f[0]]) if seen[f[0]] else mid; k = seen[f[0]]; y = mid+(-10 if k else 10) if len([z for z in forces if z[0] == f[0]]) > 1 else mid; seen[f[0]] += 1
            d.arrow(x+q*hw, y, x+q*(hw+48), y); d.text(x+q*(hw+54), y+5, f[1], "start" if q > 0 else "end")
    d.text(x, g-(47 if kind != "boat" else 46), body)
    if surface: d.text(x, g+24, surface, size=12)
    return d.svg()

def tow(m1, m2, drive, r1, r2, link):
    d = D(); g = 130; d.hatch(5, g, 355, g, 1); d.rect(58, g-34, 70, 26); d.circ(93, g-8, 8); x = 235; d.poly([(x-40, g-8), (x+40, g-8), (x+40, g-22), (x+23, g-26), (x+12, g-42), (x-20, g-42), (x-29, g-25), (x-40, g-23)]); d.circ(x-22, g-8, 8); d.circ(x+22, g-8, 8)
    d.line(128, g-14, x-40, g-14); d.text(161, g-21, link, size=12); d.arrow(x+40, g-15, x+84, g-15); d.text(x+72, g-25, drive); d.text(93, g-42, m2); d.text(x-2, g-50, m1)
    d.arrow(58, g-20, 20, g-20); d.text(34, g-30, r2); d.arrow(x-34, g-32, x-72, g-32); d.text(x-58, g-40, r1); d.text(93, g+24, "trailer", size=12); d.text(x, g+24, "car", size=12); return d.svg()

def cone(ang, tag, length="", radius="", mass="", top="_O_", period="", disc=None):
    a = radians(ang); L = 150; d = D(); ox, oy = 160, 40; r = L*sin(a); px, py = ox+r, oy+L*cos(a); cx = ox
    if disc: k = 45; d.line(ox-k, oy, ox+k, oy, w=4); d.line(ox, oy-22, ox, oy, w=3); d.text(ox-k, oy-9, disc, "end"); cx = ox; px += k; ox += k; d.line(ox, oy, ox, oy+80, w=1, dash=True); r += k
    else: d.hatch(ox-22, oy, ox+22, oy, -1); d.line(ox, oy, ox, py, w=1, dash=True)
    d.line(ox, oy, px, py); d.circ(px, py, 6, fill=True); b = max(12, r*.2); d.path(f"M{n(cx-r)},{n(py)} A{n(r)},{n(b)} 0 1 0 {n(cx+r)},{n(py)} A{n(r)},{n(b)} 0 1 0 {n(cx-r)},{n(py)}", [(cx-r, py-b), (cx+r, py+b)], dash=True, w=1.2)
    k = 30 if ang > 50 else 44
    if tag: d.arc(ox, oy, k, -90, -90+ang); q = radians(-90+ang/2); d.text(ox+(k+16)*cos(q), oy-(k+16)*sin(q)+4, tag, size=14 if ang < 50 else 12)
    if top and not disc: d.text(ox+30, oy+2, top, "start")
    if length: d.text((ox+px)/2+12, (oy+py)/2, length, "start")
    if radius: d.dim(cx, py, px-7, py, radius, (0, b+17))
    if mass: d.text(px+13, py+5, mass, "start")
    return d.svg()

def vcircle(length, mass="", speed="", top="_O_", low="", ang=None):
    d = D(); ox, oy, r = 160, 130, 95; d.circ(ox, oy, r, dash=True, w=1.2); d.circ(ox, oy, 3, fill=True); d.line(ox, oy, ox, oy+r); d.circ(ox, oy+r, 7, fill=True); d.text(ox-12, oy+2, top, "end"); d.text(ox-9, oy+r/2+5, length, "end")
    if speed: d.arrow(ox+8, oy+r, ox+62, oy+r); d.text(ox+68, oy+r+5, speed, "start")
    if mass: d.text(ox, oy+r+24, mass)
    if low: d.text(ox-15, oy+r+18, low)
    return d.svg()

def sphere(tag="", speed="", bead="", name="_a_"):
    d = D(); ox, oy, r = 150, 150, 90; d.circ(ox, oy, r); d.circ(ox, oy, 2.5, fill=True); d.text(ox-10, oy+16, "_O_"); d.circ(ox, oy-r-6, 6, fill=True); d.line(ox, oy, ox, oy-r, w=1, dash=True); d.dim(ox, oy, ox-r*cos(.5), oy+r*sin(.5), name, (6, 17))
    if speed: d.arrow(ox+8, oy-r-6, ox+60, oy-r-6, speed)
    if bead: d.text(ox-14, oy-r-10, bead, "end")
    a = radians(48); px, py = ox+(r+6)*cos(a), oy-(r+6)*sin(a); d.circ(px, py, 6, w=1.5); d.line(ox, oy, px, py, w=1, dash=True); d.arc(ox, oy, 34, 48, 90, "θ", 48); return d.svg()

def bank(ang, tag, radius="", surface=""):
    a = radians(ang); d = D(); W = 230; x0, y0 = 90, 200; H = W*tan(a); d.poly([(x0, y0), (x0+W, y0), (x0+W, y0-H)]); P = lambda l, q: (x0+l*cos(a)-q*sin(a), y0-l*sin(a)-q*cos(a)); c = W/cos(a)*.55
    d.poly([P(c+u, v) for u, v in [(-24, 7), (24, 7), (24, 20), (16, 22), (12, 38), (-12, 38), (-16, 22), (-24, 20)]]); [d.poly([P(c+u-4, 0), P(c+u+4, 0), P(c+u+4, 9), P(c+u-4, 9)], fill=True) for u in (-17, 17)]
    d.arc(x0, y0, 58, 0, ang); d.text(x0+66, y0-66*tan(a/2)+4, tag, "start"); d.line(30, y0+8, 30, y0-H-45, w=1, dash=True); x, y = P(c, 18); top = y0-H-28; d.dim(30, top, x, top, radius, (0, -6)); d.line(x, top, x, y-26, w=1, dash=True, o=.6); d.text(30, y0+24, "centre of bend", size=12); return d.svg()

def hang(labels, mass, spring=True, top="ceiling", extra=()):
    """One hanging spring or string. labels: words beside it. extra: ('drop'|'down', words)."""
    d = D(); x = 130; d.hatch(x-45, 25, x+45, 25, -1); y = 135; d.spring(x, 25, x, y) if spring else d.line(x, 25, x, y); d.rect(x-17, y, 34, 28); d.text(x+26, y+19, mass, "start"); d.text(x+52, 27, top, "start", 13)
    for k, t in enumerate(labels): d.text(x+18, 70+18*k, t, "start", 13)
    return d.svg()

def lamina(pts, names=(), s=26, dims=(), cut=(), axes=False, curve=None, marks=(), thin=False):
    """Points in the question's own units. dims: (x1, y1, x2, y2, words, offset x, offset y) in the same units, offsets in px."""
    d = D(); Y = max(p[1] for p in list(pts)+list(cut)); T = lambda x, y: (60+x*s, 30+(Y-y)*s)
    if axes: m = max(p[0] for p in list(pts)+list(cut)); d.arrow(*T(0, 0), T(m, 0)[0]+34, T(0, 0)[1]); d.text(T(m, 0)[0]+36, T(0, 0)[1]+18, "_x_"); d.arrow(*T(0, 0), T(0, 0)[0], T(0, Y)[1]-30); d.text(T(0, 0)[0]-13, T(0, Y)[1]-20, "_y_"); d.text(T(0, 0)[0]-11, T(0, 0)[1]+16, "_O_")
    P = [T(*p) for p in pts]; s_ = " ".join(f"{n(x)},{n(y)}" for x, y in P); d._b(*P); d.e.append(f'<polygon points="{s_}" fill="{"none" if thin else "currentColor"}" fill-opacity="0.12"/>')
    if cut: d.poly([T(*p) for p in cut], dash=True, w=1.2)
    for x, y, t, ox, oy in names: a, b = T(x, y); d.text(a+ox, b+oy, t)
    for x1, y1, x2, y2, t, ox, oy in dims:
        a, b = T(x1, y1); c, e = T(x2, y2)
        if y1 == y2: d.dim(a, b+oy, c, e+oy, t, (0, 16 if oy > 0 else -6))
        else: d.dim(a+ox, b, c+ox, e, t, (7 if ox > 0 else -7, 5), "start" if ox > 0 else "end")
    for x, y, t in marks: a, b = T(x, y); d.circ(a, b, 5, fill=True)
    return d.svg()

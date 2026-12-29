"""Which picture goes with which question. Values come from the question's own words."""
from kit import *
from math import *
S = {}
def add(ids, svg, alt):
    for i in ids.split():
        assert i not in S, i; S[i] = (svg, alt)
boards = lambda k: " ".join(f"{b}-n26-{k}" for b in ("math-aqa", "math-ocra", "math-ocrb", "edx-m"))
both = lambda *k: " ".join(f"{i} {i}-f" for i in k)

# ---- beams ----
add("phys-edx-mechanics-004", beam(11, sup=[(6, "pivot")], ropes=[(0, "vertical rod")], dims=[(0, 6, "6.0 m"), (0, 11, "11.0 m")], note="uniform beam, 3.0 × 10⁴ kg"), "A level 11.0 m beam on a pivot 6.0 m from its left end. A vertical rod is attached at the left end.")
def bus():
    d = D(); x0, s, g = 40, 27, 150; d.rect(x0, 70, 11*s, 62); [d.circ(x0+s*v, 138, 12) for v in (2, 9)]; [d.rect(x0+18+46*k, 80, 32, 20) for k in range(6)]
    for v, t in ((1.5, "gold 30 000 N"), (10, "robbers 9000 N")): d.arrow(x0+s*v, 44, x0+s*v, 114); d.text(x0+s*v+(14 if v < 5 else 0), 36, t)
    d.text(x0-6, 104, "back", "end", 12); d.text(x0+11*s+6, 104, "front", "start", 12); d.dim(x0, 172, x0+1.5*s, 172, "1.5 m", (0, 16)); d.dim(x0+10*s, 172, x0+11*s, 172, "1.0 m", (0, 16)); d.dim(x0, 206, x0+11*s, 206, "11.0 m", (0, 16)); return d.svg()
add("phys-edx-mechanics-015", bus(), "An 11.0 m bus seen from the side. The gold's weight of 30 000 N acts 1.5 m from the back and the robbers' weight of 9000 N acts 1.0 m from the front.")
add("phys-edx-mechanics-031", beam(.30, sup=[(.18, "pivot")], loads=[(0, "pan, 260 g"), (.22, "counterweight")], dims=[(0, .18, "0.18 m"), (.18, .22, "0.04 m")]), "A lever on a pivot. A 260 g pan hangs 0.18 m to the left of the pivot and a counterweight hangs 0.04 m to the right.")
add("phys-aqa-mechanicsand-001", beam(3.6, sup=[(.9, "pivot")], loads=[(.1, "450 kg"), (3.3, "180 N + rope")], dims=[(.1, .9, "0.80 m", 0), (.9, 3.3, "2.4 m", 0)]), "A beam on a pivot. A 450 kg counterweight acts 0.80 m to the left. The projectile's weight of 180 N and the rope's pull both act 2.4 m to the right.")
def gate():
    d = D(); d.hatch(50, 40, 50, 150, 1); d.line(50, 110, 310, 110, w=5); d.circ(50, 110, 4, fill=True); a = radians(15); d.arrow(250, 110, 250-125*cos(a), 110-125*sin(a)); d.text(250-125*cos(a)+4, 110-125*sin(a)-10, "45 N"); d.arc(250, 110, 62, 165, 180); d.text(170, 105, "15°"); d.dim(50, 134, 250, 134, "1.1 m", (0, 17)); d.text(60, 32, "hinge", "middle", 12); d.text(290, 98, "gate", size=12); return d.svg()
add("phys-aqa-mechanicsand-006", gate(), "A gate hinged at its left end. A cable attached 1.1 m from the hinge pulls with 45 N at 15° to the gate.")
add("phys-aqa-mechanicsand-024", beam(1, hinge=True, up=[(1, "force")], note="uniform trapdoor, 30 N"), "A level trapdoor hinged at its left end, held up by a vertical force at its right end.")
add("phys-ocra-forcesinacti-012", beam(4, sup=[(0, ""), (4, "")], boxes=[(1, "600 N")], dims=[(0, 1, "1.0 m"), (0, 4, "4.0 m")], note="uniform beam, 200 N"), "A 4.0 m beam on a support at each end, with a 600 N load 1.0 m from the left end.")
add("math-aqa-units-04", beam(1, sup=[(.15, ""), (.85, "")], note="12 kg"), "A level beam of mass 12 kg resting on two supports.")
add("math-aqa-mom-01", beam(6, sup=[(1, "_C_"), (4.5, "_D_")], boxes=[(6, "15 kg")], ends="AB", dims=[(0, 1, "1 m", 0), (4.5, 6, "1.5 m", 0), (0, 6, "6 m", 1)], note="uniform beam, 20 kg"), "A level 6 m beam AB on supports at C, 1 m from A, and D, 1.5 m from B. A 15 kg load is at B.")
add("math-aqa-mom-02", beam(4, sup=[(0, ""), (3, "_C_")], boxes=[(4, "6 kg")], ends="AB", dims=[(0, 3, "3 m"), (0, 4, "4 m")], note="non-uniform rod, 10 kg"), "A level 4 m rod AB on supports at A and at C, 3 m from A. A 6 kg mass is at B.")
add("math-aqa-mom-05", beam(5, ropes=[(0, ""), (3.6, "")], people=[(1.6, "30 kg")], ends="PQ", dims=[(0, 3.6, "3.6 m"), (0, 5, "5 m")], marks=[(3.6, "")], note="uniform plank, 18 kg").replace("</svg>", '<text x="262" y="92" font-size="14" fill="currentColor" stroke="none" font-style="italic">R</text></svg>'), "A level 5 m plank PQ hung from vertical ropes at P and at R, 3.6 m from P. A 30 kg child stands on the plank.")
add(boards(57), beam(6, sup=[(0, ""), (5, "_C_")], people=[(2.1, "70 kg")], ends="AB", dims=[(0, 2.1, "_x_ m"), (0, 5, "5 m"), (0, 6, "6 m")], note="uniform plank, 30 kg"), "A level 6 m plank AB on supports at A and at C, 5 m from A. A 70 kg painter stands x metres from A.")
add("math-ocra-mom-01", beam(8, sup=[(0, ""), (6, "_C_")], boxes=[(8, "90 N")], ends="AB", dims=[(0, 6, "6 m"), (0, 8, "8 m")], note="uniform rod, 150 N"), "A level 8 m rod AB on supports at A and at C, 6 m from A. A 90 N load is at B.")
add("math-ocra-mom-02", beam(5, ropes=[(0, "wire"), (5, "wire")], boxes=[(1, "100 N")], ends="AB", dims=[(0, 1, "1 m"), (0, 5, "5 m")], note="non-uniform beam, 200 N"), "A level 5 m beam AB hung from vertical wires at A and B, with a 100 N weight 1 m from A.")
add("math-ocra-mom-05", beam(6, sup=[(1.5, "_C_"), (4.5, "_D_")], boxes=[(0, "_M_ kg")], ends="AB", dims=[(0, 1.5, "1.5 m", 0), (4.5, 6, "1.5 m", 0), (0, 6, "6 m", 1)], note="uniform plank, 24 kg"), "A level 6 m plank AB on supports at C, 1.5 m from A, and D, 1.5 m from B. A box of mass M kg is at A.")
add("math-ocra-mom-06", beam(2, table=1.4, loads=[(2, "_F_")], ends="AB", marks=[(1.4, "_C_")], dims=[(1.4, 2, "0.6 m", 0), (0, 2, "2 m", 1)], note="uniform rod, 6 kg"), "A 2 m rod AB lying on a table with 0.6 m sticking out past the edge at C. A downward force F acts at B.")
add("math-ocrb-mom-01", beam(4, sup=[(.5, "_C_"), (3.5, "_D_")], boxes=[(4, "8 kg")], ends="AB", dims=[(0, .5, "0.5 m"), (0, 3.5, "3.5 m"), (0, 4, "4 m")], note="uniform beam, 12 kg"), "A level 4 m beam AB on supports at C, 0.5 m from A, and D, 3.5 m from A. An 8 kg mass is at B.")
add("math-ocrb-mom-03", beam(3, ropes=[(0, "string"), (3, "string")], loads=[(2.5, "30 N")], ends="AB", dims=[(2.5, 3, "0.5 m", 0), (0, 3, "3 m", 1)], note="non-uniform rod, 60 N"), "A level 3 m rod AB hung from vertical strings at A and B, with a 30 N weight hung 0.5 m from B.")
add("math-ocrb-mom-05", beam(4, sup=[(2, "_O_")], people=[(0, "28 kg")], ends="PQ", dims=[(0, 2, "2 m", 0), (0, 4, "4 m", 1)], note="uniform seesaw, 16 kg"), "A level 4 m seesaw PQ on a pivot at its midpoint O. A 28 kg child is at P.")
add("edx-m-d26-24", beam(5, sup=[(1, "_C_"), (4, "_D_")], ends="AB", dims=[(0, 1, "1 m", 0), (4, 5, "1 m", 0), (0, 5, "5 m", 1)], note="non-uniform plank, 24 kg"), "A level 5 m plank AB on supports at C, 1 m from A, and D, 1 m from B.")
for i, F, x in (("a", 25, .40), ("b", 60, .25), ("c", 18, .75)): add(f"gcse-phys-aqa-p2-t05-f04{i}", beam(1, sup=[(0, "pivot")], loads=[(1, f"{F} N")], dims=[(0, 1, f"{x:.2f} m")]), f"A bar with a pivot at one end. A {F} N force acts at right angles, {x:.2f} m from the pivot.")

# ---- ladders and rods at an angle ----
add("math-aqa-mom-03", ladder(60, "60°", "5 m", ends="AB", mass="ladder 16 kg"), "A 5 m ladder AB leaning on a smooth wall at B, at 60° to rough ground at A.")
add(boards(58), ladder(53.1, "", "5 m", foot="3 m", mass="ladder 20 kg"), "A 5 m ladder leaning on a smooth wall, with its foot on rough ground 3 m from the wall.")
add("math-ocra-mom-03", ladder(55, "55°", "4 m", ends="AB", mass="ladder 180 N"), "A 4 m ladder AB leaning on a smooth wall at B, at 55° to rough ground at A.")
add("math-ocrb-mom-02", ladder(65, "65°", "6 m", person="700 N", dist="4 m", at=2/3, mass="ladder 200 N"), "A 6 m ladder leaning on a smooth wall at 65° to rough ground. A person of weight 700 N stands 4 m up the ladder.")
add("fmb-eqm-01", ladder(53.1, "θ", "4 m", ends="AB", mass="ladder 20 kg"), "A 4 m ladder AB leaning on a smooth wall at B, at angle θ to rough ground at A.")
add("fmb-eqm-05", ladder(53.1, "θ", "5 m", ends="AB", person="64 kg", dist="_x_", mass="ladder 16 kg"), "A 5 m ladder AB leaning on a smooth wall at B, at angle θ to rough ground at A. A 64 kg painter is a distance x up the ladder.")
add("phys-aqa-mechanicsand-036", ladder(60, "60°", "8.0 m", mass="ladder 390 N", ground="ground"), "An 8.0 m ladder leaning on a smooth wall at 60° to the ground.")
def peg():
    d = D(); a = radians(30); x, y, R = 40, 200, 280; d.hatch(15, y, 330, y, 1); d.line(x, y, x+R*cos(a), y-R*sin(a), w=4); L = R*2/3; px, py = x+(L)*cos(a)+7*sin(a), y-L*sin(a)+7*cos(a); d.circ(px, py, 5, fill=True); d.text(px+13, py+14, "_C_"); d.dim(px, y, px, py+6, "_h_", (-8, 5), "end"); d.arc(x, y, 50, 0, 30, "θ", 64); d.text(x-4, y+20, "_A_"); d.text(x+R*cos(a)+12, y-R*sin(a), "_B_"); P = lambda l: (x+l*cos(a)-16*sin(a), y-l*sin(a)-16*cos(a)); d.dim(*P(0), *P(R), "2_a_", (-10, -6), "end"); return d.svg()
add("math-aqa-mom-06", peg(), "A rod AB of length 2a with A on level ground, resting on a peg C at height h. The rod makes angle θ with the ground.")
add("math-aqa-mom-04", hinged(2, 1.5, dims=[(0, 2, "2 m")], cable="wire", vdim="1.5 m", mass="uniform sign, 120 N"), "A level 2 m sign AB hinged to a wall at A, with a wire from B to C on the wall 1.5 m above A.")
add("edx-m-d26-25", hinged(4, 3, dims=[(0, 4, "4 m")], cable="cable", vdim="3 m", mass="uniform rod, 10 kg"), "A level 4 m rod AB hinged to a wall at A, with a cable from B to C on the wall 3 m above A.")
add("fmb-eqm-02", hinged(2, 2*tan(radians(30)), dims=[(0, 2, "2_a_")], cable="string", ang="30°", mass="uniform rod, 6 kg"), "A level rod AB of length 2a hinged to a wall at A, with a string from B to C on the wall above A. Angle ABC is 30°.")
add("math-ocrb-mom-04", hinged(1.2, .6, ends="ABDC", above=False, at=2/3, dims=[(0, .8, "0.8 m"), (0, 1.2, "1.2 m")], vdim="0.6 m"), "A level 1.2 m shelf AB hinged to a wall at A. A strut runs from C, 0.8 m along the shelf, to D on the wall 0.6 m below A.")
add("fmb-eqm-04", hinged(4, 3, dims=[(0, 4, "4 m")], cable="5 m", vdim="3 m", load="120 N"), "Framework ABC on a wall. AB is level and 4 m long, C is 3 m above A on the wall and BC is 5 m. A 120 N load hangs from B.")
def rod30():
    d = D(); a = radians(30); x, y, R = 60, 60, 230; qx, qy = x+R*cos(a), y+R*sin(a); d.hatch(x, 25, x, 215, 1); d.line(x, y, qx, qy, w=5); d.circ(x, y, 4, fill=True); d.line(x, qy, qx, qy, w=1.5); d.line(x, y, x+110, y, w=1, dash=True); d.arc(x, y, 58, -30, 0, "30°", 78); d.text(x-22, y+5, "_P_"); d.text(qx+13, qy+5, "_Q_"); d.text((x+qx)/2-10, qy+18, "string", size=12); d.text((x+qx)/2-12, (y+qy)/2+20, "3 m", "end"); return d.svg()
add("math-ocra-mom-04", rod30(), "A 3 m rod PQ hinged to a wall at P, sloping down at 30° below the horizontal. A level string joins Q to the wall.")
def square():
    d = D(); x, y, s = 80, 60, 130; d.rect(x, y, s, s)
    for t, a, b in (("A", x-12, y+s+14), ("B", x+s+12, y+s+14), ("C", x+s+12, y-5), ("D", x-12, y-5)): d.text(a, b, f"_{t}_")
    d.head(x+s*.55, y+s, 0, 12); d.head(x+s, y+s*.45, 90, 12); d.head(x+s*.45, y, 180, 12); d.head(x, y+s*.55, 270, 12)
    d.text(x+s/2, y+s+20, "10 N"); d.text(x+s+10, y+s/2+5, "15 N", "start"); d.text(x+s/2, y-10, "10 N"); d.text(x-10, y+s/2+5, "25 N", "end"); d.dim(x, y+s+36, x+s, y+s+36, "2 m", (0, 16)); return d.svg()
add("math-ocra-mom-07", square(), "A square ABCD of side 2 m with forces along its sides: 10 N from A to B, 15 N from B to C, 10 N from C to D and 25 N from D to A.")

# ---- slopes ----
add("phys-edx-mechanics-001", slope(13, "6.0°", "70 kg", kind="car", move=("up", "3.0 m s⁻¹")), "A 70 kg go-kart moving up a 6.0° slope at 3.0 m s⁻¹.")
add("phys-edx-mechanics-030", slope(13, "4° ± 1°", "trolley", kind="trolley", at=.65), "A trolley on a ramp at 4° ± 1° to the horizontal.")
add("phys-aqa-mechanicsand-015", slope(20, "20°", "lorry", kind="car", move=("up", "25 m s⁻¹"), length="100 m", at=.3), "A lorry moving at 25 m s⁻¹ up a 100 m ramp at 20° to the horizontal.")
add("phys-aqa-mechanicsand-037", slope(35, "35°", "30 kg load", at=.6), "A 30 kg load on a ramp at 35° to the horizontal.")
add("phys-ocra-forcesinacti-003", slope(25, "25°", "10 kg", move=("up", "constant speed")), "A 10 kg suitcase moving up a belt at 25° to the horizontal.")
add("phys-ocra-forcesinacti-008", slope(13, "5°", "9300 N", kind="car", move=("down", "30 m s⁻¹"), at=.6), "A car of weight 9300 N moving down a 5° slope at 30 m s⁻¹.")
add("phys-ocra-forcesinacti-016", slope(14, "10°", "1100 kg", kind="car", push=("up", "tow force"), height="120 m", at=.45), "A 1100 kg car being towed up a 10° slope that rises 120 m.")
add("phys-ocrb-spacetimeand-023", slope(20, "20°", "2.0 kg", push=("up", "pull"), length="9.0 m"), "A 2.0 kg mass pulled up a 9.0 m slope at 20° to the horizontal.")
add("esat-phy-ene-007", slope(30, "", "2 kg", height="5 m", at=.8), "A 2 kg block near the top of a slope of vertical height 5 m.")
add(boards(54), slope(36.9, "_α_", "5 kg", push=("up", "_P_"), at=.42), "A 5 kg box on a slope at angle α, pulled up the slope by a force P parallel to it.")
add("math-aqa-force-01", slope(30, "30°", "6 kg", push=("up", "50 N"), at=.45), "A 6 kg block on a 30° slope with a 50 N force acting up the slope.")
add("math-ocra-force-02", slope(36.9, "_θ_", "3 kg", move=("down", ""), kind="block", at=.7), "A 3 kg particle sliding down a slope at angle θ.")
add("math-ocra-force-06", slope(30, "_α_", "mass _m_", kind="bead", push=("right", "_H_")), "A bead of mass m on a slope at angle α, held by a horizontal force H pushing towards the slope.")
add("math-ocrb-force-03", slope(25, "25°", "4 kg", move=("up", "8 m s⁻¹"), at=.3), "A 4 kg parcel projected up a 25° slope at 8 m s⁻¹.")
add("fma-wep-01", slope(36.9, "_θ_", "5 kg", move=("up", "10 m s⁻¹"), at=.32), "A 5 kg block projected up a slope at angle θ with speed 10 m s⁻¹.")
add("fm-n26-25", slope(30, "30°", "6 kg", length="5 m", at=.8), "A 6 kg parcel near the top of a 5 m ramp at 30° to the horizontal.")
add("fmo-wep-01", slope(13, "arcsin ¹⁄₁₂", "1200 kg", kind="car", move=("up", "")), "A 1200 kg car moving up a slope at arcsin(1/12) to the horizontal.")
add("fmo-wep-02", slope(30, "30°", "4 kg", length="10 m", at=.8), "A 4 kg block near the top of a 10 m slope at 30° to the horizontal.")
add("fmb-wep-01", slope(30, "30°", "4 kg", move=("up", "10 m s⁻¹"), at=.32), "A 4 kg block projected up a 30° slope at 10 m s⁻¹.")
def slope_string():
    d = D(); a = radians(30); x0, y0, W = 30, 200, 285; R = W/cos(a); P = lambda l, q: (x0+l*cos(a)-q*sin(a), y0-l*sin(a)-q*cos(a)); d.poly([(x0, y0), (x0+W, y0), P(R, 0)]); d.line(*P(R*.95, 0), *P(R*.95, 14), w=4); d.text(*P(R*.95, 24), "_A_"); d.circ(*P(R*.28, 7), 6, fill=True); d.spring(*P(R*.28+6, 7), *P(R*.95, 7), 12, 4); x, y = P(R*.28, 20); d.text(x-4, y, "_P_, 2 kg", "end"); d.dim(*P(R*.28, 36), *P(R*.95, 36), "2.5 m", (-10, -6), "end"); d.arc(x0, y0, 52, 0, 30, "30°", 72); return d.svg()
add("fmb-elas-04", slope_string(), "A 2 kg particle P on a 30° slope, joined to a fixed point A higher up the slope by an elastic string. P is 2.5 m below A.")
add("fmb-eqm-03", slope(20, "_θ_", "", kind="tall", at=.55), "An upright cuboid standing on a slope at angle θ to the horizontal.")
add("fma-com-04", slope(18, "_θ_", "", kind="cone", at=.55), "A tall cone standing on its base on a slope at angle θ to the horizontal.")
add("fmo-cm-04", slope(20, "_θ_", "", kind="tall", at=.55, note="cylinder: radius 4 cm, height 10 cm"), "A cylinder standing on its base on a slope at angle θ to the horizontal.")
add(both("gcse-phys-aqa-p1-t01-n023"), slope(28, "", "60 kg", kind="trolley", height="2.5 m", at=.84), "A 60 kg skateboarder at the top of a ramp 2.5 m high.")

# ---- strings, pulleys, towing ----
add("phys-aqa-mechanicsand-009", table_pulley("2.0 kg", "1.0 kg"), "A 2.0 kg block on a table joined by a string over a pulley to a hanging 1.0 kg mass.")
add("phys-ocra-newtonslawsa-014", table_pulley("0.80 kg", "0.20 kg", kind="trolley"), "A 0.80 kg trolley on a bench joined by a string over a pulley to a hanging 0.20 kg mass.")
add("math-aqa-force-02", table_pulley("_A_, 5 kg", "_B_, 3 kg", "rough table"), "Particle A, 5 kg, on a rough table joined by a string over a pulley at the edge to particle B, 3 kg, hanging freely.")
add("gcse-phys-aqa-lr-accel gcse-phys-aqa-lr-accel-f gcse-cp-aqa-lr-accel-f", table_pulley("trolley", "masses", kind="trolley", lab=True), "A trolley on a bench joined by a string over a pulley to hanging masses.")
add("math-ocra-force-03", slope_pulley(30, "30°", "_P_, 4 kg", "_Q_, 6 kg"), "Particle P, 4 kg, on a 30° slope joined by a string over a pulley at the top to particle Q, 6 kg, hanging freely.")
add("math-aqa-units-02", atwood("", ""), "Two particles joined by a string over a fixed pulley.")
add("math-ocrb-force-02", atwood("2 kg", "5 kg"), "Masses of 2 kg and 5 kg hanging on either side of a fixed pulley.")
add("fmb-wep-03", atwood("_P_, 3 kg", "_Q_, 5 kg", "2 m"), "P, 3 kg, on the floor and Q, 5 kg, 2 m above the floor, joined by a string over a fixed pulley.")
add(boards(53), tow("1200 kg", "400 kg", "3000 N", "500 N", "300 N", "rope"), "A 1200 kg car towing a 400 kg trailer with a level rope. The driving force is 3000 N. The resistance is 500 N on the car and 300 N on the trailer.")
add("math-aqa-force-03", tow("1200 kg", "400 kg", "3200 N", "600 N", "200 N", "towbar"), "A 1200 kg car towing a 400 kg trailer with a towbar. The driving force is 3200 N. The resistance is 600 N on the car and 200 N on the trailer.")
def two_strings():
    d = D(); d.hatch(30, 30, 330, 30, -1); L = 270; a, b = radians(35), radians(55); x = 45+L*cos(a)**2; y = 30+L*cos(a)*sin(a); d.line(45, 30, x, y); d.line(45+L, 30, x, y); d.circ(x, y, 7, fill=True); d.arc(45, 30, 42, -35, 0, "35°", 60); d.arc(45+L, 30, 34, 180, 235, "55°", 52); d.text(x, y+26, "4 kg"); d.text((45+x)/2-12, (30+y)/2+16, "_T_₁"); d.text((45+L+x)/2+16, (30+y)/2+16, "_T_₂"); return d.svg()
add("math-aqa-force-04", two_strings(), "A 4 kg particle hung from a ceiling by two strings at 35° and 55° to the ceiling, with tensions T1 and T2.")
def lift(acc, m, person="", cable="cable"):
    d = D(); d.line(140, 20, 140, 62); d.text(150, 42, cable, "start", 12); d.rect(90, 62, 100, 115); d.text(140, 82, m)
    if person: d.person(140, 177, 1.4); d.text(200, 150, person, "start")
    d.arrow(60, 150, 60, 92); d.text(50, 125, acc, "end"); return d.svg()
add("math-aqa-force-05", lift("1.4 m s⁻²", "500 kg", "70 kg passenger"), "A 500 kg lift hung from a cable and accelerating upwards at 1.4 m s⁻², with a 70 kg passenger inside.")
add("phys-ocrb-spacetimeand-024", lift("2.0 m s⁻²", "900 kg"), "A 900 kg lift hung from a cable and accelerating upwards at 2.0 m s⁻².")
add("esat-phy-kin-006", lift("2 m s⁻²", "500 kg"), "A 500 kg lift hung from a cable and accelerating upwards at 2 m s⁻².")
add("math-aqa-force-06", flat("8 kg", [("angle", 25, "_P_", "25°")], surface="rough floor"), "An 8 kg box on a rough floor pulled by a force P at 25° above the horizontal.")
add("math-ocrb-force-01", flat("10 kg", [("angle", 30, "40 N", "30°")], surface="rough snow"), "A 10 kg sledge on rough snow pulled with 40 N at 30° above the horizontal.")
add("phys-ocrb-spacetimeand-035", flat("log", [("angle", 30, "1000 N", "30°")]), "A log pulled along the ground by a rope with 1000 N at 30° to the ground.")
def wallblock():
    d = D(); d.hatch(200, 30, 200, 190, -1); d.rect(150, 85, 50, 50); d.text(175, 115, "5 kg", size=13); d.arrow(88, 110, 147, 110); d.text(80, 115, "_P_", "end"); d.text(216, 60, "rough wall", "start", 12); return d.svg()
add("math-ocra-force-04", wallblock(), "A 5 kg block pressed against a rough vertical wall by a horizontal force P.")
def ring():
    d = D(); d.line(30, 60, 320, 60, w=4); d.circ(140, 60, 11); a = radians(20); x, y = 151, 64; d.arrow(x, y, x+110*cos(a), y+110*sin(a)); d.text(x+110*cos(a)+8, y+110*sin(a)+10, "15 N", "start"); d.line(x, y, x+120, y, w=1, dash=True); d.arc(x, y, 60, -20, 0); d.text(x+68, y+17, "20°", "start", 13); d.text(140, 40, "2 kg"); d.text(290, 48, "rough wire", size=12); return d.svg()
add("math-ocra-force-05", ring(), "A 2 kg ring on a level wire, pulled by a string with 15 N at 20° below the horizontal.")
def contact():
    d = D(); d.hatch(20, 120, 320, 120, 1); d.rect(130, 80, 46, 40); d.rect(176, 70, 60, 50); d.text(153, 105, "_A_"); d.text(206, 100, "_B_"); d.text(148, 70, "2 kg"); d.text(208, 60, "3 kg"); d.arrow(70, 100, 127, 100); d.text(62, 105, "20 N", "end"); return d.svg()
add("math-ocra-force-07", contact(), "Blocks A, 2 kg, and B, 3 kg, touching on a level surface. A 20 N force pushes A to the right, towards B.")
def cable_slide():
    d = D(); a = radians(14.5); L = 270; x0, y0 = 40, 50; x1, y1 = x0+L*cos(a), y0+L*sin(a); d.hatch(x0, y0-20, x0, y0+20, 1); d.hatch(x1, y1-20, x1, y1+20, -1); d.line(x0, y0, x1, y1, w=1.5); d.circ(x0+22, y0+1, 5); d.line(x0+22, y0+6, x0+22, y0+20); d.rect(x0+10, y0+20, 24, 22); d.text(x0+22, y0+58, "300 N"); d.dim(x0+10, y0-16, x1+4, y1-18, "20 m", (12, -6)); d.dim(x1+22, y0, x1+22, y1, "5.0 m", (7, 5), "start"); return d.svg()
add("phys-aqa-mechanicsand-030", cable_slide(), "A 300 N load on a pulley at the top of a 20 m sloping cable that drops 5.0 m.")

# ---- projectiles ----
add("phys-aqa-mechanicsand-002", cliff("16 m s⁻¹", "6.0 m", base="ground"), "A projectile leaving horizontally at 16 m/s from 6.0 m above the ground.")
add("phys-aqa-mechanicsand-039", throw(42, "25 m s⁻¹", "42°", rng="range"), "A projectile launched at 25 m s⁻¹ at 42° above level ground.")
add("phys-aqa-mechanicsand-041", throw(40, "20.0 m s⁻¹", "40.0°"), "A ball kicked at 20.0 m s⁻¹ at 40.0° above level ground.")
def goal():
    d = D(); g = 190; d.hatch(20, g, 335, g, 1); d.circ(50, g-5, 4, fill=True); d.arrow(56, g-5, 122, g-5); d.text(92, g-13, "15.3 m s⁻¹", "start", 13); d.arrow(50, g-11, 50, g-66); d.text(50, g-74, "12.9 m s⁻¹", size=13); d.line(300, g, 300, g-46, w=4); d.dim(318, g, 318, g-46, "3.00 m", (7, 5), "start"); d.dim(50, g+22, 300, g+22, "38 m", (0, 16)); return d.svg()
add("phys-aqa-mechanicsand-042", goal(), "A ball 38 m from a goal with a 3.00 m crossbar. Its velocity components are 15.3 m s⁻¹ horizontally and 12.9 m s⁻¹ vertically.")
add("phys-aqa-mechanicsand-046", throw(48, "18 m s⁻¹", "48°", start="2.0 m"), "A ball leaving a point 2.0 m above the ground at 18 m s⁻¹, 48° above the horizontal.")
add("phys-edx-mechanics-011", throw(45, "24 m s⁻¹", "45°", path=False, post=(.92, 34, "fielder", "50 m")), "A ball hit at 24 m s⁻¹ at 45° above the horizontal towards a fielder 50 m away.")
add("phys-edx-mechanics-018", throw(40, "15 m s⁻¹", "40°"), "A ball thrown at 15 m s⁻¹ at 40° above the horizontal.")
add("phys-edx-mechanics-021", throw(35, "30 m s⁻¹", "35°", rng="range"), "A golf ball hit at 30 m s⁻¹ at 35° above level ground.")
add("phys-edx-mechanics-025", throw(37, "14.2 m s⁻¹", "37.0°", start="height"), "A shot thrown from above the ground at 14.2 m s⁻¹, 37.0° above the horizontal.")
add("phys-edx-mechanics-026", throw(37, "14.2 m s⁻¹", "37.0°", start=" ", rng="range"), "A shot thrown at 14.2 m s⁻¹, 37.0° above the horizontal, landing on the ground.")
add("phys-ocra-motion-009", throw(70, "30.0 m s⁻¹", "70°"), "A ball leaving a racket at 30.0 m s⁻¹, 70° above the horizontal.")
add("phys-ocra-motion-018", throw(16, "68 m s⁻¹", "11°", path=False, post=(.95, 8, "target", "90 m")), "An arrow launched at 68 m s⁻¹, 11° above the horizontal, towards a target 90 m away.")
def plane():
    d = D(); x, y, g = 90, 50, 210; d.hatch(30, g, 330, g, 1); d.poly([(x-42, y-8), (x+32, y-8), (x+44, y-2), (x+32, y+3), (x-34, y+3)]); d.line(x-42, y-8, x-48, y-24); d.line(x-10, y-2, x-26, y+12, w=4); d.arrow(x+50, y-2, x+112, y-2, "220 m s⁻¹"); d.circ(x, y+12, 4, fill=True); d.path(f"M{x},{y+12} Q{x+100},{y+12} {x+200},{g}", [(x+200, g)], dash=True, w=1.5); d.dim(x-24, y+16, x-24, g, "2500 m", (-7, 5), "end"); return d.svg()
add("phys-ocra-motion-019", plane(), "An object leaving an aircraft that is flying level at 220 m s⁻¹, 2500 m above the ground.")
add("phys-ocrb-spacetimeand-001", cliff("10 m s⁻¹", "40 m", "_R_", base=""), "A ball thrown horizontally at 10 m s⁻¹ from a 40 m cliff, landing a distance R from its foot.")
add("phys-ocrb-spacetimeand-015", throw(40, "30 m s⁻¹", "40°", end=(34, "10 m")), "A T-shirt fired at 30 m s⁻¹, 40° above the horizontal, landing on seats 10 m up.")
add("phys-ocrb-spacetimeand-033", cliff("8 m s⁻¹", "", base=""), "A jumper leaving a cliff horizontally at 8 m s⁻¹.")
add("math-aqa-kin-03", throw(30, "20 m s⁻¹", "30°", start="1.5 m"), "A ball projected from 1.5 m above the ground at 20 m s⁻¹, 30° above the horizontal.")
add("math-aqa-kin-04", throw(50, "_U_", "_α_"), "A projectile launched with speed U at angle α above the horizontal.")
add(boards(55), throw(37, "20 m s⁻¹", "_α_", path=False, post=(.72, 34, "3 m", "24 m")), "A ball kicked from level ground at 20 m s⁻¹ at angle α above the horizontal. A 3 m wall stands 24 m away.")
add(boards(56), cliff("speed", "44.1 m", "36 m"), "A stone thrown horizontally from a 44.1 m cliff, landing in the sea 36 m from its foot.")
add("math-ocra-kin-03", throw(40, "28 m s⁻¹", "40°", path=False, post=(.65, 52, "12 m tree", "50 m")), "A golf ball hit at 28 m s⁻¹, 40° above level ground. A 12 m tree stands 50 m away.")
add("math-ocra-kin-06", cliff("15 m s⁻¹", "45 m"), "A ball projected horizontally at 15 m s⁻¹ from the top of a 45 m cliff above the sea.")
add("math-ocrb-kin-03", throw(35, "18 m s⁻¹", "35°", rng="range"), "A football kicked at 18 m s⁻¹, 35° above level ground.")
add("edx-m-d26-22", throw(50, "_U_", "_θ_", rng="range"), "A particle projected from level ground with speed U at angle θ above the horizontal.")

# ---- collisions ----
add("phys-aqa-mechanicsand-017", collide([("A", "15 000 kg", "3.0 m s⁻¹", 1), ("B", "10 000 kg", "3.2 m s⁻¹", -1)], kind="truck"), "Truck A, 15 000 kg, at 3.0 m s⁻¹ and truck B, 10 000 kg, at 3.2 m s⁻¹, moving towards each other.")
add("phys-edx-mechanics-029", collide([("", "0.50 kg", "2.0 m s⁻¹", 1), ("", "1.0 kg", "2.0 m s⁻¹", -1)], kind="truck"), "A 0.50 kg trolley and a 1.0 kg trolley moving towards each other, each at 2.0 m s⁻¹.")
def blocks():
    d = D(); d.hatch(15, 120, 270, 120, 1)
    for x, v in ((70, 1), (205, 0)): d.rect(x-20, 86, 40, 34); d.text(x, 144, "0.25 kg"); d.arrow(x-24, 68, x+24, 68, "2.0 m s⁻¹") if v else d.text(x, 74, "at rest")
    return d.svg()
add("phys-ocrb-spacetimeand-003", blocks(), "A 0.25 kg block moving at 2.0 m s⁻¹ towards another 0.25 kg block at rest.")
add("fma-momentum-01", collide([("A", "2 kg", "6 m s⁻¹", 1), ("B", "3 kg", "2 m s⁻¹", -1)]), "Spheres A, 2 kg, at 6 m s⁻¹ and B, 3 kg, at 2 m s⁻¹, moving towards each other.")
add("fma-momentum-04", collide([("A", "_m_", "_u_", 1), ("B", "3_m_", "at rest", 0)], wall=True), "Sphere A, mass m, moving with speed u towards sphere B, mass 3m, at rest between A and a wall.")
add("fma-momentum-06", collide([("P", "4 kg", "5 m s⁻¹", 1), ("Q", "6 kg", "at rest", 0)]), "Particle P, 4 kg, moving at 5 m s⁻¹ towards particle Q, 6 kg, at rest.")
add("fm-n26-23", collide([("A", "3000 kg", "4 m s⁻¹", 1), ("B", "2000 kg", "1 m s⁻¹", -1)], kind="truck"), "Truck A, 3000 kg, at 4 m s⁻¹ and truck B, 2000 kg, at 1 m s⁻¹, moving towards each other.")
add("fm-n26-27", collide([("A", "2 kg", "6 m s⁻¹", 1), ("B", "3 kg", "1 m s⁻¹", -1)]), "Spheres A, 2 kg, at 6 m s⁻¹ and B, 3 kg, at 1 m s⁻¹, moving towards each other.")
add("fm-pp-collision-wall", collide([("A", "2_m_", "4_u_", 1), ("B", "3_m_", "_u_", 1)], wall=True), "Sphere A, mass 2m, speed 4u, behind sphere B, mass 3m, speed u. Both move towards a wall.")
add("fm-coverage-colliding-identical-pucks", collide([("A", "", "5 m s⁻¹", 1), ("B", "", "at rest", 0)]), "Puck A moving east at 5 m/s towards puck B at rest.")
add("fmo-imp-01", collide([("A", "3 kg", "5 m s⁻¹", 1), ("B", "2 kg", "4 m s⁻¹", -1)]), "Spheres A, 3 kg, at 5 m s⁻¹ and B, 2 kg, at 4 m s⁻¹, moving towards each other.")
add("fmb-imp-02", collide([("A", "2_m_", "4_u_", 1), ("B", "3_m_", "_u_", -1)]), "Spheres A, mass 2m, speed 4u and B, mass 3m, speed u, moving towards each other.")
add("fmb-imp-05", collide([("A", "_m_", "_u_", 1), ("B", "2_m_", "at rest", 0), ("C", "2_m_", "at rest", 0)]), "Spheres A, B and C in a line. A, mass m, moves with speed u towards B, mass 2m, at rest. C, mass 2m, is at rest beyond B.")
add("gcse-phys-aqa-p2-t05-n018", collide([("", "0.50 kg", "4.0 m/s", 1), ("", "1.5 kg", "at rest", 0)], kind="truck"), "A 0.50 kg trolley moving at 4.0 m/s towards a 1.5 kg trolley at rest.")
add("gcse-cp-aqa-forces-n022", collide([("", "2 kg", "3 m/s", 1), ("", "1 kg", "at rest", 0)], kind="truck"), "A 2 kg trolley moving at 3 m/s towards a 1 kg trolley at rest.")
add("gcse-cp-aqa-forces-m044", collide([("", "1500 kg", "20 m/s", 1), ("", "1000 kg", "at rest", 0)], kind="truck"), "A 1500 kg car moving at 20 m/s towards a 1000 kg car at rest.")
def rebound(m, v1, v2):
    d = D(); d.hatch(250, 25, 250, 150, -1)
    for y, t, q in ((60, v1, 1), (120, v2, -1)): d.circ(170, y, 10); d.arrow(170+12*q if q < 0 else 184, y, 170-66 if q < 0 else 240, y); d.text(212 if q > 0 else 130, y-10, t)
    d.text(90, 65, "before", "end", 12); d.text(90, 125, "after", "end", 12); d.text(170, 35, m); return d.svg()
add("gcse-phys-aqa-p2-t05-n028", rebound("2.0 kg", "3.0 m/s", "2.0 m/s"), "A 2.0 kg ball moving towards a wall at 3.0 m/s, then moving away at 2.0 m/s.")
add("esat-phy-ene-003", rebound("2 kg", "6 m s⁻¹", "4 m s⁻¹"), "A 2 kg ball moving towards a wall at 6 m s⁻¹, then moving away at 4 m s⁻¹.")
add("phys-ocra-newtonslawsa-006", rebound("0.15 kg", "20 m s⁻¹", "15 m s⁻¹"), "A 0.15 kg ball moving towards a wall at 20 m s⁻¹, then moving away at 15 m s⁻¹.")
def right_angle():
    d = D(); x, y = 210, 90; d.circ(70, y, 11); d.arrow(84, y, 140, y); d.text(84, y-20, "2.0 kg, 3.0 m s⁻¹"); d.circ(x, 220, 9); d.arrow(x, 208, x, 152); d.text(x+16, 196, "1.0 kg, 4.0 m s⁻¹", "start"); d.line(144, y, x+50, y, w=1, dash=True); d.line(x, 148, x, 45, w=1, dash=True); d.arrow(300, 100, 300, 60); d.text(300, 52, "N", size=12); return d.svg()
add("phys-ocra-newtonslawsa-002", right_angle(), "A 2.0 kg ball moving east at 3.0 m s⁻¹ and a 1.0 kg ball moving north at 4.0 m s⁻¹, on paths that cross.")
def helium():
    d = D(); x, y = 170, 120; d.circ(55, y, 9); d.arrow(68, y, 130, y); d.text(92, y-14, "610 m s⁻¹"); d.circ(x, y, 9, dash=True); d.line(x, y, 330, y, w=1, dash=True); a, b = radians(65), radians(25); d.arrow(x+10*cos(a), y-10*sin(a), x+90*cos(a), y-90*sin(a)); d.text(x+90*cos(a)+8, y-90*sin(a)+4, "258 m s⁻¹", "start"); d.arrow(x+10*cos(b), y+10*sin(b), x+120*cos(b), y+120*sin(b)); d.text(x+120*cos(b)+6, y+120*sin(b)+12, "_v_", "start"); d.arc(x, y, 36, 0, 65, "65°", 52); d.arc(x, y, 48, -25, 0, "25°", 68); return d.svg()
add("phys-ocra-newtonslawsa-010", helium(), "An atom moving at 610 m s⁻¹ hits one at rest. Afterwards it moves at 258 m s⁻¹ at 65° to its first direction, and the other atom moves at 25° on the other side.")
def oblique_wall():
    d = D(); d.hatch(30, 60, 330, 60, -1); x = 180; a = radians(30); d.arrow(x-140*cos(a), 74+140*sin(a), x-8, 78); d.circ(x, 70, 9); d.text(x-140*cos(a)+10, 74+140*sin(a)+18, "10 m s⁻¹, 2 kg"); d.arc(x, 74, 58, 180, 210); d.text(x-80, 96, "30°"); d.line(x-110, 74, x, 74, w=1, dash=True); d.text(300, 46, "wall", size=12); return d.svg()
add("fmb-imp-03", oblique_wall(), "Seen from above, a 2 kg sphere moving at 10 m s⁻¹ at 30° to a smooth wall as it reaches the wall.")
def oblique():
    d = D(); y = 90; d.line(40, y, 330, y, w=1, dash=True); d.circ(170, y, 28); d.circ(226, y, 28); d.text(170, y+5, "_P_"); d.text(226, y+5, "_Q_"); a = radians(45); d.arrow(170-105*cos(a), y+105*sin(a), 170-31*cos(a), y+31*sin(a)); d.text(170-105*cos(a)-4, y+105*sin(a)+16, "_u_"); d.line(170-105*cos(a), y+105*sin(a), 170, y, w=1, dash=True); d.arc(170, y, 48, 180, 225, "45°", 66); d.text(262, y-8, "line of centres", "start", 12); d.text(226, y+46, "at rest", size=12); return d.svg()
add("fmb-imp-04", oblique(), "Spheres P and Q touching at the moment of impact. P moves with speed u at 45° to the line of centres. Q is at rest.")

# ---- circles ----
add("phys-edx-furthermecha-001", cone(40, "_θ_", radius="1.0 m", top="", mass="3.0 m s⁻¹"), "A ball on a string moving in a horizontal circle of radius 1.0 m. The string makes angle θ with the vertical.")
add("phys-aqa-furthermecha-014", cone(30, "30°", radius="4.5 m", top="", mass="80 kg"), "An 80 kg acrobat on a rope at 30° to the vertical, moving in a horizontal circle of radius 4.5 m.")
add("phys-ocra-circularmoti-007", cone(35, "35°", length="11.1 m", mass="12 kg", disc="disc, 7.8 m across"), "A ride seat of 12 kg on an 11.1 m rod hung from the rim of a disc 7.8 m across. The rod is at 35° to the vertical.")
add("phys-ocra-circularmoti-008", cone(35, "35°", radius="10.3 m", top=""), "A seat on a cable at 35° to the vertical, moving in a horizontal circle of radius 10.3 m.")
add("phys-ocra-circularmoti-013", cone(28, "", radius="0.045 m", top="", mass="1.2 N"), "A 1.2 N ball on an elastic string moving in a horizontal circle of radius 0.045 m.")
add("fma-circular-01", cone(60, "60°", length="1.2 m", mass="0.5 kg"), "A 0.5 kg particle on a 1.2 m string fixed at O, moving in a horizontal circle. The string is at 60° to the vertical.")
add("fmo-circ-01", cone(30, "30°", length="1.2 m", mass="0.5 kg", top=""), "A 0.5 kg particle on a 1.2 m string moving in a horizontal circle. The string is at 30° to the vertical.")
add("fm-d26-06", cone(22.6, "", length="1.3 m", radius="0.5 m", mass="0.4 kg", top=""), "A 0.4 kg particle on a 1.3 m string moving in a horizontal circle of radius 0.5 m.")
add("fmb-circ-01", cone(36.9, "_θ_", length="1.25 m", mass="_P_, 0.4 kg"), "A 0.4 kg particle P on a 1.25 m string fixed at O, moving in a horizontal circle. The string is at angle θ to the vertical.")
def two_string_axis():
    d = D(); x, l = 90, 150; d.line(x, 20, x, 230, w=4); A, B = (x, 50), (x, 200); P = (x+l*sin(radians(60)), 125); d.line(*A, *P); d.line(*B, *P); d.circ(*P, 6, fill=True); d.text(x-14, 55, "_A_"); d.text(x-14, 205, "_B_"); d.text(P[0]+16, 130, "_P_"); d.text(165, 76, "_l_"); d.text(165, 184, "_l_"); d.dim(x-32, 50, x-32, 200, "_l_", (-8, 5), "end"); r = P[0]-x; d.path(f"M{n(x-r)},125 A{n(r)},24 0 1 0 {n(x+r)},125 A{n(r)},24 0 1 0 {n(x-r)},125", [(x-r, 101), (x+r, 149)], dash=True, w=1.2); return d.svg()
add("fma-circular-05", two_string_axis(), "Particle P joined by strings of length l to A and B on a vertical axis, with A a distance l above B. P moves in a horizontal circle.")
add("fma-circular-02", bank(16, "_α_", "80 m"), "A car on a track banked at angle α, going round a bend of radius 80 m.")
add("fmo-circ-03", bank(15, "15°", "120 m"), "A car on a track banked at 15°, going round a bend of radius 120 m.")
add("fmb-circ-02", bank(30, "_α_", "50 m"), "A car on a road banked at angle α, going round a bend of radius 50 m.")
add("fma-circular-03", vcircle("_a_", speed="_u_", low="_P_"), "Particle P hanging a distance a below O on a string, given a horizontal speed u. Its circle is dashed.")
add("fm-n26-30", vcircle("0.8 m", "0.5 kg", "_u_"), "A 0.5 kg particle hanging 0.8 m below O on a string, given a horizontal speed u. Its circle is dashed.")
add("fmo-circ-02", vcircle("_l_", "_m_", "_u_", top=""), "A particle of mass m hanging on a string of length l, given a horizontal speed u. Its circle is dashed.")
add("fmb-circ-04", vcircle("_a_", speed="_u_", low="_A_"), "Particle P at A, the lowest point of its circle, a distance a below O, moving horizontally with speed u.")
add("phys-aqa-furthermecha-032", vcircle("0.45 m", "0.50 kg", "", top=""), "A 0.50 kg bob at the bottom of a vertical circle on a 0.45 m string.")
add("fma-circular-04", sphere(speed="√(_ga_/2)"), "A particle at the top of a fixed sphere of radius a, given a horizontal speed. Later its radius makes angle θ with the upward vertical.")
add("fmo-circ-04", sphere(bead="bead"), "A bead at the top of a fixed sphere of radius a. Later its radius makes angle θ with the upward vertical.")
add("fmb-circ-05", sphere(bead="_A_"), "A bead at A, the top of a fixed sphere of radius a and centre O. Later its radius makes angle θ with the upward vertical.")
def bowl():
    d = D(); ox, oy, r = 170, 50, 120; d.path(f"M{ox-r},{oy} A{r},{r} 0 0 0 {ox+r},{oy}", [(ox-r, oy), (ox+r, oy), (ox, oy+r)], w=3); d.line(ox-r, oy, ox+r, oy, w=1, dash=True); d.circ(ox, oy, 2.5, fill=True); d.text(ox, oy-9, "_O_"); q = r*sqrt(3)/2-6; d.line(ox-q, oy+60, ox+q, oy+60, w=1, dash=True); d.circ(ox+q-1, oy+58, 6, fill=True); d.text(ox+q-18, oy+50, "_P_"); d.dim(ox, oy, ox, oy+60, "½_a_", (8, 5), "start"); d.dim(ox, oy, ox-r*cos(.75), oy+r*sin(.75), "_a_", (-10, -4), "end"); return d.svg()
add("fmb-circ-03", bowl(), "Particle P moving in a horizontal circle inside a hemispherical bowl of radius a. The circle is a/2 below the centre O.")
def turntable(r, m):
    d = D(); d.circ(150, 120, 95); d.circ(150, 120, 3, fill=True); d.rect(207, 112, 16, 16); d.dim(150, 120, 207, 120, r, (0, -8)); d.text(215, 145, m) if m else None; d.arc(150, 120, 108, 40, 80); d.head(150+108*cos(radians(80)), 120-108*sin(radians(80)), 172, 9); d.text(150, 238, "seen from above", size=12); return d.svg()
add("phys-aqa-furthermecha-002", turntable("0.20 m", "0.15 kg"), "Seen from above, a 0.15 kg block on a turning table, 0.20 m from its centre.")
add("fma-circular-06", turntable("0.15 m", "coin"), "Seen from above, a coin on a turning table, 0.15 m from its centre.")
def table_circle(lab):
    d = D(); d.circ(150, 120, 90, dash=True, w=1.2); d.circ(150, 120, 3, fill=True); d.text(138, 116, "_O_"); d.spring(150, 120, 234, 120, 7, 5); d.circ(240, 120, 6, fill=True); d.text(254, 125, lab, "start"); d.arc(150, 120, 104, 40, 80); d.head(150+104*cos(radians(80)), 120-104*sin(radians(80)), 172, 9); d.text(150, 238, "seen from above", size=12); return d.svg()
add("fmo-el-05", table_circle("_m_"), "Seen from above, a particle of mass m on an elastic string fixed at O, moving in a circle on a table.")
add("fmb-elas-05", table_circle("_P_, mass _m_"), "Seen from above, particle P of mass m on an elastic string fixed at O, moving in a circle on a table.")
def hump():
    d = D(); ox, oy, r = 160, 250, 170; f = lambda a: (ox+r*cos(radians(a)), oy-r*sin(radians(a))); a, b = f(130), f(50); d.path(f"M{n(a[0])},{n(a[1])} A{r},{r} 0 0 1 {n(b[0])},{n(b[1])}", [a, b, (ox, oy-r)], w=3); y = oy-r-2; d.poly([(ox-30, y-6), (ox+30, y-6), (ox+30, y-17), (ox+17, y-20), (ox+9, y-31), (ox-14, y-31), (ox-22, y-19), (ox-30, y-18)]); [d.circ(ox+u, y-6, 6) for u in (-16, 16)]; d.dim(ox, oy, ox, oy-r+3, "40 m", (8, 5), "start"); d.arrow(ox+36, y-14, ox+86, y-14); d.text(ox+92, y-9, "_v_", "start"); return d.svg()
add("phys-ocra-circularmoti-012", hump(), "A car at the top of a curved bridge of radius 40 m.")

# ---- pendulums, springs, elastic strings ----
def pend(L="", rise="", mass="", block=None, note=""):
    d = D(); ox, oy, r = 150, 30, 150; d.hatch(ox-28, oy, ox+28, oy, -1); a = radians(38); x, y = ox+r*sin(a), oy+r*cos(a); d.line(ox, oy, ox, oy+r, w=1.5, dash=bool(rise and not block)); d.line(ox, oy, x, y, w=1.5, dash=bool(block)); d.arc(ox, oy, r, -90, -52, w=1)
    if block: d.rect(ox-17, oy+r-4, 34, 26); d.text(ox, oy+r+40, block); d.rect(x-14, y-4, 34, 26); d.circ(ox-86, oy+r+9, 4, fill=True); d.arrow(ox-80, oy+r+9, ox-24, oy+r+9); d.text(ox-86, oy+r-6, "60 g"); yb = oy+r+22; yt = y+22
    else: d.circ(ox, oy+r, 8, dash=bool(rise)); d.circ(x, y, 8, fill=True); yb, yt = oy+r, y; d.text(x+14, y-8, mass, "start") if mass else None
    if rise: d.line(ox+18, yb, x+52, yb, w=1, dash=True); d.line(x+14, yt, x+52, yt, w=1, dash=True); d.dim(x+44, yb, x+44, yt, rise, (8, 5), "start")
    if L: d.text(ox-9, oy+r/2, L, "end")
    return d.svg()
add("phys-ocra-workenergyan-003", pend(rise="0.20 m"), "A pendulum bob held 0.20 m above its lowest point.")
add(both("gcse-cp-aqa-energy-m029"), pend(rise="0.20 m", mass="0.50 kg"), "A 0.50 kg pendulum bob held 0.20 m above its lowest point.")
add("phys-edx-furthermecha-009", pend(rise="0.50 m", block="2.00 kg"), "A 60 g projectile moving towards a 2.00 kg block hung as a pendulum. The block then swings up 0.50 m.")
add("phys-edx-furthermecha-020", pend(L="1.25 m"), "A 1.25 m pendulum shown at its lowest and highest points.")
add("phys-ocra-oscillations-009", hang(["_k_ = 0.62 N cm⁻¹"], "0.20 kg", top=""), "A 0.20 kg block hanging from a spring with k = 0.62 N cm⁻¹.")
add("fmo-el-01", hang(["natural length 1.5 m", "_λ_ = 60 N"], "2 kg"), "A 2 kg particle hanging from a ceiling on an elastic string, natural length 1.5 m, modulus 60 N.")
add("fmb-elas-01", hang(["natural length 0.8 m", "_λ_ = 39.2 N"], "2 kg"), "A 2 kg particle hanging from a ceiling on a spring, natural length 0.8 m, modulus 39.2 N.")
add("fm-n26-26", hang(["natural length 2 m", "_λ_ = 98 N"], "2.5 kg"), "A 2.5 kg particle hanging from a ceiling on an elastic string, natural length 2 m, modulus 98 N.")
add("fm-pp-string-drop", hang(["natural length 0.8 m", "_λ_ = 24.5 N"], "0.5 kg", top="_A_"), "A 0.5 kg particle hanging from A on an elastic string, natural length 0.8 m, modulus 24.5 N.")
def drop(nat, lam, m):
    d = D()
    for x, y, t in ((90, 38, "released"), (230, 170, "lowest point")):
        d.hatch(x-30, 25, x+30, 25, -1); d.text(x+40, 28, "_O_"); d.text(x, 212, t, size=12)
        if y > 100: d.spring(x, 25, x, y-6, 12, 5)
        d.circ(x, y, 7, fill=True)
    d.text(104, 52, m, "start"); d.text(244, 85, nat, "start", 13); d.text(244, 103, lam, "start", 13); return d.svg()
add("fma-wep-02", drop("natural length 1.2 m", "_λ_ = 36 N", "1.5 kg"), "A 1.5 kg particle released at O, then at its lowest point on a stretched elastic string, natural length 1.2 m, modulus 36 N.")
add("fmo-el-02", drop("natural length 2 m", "_λ_ = 90 N", "1.5 kg"), "A 1.5 kg particle released at O, then at its lowest point on a stretched elastic string, natural length 2 m, modulus 90 N.")
add("fmb-elas-03", drop("natural length 2 m", "_λ_ = 49 N", "2.5 kg"), "A 2.5 kg particle released at O, then at its lowest point on a stretched elastic string, natural length 2 m, modulus 49 N.")
def cord():
    d = D(); d.hatch(20, 25, 330, 25, -1)
    for x, L, t in ((60, 1.15, "natural length"), (165, 1.31, "at rest"), (270, 1.78, "lowest point")):
        y = 25+100*L; d.line(x, 25, x, y) if L < 1.2 else d.spring(x, 25, x, y, 9, 4); d.dim(x+20, 25, x+20, y, f"{L:.2f} m", (6, 5), "start"); d.text(x+8, 232, t, size=12)
        if L > 1.2: d.circ(x, y+7, 7, fill=True)
    return d.svg()
add("phys-ocrb-mechanicalpr-021", cord(), "A cord at its natural length of 1.15 m, then 1.31 m with the ball at rest, then 1.78 m with the ball at its lowest point.")
def level_spring(left, m, labels, right=None, wall2=False, top="", total=""):
    d = D(); g = 110; d.hatch(25, g, 335, g, 1); d.hatch(35, g, 35, g-48, 1); x = 180 if wall2 else 210; d.spring(35, g-15, x-22, g-15); d.rect(x-22, g-30, 44, 30); d.text(x, g-40, m)
    if wall2: d.hatch(325, g, 325, g-48, -1); d.spring(x+22, g-15, 325, g-15)
    if left: d.text(35, g-56, left)
    if right: d.text(325, g-56, right)
    for k, t in enumerate(labels): d.text(100, g-40-16*(len(labels)-1-k), t, size=13)
    if top: d.text(255, g-40, top, size=13)
    if total: d.dim(35, g+24, 325, g+24, total, (0, 16))
    return d.svg()
add("fma-wep-03", level_spring("_A_", "_P_, 2 kg", [""]), "A 2 kg particle P on a rough table, joined to a fixed point A by a spring.")
add("phys-ocra-oscillations-007", level_spring("", "glider", ["_k_"], wall2=True, top="_k_"), "A glider held between two fixed points by two identical springs of force constant k.")
add("phys-edx-oscillations-012", level_spring("", "0.90 kg", [""], wall2=True), "A 0.90 kg trolley held between two fixed points by springs.")
def two_elastic(ab, m, l1="", l2="", ap=""):
    d = D(); y = 80; d.circ(35, y, 4, fill=True); d.circ(325, y, 4, fill=True); d.text(35, y-14, "_A_"); d.text(325, y-14, "_B_"); d.spring(35, y, 173, y, 9, 5); d.spring(187, y, 325, y, 9, 5); d.circ(180, y, 7, fill=True); d.text(180, y-16, m); d.dim(35, y+28, 325, y+28, ab, (0, 16)); d.text(104, y-18, l1, size=12); d.text(256, y-18, l2, size=12); d.text(180, y+70, "seen from above", size=12); return d.svg()
add("fmo-el-03", two_elastic("2.4 m", "0.5 kg"), "A 0.5 kg particle on a table between A and B, 2.4 m apart, joined to each by an elastic string.")
add("fmb-elas-02", two_elastic("2.0 m", "_P_", "0.6 m, 30 N", "0.8 m, 60 N"), "Particle P on a table between A and B, 2.0 m apart. String PA has natural length 0.6 m and modulus 30 N. String PB has natural length 0.8 m and modulus 60 N.")
def fall_spring():
    d = D(); x = 140; d.hatch(80, 230, 200, 230, 1); d.spring(x, 150, x, 230, 6, 14); d.line(x-24, 150, x+24, 150, w=3); d.rect(x-17, 42, 34, 28); d.text(x+26, 61, "2.0 kg", "start"); d.arrow(x, 74, x, 108); d.dim(x-46, 70, x-46, 150, "0.50 m", (-7, 5), "end"); d.text(x+30, 195, "_k_ = 400 N m⁻¹", "start"); return d.svg()
add("phys-ocrb-spacetimeand-009", fall_spring(), "A 2.0 kg mass 0.50 m above the top of an upright spring with k = 400 N m⁻¹.")
def fire():
    d = D(); x = 130; d.hatch(80, 170, 180, 170, 1); d.spring(x, 110, x, 170, 7, 12); d.circ(x, 100, 10); d.arrow(x, 84, x, 40); d.text(x+18, 105, "0.2 kg", "start"); d.dim(x+36, 112, x+36, 170, "0.45 m", (7, 5), "start"); return d.svg()
add("fmo-el-04", fire(), "A 0.2 kg ball on top of an upright spring squashed to a length of 0.45 m.")
def springs(par, mass, k):
    d = D(); x = 140; d.hatch(90, 25, 190, 25, -1)
    if par: d.spring(110, 25, 110, 110); d.spring(170, 25, 170, 110); d.line(100, 110, 180, 110, w=4); y = 128; d.line(x, 110, x, y); d.text(186, 72, k, "start")
    else: d.spring(x, 25, x, 90, 6); d.circ(x, 92, 2.5, fill=True); d.spring(x, 94, x, 160, 6); y = 160; d.text(x+16, 62, k, "start"); d.text(x+16, 130, k, "start")
    if mass: d.rect(x-17, y, 34, 26); d.text(x+26, y+18, mass, "start")
    return d.svg()
add("phys-edx-oscillations-021", springs(False, "120 g", "22 N m⁻¹"), "A 120 g magnet hanging from two springs joined end to end, each of stiffness 22 N m⁻¹.")
add("phys-edx-materials-014", springs(False, "", "_k_"), "Two springs of stiffness k joined end to end.")
add("phys-edx-materials-018", springs(True, "", "_k_"), "Two springs of stiffness k hanging side by side and joined at the bottom.")
add("phys-edx-materials-020", springs(True, "20 N", ""), "A 20 N load hanging from two springs side by side.")
add("phys-ocrb-creatingmode-008", springs(False, " ", ""), "A mass hanging from two springs joined end to end.")
def chute():
    d = D(); g = 170; d.path(f"M40,50 Q55,{g} 140,{g}", [(40, 50), (140, g)], w=3); d.hatch(140, g, 340, g, 1); d.circ(48, 52, 7, fill=True); d.text(62, 50, "2.5 kg", "start"); d.dim(22, 50, 22, g, "3.2 m", (-7, 5), "end"); d.dim(140, g+22, 320, g+22, "8.0 m", (0, 16)); d.text(240, g-10, "rough belt", size=12); d.text(100, g-52, "smooth chute", "start", 12); return d.svg()
add("fmb-wep-05", chute(), "A 2.5 kg parcel at the top of a smooth curved chute 3.2 m high, leading to a rough level belt. It travels 8.0 m along the belt.")
def sail():
    d = D(); d.hatch(20, 200, 300, 200, 1); d.rect(40, 180, 50, 14); d.text(65, 226, "boat", size=12); a = radians(32); x, y = 90, 184; ex, ey = x+175*cos(a), y-175*sin(a); d.line(x, y, ex, ey, w=1.5); d.line(x, y, x+95, y, w=1, dash=True); d.arc(x, y, 50, 0, 32, "32°", 68); d.person(ex+4, ey+20); d.path(f"M{n(ex-36)},{n(ey-52)} Q{n(ex+4)},{n(ey-92)} {n(ex+44)},{n(ey-52)} Z", [(ex-36, ey-74), (ex+44, ey-52)]); d.line(ex-34, ey-52, ex+2, ey-6, w=1); d.line(ex+42, ey-52, ex+6, ey-6, w=1); d.text((x+ex)/2-14, (y+ey)/2-8, "550 N", "end"); d.text(ex+22, ey+6, "870 N", "start"); return d.svg()
add("phys-ocrb-spacetimeand-017", sail(), "A boat pulling a parasailor with a rope at 32° to the horizontal. The rope's tension is 550 N. The parasailor and sail weigh 870 N.")

# ---- laminas ----
nm = lambda pts, w=1: [(x, y, f"_{t}_", ox, oy) for t, x, y, ox, oy in pts]
add("fma-com-01", lamina([(0, 0), (8, 0), (8, 4), (4, 4), (4, 6), (0, 6)], nm([("A", 0, 0, -11, 14), ("B", 8, 0, 11, 14), ("C", 8, 6, 11, -4), ("D", 0, 6, -11, -4)]), 26, [(0, 0, 8, 0, "8 cm", 0, 24), (0, 0, 0, 6, "6 cm", -26, 0), (4, 6, 8, 6, "4 cm", 0, -14), (8, 4, 8, 6, "2 cm", 26, 0)], cut=[(4, 4), (8, 4), (8, 6), (4, 6)]), "Rectangle ABCD, 8 cm by 6 cm, with a 4 cm by 2 cm rectangle cut out at corner C.")
add("fmo-cm-01", lamina([(0, 0), (6, 0), (6, 2), (4, 2), (4, 4), (0, 4)], (), 34, [(0, 0, 6, 0, "6 m", 0, 26), (0, 0, 0, 4, "4 m", -26, 0), (4, 4, 6, 4, "2 m", 0, -14), (6, 2, 6, 4, "2 m", 22, 0)], cut=[(4, 2), (6, 2), (6, 4), (4, 4)]).replace("</svg>", '<text x="49" y="182" font-size="14" fill="currentColor" stroke="none" text-anchor="middle" font-style="italic">O</text></svg>'), "A 6 m by 4 m rectangle with its bottom-left corner at O and a 2 m square cut out of the top-right corner.")
add("fmb-com-01", lamina([(0, 0), (6, 0), (6, 4), (4, 4), (4, 6), (0, 6)], nm([("A", 0, 0, -11, 14), ("B", 6, 0, 11, 14), ("C", 6, 6, 11, -4), ("D", 0, 6, -11, -4)]), 28, [(0, 0, 6, 0, "6_a_", 0, 26), (0, 0, 0, 6, "6_a_", -26, 0), (4, 6, 6, 6, "2_a_", 0, -14)], cut=[(4, 4), (6, 4), (6, 6), (4, 6)]), "Square ABCD of side 6a with a square of side 2a cut out at corner C.")
add("fm-n26-28", lamina([(0, 0), (6, 0), (6, 4), (4, 4), (4, 6), (0, 6)], nm([("A", 0, 0, -11, 14), ("B", 6, 0, 11, 14), ("C", 6, 6, 11, -4), ("D", 0, 6, -11, -4)]), 28, [(0, 0, 6, 0, "6 cm", 0, 26), (0, 0, 0, 6, "6 cm", -26, 0), (4, 6, 6, 6, "2 cm", 0, -14)], cut=[(4, 4), (6, 4), (6, 6), (4, 6)]), "Square ABCD of side 6 cm with a square of side 2 cm cut out at corner C.")
add("fm-d26-05", lamina([(4, 0), (6, 0), (6, 8), (10, 8), (10, 10), (0, 10), (0, 8), (4, 8)], (), 20, [(0, 10, 10, 10, "10 cm", 0, -14), (4, 0, 6, 0, "2 cm", 0, 16), (6, 0, 6, 8, "8 cm", 24, 0), (10, 8, 10, 10, "2 cm", 18, 0)]), "A T shape. The stem is 2 cm wide and 8 cm high. The bar on top is 10 cm wide and 2 cm high.")
add("fma-com-05", lamina([(0, 0), (8, 0), (0, 6)], nm([("A", 0, 0, -11, 14), ("B", 8, 0, 11, 14), ("C", 0, 6, -11, -2)]), 26, [(0, 0, 8, 0, "8 cm", 0, 24), (0, 0, 0, 6, "6 cm", -26, 0)], thin=True), "A wire bent into right-angled triangle ABC with AB 8 cm and AC 6 cm.")
add("fmo-cm-05", lamina([(0, 0), (8, 0), (8, 6), (0, 6)], nm([("A", 0, 0, -11, 14), ("B", 8, 0, 11, 14), ("C", 8, 6, 13, -5), ("D", 0, 6, -11, -4)]), 24, [(0, 0, 8, 0, "8 cm", 0, 24), (8, 0, 8, 6, "6 cm", 28, 0)], marks=[(8, 6, "")]), "Rectangle ABCD, 8 cm by 6 cm, with a particle attached at C.")
sq = lambda a, f, k=24: [(a*i/k, f(a*i/k)) for i in range(k+1)]
add("fma-com-02", lamina(sq(3, lambda x: x*x)+[(3, 0)], [(3, 0, "3", 0, 18), (2.1, 5.6, "_y_ = _x_²", -28, 0)], 26, axes=True), "The region under y = x² from x = 0 to x = 3.")
add("fmo-cm-02", lamina(sq(2, lambda x: x*x)+[(2, 0)], [(2, 0, "2", 0, 18), (1.3, 2.2, "_y_ = _x_²", -30, 0)], 45, axes=True), "The region under y = x² from x = 0 to x = 2.")
add("fmb-com-02", lamina([(0, 0)]+sq(2, lambda x: 4-x*x), [(2, 0, "2", 0, 18), (0, 4, "4", -10, 5), (1.4, 2.5, "_y_ = 4 − _x_²", 42, 0)], 45, axes=True), "The region in the first quadrant under y = 4 − x², from x = 0 to x = 2.")
def semi():
    d = D(); x, y, r = 160, 150, 100; d.path(f"M{x-r},{y} A{r},{r} 0 0 1 {x+r},{y} Z", [(x-r, y), (x+r, y-r)]); d.circ(x, y, 3, fill=True); d.text(x, y+18, "_O_"); d.text(x-r-12, y+5, "_A_"); d.text(x+r+12, y+5, "_B_"); d.dim(x, y, x+r*cos(.9), y-r*sin(.9), "_a_", (-8, -4), "end"); return d.svg()
add("fmb-com-05", semi(), "A wire bent into a semicircle of radius a with its diameter AB. O is the middle of AB.")

# ---- GCSE forces ----
add(both("gcse-cp-aqa-forces-n003"), flat("box", [("r", "20 N"), ("l", "12 N")]), "A box with a 20 N force to the right and 12 N of friction to the left.")
add(both("gcse-cp-aqa-forces-m003"), flat("boat", [("r", "800 N"), ("l", "650 N")], kind="boat"), "A boat with 800 N of thrust forwards and 650 N of water resistance backwards.")
add(both("gcse-phys-aqa-p2-t05-n003"), flat("car", [("r", "1000 N"), ("l", "300 N drag"), ("l", "200 N friction")], kind="car"), "A car with a 1000 N driving force forwards, and 300 N of drag and 200 N of friction backwards.")
def cross(f1, f2, u1=(1, 0), u2=(0, 1), k1=100, k2=100, compass=True, who="", ang=False):
    d = D(); x, y = 150, 140; d.circ(x, y, 7, fill=True)
    for (a, b), t, k in ((u1, f1, k1), (u2, f2, k2)): ex, ey = x+a*k, y-b*k; d.arrow(x+a*9, y-b*9, ex, ey); d.text(ex+8*a, ey+(5 if a else -8 if b > 0 else 18), t, "start" if a > 0 else "end" if a < 0 else "middle")
    sx, sy = u1[0] or u2[0], u1[1] or u2[1]; d.poly([(x+sx*20, y), (x+sx*20, y-sy*20), (x, y-sy*20)], closed=False, w=1)
    if compass: q = 280 if u1[0] > 0 else 250; d.arrow(q, 100-30, q, 40); d.text(q, 34, "N", size=12)
    return d.svg()
add(both("gcse-cp-aqa-forces-m004"), cross("6 N", "8 N", k1=75, k2=100), "Forces of 6 N east and 8 N north acting on an object.")
add(both("gcse-cp-aqa-forces-m032"), cross("5000 N", "5000 N", compass=False), "Two forces of 5000 N acting on a ship at right angles to each other.")
add("gcse-cp-aqa-forces-m052", cross("3000 N", "1000 N", (-1, 0), (0, -1), 110, 50), "Forces of 3000 N west and 1000 N south acting on a boat.")
add(both("gcse-phys-aqa-p2-t05-n022"), cross("4.0 N", "3.0 N", k1=100, k2=75), "Forces of 4.0 N east and 3.0 N north acting on an object.")
add("gcse-phys-aqa-p2-t05-n039", cross("150 N", "50 N", k1=120, k2=45, compass=False), "The rope's pull on a dinghy shown as 150 N horizontally and 50 N upwards.")
add("gcse-phys-aqa-p2-t05-n064", cross("200 N", "240 N", k1=85, k2=102, compass=False), "Forces of 240 N upwards and 200 N horizontally acting on a skydiver.")
def gears():
    d = D()
    def gear(cx, cy, r, t, off=0):
        p = []
        for k in range(t):
            for f, q in ((0, r-4), (.25, r-4), (.32, r+5), (.68, r+5), (.75, r-4)): a = 2*pi*(k+f+off)/t; p.append((cx+q*cos(a), cy+q*sin(a)))
        d.poly(p, w=1.3); d.circ(cx, cy, 3, fill=True)
    gear(60, 100, 20, 10, 0); gear(163, 100, 80, 40, 0.48); d.text(36, 146, "10 teeth", size=13); d.text(163, 80, "40 teeth", size=13); return d.svg()
add(both("gcse-phys-aqa-p2-t05-n031"), gears(), "A small gear with 10 teeth meshed with a large gear with 40 teeth.")

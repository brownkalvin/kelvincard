// Makes courses/paths/<subject id>.json: the order of small lessons on each course's path in Learn.
//   node courses/build-paths.mjs          rewrite every path (run after changing questions or lessons)
//   node courses/build-paths.mjs --check  only say what is wrong
// A path is a list of units. A unit has a term (0 to 5, two years) and stops. A stop has a topic, its own questions, and where its video starts: [lesson id, scene].
import fs from "node:fs"; import path from "node:path"; import vm from "node:vm"; import { fileURLToPath } from "node:url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), read = f=>fs.readFileSync(path.join(ROOT, f), "utf8"), check = process.argv.includes("--check");
const box = { LESSONS:[] }; vm.createContext(box);
for(const f of [...read("lessons/index.html").matchAll(/src="([\w-]+)\.js/g)].map(m=>m[1]).filter(f=>!["player", "cues", "theme"].includes(f))) vm.runInContext(read(`lessons/${f}.js`), box);
const lessonsFor = (sid, t)=>box.LESSONS.filter(l=>sid.startsWith(l.subjects) && [...l.topics].includes(t));
const sids = [...read("index.html").matchAll(/^  \{ id:"((?:gcse|alevel|comp|admissions)-[a-z-]+)", name/gm)].map(m=>m[1]);
const problems = [];

// ---------- A-Level Maths, in textbook order. [unit, topic, stop name, which questions, which lesson scene] ----------
const AF = /^(Algebra and functions|Functions and graphs|Graphs and transformations)$/, CO = /^(Coordinate geometry|Parametric)/, TR = /^Trigonometry$/, SQ = /^Sequences/, DI = /^Differentiation$/, IN = /^(Integration|Differential equations)$/, EL = /^Exponentials/, NM = /^Numerical/, VE = /^Vectors$/, DA = /^(Data presentation|Statistical sampling|Sampling)/, PR = /^Probability$/, DS = /^(Statistical distributions|Distributions)$/, HY = /ypothesis/, KI = /^(Kinematics|Projectiles)$/, FO = /^Forces/, MO = /^Moments$/;
const ALEVEL = [
  [1, "Algebra", AF, "Indices and surds", /surd|indices|index law|laws of ind|rationalis/i],
  [1, "Algebra", AF, "Quadratics and the discriminant", /discriminant|quadratic|completing the square/i, ["al-algebra", /completing|how many/]],
  [1, "Algebra", AF, "Equations and inequalities", /simultaneous|inequalit/i],
  [1, "Algebra", AF, "The factor theorem", /factor theorem|polynomial|algebraic division|cubic/i, ["al-algebra", /factor theorem/]],
  [1, "Proof", /^Proof$/, "Proof by deduction and exhaustion", /deduction|exhaustion|counter|even|odd|integer/i, ["al-proof", /deduction/]],
  [1, "Coordinate geometry", CO, "Straight lines", /straight line|perpendicular|line equation|linear/i],
  [1, "Coordinate geometry", CO, "Circles", /circle/i, ["al-circles", /centre/]],
  [1, "Sequences and series", SQ, "The binomial expansion", /binomial/i, ["al-sequences", /binomial/]],
  [1, "Trigonometry", TR, "Sine and cosine rules", /sine rule|cosine rule|triangle/i],
  [1, "Trigonometry", TR, "Trig graphs and simple equations", /graph|solve|equation/i, ["al-trig", /every solution/], 9],
  [1, "Vectors", VE, "Vectors in two dimensions", /./, ["al-vectors", /from A to B/], 9],
  [1, "Differentiation", DI, "First principles", /first principles/i, ["al-differentiation", /gradient of a curve/]],
  [1, "Differentiation", DI, "Tangents and normals", /tangent|normal/i],
  [1, "Differentiation", DI, "Stationary points", /stationary|turning|optimi|maximum|minimum|increasing|decreasing|second deriv|concav/i, ["al-differentiation", /turning points/], 5],
  [1, "Integration", IN, "The reverse power rule", /power|\\int[^_]{0,40}x\^|from a derivative|constant of integration/i, null, 6],
  [1, "Integration", IN, "Definite integrals and area", /area|definite|region/i, ["al-integration", /thin strips/], 7],
  [1, "Exponentials and logs", EL, "Laws of logs", /log/i, ["al-logs", /What a log|combining/], 6],
  [1, "Exponentials and logs", EL, "Equations with powers", /e\^|exponential eq|solve/i, ["al-logs", /unknown in the power/], 7],
  [1, "Exponentials and logs", EL, "Growth and decay models", /model|decay|growth|cool/i, ["al-logs", /decay/]],
  [1, "Data", DA, "Sampling", /sampl/i, ["al-sampling", /./]],
  [1, "Data", DA, "Averages and spread", /mean|standard deviation|outlier|quartile|box|variance|coding/i, ["al-spread", /./]],
  [1, "Data", DA, "Charts and correlation", /./, ["al-charts", /./], 9],
  [1, "Probability", PR, "Venn diagrams and tree diagrams", /venn|tree|independen|mutually/i, ["al-probability", /./], 6],
  [1, "Distributions", DS, "The binomial distribution", /binomial|discrete/i, ["al-distributions", /inomial/], 6],
  [1, "Hypothesis testing", HY, "Testing a proportion", /binomial|proportion/i, ["al-hypothesis", /./], 6],
  [1, "Kinematics", KI, "Constant acceleration", /constant acceleration|suvat|uniform|vertical|motion graph|velocity.time/i, ["al-kinematics", /./]],
  [1, "Forces", FO, "Newton's laws", /./, ["al-forces", /./], 9],
  [2, "Proof", /^Proof$/, "Proof by contradiction", /./, ["al-proof", /contradiction/], 9],
  [2, "Functions", AF, "Partial fractions", /partial fraction/i],
  [2, "Functions", AF, "Composite and inverse functions", /composite|inverse|domain|range|\bfg\(|\bgf\(/i, ["al-functions", /composite|inverse/]],
  [2, "Functions", AF, "Modulus and transforming graphs", /./, ["al-functions", /moving graphs/], 9],
  [2, "Sequences and series", SQ, "Arithmetic and geometric series", /./, ["al-sequences", /arithmetic|geometric/], 9],
  [2, "Sequences and series", SQ, "Recurrence and sigma notation", /recurrence|sigma|periodic|iterative|\\sum/i],
  [2, "Trigonometry", TR, "Radians, arcs and sectors", /radian|arc|sector/i],
  [2, "Trigonometry", TR, "Small angles", /small.angle|small and/i],
  [2, "Trigonometry", TR, "Identities and double angles", /./, ["al-trig", /identity/], 10],
  [2, "Trigonometry", TR, "R cos(θ + α) form", /R.?form|R ?\\?(cos|sin)|one wave|in the form \$?[RK]/i, ["al-trig", /one wave/]],
  [2, "Parametric equations", CO, "Parametric equations", /./, ["al-parametric", /parameter|rid of t/], 9],
  [2, "Differentiation", DI, "The chain rule", /chain|rate of change|connected rates|constant (rate|\d)/i, ["al-differentiation", /chain/], 6],
  [2, "Differentiation", DI, "Products and quotients", /product|quotient|\bxe\^/i, ["al-differentiation", /products/]],
  [2, "Differentiation", DI, "Implicit differentiation", /implicit|x\^2 ?\+ ?(\d?)xy|terms of \$?x\$? and \$?y/i],
  [2, "Differentiation", DI, "Mixed differentiation", /./, null, 9],
  [2, "Numerical methods", NM, "Locating roots", /change of sign|locat|root/i, ["al-numerical", /change of sign/], 6],
  [2, "Numerical methods", NM, "Iteration", /./, ["al-numerical", /iteration/], 9],
  [2, "Numerical methods", NM, "Newton-Raphson", /newton/i, ["al-numerical", /Newton/]],
  [2, "Integration", IN, "Integration by substitution", /substitut/i, ["al-integration", /substitution/]],
  [2, "Integration", IN, "Integration by parts", /by parts|\\ln ?x|xe\^/i, ["al-integration", /by parts/]],
  [2, "Integration", IN, "Integrating partial fractions", /partial fraction/i],
  [2, "Integration", IN, "Integrating trig functions", /trig|\\sin|\\cos|\\tan/i, null, 7],
  [2, "Integration", /^(Integration|Numerical)/, "The trapezium rule", /trapez/i],
  [2, "Integration", IN, "Differential equations", /differential eq|\\frac\{d[a-zA-Z]\}\{dt\}|rate/i, ["al-differential", /./], 5],
  [2, "Integration", IN, "Mixed integration", /./, null, 9],
  [2, "Vectors", VE, "Vectors in three dimensions", /3d|three dim|\\mathbf\{?k|\\begin\{pmatrix\}[^\\]*\\\\[^\\]*\\\\/i, ["al-vectors", /three dim/]],
  [2, "Probability", PR, "Conditional probability", /./, null, 9],
  [2, "Distributions", DS, "The normal distribution", /./, ["al-distributions", /ormal/], 9],
  [2, "Hypothesis testing", HY, "Testing a mean and correlation", /./, null, 9],
  [2, "Kinematics", KI, "Projectiles", /project/i, ["al-projectiles", /./]],
  [2, "Kinematics", KI, "Variable acceleration", /./, null, 9],
  [2, "Forces", FO, "Friction and slopes", /friction|slope|inclined|plane|rough/i],
  [2, "Moments", MO, "Moments", /./, ["al-moments", /./], 9]
];
// ---------- GCSE Maths, in the order the textbooks use ----------
const GCSE = {
 "gcse-maths-foundation":`Number|Place value, ordering and negatives;Written calculations;Order of operations;Rounding and estimation;Factors, multiples and primes;Money problems
Algebra|Expressions and simplifying;Expanding and factorising;Number machines;Formulae and substitution
Charts and tables|Two-way tables;Charts and diagrams;Scatter graphs
Fractions and percentages|Fractions, decimals and percentages;Percentages and interest;Using a calculator
Equations and sequences|Linear equations and inequalities;Sequences
Angles|Angles and polygons
Averages and sampling|Averages and range;Sampling
Area and units|Units and conversions;Area and perimeter;Volume and surface area
Graphs|Straight-line graphs
Transformations|Transformations
Ratio and proportion|Ratio;Proportion;Compound measures
Right-angled triangles|Pythagoras' theorem;Trigonometry
Probability|Basic probability;Frequency trees and relative frequency;Venn diagrams;Tree diagrams
Constructions and bearings|Constructions and loci;Bearings and scale drawings
Quadratics|Quadratic graphs;Quadratic equations
Powers and accuracy|Powers, roots and standard form;Error intervals
Similarity and vectors|Similarity and congruence;Vectors
Simultaneous equations|Simultaneous equations`,
 "gcse-maths-higher":`Number|Written calculations;Counting (product rule);Factors, multiples and primes;Powers, roots and standard form;Surds;Using a calculator
Algebra|Expanding and factorising;Linear equations and inequalities;Rearranging formulae;Sequences
Data|Averages and range;Scatter graphs
Fractions, ratio and percentages|Fractions, decimals and percentages;Recurring decimals;Ratio;Percentage change and interest
Angles and triangles|Angles and polygons;Pythagoras' theorem;Trigonometry
Graphs|Straight-line graphs
Area and accuracy|Area, volume and surface area;Bounds and error intervals
Transformations and constructions|Transformations;Bearings;Constructions and loci
Equations|Quadratic equations;Simultaneous equations
Probability|Basic probability;Tree diagrams;Venn diagrams and set notation;Conditional probability
Growth and rates|Growth and decay;Compound measures
Similarity|Similarity and congruence
More trigonometry|Sine and cosine rules
More statistics|Sampling;Cumulative frequency and box plots;Histograms
Equations and graphs|Quadratic and other graphs;Quadratic inequalities;Iteration
Circles|Circle theorems;Equation of a circle and tangents
More algebra|Algebraic fractions;Functions;Algebraic proof
Vectors|Vectors
Proportion and graphs|Direct and inverse proportion;Gradients and areas under graphs`,
 "gcse-maths-extended":`Number|Number types and sets;Powers, roots and standard form;Fractions, decimals and percentages;Money and everyday calculations;Bounds and error intervals
Algebra|Expressions and simplifying;Expanding and factorising;Linear equations and inequalities;Rearranging formulae
Angles and shapes|Angles and polygons;Similarity and congruence;Constructions and symmetry
Ratio and percentages|Ratio and proportion;Rates and compound measures;Percentages and interest
Straight lines|Straight-line graphs;Gradient, midpoint and length;Parallel and perpendicular lines
Statistics|Averages and range;Charts and diagrams;Scatter graphs
Indices and surds|Indices;Surds
Right-angled triangles|Pythagoras' theorem;Right-angled trigonometry;Bearings
Area and volume|Perimeter and area;Arcs and sectors;Surface area and volume
Probability|Basic probability;Tree diagrams and combined events;Venn diagrams and set notation;Conditional probability
Equations|Simultaneous equations;Quadratic equations;Algebraic fractions
Sequences and proportion|Sequences;Direct and inverse proportion;Exponential growth and decay
Transformations and vectors|Transformations;Vectors
Graphs and functions|Graphs of functions;Functions (composite and inverse);Differentiation
More trigonometry|Sine and cosine rules;Trigonometric graphs and equations;3D trigonometry
Circles and data|Circle theorems;Cumulative frequency and box plots;Histograms`
};
// ---------- maths competitions: by difficulty, then topic. The mock papers stay off the path, so they're new when students sit them. ----------
const SMC = ["Number", "Algebra", "Geometry", "Counting and logic"];
const COMP = {
 "comp-maths-smc":[["Questions 1 to 7", 0, SMC.map(t=>[t, t, 1, 7])], ["Questions 8 to 14", 1, SMC.map(t=>[t, t, 8, 14])], ["Questions 15 to 20", 3, SMC.map(t=>[t, t, 15, 20])], ["The last five", 4, SMC.map(t=>[t, t, 21, 25])]],
 "comp-maths-kangaroo":[["Senior Kangaroo", 0, ["Questions 1 to 5", "Questions 6 to 10", "Questions 11 to 15", "Questions 16 to 20"].map(t=>[t, t, 1, 20])]],
 "comp-maths-bmo":[["Your first proofs", 0, [["Algebra", "Sums of squares", 1, 1], ["Inequalities", "Bounding one bracket", 1, 1], ["Combinatorics", "What never changes", 1, 1]]], ["Number theory", 1, [["Number theory", "Factorising and remainders", 1, 2], ["Number theory", "Equations in integers", 3, 4]]], ["Algebra", 2, [["Algebra", "Functions and polynomials", 2, 4], ["Inequalities", "Harder inequalities", 2, 4]]], ["Geometry", 3, [["Geometry", "Circles and rotations", 2, 2], ["Geometry", "Bisectors and tangents", 3, 4]]], ["Combinatorics", 4, [["Combinatorics", "Pigeonholes and colourings", 2, 3], ["Combinatorics", "Winning a game", 4, 4]]]]
};
const SPLIT = /fractions, decimals|powers, roots|money|percent|growth|trigonometry$|^ratio|proportion|compound|area|volume|bounds|error/i;      // worth doing both without and with a calculator
const LATE = [["alevel-chemistry-aqa", /^(Thermodynamics|Rate equations|Redox and electrode|Acid-base|Period 3|Transition|Reactions of ions|Optical|Aldehydes|Carboxylic|Aromatic|Amines|Polymers|Amino|Organic synthesis|NMR)/]];
const SKILLS = /practical skill|maths and practical|biology maths|statistics and evaluating|literacy|data analysis|comprehension|challenge problems|working as a physicist|Development of practical/i;
const OPTION = (sid, t)=>/further-maths/.test(sid) ? /^(Further (Pure|Mech|Stat)|Decision|Mechanics|Statistics|Discrete|Numerical|Extra|Modelling|Additional)/i.test(t.category||"") : /^Options/.test(t.category||"");

const slug = s=>s.toLowerCase().normalize("NFD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);
const clean = s=>s.replace(/^\d+(\.\d+)*\s+/, "").replace(/^Challenge problems.*/, "Challenge problems");
const text = q=>`${q.subtopic||""} ${q.prompt}`;
const videos = (sid, t)=>lessonsFor(sid, t).map(l=>[l.id, 0]);

// Splits a big topic by its questions' own subtopics: the ones that come up most become stops, and the rest join the stop they share most words with.
function autoStops(sid, t){
  const qs = t.questions.filter(q=>q.prompt && q.solution); if(!qs.length) return [];
  const whole = [{ t:t.topic, n:clean(t.topic), q:qs.map(q=>q.id), v:videos(sid, t.topic) }];
  if(qs.length<11) return whole;
  const norm = s=>String(s||"").toLowerCase().replace(/[^a-z0-9 ]/g, " ").replace(/\b(\w{4,})s\b/g, "$1").replace(/\s+/g, " ").trim(), groups = new Map(), self = norm(clean(t.topic));
  qs.forEach(q=>{ const k = norm(q.subtopic); if(!k) return; if(!groups.has(k)) groups.set(k, { k, n:q.subtopic.trim(), q:[] }); groups.get(k).q.push(q); });
  const max = Math.min(9, Math.max(2, Math.floor(qs.length/5))), good = [...groups.values()].filter(g=>g.q.length>1 && g.n.length<=38 && g.k!==self && !/[;:$\\]|^(general|mixed|other)/i.test(g.n)).sort((a, b)=>b.q.length-a.q.length).slice(0, max-1);
  if(good.length<2) return whole;
  const kept = [...groups.values()].filter(g=>good.includes(g)), words = s=>new Set(norm(s).split(" ").filter(w=>w.length>3)), rest = [];
  qs.filter(q=>!kept.some(g=>g.q.includes(q))).forEach(q=>{ const w = words(q.subtopic||""), best = kept.map(g=>[g, [...words(g.n)].filter(x=>w.has(x)).length]).sort((a, b)=>b[1]-a[1])[0]; best[1] ? best[0].q.push(q) : rest.push(q); });
  const out = kept.map(g=>({ t:t.topic, n:/^pH\b/.test(g.n) ? g.n : g.n[0].toUpperCase()+g.n.slice(1), q:g.q.map(q=>q.id), v:[] }));
  if(rest.length>2) out.push({ t:t.topic, n:`More on ${clean(t.topic)[0].toLowerCase()===clean(t.topic)[0] || /^[A-Z]{2}/.test(clean(t.topic)) ? clean(t.topic) : clean(t.topic)[0].toLowerCase()+clean(t.topic).slice(1)}`, q:rest.map(q=>q.id), v:[] }); else rest.forEach(q=>out[out.length-1].q.push(q.id));
  out[0].v = videos(sid, t.topic); return out;
}
function mathsStops(t, sid){      // one stop, or one without a calculator and one with
  const qs = t.questions.filter(q=>q.prompt && q.solution), n = qs.filter(q=>q.calculator===false), c = qs.filter(q=>q.calculator===true), v = videos(sid, t.topic), name = clean(t.topic);
  if(!SPLIT.test(t.topic) || n.length<2 || c.length<2) return [{ t:t.topic, n:name, q:qs.map(q=>q.id), v }];
  const exact = v.filter(([id])=>id==="gf-exact-trig"), other = v.filter(([id])=>id!=="gf-exact-trig");
  return [{ t:t.topic, n:`${name}, no calculator`, q:qs.filter(q=>q.calculator!==true).map(q=>q.id), v:exact.length ? exact : v }, { t:t.topic, n:`${name}, with a calculator`, q:c.map(q=>q.id), v:exact.length ? other : v }];
}
function alevelMaths(sid, topics){
  const used = new Set(), stops = ALEVEL.map(([y, unit, re, n, match, vid, order = 1], i)=>({ y, unit, re, n, match, vid, order, i, q:[], t:null }));
  // The most particular rules pick first; the catch-all ones (order 9) take what is left.
  topics.forEach(t=>t.questions.filter(q=>q.prompt && q.solution).forEach(q=>{
    const able = stops.filter(s=>s.re.test(t.topic)).sort((a, b)=>a.order-b.order || b.y-a.y), sub = able.find(s=>s.order<9 && q.subtopic && s.match.test(q.subtopic)), any = sub || able.find(s=>s.match.test(text(q)));
    if(!any) return; any.q.push(q.id); (any.ts ??= {})[t.topic] = (any.ts[t.topic]||0)+1; used.add(q.id);
  }));
  const units = [], ofTopic = re=>topics.filter(t=>re.test(t.topic));
  stops.forEach(s=>{
    const ts = Object.entries(s.ts||{}).sort((a, b)=>b[1]-a[1]), topic = ts[0]?.[0] || ofTopic(s.re)[0]?.topic; if(!topic) return;
    let v = []; if(s.vid){ const l = box.LESSONS.find(l=>l.id===s.vid[0]); if(!l) problems.push(`no lesson ${s.vid[0]}`); else { const at = l.scenes.findIndex(x=>s.vid[1].test(x.title)); if(at<0) problems.push(`${s.n}: no scene like ${s.vid[1]} in ${l.id}`); if(sid.startsWith(l.subjects)) v = [[l.id, Math.max(0, at)]]; } }
    if(!s.q.length && !v.length) return;
    const name = s.y===2 && ALEVEL.some(a=>a[0]===1 && a[1]===s.unit) ? `${s.unit}, part 2` : s.unit; let u = units.find(u=>u.n===name && u.y===s.y); if(!u) units.push(u = { n:name, k:s.unit, y:s.y, s:[] });
    u.s.push({ t:topic, n:s.n, q:s.q, v });
  });
  topics.forEach(t=>{ const left = t.questions.filter(q=>q.prompt && q.solution && !used.has(q.id)); if(!left.length) return; const u = { n:clean(t.topic), y:2, s:[] }; for(let i = 0, size = left.length>12 ? 7 : 99, k = 1; i<left.length; i += size, k++) u.s.push({ t:t.topic, n:left.length>12 ? `${clean(t.topic)} ${k}` : clean(t.topic), q:left.slice(i, i+size).map(q=>q.id), v:k===1 ? videos(sid, t.topic) : [] }); units.push(u); });
  return units;
}
const TMUA_PATH = [
  [0, "Algebra and graphs", [
    ["Algebra and functions", "Algebra, quadratics and polynomials", ["al-algebra", 0]],
    ["Graphs and transformations", "Graphs, modulus and transformations", ["al-functions", 0]]
  ]],
  [1, "Geometry, sequences and trig", [
    ["Sequences and series", "Sequences, series and binomial", ["al-sequences", 0]],
    ["Coordinate geometry", "Coordinate geometry and circles", ["al-circles", 0]],
    ["Trigonometry", "Trigonometry and radians", ["al-trig", 0]]
  ]],
  [2, "Calculus and logarithms", [
    ["Exponentials and logarithms", "Exponentials and logarithms", ["al-logs", 0]],
    ["Differentiation", "Differentiation and turning points", ["al-differentiation", 0]],
    ["Integration", "Integration and areas", ["al-integration", 0]]
  ]],
  [3, "Paper 2: Logic and quantifiers", [
    ["Logic and statements", "Necessary, sufficient and iff", ["al-proof", 0]],
    ["Quantifiers and negation", "Quantifiers and negation", null]
  ]],
  [4, "Paper 2: Proof and errors", [
    ["Proof and counter-examples", "Proof and counter-examples", ["al-proof", 2]],
    ["Spotting errors in proofs", "Spotting errors in proofs", null]
  ]]
];
const ESAT_PATH = [
  [0, "Maths 1: Number and algebra", false, [
    ["M1: Number, indices and surds", "Number, indices and surds", ["gh-surds", 0]],
    ["M1: Ratio, proportion and percentages", "Ratio, proportion and percentages", ["percentages", 0]],
    ["M1: Algebra, quadratics and inequalities", "Algebra, quadratics and inequalities", ["quadratics", 0]]
  ]],
  [0, "Maths 1: Graphs, geometry and stats", false, [
    ["M1: Sequences, graphs and functions", "Sequences, graphs and functions", ["gh-graphs", 0]],
    ["M1: Geometry and trigonometry", "Geometry and trigonometry", ["gh-sine-cosine", 0]],
    ["M1: Statistics and probability", "Statistics and probability", ["gh-conditional", 0]]
  ]],
  [1, "Mathematics 2", true, [
    ["M2: Advanced algebra and binomial", "Advanced algebra and binomial", ["al-algebra", 0]],
    ["M2: Coordinate geometry and circles", "Coordinate geometry and circles", ["al-circles", 0]],
    ["M2: Exponentials and logarithms", "Exponentials and logarithms", ["al-logs", 0]],
    ["M2: Trigonometry and vectors", "Trigonometry and vectors", ["al-trig", 0]],
    ["M2: Differentiation and integration", "Differentiation and integration", ["al-differentiation", 0]]
  ]],
  [2, "Physics", true, [
    ["P: Mechanics and motion", "Mechanics and motion", ["al-kinematics", 0]],
    ["P: Work, energy and power", "Work, energy and power", ["al-forces", 0]],
    ["P: Electricity and circuits", "Electricity and circuits", null],
    ["P: Waves and optics", "Waves and optics", null],
    ["P: Thermal, matter, fields and nuclear", "Thermal, matter, fields and nuclear", null]
  ]],
  [3, "Chemistry", true, [
    ["C: Atomic structure and bonding", "Atomic structure and bonding", null],
    ["C: Stoichiometry and moles", "Stoichiometry and moles", null],
    ["C: Energetics and kinetics", "Energetics and kinetics", null],
    ["C: Equilibria, acids and redox", "Equilibria, acids and redox", null],
    ["C: Organic chemistry", "Organic chemistry", null]
  ]],
  [4, "Biology", true, [
    ["B: Cell biology and transport", "Cell biology and transport", null],
    ["B: Biological molecules and enzymes", "Biological molecules and enzymes", null],
    ["B: Genetics and evolution", "Genetics and evolution", null],
    ["B: Animal and plant physiology", "Animal and plant physiology", null],
    ["B: Immunity and ecology", "Immunity and ecology", null]
  ]]
];
function admissionsUnits(sid, topics){
  const spec = sid==="admissions-tmua" ? TMUA_PATH : ESAT_PATH;
  const byName = new Map(topics.map(t=>[t.topic, t]));
  return spec.map(entry=>{
    const [y, n, opt, list] = sid==="admissions-tmua" ? [entry[0], entry[1], false, entry[2]] : entry;
    const s = list.map(([topicName, stopName, vid])=>{
      const t = byName.get(topicName);
      if(!t){ problems.push(`${sid}: missing topic "${topicName}"`); return null; }
      const v = vid && box.LESSONS.some(l=>l.id===vid[0]) ? [vid] : [];
      return { t:t.topic, n:stopName, q:t.questions.filter(q=>q.prompt && q.solution).map(q=>q.id), v };
    }).filter(Boolean);
    return { n, y, fixedY:true, ...(opt ? { o:1 } : {}), s };
  });
}
function build(sid){
  const j = JSON.parse(read(`questions/${sid}.json`)), topics = (Array.isArray(j) ? j : j.topics).filter(t=>t.questions?.some(q=>q.prompt && q.solution)); let units = [];
  if(/^admissions-/.test(sid)) units = admissionsUnits(sid, topics);
  else if(COMP[sid]) units = COMP[sid].map(([n, y, list])=>({ n, y, s:list.map(([t, name, a, b])=>({ t, n:name, v:[], q:(topics.find(x=>x.topic===t)?.questions||[]).filter(q=>q.level>=a && q.level<=b).map(q=>q.id) })) }));
  else if(/^alevel-maths/.test(sid)) units = alevelMaths(sid, topics);
  else if(GCSE[sid]){
    const seen = new Set(); units = GCSE[sid].split("\n").map(line=>{ const [n, list] = line.split("|"); return { n, s:list.split(";").flatMap(name=>{ const t = topics.find(t=>t.topic===name); if(!t){ problems.push(`${sid}: no topic "${name}"`); return []; } seen.add(name); return mathsStops(t, sid); }) }; });
    topics.filter(t=>!seen.has(t.topic)).forEach(t=>{ if(!SKILLS.test(t.topic)) problems.push(`${sid}: "${t.topic}" isn't in the order`); units.push({ n:clean(t.topic), s:autoStops(sid, t) }); });
  } else {
    const most = Math.max(2, Math.min(6, Math.ceil(topics.filter(t=>!SKILLS.test(t.topic) && !OPTION(sid, t)).length/8))), late = LATE.find(([s])=>s===sid)?.[1], rank = t=>SKILLS.test(t.topic) ? 3 : OPTION(sid, t) ? 2 : late?.test(t.topic) ? 1 : 0, sorted = topics.map((t, i)=>[t, i]).sort((a, b)=>rank(a[0])-rank(b[0]) || a[1]-b[1]).map(x=>x[0]);
    // A split topic is its own unit. Small ones in a row from the same area share a unit of up to six stops.
    sorted.forEach(t=>{ const s = autoStops(sid, t), area = t.group || t.category || "", last = units[units.length-1], o = rank(t)===2; if(s.length>1){ units.push({ n:clean(t.topic), s, ...(o ? { o:1 } : {}) }); return; }
      if(last?.area===area && last.s.length<most && !!last.o===o && !SKILLS.test(t.topic)) last.s.push(...s); else units.push({ n:"", area, s:[...s], ...(o ? { o:1 } : {}) }); });
    const count = {}; units.forEach(u=>{ if(u.area!==undefined) u.n = u.s.length===1 ? u.s[0].n : clean(u.area).replace(/^(Core|Topics|Modules|Storylines|Core Pure|Paper \d.*)$/, "") || u.s[0].n; });
    units.forEach(u=>{ (count[u.n] ??= []).push(u); }); Object.values(count).forEach(l=>{ if(l.length>1) l.forEach((u, i)=>{ u.k = u.n; u.n = `${u.n}, part ${i+1}`; }); }); units.forEach(u=>delete u.area);
  }
  units = units.filter(u=>u.s.length); const ids = new Set();
  units.forEach(u=>u.s.forEach(s=>{ let i = slug(s.n===clean(s.t) ? s.t : `${s.t} ${s.n}`), k = 2; while(ids.has(i)) i = i.replace(/-\d+$/, "")+"-"+k++; ids.add(i); s.i = i; }));
  // Terms: share the stops out over two years. A-Level Maths keeps its first-year units in the first three terms.
  const spread = (list, from, terms)=>{ const n = list.reduce((a, u)=>a+u.s.length, 0); let at = 0; list.forEach(u=>{ u.y = from+Math.min(terms-1, Math.floor((at+u.s.length/2)/n*terms)); at += u.s.length; }); }, main = units.filter(u=>!u.o);
  if(COMP[sid] || units.some(u=>u.fixedY)); else {
    if(main.some(u=>u.y)){ const one = main.filter(u=>u.y===1), two = main.filter(u=>u.y===2); spread(one, 0, 3); spread(two, 3, 3); } else spread(main, 0, 6);
    units.filter(u=>u.o).forEach(u=>{ u.y = 5; });
  }
  const all = new Set(topics.filter(t=>!(COMP[sid] && /^Mock/.test(t.topic))).flatMap(t=>t.questions.filter(q=>q.prompt && q.solution).map(q=>q.id))), got = units.flatMap(u=>u.s.flatMap(s=>s.q)); if(got.length!==all.size || new Set(got).size!==all.size) problems.push(`${sid}: ${got.length} questions placed, ${all.size} in the bank`);
  return units.map(u=>({ n:u.n, ...(u.k && u.k!==u.n ? { k:u.k } : {}), y:u.y, ...(u.o ? { o:1 } : {}), s:u.s.map(s=>({ i:s.i, n:s.n, t:s.t, q:s.q, ...(s.v.length ? { v:s.v } : {}) })) }));
}
if(!check) fs.mkdirSync(path.join(ROOT, "courses/paths"), { recursive:true });
for(const sid of sids){ const units = build(sid), out = JSON.stringify(units), file = path.join(ROOT, `courses/paths/${sid}.json`);
  if(check){ if(!fs.existsSync(file) || fs.readFileSync(file, "utf8")!==out) problems.push(`${sid}: path is out of date`); } else fs.writeFileSync(file, out);
  const s = units.flatMap(u=>u.s); console.log(sid.padEnd(42), units.length, "units", s.length, "stops", s.filter(x=>x.v).length, "with video", Math.round(out.length/1024)+"KB", "terms", [0,1,2,3,4,5].map(t=>units.filter(u=>u.y===t && !u.o).reduce((n, u)=>n+u.s.length, 0)).join("/")); }
console.log(problems.length ? "\nPROBLEMS\n"+problems.join("\n") : "\nno problems"); process.exit(problems.length ? 1 : 0);

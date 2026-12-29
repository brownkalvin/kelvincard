{
const boards = (e, a = e, o = a, m = o)=>[["alevel-maths", e, "Edexcel"], ["alevel-maths-aqa", a, "AQA"], ["alevel-maths-ocr-a", o, "OCR A"], ["alevel-maths-ocr-b-mei", m, "OCR MEI"]];
const stats = l=>LESSONS.push({ group:"A-Level Maths: Statistics", tier:"A-Level", subjects:"alevel-maths", paced:1, ...l }), mech = l=>LESSONS.push({ group:"A-Level Maths: Mechanics", tier:"A-Level", subjects:"alevel-maths", paced:1, ...l });

// Exact binomial bar chart helper for alevel-applied statistics lessons.
const binomP = (n, p)=>{ const a = []; let c = 1; for(let k = 0; k<=n; k++){ if(k) c = c*(n-k+1)/k; a.push(c*p**k*(1-p)**(n-k)); } return a; };
const binomChart = (s, id, [l, t, w, h], n, p, o = {})=>{
  const ps = binomP(n, p), maxP = o.maxP || Math.max(...ps)*1.18, step = w/(n+1), bw = Math.max(10, step*.66), y0 = t+h;
  s.line(id+"ax", l, y0, l+w, y0, { stroke:"sub", width:2.2 });
  const bars = ps.map((v, k)=>{
    const cx = l+(k+.5)*step, bh = Math.max(2, v/maxP*h), top = y0-bh, c = o.hi && o.hi.includes(k) ? (o.hiC||"b") : (o.c||"a");
    s.rect(id+"b"+k, cx-bw/2, top, bw, bh, { fill:c, fade:o.hi && o.hi.includes(k) ? .55 : .25, stroke:c, width:2, rx:3 });
    if(!o.skipX || k%o.skipX===0) s.text(id+"x"+k, String(k), cx, y0+20, { size:16, c:"sub" });
    return { cx, top, bh, v };
  });
  let hiN = 0;
  return { bars, y0, bw, hi(ks, c = "b"){ const tag = ++hiN; ks.forEach(k=>{ const b = bars[k]; s.rect(id+"h"+tag+"_"+k, b.cx-bw/2, b.top, bw, b.bh, { fill:c, fade:.55, stroke:c, width:2.4, rx:3, enter:"fade" }); }); } };
};

const vennBase = s=>{
  s.rect("box", 24, 82, 282, 238, { fill:"sub", fade:.06, stroke:"sub", width:2, rx:10 });
  s.dot("f", 125, 198, 76, { fill:"a", fade:.18, stroke:"a", width:3 });
  s.dot("s", 205, 198, 76, { fill:"b", fade:.18, stroke:"b", width:3 });
  s.text("ft", "F", 62, 122, { size:25, c:"a", bold:true });
  s.text("st", "S", 268, 122, { size:25, c:"b", bold:true });
};

stats({ id:"al-probability", sound:2, title:"Probability and Venn diagrams", card:"P(A|B) = @f{P(A ∩ B)}{P(B)}", blurb:"Venn diagrams, independence and conditional probability.", topics:["Probability"], practise:boards("Probability"),
  prior:[{ ...type("P(rain) = 0.3. What is P(no rain)?", 0.7, "They add up to 1."), why:"The two probabilities add up to 1, so it's 1 − 0.3 = 0.7." }, { ...type("What is 0.4 × 0.5?", 0.2, "4 × 5 = 20, then two decimal places."), why:"0.4 × 0.5 = 0.20." }],
  scenes:[
  scene({ title:"Example 1: a Venn diagram", fig:true, gap:60 },
    ["In a year group, the chance a student studies French is 0.4, Spanish is 0.3, and both is 0.1.", "#P(F) = 0.4,  P(S) = 0.3", vennBase],
    ["Always start in the middle, with both. That's 0.1.", "P(F ∩ S) = 0.1", { draw:s=>{ s.at(.3, ()=>{ s.text("m", "0.1", 165, 206, { size:24, bold:true }); s.ring("rm", 165, 198, 24, { c:"c" }); s.point("pm", 165, 174, 165, 106, "start here", { c:"c", size:17 }); }); }, ask:type("What goes in the French-only part?", 0.3, "0.4 is the whole French circle.", { slips:[[0.4, "0.4 is the whole circle. Take off the 0.1 in the middle."]] }) }],
    ["French is 0.4 in total, so take off 0.1 to get 0.3 for French only.", `"only" F = 0.4 − 0.1 = 0.3`, s=>{ s.hide("pm", "rm"); s.at(.3, ()=>{ s.text("l", "0.3", 88, 206, { size:24, bold:true }); s.arc("af", 155, 182, 95, 182, 34, "− 0.1", { c:"a", size:17 }); }); }],
    ["Do the same for Spanish. 0.3 minus 0.1 leaves 0.2.", `"only" S = 0.3 − 0.1 = 0.2`, s=>{ s.hide("af"); s.at(.3, ()=>{ s.text("r", "0.2", 242, 206, { size:24, bold:true }); s.arc("as", 175, 182, 235, 182, -34, "− 0.1", { c:"b", size:17 }); }); }],
    ["Add the three parts inside the circles. That comes to 0.6.", "0.3 + 0.1 + 0.2 = 0.6", s=>{ s.hide("as"); s.at(.4, ()=>s.callout("cin", 165, 352, "inside circles = 0.6", { c:"a", size:17 })); }],
    ["All probabilities add to 1, so 0.4 study neither.", `!P("neither") = 1 − 0.6 = 0.4`, s=>{ s.hide("cin"); s.at(.35, ()=>{ s.text("n", "0.4", 268, 304, { size:24, bold:true, c:"c" }); s.ring("rn", 268, 296, 22, { c:"c" }); s.point("pn", 246, 296, 150, 296, "outside", { c:"c", size:17 }); }); }]),
  scene({ title:"Example 2: given that", fig:true, gap:60 },
    ["A student studies Spanish. What's the chance they study French as well?", "#P(F ∣ S)", { say:"A student studies Spanish. What's the chance they study French as well?", draw:s=>{ vennBase(s); s.text("m", "0.1", 165, 206, { size:24, bold:true }); s.text("l", "0.3", 88, 206, { size:24, bold:true }); s.text("r", "0.2", 242, 206, { size:24, bold:true }); s.text("n", "0.4", 268, 304, { size:24, bold:true }); } }],
    ["\"Given Spanish\" means we only look inside the Spanish circle, which has total 0.3.", "P(S) = 0.3", { say:"Given Spanish, means we only look inside the Spanish circle, which has total nought point three.", draw:s=>{ s.dim("f", "ft", "l", "n"); s.at(.3, ()=>{ s.ring("rs", 205, 198, 80, { c:"b", width:3.5 }); s.callout("cs", 185, 350, "only inside S (0.3)", { c:"b", size:17 }); }); } }],
    ["Divide the overlap by the total for Spanish.", "P(F ∣ S) = @f{P(F ∩ S)}{P(S)}", { draw:s=>s.at(.35, ()=>s.point("pi", 165, 186, 118, 108, "both: 0.1", { c:"c", size:17 })), ask:type("Work out 0.1 ÷ 0.3, to 2 decimal places.", 0.333, "It's a third.", { within:.0045 }) }],
    ["Put in the numbers: 0.1 divided by 0.3.", "@f{0.1}{0.3}", s=>s.at(.4, ()=>s.spot("sp", "w3", { c:"c" }))],
    ["That simplifies neatly to one third.", "!P(F ∣ S) = @f{1}{3}"]),
  scene("Example 3: independent?",
    ["Two events are independent if one doesn't affect the other.", "#P(A ∩ B) = P(A) × P(B)", { say:"Two events are independent if one doesn't affect the other. Then you can multiply their probabilities." }],
    ["Test French and Spanish by multiplying their separate probabilities.", "P(F) × P(S) = 0.4 × 0.3"],
    ["0.4 times 0.3 is 0.12.", "0.4 × 0.3 = 0.12", pick("Are French and Spanish independent?", "No, because 0.12 isn't 0.1", "Yes, because some students do both", "That only shows they overlap.", "Yes, because 0.4 + 0.3 is less than 1", "That doesn't test independence.")],
    ["Compare that with the overlap we were given, which is 0.1.", "P(F ∩ S) = 0.1", s=>s.at(.45, ()=>s.callout("cmp", 320, 378, "0.12 does not equal 0.1", { c:"bad", size:18 }))],
    ["They don't match, so French and Spanish are not independent.", "!0.12 ≠ 0.1"]),
  scene({ title:"Another way: a two-way table", fig:true, gap:60 },
    ["If a Venn diagram feels awkward, imagine 100 students in a two-way table.", `#"100 students"`, s=>{
      s.line("h1", 32, 146, 294, 146, { stroke:"sub", width:2.2 }); s.line("h2", 32, 194, 294, 194, { stroke:"sub", width:1.6 }); s.line("h3", 32, 242, 294, 242, { stroke:"sub", width:2.2 });
      s.line("v1", 92, 102, 92, 288, { stroke:"sub", width:2.2 }); s.line("v2", 158, 102, 158, 288, { stroke:"sub", width:1.6 }); s.line("v3", 224, 102, 224, 288, { stroke:"sub", width:2.2 });
      s.text("cs", "S", 125, 134, { size:21, c:"b", bold:true }); s.text("cns", "not S", 191, 134, { size:17, c:"sub" }); s.text("ct", "Tot", 259, 134, { size:18, c:"sub" });
      s.text("rf", "F", 62, 178, { size:21, c:"a", bold:true }); s.text("rnf", "not F", 62, 226, { size:17, c:"sub" }); s.text("rt", "Tot", 62, 274, { size:18, c:"sub" });
    }],
    ["Put in what we know: 40 French, 30 Spanish, 10 both, and 100 altogether.", "40,  30,  10", s=>s.at(.3, ()=>{
      s.text("n10", "10", 125, 178, { size:22, bold:true, c:"c" }); s.text("n40", "40", 259, 178, { size:21, c:"a" });
      s.text("n30", "30", 125, 274, { size:21, c:"b" }); s.text("n100", "100", 259, 274, { size:21, bold:true });
    })],
    ["Fill the remaining gaps so every row and column adds up.", `"fill the gaps"`, s=>s.at(.3, ()=>{
      s.text("n30a", "30", 191, 178, { size:21 }); s.text("n20", "20", 125, 226, { size:21 }); s.text("n40a", "40", 191, 226, { size:21 });
      s.text("n60", "60", 259, 226, { size:21, c:"sub" }); s.text("n70", "70", 191, 274, { size:21, c:"sub" });
    })],
    ["For French given Spanish, look only down the Spanish column.", `"in" S: 10 "of" 30`, s=>s.at(.3, ()=>{ s.spot("scol", [96, 106, 58, 180], { c:"b", pad:0 }); s.ring("r10", 125, 171, 19, { c:"c" }); })],
    ["That's 10 out of 30, which is a third again.", "!@f{10}{30} = @f{1}{3}"]),
  scene("Now you try",
    ["Your turn. P(A) = 0.5, P(B) = 0.6 and P(both) = 0.3. Find the chance of A or B or both.", "#P(A ∪ B)", { say:"Your turn. The chance of Eh is nought point five, of B is nought point six, and of both is nought point three. Find the chance of Eh, or B, or both.", ask:type("P(A or B) =", 0.8, "Add them, then take off what you counted twice.", { slips:[[1.1, "A probability can't be more than 1. You counted the middle twice."]] }) }],
    ["Add 0.5 and 0.6, then take off the overlap of 0.3 to get 0.8.", "!0.5 + 0.6 − 0.3 = 0.8"],
    ["Last one. With the same numbers, find P(A given B).", "#P(A ∣ B)", { say:"Last one. With the same numbers, find the probability of Eh, given B.", ask:type("P(A given B) =", 0.5, "0.3 ÷ 0.6") }],
    ["Divide the overlap 0.3 by P(B), which is 0.6, to get 0.5.", "!@f{0.3}{0.6} = 0.5", { say:"Divide the overlap nought point three by the probability of B, which is nought point six, to get nought point five." }],
    ["That matches P(A) on its own, so A and B are independent.", "~P(A ∣ B) = P(A)", { say:"That matches the probability of Eh on its own, so Eh and B are independent.", draw:s=>s.at(.5, ()=>s.spot("sind", "w4", { c:"c" })) }])] });

const normF = (mu, sd)=>x=>Math.exp(-(((x-mu)/sd)**2)/2)/(sd*Math.sqrt(2*Math.PI));
stats({ id:"al-distributions", sound:2, title:"Binomial and normal distributions", card:"X ~ N(μ, σ^{2})", blurb:"When to use each one, how to find probabilities, and working backwards.", topics:["Statistical distributions", "Distributions"], practise:boards("Statistical distributions", "Statistical distributions", "Distributions", "Distributions"),
  prior:[{ ...type("How many ways can you choose 2 things from 5?", 10, "It's ⁵C₂ on your calculator."), why:"⁵C₂ = 10." }, { ...type("What is 0.2² to 2 decimal places?", 0.04, "0.2 × 0.2"), why:"0.2 × 0.2 = 0.04." }],
  scenes:[
  scene({ title:"Example 1: binomial", fig:true, gap:58 },
    ["A spinner lands on red with probability 0.2. It's spun 5 times. Find the chance of 2 reds.", "#X ~ B(5, 0.2)", { say:"A spinner lands on red with probability nought point two. It's spun five times. Find the chance of two reds.", draw:s=>{ s.bc = binomChart(s, "b", [26, 125, 268, 195], 5, .2); } }],
    ["It's binomial: fixed number of spins, red or not, constant chance, and independent.", "", s=>s.at(.3, ()=>s.callout("bcond", 160, 96, "fixed n, constant p", { c:"a", size:17 }))],
    ["One order with 2 reds and 3 non-reds has probability 0.2² times 0.8³.", "0.2^{2} × 0.8^{3}", { draw:s=>{ s.bc.hi([2], "b"); s.at(.4, ()=>s.point("p2", s.bc.bars[2].cx, s.bc.bars[2].top, 224, 152, "X = 2", { c:"b", size:18 })); }, ask:type("How many different orders are there for 2 reds in 5 spins?", 10, "Choose 2 places from 5.", { slips:[[20, "The two reds are the same as each other, so halve it."]] }) }],
    ["There are 10 ways to pick 2 spins from 5, so multiply by 10.", "10 × 0.2^{2} × 0.8^{3}"],
    ["Work out the powers: 0.2² is 0.04 and 0.8³ is 0.512.", "10 × 0.04 × 0.512"],
    ["Multiply them to get 0.2048, or 0.205 to 3 decimal places.", "!P(X = 2) = 0.205", s=>s.at(.4, ()=>s.callout("bp", 222, 195, "0.205", { c:"c", size:18 }))]),
  scene({ title:"Example 2: normal", fig:true, gap:60 },
    ["Heights are normally distributed, with mean 170 cm and standard deviation 8 cm.", "#X ~ N(170, 8^{2})", s=>{ const f = s.nf = normF(170, 8), g = s.g1 = graph(s, "g", [20, 115, 278, 195], [142, 198], [0, .055]); g.curve("n", f); s.line("ml", g.X(170), g.Y(0), g.X(170), g.Y(f(170)), { stroke:"sub", width:2, dash:"5 5" }); s.text("mu", "170", g.X(170), 334, { size:21 }); s.at(.5, ()=>s.point("pmu", g.X(170), g.Y(f(170)), 96, 110, "mean", { c:"a", size:17 })); }],
    ["What's the chance someone is taller than 178 cm? That's the shaded area to the right.", "P(X > 178)", { say:"What's the chance someone is taller than a hundred and seventy eight centimetres? That's the shaded area to the right.", draw:s=>{ const g = s.g1; s.at(.35, ()=>{ g.area("a", s.nf, 178, 198, { fill:"b" }); s.line("l178", g.X(178), g.Y(0), g.X(178), g.Y(s.nf(178)), { stroke:"b", width:2.5 }); s.text("t178", "178", g.X(178)+8, 334, { size:20, c:"b" }); }); }, ask:type("How many standard deviations above the mean is 178?", 1, "178 − 170 = 8") }],
    ["178 is 8 cm above 170, which is 1 standard deviation. So z = 1.", "z = @f{178 − 170}{8} = 1", s=>{ const g = s.g1; s.at(.35, ()=>s.arc("asd", g.X(170), 278, g.X(178), 278, -26, "+1σ", { c:"b", size:17 })); }],
    ["Your calculator gives the right-tail area as 0.159, or about 16%.", "!P(X > 178) = 0.159", s=>{ const g = s.g1; s.at(.4, ()=>s.point("pt", g.X(185), g.Y(.009), 240, 172, "0.159", { c:"c", size:18 })); }]),
  scene({ title:"Example 3: working backwards", fig:true, gap:60 },
    ["How tall do you have to be to be in the tallest 5%?", "#P(X > h) = 0.05", s=>{ const f = s.nf = normF(170, 8), g = s.g1 = graph(s, "g", [20, 115, 278, 195], [142, 198], [0, .055]); g.curve("n", f); g.area("t5", f, 183.16, 198, { fill:"b" }); s.text("mu", "170", g.X(170), 334, { size:20 }); s.text("th", "h", g.X(183.16), 334, { size:21, c:"b", bold:true }); s.at(.45, ()=>s.point("p05", g.X(188), g.Y(.005), 248, 195, "5%", { c:"b", size:18 })); }],
    ["If 5% are above h, then 95% are below h.", "P(X < h) = 0.95", s=>{ const g = s.g1; s.at(.35, ()=>s.point("p95", g.X(164), g.Y(.024), 84, 128, "95% below", { c:"a", size:17 })); }],
    ["Use inverse normal with area 0.95. That gives z = 1.645.", "z = 1.645"],
    ["So h is 1.645 standard deviations above the mean of 170.", "h = 170 + 1.645 × 8", type("What is h, to the nearest whole number?", 183, "1.645 × 8 = 13.16", { within:.2 })],
    ["170 plus 13.16 is 183.2 cm.", "!h = 183.2", { say:"A hundred and seventy plus thirteen point one six is a hundred and eighty three point two centimetres.", draw:s=>s.at(.4, ()=>s.ring("rh", s.g1.X(183.16), s.g1.Y(0), 12, { c:"c" })) }]),
  scene({ title:"Another way: 68, 95, 99.7", fig:true, gap:58 },
    ["You can check normal answers in your head. About 68% lie within 1σ of the mean.", `68% "within" 1σ`, { say:"You can check normal answers in your head. About sixty eight percent lie within one standard deviation of the mean.", draw:s=>{ const f = s.nf = normF(0, 1), g = s.g1 = graph(s, "g", [20, 115, 278, 195], [-3.4, 3.4], [0, .46]); g.curve("n", f); g.area("a1", f, -1, 1, { fill:"a", fade:.28 }); s.text("t0", "μ", g.X(0), 334, { size:20 }); s.text("tm1", "−1σ", g.X(-1), 334, { size:16, c:"sub" }); s.text("tp1", "+1σ", g.X(1), 334, { size:16, c:"sub" }); s.at(.4, ()=>s.callout("c68", g.X(0), 236, "68%", { c:"a", size:18 })); } }],
    ["That leaves 32% outside, so 16% at each end. That matches 0.159.", "32% ÷ 2 = 16%", s=>{ const g = s.g1, f = s.nf; s.at(.3, ()=>{ g.area("tl", f, -3.4, -1, { fill:"b" }); g.area("tr", f, 1, 3.4, { fill:"b" }); s.point("pr", g.X(1.6), g.Y(.07), 245, 190, "16%", { c:"b", size:17 }); }); }],
    ["About 95% lie within 2σ, and 99.7% within 3σ.", `95% "within" 2σ | 99.7% "within" 3σ`, { say:"About ninety five percent lie within two standard deviations, and ninety nine point seven percent within three.", draw:s=>{ const g = s.g1; s.at(.3, ()=>{ s.line("l2a", g.X(-2), g.Y(0), g.X(-2), g.Y(.34), { stroke:"c", width:2, dash:"5 5" }); s.line("l2b", g.X(2), g.Y(0), g.X(2), g.Y(.34), { stroke:"c", width:2, dash:"5 5" }); s.callout("c95", g.X(0), 108, "95% within ±2σ", { c:"c", size:16 }); }); } }],
    ["For a large binomial, you can approximate with a normal using these formulas.", "~μ = np,  σ^{2} = np(1 − p)", { say:"For a large binomial, you can approximate with a normal, with mean n p, and variance n p times one minus p." }]),
  scene("Now you try",
    ["Your turn. A fair coin is thrown 4 times. What's the chance of exactly 4 heads?", "#X ~ B(4, 0.5)", { say:"Your turn. A fair coin is thrown four times. What's the chance of exactly four heads?", ask:type("P(X = 4) =", 0.0625, "0.5 × 0.5 × 0.5 × 0.5", { within:.0006 }) }],
    ["There's only one order, so it's 0.5 to the power 4, which is 0.0625.", "!0.5^{4} = 0.0625"],
    ["Last one. X is normal with mean 50 and standard deviation 4. Find z when x = 44.", "#X ~ N(50, 4^{2})", type("z =", -1.5, "z = (44 − 50) ÷ 4", { slips:[[1.5, "44 is below the mean, so z is negative."]] })],
    ["First subtract the mean: 44 minus 50 is −6.", "44 − 50 = −6", { say:"First subtract the mean: forty four minus fifty is minus six." }],
    ["Now divide by the standard deviation 4 to get −1.5.", "!z = @f{−6}{4} = −1.5", { say:"Now divide by the standard deviation four to get minus one point five." }])] });

stats({ id:"al-hypothesis", sound:2, title:"Hypothesis testing", card:"H_{0}: p = 0.5", blurb:"Set up a test, find the probability, and write a conclusion that gets the marks.", topics:["Statistical hypothesis testing", "Hypothesis testing"], practise:boards("Statistical hypothesis testing", "Statistical hypothesis testing", "Hypothesis testing", "Hypothesis testing"),
  prior:[{ ...pick("X is B(10, 0.5). Which event is \"at least 8\"?", "X ≥ 8", "X > 8", "That misses out 8 itself.", "X ≤ 8", "That's at most 8."), why:"\"At least 8\" includes 8, so it's X ≥ 8.", see:"Statistical distributions" }],
  scenes:[
  scene({ title:"The idea", fig:true, gap:60 },
    ["You suspect a coin is biased towards heads. You throw it 10 times and get 8 heads.", `#"8 heads out of 10"`, s=>{ s.bc = binomChart(s, "b", [22, 130, 274, 185], 10, .5, { skipX:2 }); s.at(.5, ()=>s.point("p8", s.bc.bars[8].cx, s.bc.bars[8].top, 232, 152, "8 heads", { c:"b", size:18 })); }],
    ["Start by assuming the coin is fair. Then 5 heads is the most likely result.", `"assume it's fair"`, s=>s.at(.35, ()=>s.point("p5", s.bc.bars[5].cx, s.bc.bars[5].top, 108, 106, "expected: 5", { c:"a", size:17, align:"middle", dx:0, dy:-10 }))],
    ["Ask how likely 8 or more heads would be just by chance.", "P(X ≥ 8)", s=>s.at(.3, ()=>s.bc.hi([8, 9, 10], "b"))],
    ["If that upper tail is very unlikely, we stop believing the coin is fair.", `"very unlikely → reject"`, s=>{ s.hide("p8"); s.at(.35, ()=>s.callout("ct", 236, 262, "extreme tail", { c:"b", size:17 })); }]),
  scene({ title:"Example 1: a one-tailed test", fig:true, gap:58 },
    ["Write down both hypotheses. H₀ says the coin is fair; H₁ says heads are more likely.", "#H_{0}: p = 0.5 | H_{1}: p > 0.5", { say:"Write down both hypotheses. The null hypothesis says the coin is fair. The alternative says heads are more likely.", draw:s=>{ s.bc = binomChart(s, "b", [18, 135, 256, 180], 10, .5, { skipX:2 }); } }],
    ["Test at the 5% level. Under H₀, X is binomial with 10 throws and p = 0.5.", "X ~ B(10, 0.5)", { say:"Test at the five percent level. Under the null hypothesis, X is binomial with ten throws and probability a half.", ask:pick("Which probability should we find?", "P(X ≥ 8)", "P(X = 8)", "Include anything at least as extreme as 8.", "P(X ≤ 8)", "We suspect too many heads, so look at the top end.") }],
    ["Shade the tail for 8 or more heads. The binomial table gives 0.0547.", "P(X ≥ 8) = 0.0547", { draw:s=>{ s.bc.hi([8, 9, 10], "b"); s.at(.35, ()=>s.point("p8", s.bc.bars[8].cx, s.bc.bars[8].top, 224, 165, "X ≥ 8", { c:"b", size:18 })); }, ask:pick("Compare 0.0547 with 0.05. What do we decide?", "Don't reject H₀", "Reject H₀", "0.0547 is bigger than 0.05, so it isn't unlikely enough.") }],
    ["0.0547 is bigger than 0.05, so we don't reject H₀.", "0.0547 > 0.05", { say:"Nought point nought five four seven is bigger than nought point nought five, so we don't reject the null hypothesis.", draw:s=>s.at(.4, ()=>s.callout("c5", 148, 104, "5.47% > 5% level", { c:"a", size:17 })) }],
    ["Always finish in context, without sounding certain.", `!"not enough evidence"`]),
  scene({ title:"Example 2: two tails", fig:true, gap:60 },
    ["What if you only suspect the coin is unfair, without saying which way?", "#H_{1}: p ≠ 0.5", { say:"What if you only suspect the coin is unfair, without saying which way?", draw:s=>{ s.bc = binomChart(s, "b", [22, 135, 274, 180], 10, .5, { skipX:2 }); } }],
    ["Split the 5% level equally between both ends: 2.5% at the bottom and 2.5% at the top.", "2.5% | 2.5%", s=>{ s.bc.hi([0, 1, 9, 10], "d"); s.at(.3, ()=>{ s.point("pl", s.bc.bars[1].cx, s.bc.bars[1].top, 64, 178, "2.5%", { c:"d", size:17 }); s.point("pr", s.bc.bars[9].cx, s.bc.bars[9].top, 256, 178, "2.5%", { c:"d", size:17 }); }); }],
    ["Now 8 heads needs a tail probability below 0.025 to be significant.", "P(X ≥ 8) = 0.0547", s=>s.at(.35, ()=>s.bc.hi([8], "b"))],
    ["0.0547 is well above 0.025, so we still don't reject H₀.", "!0.0547 > 0.025", { say:"Nought point nought five four seven is well above nought point nought two five, so we still don't reject the null hypothesis.", draw:s=>s.at(.4, ()=>s.callout("c25", 160, 104, "5.47% > 2.5%", { c:"b", size:18 })) }],
    ["Again, there isn't enough evidence that the coin is unfair.", ""]),
  scene({ title:"Another way: the critical region", fig:true, gap:58 },
    ["Instead of testing your result directly, find in advance which results are extreme enough.", "#P(X ≥ 8) = 0.0547", { say:"Instead of testing your result directly, find in advance which results are extreme enough. Eight or more is just over five percent.", draw:s=>{ s.bc = binomChart(s, "b", [22, 135, 274, 180], 10, .5, { skipX:2 }); s.bc.hi([8, 9, 10], "b"); } }],
    ["Check 9 or more heads. Its probability is 0.0107, which is below 5%.", "P(X ≥ 9) = 0.0107", s=>s.at(.3, ()=>s.bc.hi([9, 10], "c"))],
    ["9 is the first tail below 5%, so the critical region is X ≥ 9.", `!"critical region": X ≥ 9`, { say:"Nine is the first tail below five percent, so the critical region is X is greater than or equal to nine.", draw:s=>{ const b9 = s.bc.bars[9], b10 = s.bc.bars[10]; s.at(.3, ()=>{ s.spot("cr", [b9.cx-12, 294, b10.cx-b9.cx+24, 44], { c:"c", pad:2 }); s.point("pcr", (b9.cx+b10.cx)/2, b9.top, 232, 165, "critical region", { c:"c", size:16 }); }); } }],
    ["8 lies outside the critical region, so we don't reject H₀. Both methods agree.", `8 "is outside"`, { say:"Eight lies outside the critical region, so we don't reject the null hypothesis. Both methods always agree.", draw:s=>s.at(.35, ()=>{ s.ring("r8", s.bc.bars[8].cx, s.bc.bars[8].top, 14, { c:"b" }); s.callout("co", 142, 104, "8 is outside", { c:"b", size:17 }); }) }],
    ["The actual significance level is the true probability of that critical region: 0.0107.", "~0.0107"]),
  scene("Now you try",
    ["Your turn. The test probability is 0.032 in a one-tailed test at the 5% level. What do you decide?", "#0.032", pick("Choose the decision.", "Reject H₀", "Don't reject H₀", "0.032 is less than 0.05, so it's unlikely enough.")],
    ["0.032 is less than 0.05, so reject H₀.", "!0.032 < 0.05", { say:"Nought point nought three two is less than nought point nought five, so reject the null hypothesis." }],
    ["That means there is enough evidence to support the alternative hypothesis.", ""],
    ["Last one. Which is the best conclusion when you reject H₀?", `#"writing a conclusion"`, { say:"Last one. Which is the best conclusion when you reject the null hypothesis?", ask:pick("Choose one.", "There is evidence that more than half of throws are heads", "The coin is definitely biased", "A test never proves it for certain.", "H₀ is false", "Say it in context, and not as a certainty.") }],
    ["Always put it in context, and say there is evidence, never proof.", `!"evidence, not proof"`])] });

mech({ id:"al-kinematics", sound:2, title:"Kinematics", card:"v^{2} = u^{2} + 2as", blurb:"The suvat equations, velocity-time graphs, and using calculus when acceleration changes.", topics:["Kinematics"], practise:boards("Kinematics"),
  prior:[{ ...pick("Differentiate 2t³", "6t²", "6t³", "Take one off the power.", "2t²", "Multiply by the 3."), why:"3 × 2 = 6, and the power drops to 2: 6t²." }, { ...type("Solve 20 = 2a", 10, "Divide by 2."), why:"a = 20 ÷ 2 = 10." }],
  scenes:[
  scene({ title:"Example 1: suvat", fig:true, gap:58 },
    ["A car speeds up steadily from 5 m/s to 17 m/s in 6 seconds. How far does it go?", "#u = 5,  v = 17,  t = 6", { say:"A car speeds up steadily, from five metres per second to seventeen metres per second, in six seconds. How far does it go?", draw:s=>{
      s.line("rd", 24, 244, 294, 244, { stroke:"sub", width:3 });
      s.rect("c1", 34, 206, 56, 32, { fill:"a", fade:.3, stroke:"a", width:2.5, rx:6 }); s.arrow("v1", 92, 222, 128, 222, { stroke:"a", width:3.5 }); s.text("t1", "5 m/s", 84, 194, { size:17, c:"a", bold:true });
      s.rect("c2", 190, 206, 56, 32, { fill:"c", fade:.3, stroke:"c", width:2.5, rx:6 }); s.arrow("v2", 248, 222, 294, 222, { stroke:"c", width:3.5 }); s.text("t2", "17 m/s", 244, 194, { size:17, c:"c", bold:true });
      s.callout("ct", 160, 128, "t = 6 s", { c:"sub", size:18 });
    } }],
    ["List what we want and what we don't know. We want s, and we don't know a.", "s = ?,  a = ?", { say:"List what we want and what we don't know. We want the distance, s, and we don't know the acceleration.", draw:s=>s.at(.35, ()=>s.arc("as", 62, 260, 218, 260, 32, "s = ?", { c:"b", size:19 })), ask:pick("Which equation leaves out a?", "s = ½(u + v)t", "v = u + at", "That has a in it.", "s = ut + ½at²", "That has a in it.") }],
    ["Pick the suvat equation without a.", "s = @f{1}{2}(u + v)t", { say:"Pick the suvat equation that doesn't have the acceleration." }],
    ["Substitute u = 5, v = 17 and t = 6.", "s = @f{1}{2}(5 + 17) × 6"],
    ["Half of 22 is 11, times 6 is 66 metres.", `!s = 11 × 6 = 66 "m"`, s=>s.at(.4, ()=>s.callout("c66", 160, 344, "s = 66 m", { c:"c", size:19 }))]),
  scene({ title:"Example 2: straight up", fig:true, gap:58 },
    ["A ball is thrown straight up at 14.7 m/s. Take g as 9.8. How high does it go?", "#u = 14.7,  a = −9.8", { say:"A ball is thrown straight up at fourteen point seven metres per second. Take g as nine point eight. How high does it go?", draw:s=>{
      s.line("gd", 40, 336, 260, 336, { stroke:"sub", width:3 });
      s.line("tr", 120, 318, 120, 112, { stroke:"sub", width:2, dash:"6 6" });
      s.dot("b0", 120, 322, 10, { fill:"a" }); s.arrow("ua", 120, 308, 120, 240, { stroke:"a", width:4 }); s.text("ut", "14.7 m/s", 174, 286, { size:18, c:"a", bold:true });
      s.arrow("ga", 242, 162, 242, 224, { stroke:"d", width:3.5 }); s.text("gt", "g = 9.8", 242, 148, { size:17, c:"d", bold:true });
    }, ask:type("What is its velocity at the highest point?", 0, "It stops for an instant.") }],
    ["At the top, it stops for an instant, so v = 0.", "v = 0", s=>s.at(.3, ()=>{ s.dot("bt", 120, 112, 9, { fill:"c" }); s.ring("rt", 120, 112, 17, { c:"c" }); s.point("pt", 137, 112, 212, 112, "v = 0", { c:"c", size:19 }); })],
    ["Use v² = u² + 2as. Up is positive, so acceleration is −9.8.", "0 = 14.7^{2} − 19.6s", { say:"Use v squared equals u squared plus two eh s. Up is positive, so the acceleration is minus nine point eight." }],
    ["14.7² is 216.09, so 19.6s equals 216.09.", "19.6s = 216.09"],
    ["Divide by 19.6 to get 11.0 metres.", `!s = 11.0 "m"`, s=>s.at(.35, ()=>s.arc("ah", 92, 322, 92, 112, -26, "11.0 m", { c:"c", size:18 }))]),
  scene({ title:"Example 3: changing acceleration", fig:true, gap:58 },
    ["If acceleration changes, you can't use suvat. Use calculus. Here, v = 6t − t².", "#v = 6t − t^{2}", { say:"If acceleration changes, you can't use the suvat equations. Use calculus. Here, v is six t minus t squared.", draw:s=>{ s.g1 = graph(s, "g", [32, 82, 256, 248], [0, 7], [-1, 10]); s.g1.curve("v", t=>6*t-t*t, { to:6.1 }); s.text("vl", "v", 22, 90, { size:19, c:"sub" }); s.text("tl", "t", 286, 324, { size:19, c:"sub" }); } }],
    ["Differentiate velocity to get acceleration.", "a = @f{dv}{dt} = 6 − 2t", type("When is the velocity greatest?", 3, "Set the acceleration to zero.", { label:"t =" })],
    ["Acceleration is zero at t = 3, where the curve reaches its peak of 9.", "t = 3", s=>{ const g = s.g1; s.at(.35, ()=>{ g.dot("m", 3, 9, ""); s.ring("rm", g.X(3), g.Y(9), 14, { c:"c" }); s.point("pm", g.X(3), g.Y(9), 216, 102, "a = 0, v = 9", { c:"c", size:17 }); }); }],
    ["Integrate velocity to get distance, which is the area under the graph.", "s = @i{0}{6} (6t − t^{2}) dt", s=>{ const g = s.g1; s.at(.35, ()=>{ g.area("a", t=>6*t-t*t, 0, 6, { fill:"b" }); s.callout("ca", g.X(3), g.Y(4.2), "area = distance", { c:"b", size:16 }); }); }],
    ["From 0 to 6, that integral equals 36 metres.", `!s = 36 "m"`]),
  scene({ title:"Another way: a speed-time graph", fig:true, gap:60 },
    ["Go back to the car. Sketch its speed-time graph from 5 to 17 over 6 seconds.", "#u = 5,  v = 17,  t = 6", s=>{ const g = s.g1 = graph(s, "g", [34, 82, 254, 248], [0, 7], [0, 20]); g.curve("v", t=>5+2*t, { to:6 }); g.dot("d0", 0, 5, "5", { c:"a", dx:-22, dy:6, size:18 }); g.dot("d6", 6, 17, "17", { c:"c", dx:8, dy:-6, size:18 }); s.text("t6", "6", g.X(6), 350, { size:18, c:"sub" }); }],
    ["The distance is the area underneath, which is a trapezium.", `"area" = @f{1}{2}(5 + 17) × 6`, s=>{ const g = s.g1; s.at(.35, ()=>{ g.area("a", t=>5+2*t, 0, 6, { fill:"b" }); s.callout("ctr", g.X(3), g.Y(6), "trapezium", { c:"b", size:18 }); }); }],
    ["That gives 66 metres again, with no suvat formula to remember.", `!s = 66 "m"`],
    ["And the gradient of the line, 12 over 6, gives the acceleration, 2.", `!a = @f{12}{6} = 2`, s=>{ const g = s.g1; s.at(.35, ()=>{ s.line("ru", g.X(0), g.Y(5), g.X(6), g.Y(5), { stroke:"c", width:2, dash:"5 5" }); s.line("ri", g.X(6), g.Y(5), g.X(6), g.Y(17), { stroke:"c", width:2, dash:"5 5" }); s.point("pgr", g.X(3), g.Y(11), 104, 128, "gradient = a", { c:"c", size:17 }); }); }]),
  scene("Now you try",
    ["Your turn. A train starts from rest and accelerates at 0.5 m/s² for 20 seconds. How far does it go?", "#u = 0,  a = 0.5,  t = 20", { say:"Your turn. A train starts from rest, and accelerates at half a metre per second squared, for twenty seconds. How far does it go?", ask:type("s =", 100, "s = ut + ½at²", { unit:"m", slips:[[200, "Don't forget the ½."], [10, "That's the final speed."]] }) }],
    ["Half times 0.5 times 400 gives 100 metres.", `!s = @f{1}{2} × 0.5 × 20^{2} = 100`],
    ["Last one. s = t³ − 3t. What is the velocity when t = 2?", "#s = t^{3} − 3t", type("v =", 9, "Differentiate s.", { unit:"m/s", slips:[[2, "That's s. Differentiate it first."], [12, "Don't forget the −3."]] })],
    ["Differentiate s to get velocity: v = 3t² − 3.", "v = 3t^{2} − 3"],
    ["Substitute t = 2: 3 times 4 minus 3 is 9.", "!v = 3 × 4 − 3 = 9"])] });

const slope = (s, k, o = {})=>{ s.path(k, "M30 320H290L290 170Z", { width:4, stroke:"ink" }); s.path(k+"an", "M82 320A52 52 0 0 0 75 294", { width:2.5, stroke:"sub" }); s.math(k+"t", o.angle||"30°", 118, 312, { size:21, c:"sub" }); };
mech({ id:"al-forces", sound:2, title:"Forces and Newton's laws", card:"F = ma", blurb:"Connected objects, slopes and friction, starting from a good diagram.", topics:["Forces and Newton's laws", "Forces and Newton’s laws", "Forces and motion"], practise:boards("Forces and Newton's laws", "Forces and Newton’s laws", "Forces and Newton’s laws", "Forces and motion"),
  prior:[{ ...type("What is the weight of a 5 kg box, in newtons? Take g = 9.8.", 49, "W = mg"), why:"W = mg = 5 × 9.8 = 49 N." }, { ...type("What is 20 sin 30°?", 10, "sin 30° = 0.5"), why:"sin 30° = 0.5, so it's 10.", see:"Trigonometry" }],
  scenes:[
  scene({ title:"Example 1: a car and trailer", gap:58, top:180 },
    ["A 1200 kg car pulls a 300 kg trailer. Driving force is 3000 N. Ignore resistance.", "#m = 1200 + 300 = 1500", { say:"A twelve hundred kilogram car pulls a three hundred kilogram trailer. The driving force is three thousand newtons. Ignore resistance.", draw:s=>{
      s.rect("c", 360, 62, 120, 54, { fill:"a", fade:.3, stroke:"a", width:3, rx:8 }); s.rect("t", 150, 74, 90, 42, { fill:"b", fade:.3, stroke:"b", width:3, rx:6 });
      s.line("b", 240, 96, 360, 96, { width:3 }); s.text("ct", "1200", 420, 97, { size:23 }); s.text("tt", "300", 195, 103, { size:23 });
      s.arrow("d", 480, 89, 570, 89, { stroke:"c", width:4 }); s.text("dt", "3000 N", 558, 64, { size:21, c:"c", bold:true });
    } }],
    ["Look at the whole system first. The tow-bar forces cancel out inside.", "3000 = 1500a", { draw:s=>s.at(.3, ()=>{ s.spot("sys", [140, 52, 350, 74], { c:"a", pad:0 }); s.callout("csys", 315, 28, "whole system: 1500 kg", { c:"a", size:17 }); }), ask:type("What is the acceleration?", 2, "3000 ÷ 1500", { unit:"m/s²" }) }],
    ["Divide 3000 by 1500 to get 2 m/s².", "a = 2", { say:"Divide three thousand by fifteen hundred to get two metres per second squared." }],
    ["Now isolate the trailer on its own. Only the tension pulls it forward.", "", s=>{ s.hide("sys", "csys"); s.at(.3, ()=>{ s.spot("tr", [142, 66, 106, 56], { c:"b", pad:0 }); s.arrow("T", 240, 96, 314, 96, { stroke:"d", width:5 }); s.point("pt", 282, 96, 308, 42, "tension T", { c:"d", size:18 }); }); }],
    ["Apply F = ma to the 300 kg trailer.", "T = 300 × 2"],
    ["So the tension in the tow-bar is 600 newtons.", `!T = 600 "N"`]),
  scene({ title:"Example 2: a smooth slope", fig:true, gap:58 },
    ["A 4 kg box slides down a smooth slope at 30°. Find its acceleration.", "#m = 4,  θ = 30°", s=>{ slope(s, "sl"); s.add("bx", "rect", { x:190, y:205, w:46, h:34, mid:true, r:-30 }, { fill:"b", fade:.4, stroke:"b", width:3 }); }],
    ["Two forces act: weight straight down, and the normal push R from the slope.", "W = 4g", s=>{ s.at(.25, ()=>{ s.arrow("w", 190, 205, 190, 294, { stroke:"d", width:4 }); s.text("wt", "4g", 210, 286, { size:19, c:"d", bold:true }); }); s.at(.65, ()=>{ s.arrow("r", 190, 205, 154, 143, { stroke:"c", width:4 }); s.text("rt", "R", 140, 146, { size:20, c:"c", bold:true }); }); }],
    ["Split the weight along and into the slope. Down the slope is mg sin θ.", "4g sin 30°", { say:"Split the weight along and into the slope. The part pulling it down the slope is m g sine theta.", draw:s=>s.at(.3, ()=>{ s.arrow("ws", 190, 205, 134, 237, { stroke:"a", width:4 }); s.point("pws", 148, 229, 98, 174, "mg sin θ", { c:"a", size:17 }); }), ask:pick("Why sin, not cos?", "On a flat surface (0°) it should be zero, and sin 0 = 0", "Because the slope is on the left", "Think about what happens when the slope is flat.") }],
    ["Apply F = ma down the slope.", "4g sin 30° = 4a", { say:"Apply force equals mass times acceleration, down the slope." }],
    ["Notice the mass 4 cancels from both sides.", "a = g sin 30°", s=>s.at(.35, ()=>s.callout("cc", 160, 96, "mass cancels!", { c:"c", size:17 }))],
    ["Since sin 30° is 0.5, the acceleration is 4.9 m/s².", "!a = 4.9", { say:"Since sine thirty degrees is a half, the acceleration is four point nine metres per second squared." }]),
  scene({ title:"Example 3: add friction", fig:true, gap:58 },
    ["Now the slope is rough, with coefficient of friction 0.2.", "#μ = 0.2", s=>{ slope(s, "sl"); s.add("bx", "rect", { x:190, y:205, w:46, h:34, mid:true, r:-30 }, { fill:"b", fade:.4, stroke:"b", width:3 }); s.arrow("r", 190, 205, 154, 143, { stroke:"c", width:3.5 }); s.text("rt", "R", 140, 146, { size:19, c:"c", bold:true }); s.at(.45, ()=>{ s.arrow("f", 212, 192, 264, 162, { stroke:"d", width:4 }); s.point("pf", 248, 171, 240, 114, "friction F", { c:"d", size:17 }); }); }],
    ["Friction acts up the slope, against the motion. First find R perpendicular to the slope.", "R = 4g cos 30° = 33.95"],
    ["Maximum friction is μ times R, which is 6.79 newtons.", "F = 0.2 × 33.95 = 6.79", { say:"Maximum friction is mew times R, which is six point seven nine newtons." }],
    ["Now use F = ma down the slope: 19.6 minus 6.79 equals 4a.", "19.6 − 6.79 = 4a", type("What is the acceleration, to 1 decimal place?", 3.2, "12.81 ÷ 4", { within:.051 })],
    ["Divide 12.81 by 4 to get 3.2. Slower than before, as it should be.", "!a = 3.2", { say:"Divide twelve point eight one by four to get three point two. Slower than before, as it should be.", draw:s=>s.at(.4, ()=>s.callout("csl", 160, 358, "slower with friction", { c:"c", size:17 })) }]),
  scene({ title:"Another way: energy", fig:true, gap:60 },
    ["For a smooth slope, you can use energy. Suppose the slope is 5 metres long.", `#5 "m along,"  2.5 "m down"`, s=>{ slope(s, "sl"); s.text("l5", "5 m", 142, 224, { size:20, c:"a", bold:true }); s.line("dh", 290, 170, 290, 320, { stroke:"b", width:5 }); s.at(.45, ()=>s.point("ph", 290, 268, 232, 268, "2.5 m", { c:"b", size:18 })); }],
    ["The box drops 2.5 metres, trading potential energy mgh for kinetic energy ½mv².", "mgh = @f{1}{2}mv^{2}", { say:"The box drops two and a half metres, trading potential energy for kinetic energy." }],
    ["The mass cancels. v² is 2 × 9.8 × 2.5 = 49, so v = 7.", "!v = @r{49} = 7"],
    ["Using a = 4.9 over 5 metres gives v² = 49 too, so both methods agree.", "~v^{2} = 2 × 4.9 × 5 = 49", { say:"Using acceleration four point nine over five metres gives forty nine too, so both methods agree." }]),
  scene("Now you try",
    ["Your turn. A 60 kg person stands in a lift accelerating up at 2 m/s². Find the push R.", "#R − 60g = 60a", { say:"Your turn. A sixty kilogram person stands in a lift, accelerating up at two metres per second squared. Take g as nine point eight. Find the push R from the floor.", ask:type("R =", 708, "R = 60 × (9.8 + 2)", { unit:"N", slips:[[588, "That's when the lift isn't accelerating."], [468, "It's accelerating up, so R is bigger than the weight."]] }) }],
    ["Add weight 588 and 60 × 2, which is 120.", "R = 588 + 120"],
    ["So the floor pushes up with 708 newtons.", `!R = 708 "N"`],
    ["Last one. R = 50 newtons and μ = 0.3. What's the most friction there can be?", "#R = 50,  μ = 0.3", type("Friction =", 15, "μ × R", { unit:"N" })],
    ["0.3 times 50 gives 15 newtons.", `!F = 15 "N"`])] });

mech({ id:"al-projectiles", sound:2, title:"Projectiles", card:"x = ut cosθ", blurb:"Split the motion into across and up, then solve each one on its own.", topics:["Projectiles"], practise:boards("Projectiles", "Kinematics", "Kinematics", "Kinematics"),
  prior:[{ ...pick("A 20 m/s velocity is at 30° above horizontal. What's its horizontal part?", "20 cos 30°", "20 sin 30°", "That's the vertical part."), why:"The side next to the angle uses cos, so it's 20 cos 30°.", see:"Trigonometry" }, { ...type("An object falls from rest. How far does it fall in 2 s? Take g = 9.8.", 19.6, "s = ½gt²"), why:"s = ½ × 9.8 × 2² = 19.6 m.", see:"Kinematics" }],
  scenes:[
  scene({ title:"Two motions at once", fig:true, gap:60 },
    ["Throw one ball sideways, and drop another at the exact same moment. Which lands first?", "", s=>{ s.line("g", 20, 340, 300, 340, { width:4, stroke:"sub" }); s.dot("a", 50, 84, 11, { fill:"a" }); s.dot("b", 50, 84, 11, { fill:"b" }); s.arrow("vb", 62, 84, 122, 84, { stroke:"b", width:3.5 }); s.text("vbt", "sideways", 132, 72, { size:16, c:"b", bold:true, align:"left" }); }],
    ["They hit the ground together. Moving sideways makes no difference to falling.", "", s=>s.at(.1, ()=>{ const N = 14; for(let i = 1; i<=N; i++) s.at(.1+i*.05, ()=>{ const y = 84+245*(i/N)**2; s.to("a", { y }, 110); s.to("b", { y, x:50+226*i/N }, 110); if(i%2===0) s.dot("t"+i, 50+226*i/N, y, 3, { fill:"b" }); }); })],
    ["So treat across and up separately. Time t is the only link between them.", `"split across and up"`, s=>s.at(.35, ()=>s.callout("cs", 164, 168, "same time t", { c:"c", size:18 }))],
    ["Across, there is no horizontal force, so acceleration is zero.", `"across:" a = 0`],
    ["Upwards, gravity pulls down, so acceleration is −g.", `"up:" a = −g`, { say:"Upwards, gravity pulls down, so acceleration is minus g." }]),
  scene({ title:"Example 1: off a cliff", fig:true, gap:58 },
    ["A stone is thrown horizontally at 12 m/s from a 44.1 m cliff. Where does it land?", `#12 "m/s,"  44.1 "m high"`, { say:"A stone is thrown horizontally at twelve metres per second, from a cliff forty four point one metres high. Where does it land?", draw:s=>{
      s.rect("cl", 24, 152, 66, 178, { fill:"sub", fade:.22, stroke:"sub", width:2.5 }); s.line("gd", 24, 330, 294, 330, { stroke:"sub", width:3.5 });
      s.dot("st", 90, 146, 7, { fill:"a" }); s.arrow("vh", 98, 146, 162, 146, { stroke:"a", width:3.5 }); s.text("vt", "12 m/s", 136, 132, { size:17, c:"a", bold:true });
      s.path("arc", "M90 146Q190 146 266 328", { stroke:"b", width:3, dash:"6 6" }); s.text("ht", "44.1 m", 56, 248, { size:17, c:"d", bold:true });
    } }],
    ["Start vertically, because we know the height and initial downward speed is zero.", "44.1 = @f{1}{2} × 9.8 × t^{2}", { draw:s=>s.at(.35, ()=>s.point("pd", 90, 258, 146, 258, "u = 0 down", { c:"d", size:17 })), ask:type("How long does it take to land?", 3, "t² = 44.1 ÷ 4.9", { label:"t =", slips:[[9, "That's t²."]] }) }],
    ["44.1 divided by 4.9 is 9, so t = 3 seconds.", "t = 3"],
    ["Now go across at a steady 12 m/s for 3 seconds.", "x = 12 × 3", s=>s.at(.35, ()=>s.arc("ar", 92, 344, 266, 344, 22, "range", { c:"c", size:18 }))],
    ["So the stone lands 36 metres from the base of the cliff.", `!x = 36 "m"`]),
  scene({ title:"Example 2: at an angle", fig:true, gap:58 },
    ["A ball is kicked at 21 m/s at 30° above the ground. How far does it go?", "#u = 21,  θ = 30°", { say:"A ball is kicked at twenty one metres per second, at thirty degrees above the ground. How far does it go?", draw:s=>{ s.g1 = graph(s, "g", [24, 152, 270, 158], [0, 42], [-1, 13]); s.g1.curve("p", x=>x*Math.tan(Math.PI/6)-9.8*x*x/(2*(21*Math.cos(Math.PI/6))**2), { to:38.97, ms:1400 }); } }],
    ["Split the speed: across is 21 cos 30° (18.19) and up is 21 sin 30° (10.5).", `"across" 18.19 | "up" 10.5`, s=>{ const g = s.g1; s.at(.3, ()=>{ s.arrow("vx", g.X(0), g.Y(0), g.X(14), g.Y(0), { stroke:"a", width:3.5 }); s.arrow("vy", g.X(0), g.Y(0), g.X(0), g.Y(8), { stroke:"b", width:3.5 }); s.callout("cr", 158, 114, "across 18.19, up 10.5", { c:"a", size:16 }); }); }],
    ["It lands back on the ground when the height is zero.", "0 = 10.5t − 4.9t^{2}", s=>{ const g = s.g1; s.at(.35, ()=>s.ring("rl", g.X(38.97), g.Y(0), 12, { c:"b" })); }],
    ["t = 0 is the start, so t = 10.5 ÷ 4.9, which is 2.14 seconds.", "t = 2.14"],
    ["Multiply horizontal speed 18.19 by 2.14 seconds to get 39.0 metres.", `!18.19 × 2.14 = 39.0 "m"`, s=>{ const g = s.g1; s.at(.35, ()=>s.point("pr", g.X(38.97), g.Y(0), 214, 214, "39.0 m", { c:"c", size:18 })); }]),
  scene({ title:"Another way: use symmetry", fig:true, gap:58 },
    ["On flat ground, the path is symmetrical. Find the time to the top and double it.", "#0 = 10.5 − 9.8t", s=>{ s.g1 = graph(s, "g", [24, 152, 270, 158], [0, 42], [-1, 13]); s.g1.curve("p", x=>x*Math.tan(Math.PI/6)-9.8*x*x/(2*(21*Math.cos(Math.PI/6))**2), { to:38.97, ms:1100 }); }],
    ["At the highest point, upward velocity is zero, giving t = 1.07 seconds.", "t = @f{10.5}{9.8} = 1.07", s=>{ const g = s.g1; s.at(.3, ()=>{ s.ring("ra", g.X(19.49), g.Y(5.625), 14, { c:"c" }); s.point("pa", g.X(19.49), g.Y(5.625), 160, 118, "top: zero up", { c:"c", size:17 }); }); }],
    ["Double it for the full flight time: 2.14 seconds, the same as before.", "!2 × 1.07 = 2.14", s=>{ const g = s.g1; s.at(.3, ()=>{ s.arc("a1", g.X(0), g.Y(-1), g.X(19.49), g.Y(-1), 22, "1.07 s", { c:"a", size:16 }); s.arc("a2", g.X(19.49), g.Y(-1), g.X(38.97), g.Y(-1), 22, "1.07 s", { c:"b", size:16 }); }); }],
    ["Symmetry only works when it lands at the same height it started from.", `~"same start and end height"`]),
  scene("Now you try",
    ["Your turn. A ball rolls off a 1.225 m table at 3 m/s. How far from the table does it land?", "#1.225 = 4.9t^{2}", { say:"Your turn. A ball rolls off a table, one point two two five metres high, at three metres per second. How far from the table does it land?", ask:type("Distance =", 1.5, "Find t first: t² = 0.25.", { unit:"m", slips:[[0.75, "t² is 0.25, so t is 0.5."], [0.5, "That's the time. Multiply by the speed."]] }) }],
    ["t² is 0.25, so the fall takes 0.5 seconds.", `t = 0.5 "s"`],
    ["Across at 3 m/s for 0.5 seconds gives 1.5 metres.", `!3 × 0.5 = 1.5 "m"`],
    ["Last one. At the highest point of its path, what is true?", `#"at the highest point"`, pick("Choose one.", "Its vertical velocity is zero", "Its speed is zero", "It's still moving sideways.", "Its acceleration is zero", "Gravity still acts on it.")],
    ["Only vertical velocity is zero. It still moves sideways, and gravity still acts.", "!v_{y} = 0", { say:"Only vertical velocity is zero. It still moves sideways, and gravity still acts." }])] });

const beam2 = s=>{
  s.line("b", 110, 120, 530, 120, { width:7 });
  s.arrow("ra", 114, 186, 114, 128, { stroke:"c", width:4 }); s.arrow("rb", 390, 186, 390, 128, { stroke:"c", width:4 });
  s.text("at", "A", 90, 174, { size:24, c:"c", bold:true }); s.text("bt", "B", 412, 174, { size:24, c:"c", bold:true });
  s.arrow("w", 320, 52, 320, 112, { stroke:"d", width:4 }); s.text("wt", "200 N", 320, 40, { size:22, c:"d", bold:true });
};
mech({ id:"al-moments", sound:2, title:"Moments", card:`"moment" = Fd`, blurb:"Turning effects, balanced beams, and choosing the best point to take moments about.", topics:["Moments"], practise:boards("Moments"),
  prior:[{ ...type("Solve 3x + 12 = 30", 6, "Take off 12, then divide by 3."), why:"3x = 18, so x = 6." }, { ...pick("A beam is at rest. What's true of the forces?", "Upward and downward forces are equal", "There are no forces", "Its weight still acts."), why:"At rest, the forces balance: up equals down.", see:"Forces and Newton's laws" }],
  scenes:[
  scene({ title:"Example 1: a see-saw", gap:58, top:242 },
    ["A moment is a turning effect: force times perpendicular distance from the pivot.", `#"moment" = "force" × "distance"`, s=>{ s.line("b", 100, 122, 540, 122, { width:7 }); s.shape("p", [[320, 126], [300, 162], [340, 162]], { fill:"sub" }); s.at(.45, ()=>{ s.ring("rp", 320, 126, 18, { c:"b" }); s.text("pt", "pivot", 320, 180, { size:17, c:"b", bold:true }); }); }],
    ["A 300 N child sits 2 metres left of the pivot, turning it anticlockwise.", "300 × 2 = 600", { say:"A three hundred newton child sits two metres left of the pivot, turning it anticlockwise.", draw:s=>s.at(.25, ()=>{ s.arrow("l", 140, 54, 140, 114, { stroke:"a", width:4 }); s.text("lt", "300 N", 140, 42, { size:22, c:"a", bold:true }); s.text("ld", "2 m", 230, 108, { size:20, c:"sub" }); s.arc("aacw", 148, 142, 208, 172, 18, "anticlockwise", { c:"a", size:16, dx:-14, dy:2 }); }) }],
    ["A 400 N child sits distance d on the right, turning it clockwise.", "", { say:"A four hundred newton child sits distance d on the right, turning it clockwise.", draw:s=>s.at(.25, ()=>{ s.arrow("r", 455, 54, 455, 114, { stroke:"b", width:4 }); s.text("rt", "400 N", 455, 42, { size:22, c:"b", bold:true }); s.text("rd", "d", 388, 108, { size:20, c:"sub" }); s.arc("acw", 446, 142, 386, 172, -18, "clockwise", { c:"b", size:16, dx:14, dy:2 }); }) }],
    ["For the see-saw to balance, clockwise moments must equal anticlockwise moments.", "300 × 2 = 400 × d", type("d =", 1.5, "600 ÷ 400", { unit:"m" })],
    ["Divide 600 by 400 to find d.", "d = @f{600}{400}"],
    ["They need to sit 1.5 metres from the pivot.", `!d = 1.5 "m"`]),
  scene({ title:"Example 2: two supports", gap:56, top:220 },
    ["A 6 m uniform beam weighs 200 N. It rests on supports at A, one end, and B, 4 m along.", `#"beam length" 6 "m"`, { say:"A six metre uniform beam weighs two hundred newtons. It rests on supports at one end, Eh, and at B, four metres along.", draw:beam2 }],
    ["Uniform means its weight acts right in the middle, 3 metres from A.", `"weight at" 3 "m"`, { say:"Uniform means its weight acts right in the middle, three metres from Eh.", draw:s=>s.at(.3, ()=>s.arc("d3", 118, 136, 316, 136, 22, "3 m", { c:"d", size:17 })), ask:pick("Which point is best for taking moments?", "A, so its unknown force drops out", "The middle of the beam", "Then both unknown forces are in the equation.") }],
    ["Choose A as the pivot. Its force has zero distance, so it disappears.", "", { say:"Choose Eh as the pivot. Its force has zero distance, so it disappears.", draw:s=>s.at(.3, ()=>{ s.ring("rpa", 114, 120, 18, { c:"b" }); s.callout("cpa", 136, 68, "pivot at A", { c:"b", size:17 }); }) }],
    ["Now balance moments about A: force at B times 4 equals 200 times 3.", "R_{B} × 4 = 200 × 3", { say:"Now balance moments about Eh: force at B times four equals two hundred times three." }],
    ["4 times the force at B is 600, so R at B is 150 newtons.", "R_{B} = 150", { say:"Four times the force at B is six hundred, so the force at B is a hundred and fifty newtons." }],
    ["Balance vertical forces: up equals down, so the two supports add to 200.", "R_{A} + 150 = 200", { say:"Balance vertical forces: up equals down, so the two supports add to two hundred." }],
    ["Take 150 from 200 to get 50 newtons for the force at A.", `!R_{A} = 200 − 150 = 50`, { say:"Take a hundred and fifty from two hundred to get fifty newtons for the force at Eh." }]),
  scene({ title:"Another way: moments twice", gap:58, top:236 },
    ["Instead of up equals down, take moments a second time, now about B.", `#"moments about B"`, s=>{ beam2(s); s.at(.35, ()=>{ s.ring("rpb", 390, 120, 18, { c:"b" }); s.callout("cpb", 468, 68, "pivot at B", { c:"b", size:17 }); }); }],
    ["The weight is 1 metre left of B, and support A is 4 metres left of B.", "", { say:"The weight is one metre left of B, and support Eh is four metres left of B.", draw:s=>s.at(.25, ()=>{ s.arc("d1", 322, 134, 388, 134, 20, "1 m", { c:"d", size:17 }); s.arc("d4", 116, 108, 386, 108, -22, "4 m", { c:"c", size:17 }); }) }],
    ["Balance clockwise and anticlockwise moments about B.", "R_{A} × 4 = 200 × 1", { say:"Balance clockwise and anticlockwise moments about B." }],
    ["Divide 200 by 4 to get 50 newtons for the force at A.", "R_{A} = 50", { say:"Divide two hundred by four to get fifty newtons for the force at Eh." }],
    ["50 plus 150 equals 200. Doing both methods is a reliable check.", "!50 + 150 = 200"]),
  scene("Now you try",
    ["Your turn. A 40 N force acts at right angles to a spanner, 0.25 m from the nut. Find the moment.", "#40 × 0.25", { say:"Your turn. A forty newton force acts at right angles to a spanner, nought point two five metres from the nut. What is the moment?", ask:type("Moment =", 10, "Force times distance", { unit:"Nm" }) }],
    ["Multiply force by perpendicular distance: 40 times 0.25 is 10 newton metres.", `!40 × 0.25 = 10 "Nm"`],
    ["Last one. Someone walks along the beam until it's just about to tip about B. Find the force at A.", `#"about to tip about B"`, { say:"Last one. Someone walks along the same beam until it's just about to tip about B. What is the force at Eh at that moment?", ask:type("Force at A =", 0, "What happens to the beam at A as it starts to lift?", { unit:"N" }) }],
    ["It's zero, because the beam is just lifting off support A.", "!R_{A} = 0", { say:"It's zero, because the beam is just lifting off support Eh." }],
    ["Whenever a beam is about to tilt, the reaction at the other support is zero.", `~"about to tilt → other reaction = 0"`])] });
}

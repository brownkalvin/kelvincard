{
const boards = (e, a = e, o = a, m = o)=>[["alevel-maths", e, "Edexcel"], ["alevel-maths-aqa", a, "AQA"], ["alevel-maths-ocr-a", o, "OCR A"], ["alevel-maths-ocr-b-mei", m, "OCR MEI"]];
const add = l=>LESSONS.push({ group:"A-Level Maths: Pure", tier:"A-Level", subjects:"alevel-maths", paced:1, ...l });

// 1. PROOF
add({ id:"al-proof", sound:2, paced:1, title:"Proof", card:"n^{2} + n = n(n + 1)", blurb:"Proof by deduction, exhaustion, counter-example and contradiction.", topics:["Proof"], practise:boards("Proof"),
  prior:[{ ...pick("If n is any whole number, which is always odd?", "2n + 1", "2n", "2n is always even.", "n + 1", "If n is odd, n + 1 is even."), why:"2n is always even, so 2n + 1 is always odd." }, { ...pick("Expand (2n + 1)²", "4n² + 4n + 1", "4n² + 1", "You need the middle terms: 2n + 2n."), why:"(2n + 1)(2n + 1) = 4n² + 2n + 2n + 1 = 4n² + 4n + 1." }],
  scenes:[
  scene({ title:"Example 1: deduction", fig:true, gap:54, size:30 },
    ["Prove that the square of any odd number is one more than a multiple of 4.", `#"odd"^{2} = "multiple of 4" + 1`, s=>{
      s.rect("bar1", 32, 160, 170, 44, { fill:"a", fade:.22, stroke:"a", width:2.6 });
      s.rect("bar2", 202, 160, 44, 44, { fill:"b", fade:.3, stroke:"b", width:2.6 });
      s.math("bl1", "2n", 117, 190, { size:24, c:"a" });
      s.math("bl2", "1", 224, 190, { size:24, c:"b" });
    }],
    ["Testing a few numbers isn't a proof. We need algebra that covers every odd number.", "", s=>s.at(.3, ()=>s.callout("co1", 138, 248, "must hold for all n", { c:"b", size:18 }))],
    ["Any odd number can be written as 2n + 1, where n is a whole number.", `"odd" = 2n + 1`, { ask:pick("What do we do next?", "Square 2n + 1", "Try n = 1, 2 and 3", "That only checks three cases, not all of them.", "Set 2n + 1 = 0", "There's no equation to solve here."), draw:s=>s.at(.45, ()=>s.spot("sp1", "w1", { c:"a", pad:6 })) }],
    ["Square it. The area splits into four pieces: 4n², 2n, 2n and 1.", "(2n + 1)^{2} = 4n^{2} + 4n + 1", s=>{
      s.hide("bar1"); s.hide("bar2"); s.hide("bl1"); s.hide("bl2"); s.hide("co1"); s.hide("sp1");
      s.rect("q1", 38, 92, 148, 148, { fill:"a", fade:.2, stroke:"a", width:2.4 });
      s.rect("q2", 186, 92, 56, 148, { fill:"d", fade:.2, stroke:"d", width:2.4 });
      s.rect("q3", 38, 240, 148, 56, { fill:"d", fade:.2, stroke:"d", width:2.4 });
      s.rect("q4", 186, 240, 56, 56, { fill:"b", fade:.32, stroke:"b", width:2.8 });
      s.math("ql1", "4n^{2}", 112, 174, { size:26, c:"a" });
      s.math("ql2", "2n", 214, 174, { size:22, c:"d" });
      s.math("ql3", "2n", 112, 276, { size:22, c:"d" });
      s.math("ql4", "1", 214, 276, { size:22, c:"b" });
    }],
    ["Take out a factor of 4 from the first two terms. The 1 sits outside.", "= 4(n^{2} + n) + 1", s=>{
      s.at(.3, ()=>s.point("pt1", 112, 130, 145, 70, "multiple of 4", { c:"a", size:18 }));
      s.at(.6, ()=>s.ring("rg1", 214, 268, 26, { stroke:"b", width:3.2 }));
    }],
    ["Since n² + n is a whole number, this is a multiple of 4, plus 1. State that in words.", `!"multiple of 4, plus 1"`, s=>s.at(.4, ()=>s.callout("co2", 140, 336, "proved for all odd n", { c:"c", size:18 }))]),
  scene({ title:"Example 2: counter-example", fig:true, gap:54, size:30 },
    ["To show a statement is false, one counter-example is enough. Is n² + n + 11 always prime?", "#n^{2} + n + 11", s=>{
      s.rect("tb", 24, 82, 246, 224, { fill:"a", fade:.07, stroke:"sub", width:2 });
      s.text("th", "Test values of n", 147, 108, { size:18, c:"sub", bold:true });
    }],
    ["Try n = 1: we get 1 + 1 + 11 = 13, which is prime.", "n = 1:  13", s=>s.at(.3, ()=>s.text("r1", "n = 1   →   13  (prime)", 44, 146, { size:19, c:"c", align:"left" }))],
    ["Try n = 2 and n = 3: we get 17 and 23, both prime too.", "n = 2:  17 | n = 3:  23", s=>{
      s.at(.25, ()=>s.text("r2", "n = 2   →   17  (prime)", 44, 182, { size:19, c:"c", align:"left" }));
      s.at(.6, ()=>s.text("r3", "n = 3   →   23  (prime)", 44, 218, { size:19, c:"c", align:"left" }));
    }],
    ["Now try n = 10. That gives 100 + 10 + 11 = 121.", "n = 10:  121", s=>{
      s.at(.3, ()=>s.text("r4", "n = 10  →  121", 44, 264, { size:21, c:"bad", bold:true, align:"left" }));
      s.at(.6, ()=>s.ring("rg2", 190, 258, 28, { stroke:"bad", width:3.2 }));
    }],
    ["121 is 11 × 11, so it isn't prime. One failure disproves the claim.", "!121 = 11 × 11", s=>s.at(.35, ()=>s.callout("co3", 147, 342, "1 counter-example disproves it", { c:"bad", size:17 }))]),
  scene({ title:"Example 3: contradiction", fig:true, gap:50, size:28 },
    ["Prove that √2 is irrational. We suppose the opposite, and show it breaks.", `#@r{2} "is irrational"`, s=>{
      s.rect("b1", 26, 78, 240, 48, { fill:"a", fade:.16, stroke:"a", width:2.4 });
      s.text("bt1", "Assume √2 = a/b (simplest)", 146, 108, { size:17, c:"a", bold:true });
    }],
    ["Suppose √2 is a fraction, a over b, already cancelled to its simplest form.", "@r{2} = @f{a}{b}", { say:"Suppose the square root of two is a fraction, eh over b, already cancelled to its simplest form.", draw:s=>s.at(.4, ()=>s.ring("rg1", 216, 102, 22, { stroke:"b", width:2.8 })) }],
    ["Square both sides and multiply by b² to get a² = 2b².", "a^{2} = 2b^{2}", { say:"Square both sides and multiply by b squared, to get eh squared equals two b squared.", draw:s=>{
      s.at(.3, ()=>s.arrow("ar1", 146, 128, 146, 162, { stroke:"sub", width:2.4 }));
      s.at(.45, ()=>{ s.rect("b2", 26, 166, 240, 46, { fill:"d", fade:.16, stroke:"d", width:2.4 }); s.text("bt2", "a² = 2b²  ⇒  a is even", 146, 195, { size:17, c:"d", bold:true }); });
    } }],
    ["Since a² is even, a must be even. Write a = 2k and substitute it in.", "a = 2k", { say:"Since eh squared is even, eh must be even. Write eh equals two k, and substitute it in.", ask:pick("Put a = 2k into a² = 2b². What does that make b²?", "b² = 2k²", "b² = 4k²", "a² = 4k² and a² = 2b², so halve it.", "b² = k", "Square 2k to get 4k², then divide by 2.") }],
    ["4k² = 2b², so dividing by 2 gives b² = 2k². That makes b even too.", "b^{2} = 2k^{2}", s=>{
      s.at(.25, ()=>s.arrow("ar2", 146, 214, 146, 248, { stroke:"sub", width:2.4 }));
      s.at(.4, ()=>{ s.rect("b3", 26, 252, 240, 46, { fill:"b", fade:.18, stroke:"b", width:2.4 }); s.text("bt3", "b² = 2k²  ⇒  b is even", 146, 281, { size:17, c:"b", bold:true }); });
    }],
    ["Both a and b are even, so the fraction cancels by 2. That clashes with simplest form.", "", { say:"Both eh and b are even, so the fraction cancels by two. That clashes with simplest form.", draw:s=>{
      s.at(.3, ()=>s.arc("cl1", 268, 275, 268, 102, 34, "clash!", { c:"bad", width:3, size:17 }));
      s.at(.65, ()=>s.callout("co4", 146, 342, "contradiction!", { c:"bad", size:18 }));
    } }],
    ["So our assumption was false. √2 can't be a fraction, so it's irrational.", `!@r{2} "is irrational"`, s=>s.at(.4, ()=>s.spot("sp2", "w4", { c:"c", pad:6 }))]),
  scene({ title:"Another way: exhaustion", fig:true, gap:54, size:30 },
    ["If there are only a few cases, check them all. Prove that n² + n is always even.", "#n^{2} + n", s=>{
      s.rect("top", 92, 74, 116, 40, { fill:"a", fade:.2, stroke:"a", width:2.4 });
      s.text("topt", "whole n", 150, 100, { size:19, c:"a", bold:true });
    }],
    ["Every whole number is either even or odd, so there are just two cases.", "", s=>{
      s.at(.25, ()=>s.arrow("ea1", 122, 116, 74, 168, { stroke:"c", width:2.6 }));
      s.at(.45, ()=>s.arrow("ea2", 178, 116, 226, 168, { stroke:"d", width:2.6 }));
      s.at(.6, ()=>{ s.rect("eb", 22, 172, 104, 54, { fill:"c", fade:.18, stroke:"c", width:2.2 }); s.text("ebt", "n even", 74, 205, { size:18, c:"c", bold:true }); });
      s.at(.75, ()=>{ s.rect("ob", 174, 172, 104, 54, { fill:"d", fade:.18, stroke:"d", width:2.2 }); s.text("obt", "n odd", 226, 205, { size:18, c:"d", bold:true }); });
    }],
    ["Case 1: if n is even, n² is even, and even plus even is even.", `"even + even = even"`, s=>s.at(.35, ()=>s.text("er", "→ even ✓", 74, 254, { size:18, c:"c", bold:true }))],
    ["Case 2: if n is odd, n² is odd, and odd plus odd is even.", `"odd + odd = even"`, s=>s.at(.35, ()=>s.text("or", "→ even ✓", 226, 254, { size:18, c:"c", bold:true }))],
    ["Or factorise in one line: n(n + 1) is two consecutive integers, so one is even.", "!n(n + 1)", { say:"Or factorise in one line. N times n plus one is two consecutive integers, so one is even.", draw:s=>s.at(.4, ()=>s.callout("co5", 150, 326, "all cases checked", { c:"c", size:18 })) }]),
  scene("Now you try",
    ["Your turn. Give a counter-example to: every prime number is odd.", `#"every prime is odd"`, type("Type a prime number that isn't odd.", 2, "It's the smallest prime.")],
    ["2 is prime, and it's even. One counter-example is all you need.", "!2", s=>s.at(.45, ()=>s.spot("sp3", "w1", { c:"c", pad:8 }))],
    ["Last one. Prove the sum of two consecutive odd numbers is a multiple of 4.", `#(2n + 1) + (2n + 3)`, pick("What does (2n + 1) + (2n + 3) simplify to?", "4(n + 1)", "4n + 3", "1 + 3 is 4.", "2(n + 4)", "2n + 2n is 4n.")],
    ["It's 4n + 4, which factorises to 4(n + 1), a multiple of 4.", "!4n + 4 = 4(n + 1)", { say:"It's four n plus four, which factorises to four times n plus one, a multiple of four.", draw:s=>s.at(.45, ()=>s.spot("sp4", "w3", { c:"c", pad:8 })) }])] });

// 2. ALGEBRA (QUADRATICS AND DISCRIMINANT)
add({ id:"al-algebra", sound:2, paced:1, title:"Quadratics and the discriminant", card:"b^{2} − 4ac", blurb:"Complete the square, count the roots, and use the factor theorem.", topics:["Algebra and functions"], practise:boards("Algebra and functions"),
  prior:[{ ...pick("Expand (x + 3)²", "x² + 6x + 9", "x² + 9", "There are two middle terms of 3x."), why:"(x + 3)² = x² + 3x + 3x + 9 = x² + 6x + 9." }, { ...type("If f(x) = x² − 4x, what is f(−1)?", 5, "Be careful: (−1)² = 1 and −4 × −1 = 4."), why:"f(−1) = 1 + 4 = 5." }],
  scenes:[
  scene({ title:"Example 1: completing the square", fig:true, gap:56, size:30 },
    ["Write x² − 6x + 5 in completed square form, and find its lowest point.", "#x^{2} − 6x + 5", s=>{ const g = graph(s, "g", [30, 60, 250, 290], [-1, 7], [-5, 9]); g.curve("f", x=>x*x-6*x+5); s.g1 = g; }],
    ["Halve the coefficient of x. Half of −6 is −3, so start with (x − 3)².", "(x − 3)^{2}", { ask:type("(x − 3)² gives x² − 6x + 9. What must we add to turn 9 into 5?", -4, "9 plus what makes 5?", { slips:[[4, "That would give 13. Go down from 9 to 5."]] }), draw:s=>s.at(.45, ()=>s.callout("co1", 155, 86, "half of −6 is −3", { c:"b", size:18 })) }],
    ["(x − 3)² expands to x² − 6x + 9, so subtract 4 to leave + 5.", "!(x − 3)^{2} − 4", { say:"x minus three, all squared, expands to x squared minus six x plus nine. So subtract four to leave plus five.", draw:s=>s.at(.45, ()=>s.spot("sp1", "w2", { c:"c", pad:6 })) }],
    ["A square is never negative, so (x − 3)² is smallest when it equals 0.", "(x − 3)^{2} ≥ 0", { say:"A square is never negative, so x minus three squared is smallest when it equals zero." }],
    ["That happens at x = 3, giving a minimum point at (3, −4).", "x = 3,  y = −4", s=>{ s.at(.35, ()=>s.g1.dot("m", 3, -4, "(3, −4)", { dx:0, dy:28, align:"mid" })); s.at(.65, ()=>s.ring("rg1", s.g1.X(3), s.g1.Y(-4), 16, { stroke:"c", width:3 })); }]),
  scene({ title:"Example 2: how many roots?", fig:true, gap:50, size:28 },
    ["The discriminant is b² − 4ac, the part under the square root in the quadratic formula.", "#b^{2} − 4ac", { say:"The discriminant is b squared minus four eh c, the part under the square root in the quadratic formula.", draw:s=>{ const g = graph(s, "g", [30, 60, 250, 290], [-4, 4], [-4, 10]); s.g1 = g; s.at(.2, ()=>g.curve("a", x=>x*x-3, { stroke:"a" })); s.at(.5, ()=>g.curve("b", x=>x*x, { stroke:"b" })); s.at(.8, ()=>g.curve("c", x=>x*x+3, { stroke:"d" })); } }],
    ["Positive gives two roots. Zero touches once. Negative never crosses the x-axis.", `> 0 "two",  = 0 "one",  < 0 "none"`, s=>{
      s.at(.25, ()=>{ s.ring("r1", s.g1.X(-1.73), s.g1.Y(0), 10, { stroke:"a", width:2.5 }); s.ring("r2", s.g1.X(1.73), s.g1.Y(0), 10, { stroke:"a", width:2.5 }); });
      s.at(.55, ()=>s.ring("r3", s.g1.X(0), s.g1.Y(0), 11, { stroke:"b", width:2.8 }));
      s.at(.8, ()=>s.point("pt0", s.g1.X(0), s.g1.Y(3), 155, 76, "no roots", { c:"d", size:17, align:"middle", dy:-10 }));
    }],
    ["Find k if x² + kx + 9 = 0 has a repeated root.", "#x^{2} + kx + 9 = 0", { ask:pick("What's the discriminant?", "k² − 36", "k² − 9", "4ac is 4 × 1 × 9.", "k − 36", "b is k, so b² is k²."), draw:s=>s.at(.3, ()=>s.callout("co2", 155, 368, "repeated root ⇒ = 0", { c:"b", size:17 })) }],
    ["For a repeated root, set the discriminant equal to zero.", "k^{2} − 36 = 0"],
    ["Add 36 to both sides: k² = 36.", "k^{2} = 36"],
    ["Take the square root: k = 6 or k = −6. Don't lose the negative.", "!k = ±6", s=>s.at(.45, ()=>s.spot("sp2", "w5", { c:"c", pad:6 }))]),
  scene({ title:"Example 3: the factor theorem", fig:true, gap:54, size:28 },
    ["If f(a) = 0, then x − a is a factor. Factorise x³ − 2x² − 5x + 6.", "#x^{3} − 2x^{2} − 5x + 6", { say:"If f of eh equals zero, then x minus eh is a factor. Factorise x cubed minus two x squared minus five x plus six.", draw:s=>{
      s.rect("fb", 30, 96, 232, 68, { fill:"a", fade:.14, stroke:"a", width:2.4 });
      s.text("ft1", "Try factors of 6:", 146, 124, { size:18, c:"a", bold:true });
      s.text("ft2", "±1,  ±2,  ±3,  ±6", 146, 150, { size:19, c:"ink" });
    } }],
    ["Try x = 1: f(1) = 1 − 2 − 5 + 6 = 0.", "f(1) = 1 − 2 − 5 + 6 = 0", { ask:pick("So which is a factor?", "x − 1", "x + 1", "x = 1 makes the bracket zero, so it's x − 1."), draw:s=>{ s.at(.35, ()=>s.arrow("fa1", 146, 166, 146, 204, { stroke:"c", width:2.8 })); s.at(.5, ()=>s.callout("co3", 146, 224, "f(1) = 0 ⇒ (x − 1)", { c:"c", size:18 })); } }],
    ["So x − 1 is a factor. Dividing by x − 1 leaves a quadratic.", "(x − 1)(x^{2} − x − 6)", s=>{
      s.at(.35, ()=>s.arrow("fa2", 146, 246, 146, 282, { stroke:"sub", width:2.4 }));
      s.at(.5, ()=>{ s.rect("qb", 38, 286, 216, 44, { fill:"d", fade:.16, stroke:"d", width:2.2 }); s.math("qbt", "x^{2} − x − 6", 146, 315, { size:22, c:"d" }); });
    }],
    ["Now factorise x² − x − 6 into (x − 3)(x + 2).", "x^{2} − x − 6 = (x − 3)(x + 2)"],
    ["Putting all three factors together gives the full factorisation.", "!(x − 1)(x − 3)(x + 2)", s=>s.at(.45, ()=>s.spot("sp3", "w4", { c:"c", pad:6 }))]),
  scene({ title:"Another way: compare coefficients", fig:true, gap:54, size:28 },
    ["Instead of long division, write the quadratic with gaps b and c.", "#(x − 1)(x^{2} + bx + c)", s=>{
      s.math("ex1", "(x − 1)(x^{2} + bx + c)", 148, 162, { size:22, c:"a" });
      s.math("ex2", "= x^{3} − 2x^{2} − 5x + 6", 148, 266, { size:21, c:"ink" });
    }],
    ["The constant term comes from −1 times c, which must equal 6. So c = −6.", "−c = 6 | c = −6", s=>s.at(.35, ()=>s.arc("ca1", 92, 140, 230, 140, -38, "−1 × c = 6", { c:"b", width:2.6, size:17 }))],
    ["The x² terms are b − 1, which must equal −2. So b = −1.", "b − 1 = −2 | b = −1", s=>s.at(.35, ()=>s.arc("ca2", 122, 178, 192, 178, 30, "x²: b − 1 = −2", { c:"d", width:2.6, size:17 }))],
    ["That gives x² − x − 6 straight away, with no long division.", "!x^{2} − x − 6", s=>s.at(.4, ()=>s.callout("co4", 148, 326, "no long division needed", { c:"c", size:18 }))]),
  scene("Now you try",
    ["Your turn. What is the discriminant of 2x² + 3x − 2?", "#2x^{2} + 3x − 2", type("Find b² − 4ac", 25, "b = 3, a = 2, c = −2. Watch the signs.", { slips:[[-7, "c is −2, so −4ac = −4 × 2 × −2 = +16."]] })],
    ["9 + 16 = 25. Positive, so there are two real roots.", "!9 + 16 = 25", s=>s.at(.45, ()=>s.spot("sp4", "w1", { c:"c", pad:8 }))],
    ["Last one. Write x² + 8x + 3 as (x + a)² + b.", "#x^{2} + 8x + 3", { say:"Last one. Write x squared plus eight x plus three in completed square form.", ask:type("What is b?", -13, "Half of 8 is 4, and 4² is 16. How do you get from 16 to 3?", { slips:[[13, "Going from 16 down to 3 means subtracting."], [-1, "Halve the 8 first: (x + 4)²."]] }) }],
    ["It's (x + 4)² − 13, because 16 − 13 = 3.", "!(x + 4)^{2} − 13", { say:"It's x plus four, all squared, minus thirteen, because sixteen minus thirteen is three.", draw:s=>s.at(.45, ()=>s.spot("sp5", "w3", { c:"c", pad:8 })) }])] });

// 3. FUNCTIONS, INVERSES AND TRANSFORMATIONS
add({ id:"al-functions", sound:2, paced:1, title:"Functions, inverses and transformations", card:"fg(x) = f(g(x))", blurb:"Composite and inverse functions, and how to shift and stretch graphs.", topics:["Functions and graphs", "Graphs and transformations"], practise:boards("Functions and graphs", "Algebra and functions", "Algebra and functions", "Graphs and transformations"),
  prior:[{ ...type("If f(x) = 3x − 1, what is f(4)?", 11, "Put 4 in place of x."), why:"f(4) = 3 × 4 − 1 = 11." }, { ...pick("Make x the subject of y = 2x + 5", "x = (y − 5)/2", "x = y/2 − 5", "Subtract 5 first, then divide everything by 2."), why:"Subtract 5, then divide by 2: x = (y − 5)/2." }],
  scenes:[
  scene({ title:"Example 1: composite functions", fig:true, gap:54, size:30 },
    ["Let f(x) = x² and g(x) = x + 3. Find fg(x).", "#f(x) = x^{2} | g(x) = x + 3", { say:"Let f of x equal x squared, and g of x equal x plus three. Find f of g of x.", draw:s=>{
      s.math("in1", "x", 32, 198, { size:24, c:"ink" });
      s.arrow("fa1", 46, 190, 74, 190, { stroke:"sub", width:2.4 });
      s.rect("bg", 78, 162, 76, 56, { fill:"b", fade:.2, stroke:"b", width:2.6 });
      s.text("bgt", "g: +3", 116, 196, { size:19, c:"b", bold:true });
      s.arrow("fa2", 156, 190, 184, 190, { stroke:"sub", width:2.4 });
      s.rect("bf", 188, 162, 82, 56, { fill:"a", fade:.2, stroke:"a", width:2.6 });
      s.text("bft", "f: ( )²", 229, 196, { size:19, c:"a", bold:true });
    } }],
    ["Work from the inside out. g goes first, because it sits next to x.", "fg(x) = f(x + 3)", { ask:pick("So what is fg(x)?", "(x + 3)²", "x² + 3", "That does f first. g is next to the x, so g goes first.", "x²(x + 3)", "Don't multiply. Put g(x) into f."), draw:s=>{ s.at(.3, ()=>s.arc("ga1", 116, 152, 229, 152, -34, "g first, then f", { c:"b", width:2.6, size:17 })); } }],
    ["f squares whatever you feed it, so fg(x) is (x + 3)².", "!fg(x) = (x + 3)^{2}", { say:"f squares whatever you feed it, so f of g of x is x plus three, all squared.", draw:s=>s.at(.4, ()=>s.callout("co1", 152, 272, "output: (x + 3)²", { c:"c", size:19 })) }],
    ["What about the other way round, gf(x)? Now f goes first.", "gf(x) = g(x^{2})"],
    ["That gives x² + 3, which is different. Order matters.", "gf(x) = x^{2} + 3", s=>s.at(.35, ()=>s.callout("co2", 152, 332, "fg(x) ≠ gf(x)", { c:"bad", size:18 }))]),
  scene({ title:"Example 2: inverse functions", fig:true, gap:54, size:30 },
    ["Find the inverse of f(x) = 2x − 4. The inverse undoes what f does.", "#f(x) = 2x − 4", s=>{ s.g1 = graph(s, "g", [24, 70, 264, 264], [-5, 5], [-5, 5]); s.g1.curve("f", x=>2*x-4); }],
    ["Write y = 2x − 4 first.", "y = 2x − 4"],
    ["Now swap x and y.", "x = 2y − 4"],
    ["Add 4 to both sides.", "x + 4 = 2y"],
    ["Divide by 2 to make y the subject. That's the inverse.", "!f^{−1}(x) = @f{x + 4}{2}", s=>s.at(.55, ()=>s.g1.curve("i", x=>(x+4)/2, { stroke:"c" }))],
    ["On a graph, the inverse is the reflection of f in the line y = x.", "y = x", s=>{
      s.at(.25, ()=>s.path("mir", `M${s.g1.X(-5)} ${s.g1.Y(-5)}L${s.g1.X(5)} ${s.g1.Y(5)}`, { stroke:"b", dash:"7 6", width:2.5 }));
      s.at(.55, ()=>{ s.g1.dot("p1", 3, 2, "", { c:"a" }); s.g1.dot("p2", 2, 3, "", { c:"c" }); s.arc("rf", s.g1.X(3), s.g1.Y(2), s.g1.X(2), s.g1.Y(3), -26, "", { c:"b", width:2.4 }); });
      s.at(.75, ()=>s.point("pm", s.g1.X(-3), s.g1.Y(-3), 108, 316, "y = x", { c:"b", size:18 }));
    }]),
  scene({ title:"Example 3: moving graphs", fig:true, gap:56, size:30 },
    ["Start with y = x². What does y = (x − 2)² + 1 look like?", "#y = (x − 2)^{2} + 1", { say:"Start with y equals x squared. What does x minus two, all squared, plus one, look like?", draw:s=>{ s.g1 = graph(s, "g", [24, 60, 270, 290], [-3, 5], [-1, 9]); s.g1.curve("a", x=>x*x); s.g1.dot("v0", 0, 0, "", { c:"a" }); } }],
    ["The + 1 is outside the bracket, so it shifts the graph up by 1.", `+ 1: "up 1"`, { ask:pick("The − 2 is inside, with the x. Which way does it move the graph?", "2 to the right", "2 to the left", "Changes inside the bracket work the opposite way round."), draw:s=>s.at(.35, ()=>s.callout("co3", 158, 366, "outside = vertical", { c:"a", size:17 })) }],
    ["Inside the bracket works backwards. The vertex is where x − 2 = 0, so x = 2.", `x − 2 = 0 | x = 2`],
    ["That shifts the whole parabola 2 units to the right and 1 unit up.", `x − 2: "right 2"`, s=>{
      s.hide("co3");
      s.at(.35, ()=>{ s.dim("ga"); s.g1.curve("b", x=>(x-2)**2+1, { stroke:"c" }); });
      s.at(.7, ()=>s.arc("sh", s.g1.X(0), s.g1.Y(0), s.g1.X(2), s.g1.Y(1), -28, "+2, +1", { c:"b", width:2.6, size:17 }));
    }],
    ["So the lowest point moves from (0, 0) to (2, 1).", `!"vertex" (2, 1)`, { say:"So the lowest point moves from nought, nought, to two, one.", draw:s=>{ s.at(.35, ()=>s.g1.dot("v", 2, 1, "(2, 1)", { dx:0, dy:28, align:"mid" })); s.at(.6, ()=>s.ring("rg2", s.g1.X(2), s.g1.Y(1), 15, { stroke:"c", width:3 })); } }]),
  scene({ title:"Another way: track one point", fig:true, gap:54, size:30 },
    ["If you forget a rule, track one point. On y = f(x), suppose f(3) = 7.", "#f(3) = 7", { say:"If you forget a rule, track one point. On the graph of f, suppose f of three is seven.", draw:s=>{ s.g1 = graph(s, "g", [24, 65, 266, 270], [-.5, 4.5], [-1, 9]); s.g1.dot("p1", 3, 7, "(3, 7)", { dx:-10, dy:-18, align:"mid", c:"a", size:20 }); } }],
    ["For y = f(2x), we need the input 2x to equal 3.", "2x = 3", { say:"For y equals f of two x, we need the input two x to equal three." }],
    ["Divide by 2: x = 1.5, while y stays 7.", "x = 1.5,  y = 7", s=>{
      s.at(.35, ()=>s.g1.dot("p2", 1.5, 7, "(1.5, 7)", { dx:0, dy:-18, align:"mid", c:"c", size:20 }));
      s.at(.65, ()=>s.arc("sq", s.g1.X(3), s.g1.Y(7), s.g1.X(1.5), s.g1.Y(7), -36, "÷ 2", { c:"b", width:2.8, size:18 }));
    }],
    ["(3, 7) moved to (1.5, 7), so the graph is squashed to half its width.", "!(3, 7) → (1.5, 7)", { say:"Three, seven, moved to one point five, seven. So the graph is squashed to half its width.", draw:s=>s.at(.4, ()=>s.callout("co4", 156, 360, "scale factor ½ in x", { c:"c", size:18 })) }]),
  scene("Now you try",
    ["Your turn. f(x) = 5x + 1 and g(x) = x². Find fg(2).", "#f(x) = 5x + 1 | g(x) = x^{2}", { say:"Your turn. f of x is five x plus one, and g of x is x squared. Find f of g of two.", ask:type("What is fg(2)?", 21, "Do g first: 2² = 4.", { slips:[[121, "That does f first. g is next to the 2."]] }) }],
    ["First g(2) = 2² = 4.", "g(2) = 4"],
    ["Then feed 4 into f: 5 × 4 + 1 = 21.", "!f(4) = 21", s=>s.at(.45, ()=>s.spot("sp1", "w2", { c:"c", pad:8 }))],
    ["Last one. If f(x) = (x + 1)/3, what is f⁻¹(4)?", "#f(x) = @f{x + 1}{3}", { say:"Last one. If f of x is x plus one, all over three, what is the inverse of f at four?", ask:type("Find f⁻¹(4)", 11, "What x makes (x + 1)/3 equal 4?", { slips:[[1.66667, "That's f(4). You want the x that gives 4."]] }) }],
    ["The inverse is 3x − 1, so f⁻¹(4) = 11.", "!f^{−1}(4) = 3 × 4 − 1 = 11", s=>s.at(.45, ()=>s.spot("sp2", "w4", { c:"c", pad:8 }))])] });

// 4. COORDINATE GEOMETRY: CIRCLES
add({ id:"al-circles", sound:2, paced:1, title:"Coordinate geometry: circles", card:"(x − a)^{2} + (y − b)^{2} = r^{2}", blurb:"Find the centre and radius, and the equation of a tangent.", topics:["Coordinate geometry in the (x, y) plane", "Coordinate geometry"], practise:boards("Coordinate geometry in the (x, y) plane", "Coordinate geometry", "Coordinate geometry", "Graphs and transformations"),
  prior:[{ ...pick("A line has gradient 2. What's the gradient at right angles to it?", "−1/2", "−2", "Flip it as well as changing the sign.", "1/2", "Change the sign as well."), why:"Perpendicular gradients multiply to −1, so it's −1/2." }, { ...pick("Complete the square: x² − 4x", "(x − 2)² − 4", "(x − 4)² − 16", "Halve the 4 first.", "(x − 2)²", "That gives an extra 4. Take it off."), why:"Half of −4 is −2, and (x − 2)² has an extra 4, so subtract it." }],
  scenes:[
  scene({ title:"Example 1: centre and radius", fig:true, gap:50, size:26 },
    ["Find the centre and radius of x² + y² − 4x + 2y − 20 = 0.", "#x^{2} + y^{2} − 4x + 2y − 20 = 0", s=>{ s.g1 = graph(s, "g", [24, 66, 266, 266], [-4.5, 8.5], [-7.5, 5.5]); }],
    ["Group the x terms and y terms, and move 20 to the right.", "x^{2} − 4x + y^{2} + 2y = 20"],
    ["Complete the square on the x terms: x² − 4x = (x − 2)² − 4.", "(x − 2)^{2} − 4"],
    ["Now do the y terms: y² + 2y = (y + 1)² − 1.", "(x − 2)^{2} − 4 + (y + 1)^{2} − 1 = 20", { say:"Now do the y terms: y plus one squared minus one. Together they equal twenty.", ask:type("Move −4 and −1 across. What is on the right?", 25, "20 + 4 + 1", { slips:[[15, "They're subtracted on the left, so add them to both sides."]] }) }],
    ["That leaves 25 on the right, which is the radius squared.", "(x − 2)^{2} + (y + 1)^{2} = 25", s=>s.at(.4, ()=>s.callout("co1", 156, 360, "25 = r²  ⇒  r = 5", { c:"b", size:18 }))],
    ["Flip the signs in the brackets to read off the centre: (2, −1).", `"centre" (2, −1)`, { say:"Flip the signs in the brackets to read off the centre: two, minus one.", draw:s=>{ s.at(.3, ()=>s.dot("c", s.g1.X(2), s.g1.Y(-1), 5.5, { fill:"c" })); s.at(.55, ()=>s.ring("rg1", s.g1.X(2), s.g1.Y(-1), 14, { stroke:"c", width:2.8 })); } }],
    ["And the radius is √25 = 5.", `!"centre" (2, −1),  r = 5`, { say:"And the radius is the square root of twenty five, which is five.", draw:s=>{ const k = s.g1.X(1)-s.g1.X(0); s.at(.25, ()=>s.dot("cir", s.g1.X(2), s.g1.Y(-1), 5*k, { fill:null, stroke:"a", width:3.4 })); s.at(.55, ()=>s.line("rd", s.g1.X(2), s.g1.Y(-1), s.g1.X(7), s.g1.Y(-1), { stroke:"b", width:2.8 })); s.at(.7, ()=>s.text("rdt", "r = 5", s.g1.X(4.5), s.g1.Y(-.3), { size:18, c:"b", bold:true })); } }]),
  scene({ title:"Example 2: a tangent", fig:true, gap:54, size:28 },
    ["Find the tangent to that circle at the point (5, 3).", `#"centre" (2, −1),  "point" (5, 3)`, { say:"Find the tangent to that circle at the point five, three.", draw:s=>{ const g = graph(s, "g", [24, 66, 266, 266], [-4.5, 8.5], [-7.5, 5.5]), k = g.X(1)-g.X(0); s.dot("cir", g.X(2), g.Y(-1), 5*k, { fill:null, stroke:"a", width:3.4 }); s.dot("c", g.X(2), g.Y(-1), 5, { fill:"ink" }); s.g1 = g; g.dot("p", 5, 3, "", { c:"c" }); } }],
    ["A tangent always meets the radius at a right angle. Draw the radius first.", "", s=>{ s.at(.3, ()=>s.line("rad", s.g1.X(2), s.g1.Y(-1), s.g1.X(5), s.g1.Y(3), { stroke:"b", width:3.2 })); s.at(.6, ()=>s.point("pr", s.g1.X(3.5), s.g1.Y(1), 98, 114, "radius", { c:"b", size:18, align:"middle", dy:-10 })); }],
    ["Find the gradient of the radius from (2, −1) to (5, 3): 4/3.", "m = @f{3 − (−1)}{5 − 2} = @f{4}{3}", { say:"Find the gradient of the radius from two, minus one, to five, three: four over three.", ask:pick("What's the gradient of the tangent?", "−3/4", "3/4", "Change the sign as well as flipping it.", "−4/3", "Flip the fraction as well.") }],
    ["Flip the fraction and change the sign to get −3/4.", "m = −@f{3}{4}", { say:"Flip the fraction and change the sign to get minus three quarters.", draw:s=>{ s.at(.3, ()=>s.line("tan", s.g1.X(2), s.g1.Y(5.25), s.g1.X(8.5), s.g1.Y(.375), { stroke:"c", width:3.8 })); s.at(.6, ()=>s.ring("rg2", s.g1.X(5), s.g1.Y(3), 13, { stroke:"c", width:2.8 })); } }],
    ["Substitute the point (5, 3) and gradient −3/4 into y − y₁ = m(x − x₁).", "y − y_{1} = m(x − x_{1})", { say:"Substitute the point five, three, and gradient minus three quarters into the line equation." }],
    ["That gives the equation of the tangent.", "!y − 3 = −@f{3}{4}(x − 5)", s=>s.at(.4, ()=>s.callout("co2", 156, 360, "tangent ⊥ radius", { c:"c", size:18 }))]),
  scene({ title:"Another way: Pythagoras", fig:true, gap:54, size:28 },
    ["You don't need to memorise the circle equation. It's just Pythagoras.", "#(x − 2)^{2} + (y + 1)^{2} = 5^{2}", s=>{
      const g = graph(s, "g", [24, 66, 266, 266], [-4.5, 8.5], [-7.5, 5.5]), k = g.X(1)-g.X(0);
      s.g1 = g; s.dot("cir", g.X(2), g.Y(-1), 5*k, { fill:null, stroke:"a", width:3.2 });
      s.dot("c", g.X(2), g.Y(-1), 5, { fill:"ink" }); g.dot("p", 5, 3, "", { c:"c" });
    }],
    ["From the centre to any point on the circle, x − 2 is across and y + 1 is up.", `"across"^{2} + "up"^{2} = "radius"^{2}`, s=>{
      const g = s.g1;
      s.at(.25, ()=>s.line("dx", g.X(2), g.Y(-1), g.X(5), g.Y(-1), { stroke:"b", width:3, dash:"6 5" }));
      s.at(.45, ()=>s.line("dy", g.X(5), g.Y(-1), g.X(5), g.Y(3), { stroke:"d", width:3, dash:"6 5" }));
      s.at(.65, ()=>s.line("hy", g.X(2), g.Y(-1), g.X(5), g.Y(3), { stroke:"c", width:3.6 }));
    }],
    ["Those two legs meet at 90°, making a right-angled triangle with the radius.", "", s=>s.at(.35, ()=>s.ring("rt", s.g1.X(5), s.g1.Y(-1), 11, { stroke:"b", width:2.5 }))],
    ["To test if (5, 3) lies on the circle, measure across and up: 3 and 4.", "5 − 2 = 3 | 3 − (−1) = 4", { say:"To test if five, three, lies on the circle, measure across and up: three and four.", draw:s=>{
      const g = s.g1;
      s.at(.3, ()=>s.text("tx", "3", g.X(3.5), g.Y(-1)+22, { size:19, c:"b", bold:true }));
      s.at(.5, ()=>s.text("ty", "4", g.X(5)+16, g.Y(1)+6, { size:19, c:"d", bold:true }));
    } }],
    ["3² + 4² = 5², so the distance is 5 and the point is on the circle.", "!3^{2} + 4^{2} = 5^{2}", s=>s.at(.4, ()=>s.callout("co3", 156, 360, "distance = r = 5 ✓", { c:"c", size:18 }))]),
  scene("Now you try",
    ["Your turn. What is the radius of (x + 3)² + (y − 1)² = 49?", "#(x + 3)^{2} + (y − 1)^{2} = 49", { say:"Your turn. What is the radius of this circle?", ask:type("Radius =", 7, "The right-hand side is r².", { slips:[[49, "That's r². Take the square root."]] }) }],
    ["r² = 49, so take the square root.", "r^{2} = 49"],
    ["The radius is √49 = 7, and the centre is (−3, 1).", "!r = 7", { say:"The radius is the square root of forty nine, which is seven. And the centre is at minus three, one.", draw:s=>s.at(.45, ()=>s.spot("sp1", "w2", { c:"c", pad:8 })) }],
    ["Last one. What's the radius of x² + y² − 6x = 0?", "#x^{2} + y^{2} − 6x = 0", type("Radius =", 3, "Complete the square on x² − 6x.", { slips:[[9, "That's r²."], [6, "Complete the square: (x − 3)² − 9."]] })],
    ["Complete the square on x² − 6x to get (x − 3)² − 9.", "(x − 3)^{2} − 9 + y^{2} = 0"],
    ["Move 9 across: (x − 3)² + y² = 9, so r = 3.", "!(x − 3)^{2} + y^{2} = 9", { say:"Move nine across. That leaves nine on the right, so the radius is three.", draw:s=>s.at(.45, ()=>s.spot("sp2", "w5", { c:"c", pad:8 })) }])] });

// 5. PARAMETRIC EQUATIONS
add({ id:"al-parametric", sound:2, paced:1, title:"Parametric equations", card:"x = 2t,  y = t^{2}", blurb:"Turn parametric equations into Cartesian ones, and find their gradients.", topics:["Parametric equations"], practise:boards("Parametric equations", "Coordinate geometry", "Coordinate geometry", "Graphs and transformations"),
  prior:[{ ...pick("What is sin²θ + cos²θ?", "1", "0", "Think of Pythagoras in a circle of radius 1.", "sin 2θ", "That's 2 sinθ cosθ."), why:"sin²θ + cos²θ = 1 for every angle." }, { ...pick("Differentiate t³", "3t²", "3t", "Bring the power down, then take one off it.", "t²", "Don't forget to multiply by the 3."), why:"Bring the power down and take one off it: 3t².", see:"Differentiation" }],
  scenes:[
  scene({ title:"What a parameter does", fig:true, gap:58, size:30 },
    ["In parametric equations, x and y both depend on a third letter, t. Think of t as time.", "#x = 2t | y = t^{2}", s=>{ s.g1 = graph(s, "g", [24, 60, 270, 280], [-5, 5], [-1, 7]); s.g1.dot("p0", 0, 0, "", { c:"sub" }); }],
    ["When t = 1, x = 2 and y = 1, putting us at (2, 1).", "t = 1:  (2, 1)", { say:"When t is one, x is two and y is one, putting us at two, one.", draw:s=>s.at(.35, ()=>s.g1.dot("a", 2, 1, "", { c:"b" })) }],
    ["When t = 2, x = 4 and y = 4, putting us at (4, 4).", "t = 2:  (4, 4)", { say:"When t is two, x is four and y is four, putting us at four, four.", draw:s=>{ s.at(.35, ()=>s.g1.dot("b", 4, 4, "", { c:"c" })); s.at(.65, ()=>s.point("pt2", s.g1.X(4), s.g1.Y(4), 192, 118, "t = 2", { c:"c", size:18 })); } }],
    ["As t changes, the point traces out a smooth curve.", "", s=>{ s.at(.2, ()=>s.g1.curve("c", x=>x*x/4)); s.at(.6, ()=>s.callout("co0", 158, 362, "t traces the curve", { c:"a", size:18 })); }]),
  scene({ title:"Example 1: get rid of t", fig:true, gap:54, size:30 },
    ["Find the Cartesian equation of that curve: an equation with just x and y.", "#x = 2t | y = t^{2}", s=>{
      s.rect("r1", 34, 96, 224, 52, { fill:"a", fade:.16, stroke:"a", width:2.4 });
      s.math("m1", "x = 2t", 146, 130, { size:24, c:"a" });
      s.rect("r2", 34, 240, 224, 52, { fill:"d", fade:.16, stroke:"d", width:2.4 });
      s.math("m2", "y = t^{2}", 146, 274, { size:24, c:"d" });
    }],
    ["Make t the subject of the simpler equation: t = x/2.", "t = @f{x}{2}", { say:"Make t the subject of the simpler equation. t is x over two.", ask:pick("Put that into y = t². What do you get?", "y = x²/4", "y = x²/2", "Square the 2 as well.", "y = 2x²", "t is x divided by 2."), draw:s=>s.at(.35, ()=>s.arc("ar1", 146, 152, 146, 236, 36, "sub t = x/2", { c:"b", width:2.8, size:17 })) }],
    ["Substitute x/2 in place of t.", "y = (@f{x}{2})^{2}", { say:"Substitute x over two in place of t." }],
    ["Square both top and bottom to get y = x²/4.", "!y = @f{x^{2}}{4}", { say:"Square both top and bottom to get y equals x squared over four.", draw:s=>s.at(.4, ()=>s.callout("co1", 146, 338, "no t left!", { c:"c", size:18 })) }]),
  scene({ title:"Example 2: with trig", fig:true, gap:54, size:28 },
    ["Now try x = 3 cos θ and y = 3 sin θ.", "#x = 3cosθ | y = 3sinθ", s=>{ s.g1 = graph(s, "g", [28, 72, 250, 250], [-4, 4], [-4, 4]); }],
    ["Don't make θ the subject. Use sin²θ + cos²θ = 1.", "sin^{2}θ + cos^{2}θ = 1", { say:"Don't make theta the subject. Use sine squared theta plus cos squared theta equals one." }],
    ["Rearrange each equation: cos θ = x/3 and sin θ = y/3.", "cosθ = @f{x}{3} | sinθ = @f{y}{3}", { say:"Rearrange each equation: cos theta is x over three, and sine theta is y over three." }],
    ["Square both and add them using the identity.", "@f{x^{2}}{9} + @f{y^{2}}{9} = 1"],
    ["Multiply by 9: x² + y² = 9, a circle of radius 3.", "!x^{2} + y^{2} = 9", s=>{
      const g = s.g1, rad = g.X(3)-g.X(0);
      s.at(.3, ()=>s.dot("cir", g.X(0), g.Y(0), rad, { fill:null, stroke:"a", width:3.4 }));
      s.at(.55, ()=>s.line("rd", g.X(0), g.Y(0), g.X(3), g.Y(0), { stroke:"b", width:2.8 }));
      s.at(.75, ()=>s.point("pr", g.X(3), g.Y(0), 232, 118, "r = 3", { c:"c", size:18 }));
    }]),
  scene({ title:"Example 3: the gradient", fig:true, gap:54, size:28 },
    ["Find the gradient when t = 2, for x = t² and y = t³.", "#x = t^{2} | y = t^{3}", s=>{ s.g1 = graph(s, "g", [24, 62, 266, 276], [-.5, 6], [-1, 11]); s.g1.curve("f", x=>x>=0 ? Math.pow(x, 1.5) : NaN); }],
    ["Differentiate x and y with respect to t.", "@f{dx}{dt} = 2t | @f{dy}{dt} = 3t^{2}"],
    ["Divide dy/dt by dx/dt to get dy/dx.", "@f{dy}{dx} = @f{3t^{2}}{2t} = @f{3t}{2}", { ask:type("What is the gradient when t = 2?", 3, "Put t = 2 into 3t/2.") }],
    ["At t = 2, the point is (4, 8) and the gradient is 3.", `!"gradient" = 3`, s=>{
      const g = s.g1;
      s.at(.25, ()=>s.g1.dot("pt", 4, 8, "", { c:"c" }));
      s.at(.45, ()=>s.line("tg", g.X(2.4), g.Y(3.2), g.X(5.0), g.Y(11), { stroke:"c", width:3.4 }));
      s.at(.7, ()=>s.ring("rg", g.X(4), g.Y(8), 14, { stroke:"b", width:3 }));
      s.at(.8, ()=>s.callout("co2", 156, 362, "gradient = 3 at t = 2", { c:"c", size:17 }));
    }]),
  scene({ title:"Another way: go Cartesian first", fig:true, gap:54, size:28 },
    ["You could remove t first. Since x = t², we have t = √x.", "#t = x^{1/2}", { say:"You could remove t first. Since x is t squared, t is the square root of x.", draw:s=>{ s.g1 = graph(s, "g", [24, 62, 266, 276], [-.5, 6], [-1, 11]); s.g1.curve("f", x=>x>=0 ? Math.pow(x, 1.5) : NaN); } }],
    ["Then y = x to the 3/2, and you differentiate as normal.", "y = x^{3/2}", { say:"Then y is x to the power three over two, and you differentiate as normal." }],
    ["At t = 2, x = 4, and dy/dx = (3/2)√4 = 3.", "!@f{dy}{dx} = @f{3}{2}x^{1/2} = 3", { say:"At t equals two, x is four. The gradient is three over two times the square root of four, which is three.", draw:s=>{ s.at(.35, ()=>s.g1.dot("p", 4, 8, "(4, 8)", { dx:-84, dy:-6, c:"c", size:20 })); s.at(.6, ()=>s.ring("rg", s.g1.X(4), s.g1.Y(8), 14, { stroke:"b", width:2.8 })); } }],
    ["This only works when t is easy to remove, and here only for t ≥ 0.", "", s=>s.at(.35, ()=>s.callout("co3", 156, 362, "only valid for t ≥ 0", { c:"b", size:18 }))]),
  scene("Now you try",
    ["Your turn. x = t + 1 and y = t² − 3. What is y when x = 5?", "#x = t + 1 | y = t^{2} − 3", type("y =", 13, "First find t from x = 5.", { slips:[[22, "t isn't 5. x is 5, so t is 4."]] })],
    ["x = 5 gives t = 4, so y = 16 − 3 = 13.", "!t = 4 | y = 13", s=>s.at(.45, ()=>s.spot("sp1", "w1", { c:"c", pad:6 }))],
    ["Last one. x = 4t and y = 2t². Find dy/dx in terms of t.", "#x = 4t | y = 2t^{2}", pick("dy/dx =", "t", "16t", "Divide dy/dt by dx/dt, don't multiply.", "1/t", "It's dy/dt over dx/dt, not the other way up.")],
    ["dy/dt = 4t and dx/dt = 4, so dy/dx = t.", "!@f{4t}{4} = t", s=>s.at(.45, ()=>s.spot("sp2", "w3", { c:"c", pad:6 }))])] });

// 6. SEQUENCES, SERIES AND BINOMIAL EXPANSION
add({ id:"al-sequences", sound:2, paced:1, title:"Sequences, series and the binomial expansion", card:"a + ar + ar^{2} + …", blurb:"Arithmetic and geometric series, sums to infinity, and expanding brackets with big powers.", topics:["Sequences and series"], practise:boards("Sequences and series"),
  prior:[{ ...type("What is the next term of 3, 7, 11, 15?", 19, "It goes up by the same amount each time."), why:"It goes up by 4 each time, so the next is 19." }, { ...type("What is 8 × (1/2)³?", 1, "(1/2)³ is 1/8."), why:"(1/2)³ = 1/8, and 8 × 1/8 = 1." }],
  scenes:[
  scene({ title:"Example 1: arithmetic series", fig:true, gap:54, size:28 },
    ["Find the sum of the first 20 terms of 5, 8, 11 and so on.", "#5 + 8 + 11 + …", s=>{
      const vals = [5, 8, 11, 14];
      vals.forEach((v, i)=>{
        const x = 36+i*58, h = v*12, y = 300-h;
        s.at(.15+i*.12, ()=>{ s.rect("b"+i, x, y, 42, h, { fill:"a", fade:.25, stroke:"a", width:2.4 }); s.text("bt"+i, ""+v, x+21, y-8, { size:18, c:"a", bold:true }); });
      });
    }],
    ["The first term is 5, and each step adds 3. So a = 5, d = 3, n = 20.", "a = 5,  d = 3,  n = 20", { say:"The first term is five, and each step adds three. So eh is five, d is three, and n is twenty.", draw:s=>{
      s.at(.25, ()=>s.arc("ar1", 57, 224, 115, 188, -24, "+3", { c:"b", width:2.5, size:17 }));
      s.at(.55, ()=>s.arc("ar2", 115, 188, 173, 152, -24, "+3", { c:"b", width:2.5, size:17 }));
      s.at(.75, ()=>s.callout("co1", 150, 344, "constant step d = 3", { c:"b", size:18 }));
    } }],
    ["Use the arithmetic sum formula.", "S_{n} = @f{n}{2}(2a + (n − 1)d)", type("Work out 2a + (n − 1)d", 67, "10 + 19 × 3", { slips:[[70, "Use n − 1, which is 19, not 20."]] })],
    ["Inside the bracket: 10 + 19 × 3 = 67.", "2a + 19d = 10 + 57 = 67"],
    ["Multiply by n/2, which is 10. The sum is 670.", "!S_{20} = 10 × 67 = 670", s=>s.at(.45, ()=>s.spot("sp1", "w4", { c:"c", pad:6 }))]),
  scene({ title:"Example 2: geometric series", fig:true, gap:58, size:30 },
    ["Add up 1/2, then 1/4, then 1/8, and keep going for ever.", "#@f{1}{2} + @f{1}{4} + @f{1}{8} + …", { say:"Add up a half, then a quarter, then an eighth, and keep going for ever.", draw:s=>{
      s.rect("sq", 36, 76, 224, 224, { fill:null, stroke:"ink", width:3 });
      [[36, 76, 112, 224, "a", "½"], [148, 76, 112, 112, "b", "¼"], [148, 188, 56, 112, "d", "⅛"], [204, 188, 56, 56, "c", ""], [204, 244, 28, 56, "a", ""], [232, 244, 28, 28, "b", ""]].forEach(([x, y, w, h, c, lbl], i)=>s.at(.12+i*.12, ()=>{ s.rect("p"+i, x, y, w, h, { fill:c, fade:.4, stroke:"ink", width:1.5 }); if(lbl) s.text("pl"+i, lbl, x+w/2, y+h/2+7, { size:22, c:"ink", bold:true }); }));
    } }],
    ["Each piece fills half of what's left, so the total approaches 1.", `"total" → 1`, s=>s.at(.4, ()=>s.ring("rg1", 246, 286, 18, { stroke:"bad", width:2.8 }))],
    ["The sum to infinity formula only works when r is between −1 and 1.", "S_{∞} = @f{a}{1 − r}", { say:"The sum to infinity formula only works when r is between minus one and one.", draw:s=>s.at(.4, ()=>s.callout("co2", 148, 344, "needs −1 < r < 1", { c:"b", size:18 })) }],
    ["Here the first term is a = 1/2 and the ratio is r = 1/2.", "a = @f{1}{2} | r = @f{1}{2}", { say:"Here the first term eh is a half, and the ratio r is a half." }],
    ["Substitute them in: 1/2 divided by 1/2 gives 1.", "!@f{1/2}{1 − 1/2} = 1", { say:"Substitute them in: a half divided by a half gives one." }]),
  scene({ title:"Example 3: the binomial expansion", fig:true, gap:54, size:28 },
    ["Find the first three terms of (1 + 2x)⁵.", "#(1 + 2x)^{5}", { say:"Find the first three terms of one plus two x, to the power five.", draw:s=>{
      const rows = ["1", "1   1", "1   2   1", "1   3   3   1", "1   4   6   4   1", "1   5   10   10   5   1"];
      rows.forEach((r, i)=>s.at(.1+i*.08, ()=>s.text("pr"+i, r, 148, 96+i*36, { size:i===5 ? 20 : 17, c:i===5 ? "a" : "sub", bold:i===5 })));
    } }],
    ["Row 5 of Pascal's triangle gives the coefficients: 1, 5, 10.", "1, 5, 10", s=>s.at(.35, ()=>s.spot("sp2", [28, 256, 128, 32], { c:"b", pad:2 }))],
    ["Pair each number with a power of 2x.", "1 + 5(2x) + 10(2x)^{2}", { ask:type("What number goes in front of x²?", 40, "10 × (2x)² = 10 × 4x²", { slips:[[20, "Square the 2 as well: (2x)² = 4x²."]] }) }],
    ["Remember to square the 2 as well: (2x)² = 4x², so 10 × 4 = 40.", "10 × 4x^{2} = 40x^{2}", s=>s.at(.35, ()=>s.callout("co3", 148, 336, "(2x)² = 4x², not 2x²", { c:"b", size:18 }))],
    ["So the first three terms are 1 + 10x + 40x².", "!1 + 10x + 40x^{2} + …", s=>s.at(.45, ()=>s.spot("sp3", "w4", { c:"c", pad:6 }))]),
  scene({ title:"Another way: add it twice", fig:true, gap:54, size:28 },
    ["You can sum an arithmetic series without a formula. Write it forwards.", "#5 + 8 + … + 59 + 62", s=>{
      ["5", "8", "…", "59", "62"].forEach((v, i)=>s.text("f"+i, v, 44+i*52, 148, { size:22, c:"a", bold:true }));
    }],
    ["Underneath, write the same sum backwards, from 62 down to 5.", "62 + 59 + … + 8 + 5", s=>{
      ["62", "59", "…", "8", "5"].forEach((v, i)=>s.at(.15+i*.08, ()=>s.text("r"+i, v, 44+i*52, 206, { size:22, c:"d", bold:true })));
    }],
    ["Every vertical pair adds to 67.", "5 + 62 = 67", s=>{
      [0, 1, 3, 4].forEach((i, j)=>s.at(.2+j*.12, ()=>s.rect("pr"+i, 24+i*52, 122, 40, 96, { fill:"b", fade:.16, stroke:"b", width:2 })));
      s.at(.65, ()=>s.callout("co4", 148, 274, "each pair = 67", { c:"b", size:18 }));
    }],
    ["There are 20 pairs, so the double sum is 20 × 67 = 1340.", "20 × 67 = 1340"],
    ["That counts every term twice, so halve 1340 to get 670.", "!1340 ÷ 2 = 670", s=>s.at(.4, ()=>s.callout("co5", 148, 336, "20 × 67 ÷ 2 = 670", { c:"c", size:18 }))]),
  scene("Now you try",
    ["Your turn. What is the 10th term of 4, 9, 14 and so on?", "#4, 9, 14, …", type("10th term =", 49, "Start at 4 and add 5 nine times.", { slips:[[54, "You only add 5 nine times to reach the 10th term."]] })],
    ["4 + 9 × 5 = 49.", "!4 + 9 × 5 = 49", s=>s.at(.45, ()=>s.spot("sp4", "w1", { c:"c", pad:8 }))],
    ["Last one. A series starts 12 + 4 + 4/3. What is its sum to infinity?", "#12 + 4 + @f{4}{3} + …", { say:"Last one. A series starts twelve, plus four, plus four thirds. What is its sum to infinity?", ask:type("Sum to infinity =", 18, "r = 4 ÷ 12 = 1/3. Now use a/(1 − r).", { slips:[[36, "a ÷ r isn't right: divide by 1 − r."], [9, "r is 1/3, so 1 − r is 2/3."]] }) }],
    ["r is 1/3, so the sum is 12 divided by 2/3, which is 18.", "!@f{12}{1 − 1/3} = 18", { say:"The ratio is a third. So the sum is twelve divided by two thirds, which is eighteen.", draw:s=>s.at(.45, ()=>s.spot("sp5", "w3", { c:"c", pad:8 })) }])] });

// 7. TRIGONOMETRIC IDENTITIES AND EQUATIONS
add({ id:"al-trig", sound:2, paced:1, title:"Trigonometric identities and equations", card:"sin^{2}θ + cos^{2}θ = 1", blurb:"Find every solution, use identities, and write a sin θ + b cos θ as one wave.", topics:["Trigonometry"], practise:boards("Trigonometry"),
  prior:[{ ...type("What is sin 30°?", 0.5, "It's one of the exact values to learn."), why:"sin 30° = 1/2. It's worth learning the exact values." }, { ...pick("Factorise 2s² − s", "s(2s − 1)", "2s(s − 1)", "That gives 2s² − 2s."), why:"Both terms have an s: s(2s − 1)." }],
  scenes:[
  scene({ title:"Example 1: find every solution", fig:true, gap:58, size:30 },
    ["Solve sin x = 0.5, for x between 0 and 360°.", "#sin x = 0.5", s=>{ s.g1 = graph(s, "g", [20, 86, 274, 224], [0, 360], [-1.2, 1.2]); s.g1.curve("s", x=>Math.sin(x*Math.PI/180)); }],
    ["Draw the horizontal line y = 0.5. It crosses the sine wave twice.", "", s=>s.at(.3, ()=>s.path("h", `M20 ${s.g1.Y(.5)}H294`, { stroke:"b", dash:"7 6", width:2.5 }))],
    ["A calculator gives the first crossing: 30°.", "x = 30°", s=>s.at(.35, ()=>{ s.g1.dot("a", 30, .5, "", { c:"c" }); s.g1.dot("b", 150, .5, "", { c:"c" }); })],
    ["The sine curve is symmetrical about 90°, so the second root is 180° − 30°.", "180° − 30°", { ask:type("What is the second solution?", 150, "180 − 30", { unit:"°" }), draw:s=>{
      s.at(.3, ()=>s.line("sym", s.g1.X(90), 86, s.g1.X(90), 310, { stroke:"d", dash:"5 5", width:2.2 }));
      s.at(.55, ()=>s.arc("sa", s.g1.X(30), s.g1.Y(.5), s.g1.X(150), s.g1.Y(.5), -56, "sym about 90°", { c:"d", width:2.6, size:17 }));
    } }],
    ["So x = 30° or 150°.", `!x = 30° "or" 150°`, s=>{ s.at(.35, ()=>s.ring("rg1", s.g1.X(150), s.g1.Y(.5), 14, { stroke:"c", width:3 })); s.at(.55, ()=>s.callout("co1", 156, 352, "30° and 150°", { c:"c", size:18 })); }]),
  scene({ title:"Example 2: use an identity", fig:true, gap:48, size:26 },
    ["Solve 2 sin²x = 1 + cos x, for x between 0 and 360°.", "#2sin^{2}x = 1 + cos x", { say:"Solve two sine squared x equals one plus cos x, for x between nought and three hundred and sixty degrees.", draw:s=>{
      s.rect("ib", 26, 78, 244, 52, { fill:"a", fade:.16, stroke:"a", width:2.4 });
      s.math("im", "sin^{2}x = 1 − cos^{2}x", 148, 112, { size:21, c:"a" });
    } }],
    ["Swap sin²x for 1 − cos²x so everything is in cos x.", "2(1 − cos^{2}x) = 1 + cos x", { say:"Swap sine squared x for one minus cos squared x, so everything is in cos x.", draw:s=>s.at(.35, ()=>s.callout("co2", 148, 162, "all in cos x now", { c:"b", size:18 })) }],
    ["Expand the bracket: 2 − 2 cos²x = 1 + cos x.", "2 − 2cos^{2}x = 1 + cos x"],
    ["Move everything to one side to make a quadratic in cos x.", "2cos^{2}x + cos x − 1 = 0", { ask:pick("How does it factorise?", "(2cos x − 1)(cos x + 1)", "(2cos x + 1)(cos x − 1)", "That gives −cos x in the middle.") }],
    ["So cos x = 1/2, or cos x = −1.", "cos x = @f{1}{2} | cos x = −1", { say:"So cos x is a half, or cos x is minus one.", draw:s=>{
      s.g1 = graph(s, "g", [24, 198, 250, 146], [0, 360], [-1.25, 1.25]);
      s.g1.curve("c", x=>Math.cos(x*Math.PI/180), { stroke:"a" });
    } }],
    ["cos x = 1/2 gives 60° and 300°, and cos x = −1 gives 180°.", "!x = 60°, 180°, 300°", s=>{
      const g = s.g1;
      s.at(.25, ()=>{ g.dot("d1", 60, .5, "", { c:"c" }); g.dot("d2", 300, .5, "", { c:"c" }); g.dot("d3", 180, -1, "", { c:"b" }); });
      s.at(.55, ()=>s.callout("co3", 148, 368, "3 solutions in 0°–360°", { c:"c", size:17 }));
    }]),
  scene({ title:"Example 3: one wave from two", fig:true, gap:48, size:26 },
    ["Write 3 sin θ + 4 cos θ as a single wave, R sin(θ + α).", "#3sinθ + 4cosθ = R sin(θ + α)", { say:"Write three sine theta plus four cos theta as one wave, R sine of theta plus alpha.", draw:s=>{
      s.shape("tri", [[48, 286], [228, 286], [228, 136]], { fill:"a", fade:.16, stroke:"a", width:3 });
      s.text("la", "3", 138, 310, { size:22, c:"ink", bold:true });
      s.text("lo", "4", 246, 218, { size:22, c:"ink", bold:true });
    } }],
    ["Expand R sin(θ + α) and match coefficients: R cos α = 3 and R sin α = 4.", "R cosα = 3 | R sinα = 4", { say:"Expand R sine of theta plus alpha, and match the parts. R cos alpha is three, and R sine alpha is four.", ask:type("Square and add: R² = 3² + 4². What is R?", 5, "√25", { slips:[[25, "That's R²."]] }) }],
    ["R is the hypotenuse of the 3, 4, 5 triangle, so R = 5.", "R = 5", s=>{ s.at(.3, ()=>s.text("lh", "R = 5", 118, 194, { size:22, c:"c", bold:true })); s.at(.55, ()=>s.point("pr", 138, 211, 78, 128, "Pythagoras", { c:"c", size:18 })); }],
    ["Divide the two equations: tan α = 4/3, so α = 53.1°.", "tanα = @f{4}{3} | α = 53.1°", { say:"Divide them to get tan alpha equals four thirds, so alpha is fifty three point one degrees.", draw:s=>{ s.at(.35, ()=>s.text("ang", "α", 92, 276, { size:20, c:"b", bold:true })); s.at(.55, ()=>s.ring("ra", 86, 270, 20, { stroke:"b", width:2.6 })); } }],
    ["So 3 sin θ + 4 cos θ = 5 sin(θ + 53.1°), with max value 5.", "!5sin(θ + 53.1°)", s=>s.at(.4, ()=>s.callout("co4", 148, 352, "max value = R = 5", { c:"c", size:18 }))]),
  scene({ title:"Another way: the unit circle", fig:true, gap:58, size:30 },
    ["Instead of a graph, use a circle of radius 1. Height is sin x.", `#"height" = sin x`, s=>{ s.dot("o", 156, 200, 110, { fill:null, stroke:"a", width:3.4 }); s.line("ax", 24, 200, 288, 200, { stroke:"sub", width:2 }); s.line("ay", 156, 70, 156, 330, { stroke:"sub", width:2 }); }],
    ["At 30°, the point sits at height 0.5.", "30°", s=>s.at(.25, ()=>s.line("r1", 156, 200, 251.3, 145, { stroke:"c", width:3.8 }))],
    ["Reflect across the y-axis: 150° has the exact same height.", "30° | 150°", s=>{
      s.at(.2, ()=>s.line("r2", 156, 200, 60.7, 145, { stroke:"c", width:3.8 }));
      s.at(.45, ()=>s.path("lv", "M60.7 145H251.3", { stroke:"b", dash:"7 6", width:2.5 }));
      s.at(.7, ()=>s.arc("ua", 246, 138, 66, 138, 46, "same height", { c:"b", width:2.4, size:17 }));
    }],
    ["For cos x, look at how far across you are, and reflect up and down instead.", `cos x = "across"`, s=>s.at(.4, ()=>s.callout("co5", 156, 358, "sin = up, cos = across", { c:"d", size:18 }))]),
  scene("Now you try",
    ["Your turn. Solve cos x = 0.5 for x between 0 and 360°. One root is 60°.", "#cos x = 0.5", type("What is the other solution?", 300, "The cos graph is symmetrical about 180°.", { unit:"°", slips:[[120, "That's the rule for sin. For cos, use 360° − x."]] })],
    ["It's 360° − 60° = 300°.", "!x = 60°, 300°", s=>s.at(.45, ()=>s.spot("sp1", "w1", { c:"c", pad:8 }))],
    ["Last one. What is the greatest value of 5 sin θ + 12 cos θ?", "#5sinθ + 12cosθ", type("Greatest value =", 13, "It's R, the square root of 5² + 12².", { slips:[[17, "They don't both peak at the same angle."]] })],
    ["It's √(25 + 144) = 13.", "!R = @r{25 + 144} = 13", { say:"It's the square root of one hundred and sixty nine, which is thirteen.", draw:s=>s.at(.45, ()=>s.spot("sp2", "w3", { c:"c", pad:8 })) }])] });

// 8. EXPONENTIALS AND LOGARITHMS
add({ id:"al-logs", sound:2, paced:1, title:"Exponentials and logarithms", card:"a^{x} = n  ⟺  x = log_{a}n", blurb:"What a logarithm is, the log laws, and solving growth and decay problems.", topics:["Exponentials and logarithms"], practise:boards("Exponentials and logarithms"),
  prior:[{ ...type("2 to the power of what makes 8?", 3, "2 × 2 × 2"), why:"2³ = 8." }, { ...pick("Simplify x³ × x⁴", "x⁷", "x¹²", "Add the powers when you multiply."), why:"When you multiply, add the powers: 3 + 4 = 7." }],
  scenes:[
  scene({ title:"What a log is", fig:true, gap:58, size:30 },
    ["A logarithm answers a question: 2 to the power of what makes 32?", "#2^{?} = 32", { say:"A logarithm answers a question. Two to the power of what makes thirty two?", draw:s=>{
      s.rect("bx1", 34, 96, 224, 62, { fill:"a", fade:.16, stroke:"a", width:2.4 });
      s.math("bm1", "2^{5} = 32", 146, 136, { size:28, c:"a" });
    } }],
    ["The answer is 5, so log base 2 of 32 is 5.", "log_{2}32 = 5", s=>{
      s.at(.25, ()=>s.arrow("la1", 146, 162, 146, 206, { stroke:"b", width:2.8 }));
      s.at(.4, ()=>{ s.rect("bx2", 34, 212, 224, 62, { fill:"c", fade:.16, stroke:"c", width:2.4 }); s.math("bm2", "log_{2}32 = 5", 146, 252, { size:26, c:"c" }); });
      s.at(.7, ()=>s.callout("co0", 146, 320, "log finds the power", { c:"b", size:18 }));
    }],
    ["The natural log, ln, uses e ≈ 2.718. It undoes e to the x.", "ln(e^{x}) = x", { say:"The natural log uses the number e, about two point seven one eight. It undoes e to the x." }]),
  scene({ title:"Example 1: unknown in the power", fig:true, gap:54, size:28 },
    ["Solve 3ˣ = 20, to 2 decimal places.", "#3^{x} = 20", { say:"Solve three to the power x equals twenty, to two decimal places.", draw:s=>{ s.g1 = graph(s, "g", [28, 66, 256, 268], [-.5, 3.5], [-2, 28]); s.g1.curve("f", x=>Math.pow(3, x)); s.path("h20", `M28 ${s.g1.Y(20)}H284`, { stroke:"b", dash:"6 5", width:2.2 }); s.text("t20", "20", 48, s.g1.Y(20)-8, { size:17, c:"b", bold:true }); } }],
    ["x is trapped in the power. Take natural logs of both sides.", "ln(3^{x}) = ln 20", { ask:pick("Which log law brings the x down?", "ln(aᵏ) = k ln a", "ln(ab) = ln a + ln b", "That's for multiplying. Here we have a power.") }],
    ["The power drops down to the front.", "x ln 3 = ln 20", s=>s.at(.35, ()=>s.callout("co1", 156, 360, "power drops to front", { c:"b", size:18 }))],
    ["Divide by ln 3 to get x = 2.73.", "!x = @f{ln 20}{ln 3} = 2.73", s=>{
      const g = s.g1;
      s.at(.3, ()=>g.dot("pt", 2.727, 20, "", { c:"c" }));
      s.at(.55, ()=>s.ring("rg1", g.X(2.727), g.Y(20), 14, { stroke:"c", width:3 }));
      s.at(.75, ()=>s.point("p1", g.X(2.727), g.Y(20), 148, 178, "x ≈ 2.73", { c:"c", size:18 }));
    }]),
  scene({ title:"Example 2: combining logs", fig:true, gap:50, size:26 },
    ["Solve log₂ x + log₂(x − 2) = 3.", "#log_{2}x + log_{2}(x − 2) = 3", { say:"Solve log base two of x, plus log base two of x minus two, equals three.", draw:s=>{
      s.rect("lb", 24, 88, 246, 52, { fill:"a", fade:.15, stroke:"a", width:2.4 });
      s.math("lm", "log a + log b = log(ab)", 147, 122, { size:19, c:"a" });
    } }],
    ["Adding logs means multiplying what's inside.", "log_{2}(x(x − 2)) = 3", { ask:type("Undo the log: x(x − 2) = 2³. What number is on the right?", 8, "2 × 2 × 2", { slips:[[6, "2³ is 2 × 2 × 2."], [9, "It's 2³, not 3²."]] }) }],
    ["Undo the log: x(x − 2) = 2³ = 8.", "x(x − 2) = 8"],
    ["Expand and move 8 across: x² − 2x − 8 = 0.", "x^{2} − 2x − 8 = 0"],
    ["Factorise: (x − 4)(x + 2) = 0, giving x = 4 or x = −2.", "(x − 4)(x + 2) = 0", s=>{
      s.at(.25, ()=>s.line("nl", 30, 236, 266, 236, { stroke:"sub", width:2.4 }));
      s.at(.45, ()=>{ s.dot("d0", 120, 236, 4, { fill:"sub" }); s.text("t0", "0", 120, 262, { size:17, c:"sub" }); s.dot("dm", 72, 236, 6, { fill:"bad" }); s.text("tm", "−2", 72, 262, { size:18, c:"bad", bold:true }); s.dot("dp", 216, 236, 6, { fill:"c" }); s.text("tp", "4", 216, 262, { size:18, c:"c", bold:true }); });
    }],
    ["You can't take the log of a negative number, so reject −2. Only x = 4 works.", "!x = 4", s=>{
      s.at(.25, ()=>s.ring("rm", 72, 236, 15, { stroke:"bad", width:2.8 }));
      s.at(.5, ()=>s.ring("rp", 216, 236, 15, { stroke:"c", width:3 }));
      s.at(.7, ()=>s.callout("co2", 148, 326, "reject x = −2 (log > 0)", { c:"bad", size:17 }));
    }]),
  scene({ title:"Example 3: decay", fig:true, gap:54, size:28 },
    ["A drug's concentration is 80e⁻⁰·²ᵗ. When does it reach 20?", "#C = 80e^{−0.2t}", { say:"A drug's concentration is eighty times e to the minus nought point two t. When does it reach twenty?", draw:s=>{ s.g1 = graph(s, "g", [30, 68, 256, 260], [0, 14], [0, 90]); s.g1.curve("c", t=>80*Math.exp(-.2*t)); s.g1.dot("st", 0, 80, "", { c:"a" }); } }],
    ["Divide both sides by 80 first, leaving 0.25.", "e^{−0.2t} = 0.25", { say:"Divide both sides by eighty first, leaving nought point two five.", draw:s=>s.at(.4, ()=>s.path("h20", `M30 ${s.g1.Y(20)}H286`, { stroke:"b", dash:"6 5", width:2.2 })) }],
    ["Take natural logs of both sides.", "−0.2t = ln 0.25"],
    ["Divide both sides by −0.2.", "t = @f{ln 0.25}{−0.2}", { say:"Divide both sides by minus nought point two." }],
    ["Evaluating that gives t = 6.93 hours.", "!t = 6.93", s=>{
      const g = s.g1;
      s.at(.3, ()=>g.dot("d", 6.93, 20, "", { c:"c" }));
      s.at(.55, ()=>s.ring("rg2", g.X(6.93), g.Y(20), 14, { stroke:"c", width:3 }));
      s.at(.75, ()=>s.point("p2", g.X(6.93), g.Y(20), 214, 178, "6.93 h", { c:"c", size:18 }));
    }]),
  scene({ title:"Another way: use half-lives", fig:true, gap:56, size:28 },
    ["Going from 80 down to 20 is halving twice: 80 → 40 → 20.", "#80 → 40 → 20", s=>{
      [[56, "80", "a"], [152, "40", "b"], [248, "20", "c"]].forEach(([x, t, c], i)=>s.at(.15+i*.18, ()=>{ s.dot("hd"+i, x, 196, 26, { fill:c, fade:.22, stroke:c, width:2.8 }); s.text("ht"+i, t, x, 203, { size:22, c, bold:true }); }));
    }],
    ["One half-life is ln 2 divided by 0.2, which is 3.47 hours.", "@f{ln 2}{0.2} = 3.47", s=>{
      s.at(.3, ()=>s.arc("ha1", 72, 166, 136, 166, -34, "÷ 2", { c:"b", width:2.6, size:17 }));
      s.at(.6, ()=>s.arc("ha2", 168, 166, 232, 166, -34, "÷ 2", { c:"c", width:2.6, size:17 }));
    }],
    ["Two half-lives give 6.93 hours, a quick check on any decay question.", "!2 × 3.47 = 6.93", s=>s.at(.4, ()=>s.callout("co3", 152, 290, "2 × 3.47 = 6.93 h", { c:"c", size:18 }))]),
  scene("Now you try",
    ["Your turn. What is log₃ 81?", "#log_{3}81", { say:"Your turn. What is log base three of eighty one?", ask:type("log₃ 81 =", 4, "3 to the power of what makes 81?", { slips:[[27, "That's 81 ÷ 3. Which power of 3 is 81?"]] }) }],
    ["3⁴ = 81, so log₃ 81 = 4.", "!3^{4} = 81", s=>s.at(.45, ()=>s.spot("sp1", "w1", { c:"c", pad:8 }))],
    ["Last one. Solve e²ˣ = 7, to 2 decimal places.", "#e^{2x} = 7", { say:"Last one. Solve e to the two x equals seven, to two decimal places.", ask:type("x =", 0.973, "Take ln of both sides, then halve.", { within:.006, slips:[[1.95, "That's 2x. Halve it."]] }) }],
    ["2x = ln 7, so x = 0.97.", "!x = @f{ln 7}{2} = 0.97", s=>s.at(.45, ()=>s.spot("sp2", "w3", { c:"c", pad:8 }))])] });

// 9. NUMERICAL METHODS
add({ id:"al-numerical", sound:2, paced:1, title:"Numerical methods", card:"x_{n+1} = x_{n} − @f{f(x_{n})}{f′(x_{n})}", blurb:"Find roots you can't find exactly: change of sign, iteration and Newton-Raphson.", topics:["Numerical methods"], practise:boards("Numerical methods"),
  prior:[{ ...pick("Differentiate x³ − 2x", "3x² − 2", "3x² − 2x", "−2x differentiates to −2.", "x² − 2", "Bring the 3 down in front."), why:"x³ gives 3x², and −2x gives −2.", see:"Differentiation" }, { ...type("If f(x) = x³ − 5, what is f(2)?", 3, "2³ is 8."), why:"f(2) = 8 − 5 = 3." }],
  scenes:[
  scene({ title:"Example 1: change of sign", fig:true, gap:54, size:28 },
    ["Show that x³ − x − 3 has a root between 1 and 2.", "#f(x) = x^{3} − x − 3", s=>{ s.g1 = graph(s, "g", [24, 62, 268, 276], [0, 2.4], [-4, 6]); s.g1.curve("f", x=>x**3-x-3); }],
    ["A root is where the curve crosses the x-axis. Test both ends.", ""],
    ["f(1) = 1 − 1 − 3 = −3, which is below the x-axis.", "f(1) = −3", { ask:type("What is f(2)?", 3, "8 − 2 − 3"), draw:s=>{ s.at(.35, ()=>s.g1.dot("a", 1, -3, "", { c:"bad" })); s.at(.6, ()=>s.point("pa", s.g1.X(1), s.g1.Y(-3), 86, 240, "negative", { c:"bad", size:17 })); } }],
    ["f(2) = 3, which is above the x-axis.", "f(2) = 3", s=>{ s.at(.3, ()=>s.g1.dot("b", 2, 3, "", { c:"c" })); s.at(.55, ()=>s.point("pb", s.g1.X(2), s.g1.Y(3), 160, 114, "positive", { c:"c", size:17 })); }],
    ["The sign changes and the curve has no breaks, so it must cross between 1 and 2.", `!"sign change, continuous"`, { ask:pick("Why do we have to say it's continuous?", "A graph with a gap could jump over the axis", "It makes the root a whole number", "The root doesn't have to be whole."), draw:s=>s.at(.4, ()=>s.ring("rg1", s.g1.X(1.672), s.g1.Y(0), 14, { stroke:"b", width:3 })) }],
    ["For example, 1/x changes sign at 0 without crossing. Always state continuous.", "", { say:"For example, one over x changes sign at nought without crossing. Always state that the function is continuous.", draw:s=>s.at(.35, ()=>s.callout("co1", 158, 362, "continuous = no jumps", { c:"b", size:18 })) }]),
  scene({ title:"Example 2: iteration", fig:true, gap:54, size:28 },
    ["Rearrange x³ − x − 3 = 0 to x on its own: take the cube root.", "#x = ³@r{x + 3}", { say:"Rearrange x cubed minus x minus three equals zero to get x on its own: take the cube root.", draw:s=>{
      const g = s.g1 = graph(s, "g", [24, 62, 268, 276], [1, 2], [1, 2]);
      g.curve("yx", x=>x, { stroke:"sub", dash:"6 5", width:2.2 });
      g.curve("gx", x=>Math.cbrt(x+3), { stroke:"a", width:3.4 });
    } }],
    ["Pick a starting guess x₀ = 1.5 and substitute it in.", "x_{0} = 1.5", { say:"Pick a starting guess x nought equals one point five, and substitute it in." }],
    ["That gives x₁ = 1.651.", "x_{1} = 1.651", { say:"That gives x one equals one point six five one.", draw:s=>{
      const g = s.g1;
      s.at(.3, ()=>s.path("st1", `M${g.X(1.5)} ${g.Y(1.5)}V${g.Y(1.651)}H${g.X(1.651)}`, { stroke:"b", width:2.6 }));
    } }],
    ["Feed each answer back in: 1.651, then 1.669, then 1.671.", "1.651,  1.669,  1.671", s=>{
      const g = s.g1;
      s.at(.3, ()=>s.path("st2", `M${g.X(1.651)} ${g.Y(1.651)}V${g.Y(1.669)}H${g.X(1.669)}`, { stroke:"c", width:2.6 }));
      s.at(.6, ()=>s.ring("rg2", g.X(1.672), g.Y(1.672), 14, { stroke:"c", width:3 }));
    }],
    ["The staircase converges to the root: 1.67 to 2 decimal places.", "!x = 1.67", s=>s.at(.4, ()=>s.callout("co2", 158, 362, "converges to 1.67", { c:"c", size:18 }))]),
  scene({ title:"Example 3: Newton-Raphson", fig:true, gap:60, size:28 },
    ["Newton-Raphson slides down the tangent to get closer to the root.", "#x_{n+1} = x_{n} − @f{f(x_{n})}{f′(x_{n})}", { say:"Newton Raphson slides down the tangent to get closer to the root.", draw:s=>{ s.g1 = graph(s, "g", [24, 62, 268, 276], [1, 2.3], [-3, 8]); s.g1.curve("f", x=>x**3-x-3); s.at(.45, ()=>{ s.g1.dot("a", 2, 3, "", { c:"a" }); s.line("t", s.g1.X(2.2), s.g1.Y(5.2), s.g1.X(1.727), s.g1.Y(0), { stroke:"c", width:3.2 }); }); } }],
    ["Differentiate f(x) = x³ − x − 3 to get f′(x) = 3x² − 1.", "f′(x) = 3x^{2} − 1"],
    ["At x = 2, we have f(2) = 3 and f′(2) = 3 × 4 − 1.", "f′(2) = 3 × 4 − 1", type("What is f′(2)?", 11, "12 − 1")],
    ["So x₁ = 2 − 3/11 = 1.727, where the tangent hits the axis.", "x_{1} = 2 − @f{3}{11} = 1.727", { say:"So x one is two minus three elevenths, which is one point seven two seven.", draw:s=>{
      const g = s.g1;
      s.at(.3, ()=>g.dot("x1", 1.727, 0, "", { c:"b" }));
      s.at(.55, ()=>s.ring("rg3", g.X(1.727), g.Y(0), 14, { stroke:"b", width:3 }));
      s.at(.75, ()=>s.point("p1", g.X(1.727), g.Y(0), 108, 178, "x₁ = 1.727", { c:"b", size:17 }));
    } }],
    ["One more step gives 1.674, then 1.672. It homes in fast.", "!1.674,  1.672", s=>s.at(.4, ()=>s.callout("co3", 158, 362, "fast convergence", { c:"c", size:18 }))]),
  scene({ title:"Another way: halve the gap", fig:true, gap:54, size:28 },
    ["A slower method that never fails: keep halving the interval.", "#1 < x < 2", s=>{
      s.rect("iv1", 32, 92, 232, 28, { fill:"a", fade:.25, stroke:"a", width:2.2 });
      s.text("it1", "1                          2", 148, 112, { size:17, c:"a", bold:true });
    }],
    ["Halfway is 1.5. Check f(1.5) = −1.125, which is negative.", "f(1.5) = −1.125"],
    ["Since f(1.5) is negative and f(2) is positive, the root lies in [1.5, 2].", "1.5 < x < 2", s=>{
      s.at(.3, ()=>{ s.rect("iv2", 148, 152, 116, 28, { fill:"b", fade:.28, stroke:"b", width:2.2 }); s.text("it2", "1.5           2", 206, 172, { size:17, c:"b", bold:true }); });
    }],
    ["Halfway again is 1.75. f(1.75) is positive, so the root is in [1.5, 1.75].", "1.5 < x < 1.75", s=>{
      s.at(.3, ()=>{ s.rect("iv3", 148, 212, 58, 28, { fill:"c", fade:.32, stroke:"c", width:2.4 }); s.text("it3", "1.5–1.75", 177, 258, { size:16, c:"c", bold:true }); });
    }],
    ["Newton-Raphson is faster, but fails near a flat turning point where f′(x) = 0.", "~f′(x) = 0", s=>s.at(.35, ()=>s.callout("co4", 148, 326, "NR fails if f′(x) = 0", { c:"bad", size:18 }))]),
  scene("Now you try",
    ["Your turn. f(x) = x² − 7. Start at x = 3 and do one Newton-Raphson step.", "#x_{1} = 3 − @f{f(3)}{f′(3)}", type("Give your answer to 3 decimal places.", 2.667, "f(3) = 2 and f′(3) = 6.", { within:.0011, slips:[[3.333, "Subtract the fraction, don't add it."]] })],
    ["3 − 2/6 = 2.667, already close to √7 ≈ 2.646.", "!3 − @f{2}{6} = 2.667", { say:"Three minus two sixths is two point six six seven, already close to the square root of seven.", draw:s=>s.at(.45, ()=>s.spot("sp1", "w1", { c:"c", pad:8 })) }],
    ["Last one. g(1) = −2 and g(2) = 5, and g is continuous. What can you say?", "#g(1) = −2 | g(2) = 5", pick("Choose the best statement.", "There's at least one root between 1 and 2", "There's exactly one root between 1 and 2", "It could cross three times.", "The root is 1.5", "We don't know where it is.")],
    ["At least one root. A continuous curve could cross more than once.", `!"at least one root"`, s=>s.at(.45, ()=>s.spot("sp2", "w3", { c:"c", pad:8 }))])] });

// 10. DIFFERENTIATION
add({ id:"al-differentiation", sound:2, paced:1, title:"Differentiation", card:"@f{dy}{dx}", blurb:"What a gradient is, turning points, and the chain, product and quotient rules.", topics:["Differentiation"], practise:boards("Differentiation"),
  prior:[{ ...pick("Write 1/x² as a power of x", "x⁻²", "x²", "That's the other way up.", "−x²", "The minus goes in the power."), why:"1/x² = x⁻²." }, { ...type("What is the gradient of y = 4x − 1?", 4, "It's the number in front of x."), why:"In y = mx + c, the gradient is m, so it's 4." }],
  scenes:[
  scene({ title:"The gradient of a curve", fig:true, gap:54, size:28 },
    ["A curve's gradient keeps changing. Join a point to a nearby point with a chord.", "#y = x^{2}", s=>{ s.g1 = graph(s, "g", [24, 62, 268, 276], [-1, 4], [-2, 12]); s.g1.curve("f", x=>x*x); s.at(.5, ()=>{ s.g1.dot("p", 1, 1, "", { c:"a" }); s.line("c", s.g1.X(0), s.g1.Y(-2), s.g1.X(3.4), s.g1.Y(10.6), { stroke:"b", width:3 }); }); }],
    ["Slide the second point closer. The chord becomes the tangent.", "", s=>{ s.at(.3, ()=>{ s.hide("c"); s.line("c2", s.g1.X(0), s.g1.Y(-1), s.g1.X(3.4), s.g1.Y(5.8), { stroke:"c", width:3.8 }); }); s.at(.65, ()=>s.point("pt", s.g1.X(2.4), s.g1.Y(3.8), 116, 178, "tangent", { c:"c", size:18 })); }],
    ["With gap h, the chord gradient is 2x + h. As h → 0, that leaves 2x.", "@f{(x + h)^{2} − x^{2}}{h} = 2x + h", { say:"With gap h, the chord gradient is two x plus h. As h shrinks to zero, that leaves two x." }],
    ["For any power, bring it to the front and subtract 1 from the power.", "!@f{d}{dx}x^{n} = nx^{n−1}", s=>s.at(.4, ()=>s.callout("co0", 158, 362, "power down, minus 1", { c:"c", size:18 }))]),
  scene({ title:"Example 1: turning points", fig:true, gap:48, size:26 },
    ["Find the turning points of y = x³ − 3x² + 1.", "#y = x^{3} − 3x^{2} + 1", s=>{ s.g1 = graph(s, "g", [24, 62, 268, 276], [-1.2, 3.4], [-4.5, 3.5]); s.g1.curve("f", x=>x**3-3*x*x+1); }],
    ["Differentiate and set dy/dx equal to zero.", "@f{dy}{dx} = 3x^{2} − 6x = 0"],
    ["Factorise: 3x(x − 2) = 0.", "3x(x − 2) = 0", { say:"Factorise: three x times x minus two equals zero.", ask:pick("So where are the turning points?", "x = 0 and x = 2", "x = 3 and x = 2", "3x = 0 gives x = 0.", "x = 2 only", "3x can be zero too.") }],
    ["x = 0 and x = 2. Differentiate again to classify them.", "@f{d^{2}y}{dx^{2}} = 6x − 6", s=>{
      const g = s.g1;
      s.at(.3, ()=>{ s.line("t1", g.X(-.6), g.Y(1), g.X(.6), g.Y(1), { stroke:"b", width:2.8 }); s.line("t2", g.X(1.4), g.Y(-3), g.X(2.6), g.Y(-3), { stroke:"c", width:2.8 }); });
    }],
    ["At x = 0, d²y/dx² = −6 (maximum). At x = 2, it's +6 (minimum).", `!"max" (0, 1),  "min" (2, −3)`, s=>{
      const g = s.g1;
      s.at(.25, ()=>{ g.dot("mx", 0, 1, "", { c:"b" }); s.ring("rmx", g.X(0), g.Y(1), 13, { stroke:"b", width:2.8 }); });
      s.at(.55, ()=>{ g.dot("mn", 2, -3, "", { c:"c" }); s.ring("rmn", g.X(2), g.Y(-3), 13, { stroke:"c", width:2.8 }); });
      s.at(.75, ()=>s.callout("co1", 158, 362, "flat tangents at max & min", { c:"b", size:17 }));
    }]),
  scene({ title:"Example 2: the chain rule", fig:true, gap:54, size:28 },
    ["Differentiate (3x + 1)⁵. It's a function nested inside a power.", "#y = (3x + 1)^{5}", { say:"Differentiate three x plus one, all to the power five. It's a function nested inside a power.", draw:s=>{
      s.rect("out", 28, 126, 236, 98, { fill:"a", fade:.14, stroke:"a", width:2.8 });
      s.text("ol1", "(", 54, 184, { size:30, c:"a", bold:true });
      s.text("ol2", ")⁵", 232, 184, { size:30, c:"a", bold:true });
      s.rect("inn", 76, 148, 132, 52, { fill:"b", fade:.22, stroke:"b", width:2.6 });
      s.math("il", "3x + 1", 142, 182, { size:24, c:"b" });
    } }],
    ["Differentiate the outer power, leaving the inside untouched.", "5(3x + 1)^{4}", { ask:pick("Then what?", "Multiply by the derivative of the inside, 3", "Stop there", "You still need to allow for how fast the inside changes.", "Multiply by 3x + 1", "Multiply by its derivative, not by itself."), draw:s=>s.at(.35, ()=>s.point("po", 146, 126, 146, 84, "outer: 5(…)⁴", { c:"a", size:18 })) }],
    ["Now multiply by the derivative of the inside, which is 3.", "5(3x + 1)^{4} × 3", s=>s.at(.35, ()=>s.point("pi", 142, 200, 142, 256, "× inside′ = 3", { c:"b", size:18 }))],
    ["Multiply 5 by 3 to get 15(3x + 1)⁴.", "!@f{dy}{dx} = 15(3x + 1)^{4}", s=>s.at(.4, ()=>s.callout("co2", 146, 330, "outer′ × inner′", { c:"c", size:19 }))]),
  scene({ title:"Example 3: products and quotients", fig:true, gap:54, size:28 },
    ["Differentiate x² sin x: two functions multiplied together.", "#y = x^{2}sin x", s=>{
      s.rect("u1", 26, 96, 108, 46, { fill:"a", fade:.16, stroke:"a", width:2.2 }); s.math("ut1", "u = x^{2}", 80, 127, { size:20, c:"a" });
      s.rect("v1", 162, 96, 114, 46, { fill:"d", fade:.16, stroke:"d", width:2.2 }); s.math("vt1", "v = sin x", 219, 127, { size:20, c:"d" });
      s.rect("u2", 26, 206, 108, 46, { fill:"a", fade:.16, stroke:"a", width:2.2 }); s.math("ut2", "u′ = 2x", 80, 237, { size:20, c:"a" });
      s.rect("v2", 162, 206, 114, 46, { fill:"d", fade:.16, stroke:"d", width:2.2 }); s.math("vt2", "v′ = cos x", 219, 237, { size:20, c:"d" });
    }],
    ["Product rule: cross-multiply u with v′, plus v with u′.", "uv′ + vu′", { say:"Product rule: cross multiply u with v dash, plus v with u dash.", draw:s=>{
      s.at(.25, ()=>s.line("cr1", 134, 134, 162, 214, { stroke:"c", width:3 }));
      s.at(.55, ()=>s.line("cr2", 162, 134, 134, 214, { stroke:"b", width:3 }));
    } }],
    ["That gives x² cos x + 2x sin x.", "!x^{2}cos x + 2x sin x"],
    ["For a quotient u/v, use (vu′ − uv′)/v². Mind the order because of the minus.", "@f{vu′ − uv′}{v^{2}}", { say:"For a quotient u over v, use v u dash minus u v dash, all over v squared. Mind the order because of the minus.", draw:s=>s.at(.4, ()=>s.callout("co3", 150, 314, "quotient: vu′ comes first", { c:"b", size:17 })) }]),
  scene({ title:"Another way: avoid the quotient rule", fig:true, gap:54, size:28 },
    ["Differentiate x over eˣ. You could use the quotient rule.", "#y = @f{x}{e^{x}}", { say:"Differentiate x over e to the x. You could use the quotient rule.", draw:s=>{
      s.rect("b1", 34, 98, 224, 58, { fill:"a", fade:.16, stroke:"a", width:2.4 });
      s.math("m1", "@f{x}{e^{x}}", 146, 135, { size:26, c:"a" });
    } }],
    ["Or flip eˣ up to e⁻ˣ and use the product rule instead.", "y = xe^{−x}", { say:"Or flip e to the x up to e to the minus x, and use the product rule instead.", draw:s=>{
      s.at(.25, ()=>s.arc("ar1", 146, 160, 146, 228, 34, "flip power", { c:"b", width:2.6, size:17 }));
      s.at(.45, ()=>{ s.rect("b2", 34, 232, 224, 54, { fill:"c", fade:.16, stroke:"c", width:2.4 }); s.math("m2", "x · e^{−x}", 146, 267, { size:26, c:"c" }); });
    } }],
    ["Product rule gives e⁻ˣ − x e⁻ˣ.", "e^{−x} − xe^{−x}", { say:"Product rule gives e to the minus x, minus x times e to the minus x." }],
    ["Factor out e⁻ˣ: (1 − x)e⁻ˣ. No fractions needed.", "!(1 − x)e^{−x}", { say:"Factor out e to the minus x: one minus x, times e to the minus x. No fractions needed.", draw:s=>s.at(.4, ()=>s.callout("co4", 146, 336, "no fractions needed", { c:"c", size:18 })) }]),
  scene("Now you try",
    ["Your turn. Find the gradient of y = 2x³ − 5x when x = 2.", "#y = 2x^{3} − 5x", type("Gradient =", 19, "dy/dx = 6x² − 5", { slips:[[6, "That's y. Differentiate first."], [24, "Don't forget the −5."]] })],
    ["dy/dx = 6x² − 5, and at x = 2 that's 24 − 5 = 19.", "!6 × 4 − 5 = 19", s=>s.at(.45, ()=>s.spot("sp1", "w1", { c:"c", pad:8 }))],
    ["Last one. Differentiate e⁴ˣ.", "#y = e^{4x}", { say:"Last one. Differentiate e to the four x.", ask:pick("dy/dx =", "4e⁴ˣ", "e⁴ˣ", "Multiply by the derivative of 4x.", "4xe³ˣ", "The power rule is for x to a number, not a number to x.") }],
    ["By the chain rule, multiply by the derivative of 4x, which is 4.", "!4e^{4x}", s=>s.at(.45, ()=>s.spot("sp2", "w3", { c:"c", pad:8 }))])] });

// 11. INTEGRATION
add({ id:"al-integration", sound:2, paced:1, title:"Integration", card:"@i{a}{b} f(x) dx", blurb:"Areas under curves, substitution, and integration by parts.", topics:["Integration"], practise:boards("Integration"),
  prior:[{ ...pick("Differentiate x⁴", "4x³", "x⁵/5", "That's integrating.", "4x⁴", "Take one off the power."), why:"Bring the power down and take one off it: 4x³.", see:"Differentiation" }, { ...pick("Differentiate ln x", "1/x", "eˣ", "That's the derivative of eˣ.", "x", "It's one over x."), why:"The derivative of ln x is 1/x.", see:"Differentiation" }],
  scenes:[
  scene({ title:"Area from thin strips", fig:true, gap:58, size:28 },
    ["To find the area under a curve, slice it into thin strips and add them up.", "#y = x^{2}", s=>{ const g = s.g1 = graph(s, "g", [24, 62, 268, 272], [0, 3.4], [0, 10]); g.curve("f", x=>x*x); for(let i = 0; i<9; i++) s.at(.25+i*.06, ()=>{ const x = i/3, h = (x+1/6)**2; s.rect("r"+i, g.X(x), g.Y(h), g.X(1/3)-g.X(0), g.Y(0)-g.Y(h), { fill:"b", fade:.35, stroke:"b", width:1.2 }); }); }],
    ["As the strips shrink to zero width, the sum becomes the definite integral.", "@i{0}{3} x^{2} dx", s=>s.at(.45, ()=>{ for(let i = 0; i<9; i++) s.hide("r"+i); s.g1.area("a", x=>x*x, 0, 3); })],
    ["Integrating undoes differentiating: add 1 to the power, then divide by it.", "[ @f{x^{3}}{3} ]_{0}^{3}", { ask:type("Put in 3, then 0, and subtract. What's the area?", 9, "27 ÷ 3") }],
    ["Substitute the top limit 3 and subtract the bottom limit 0.", "@f{27}{3} − @f{0}{3}", { say:"Substitute the top limit three and subtract the bottom limit zero." }],
    ["27/3 − 0 = 9. So the exact area is 9.", `!"area" = 9`, { say:"Twenty seven over three is nine. So the exact area is nine.", draw:s=>s.at(.4, ()=>s.callout("co0", 158, 360, "exact area = 9", { c:"c", size:18 })) }]),
  scene({ title:"Example 1: substitution", fig:true, gap:54, size:28 },
    ["Integrate 2x(x² + 1)³.", "#∫ 2x(x^{2} + 1)^{3} dx", { say:"Integrate two x, times x squared plus one, all cubed.", draw:s=>{
      s.math("im1", "∫ 2x (x^{2} + 1)^{3} dx", 148, 134, { size:23, c:"a" });
    } }],
    ["Spot a function and its derivative. Let u = x² + 1.", "u = x^{2} + 1", { ask:pick("What is du?", "2x dx", "x² dx", "Differentiate x² + 1.", "dx", "Differentiate u: you get 2x."), draw:s=>s.at(.35, ()=>s.spot("spu", [100, 108, 96, 36], { c:"b", pad:2 })) }],
    ["du = 2x dx, which matches the 2x dx sitting outside.", "∫ u^{3} du", { say:"d u equals two x d x, which matches the two x d x sitting outside.", draw:s=>{
      s.at(.3, ()=>s.arc("ar1", 148, 148, 148, 224, 34, "swap to u", { c:"b", width:2.6, size:17 }));
      s.at(.5, ()=>{ s.rect("bu", 68, 228, 160, 48, { fill:"c", fade:.16, stroke:"c", width:2.4 }); s.math("bmt", "∫ u^{3} du", 148, 260, { size:24, c:"c" }); });
    } }],
    ["Integrate u³ to get u⁴ over 4, plus c.", "@f{u^{4}}{4} + c", { say:"Integrate u cubed to get u to the four over four, plus c." }],
    ["Swap u back for x² + 1.", "!@f{(x^{2} + 1)^{4}}{4} + c", s=>s.at(.4, ()=>s.callout("co1", 148, 330, "substitute x back!", { c:"c", size:18 }))]),
  scene({ title:"Example 2: by parts", fig:true, gap:50, size:26 },
    ["Integrate x eˣ. Substitution won't help, so use integration by parts.", "#∫ xe^{x} dx", { say:"Integrate x times e to the x. Substitution won't help, so use integration by parts.", draw:s=>{
      s.rect("pu", 28, 96, 104, 44, { fill:"a", fade:.16, stroke:"a", width:2.2 }); s.math("put", "u = x", 80, 126, { size:20, c:"a" });
      s.rect("pv", 162, 96, 110, 44, { fill:"d", fade:.16, stroke:"d", width:2.2 }); s.math("pvt", "v′ = e^{x}", 217, 126, { size:20, c:"d" });
    } }],
    ["Here's the rule: the product rule run backwards.", "∫ uv′ dx = uv − ∫ vu′ dx", { say:"Here's the rule: the product rule run backwards.", ask:pick("Which should we call u?", "x, because it gets simpler when you differentiate it", "eˣ, because it's easy to integrate", "That would leave x²/2 to deal with, which is harder.") }],
    ["Pick u = x so u′ = 1. Integrating v′ = eˣ gives v = eˣ.", "u′ = 1 | v = e^{x}", { say:"Pick u equals x, so u dash is one. Integrating v dash gives v equals e to the x.", draw:s=>{
      s.at(.25, ()=>{ s.rect("pu2", 28, 204, 104, 44, { fill:"a", fade:.16, stroke:"a", width:2.2 }); s.math("put2", "u′ = 1", 80, 234, { size:20, c:"a" }); });
      s.at(.5, ()=>{ s.rect("pv2", 162, 204, 110, 44, { fill:"d", fade:.16, stroke:"d", width:2.2 }); s.math("pvt2", "v = e^{x}", 217, 234, { size:20, c:"d" }); });
    } }],
    ["Substitute into uv − ∫ vu′ dx.", "xe^{x} − ∫ e^{x} dx", { say:"Substitute into u v, minus the integral of v u dash d x.", draw:s=>s.at(.35, ()=>s.arc("ar2", 132, 124, 162, 224, -20, "uv", { c:"c", width:2.6, size:17 })) }],
    ["Integrate eˣ to finish: x eˣ − eˣ + c.", "!xe^{x} − e^{x} + c", { say:"Integrate e to the x to finish: x e to the x, minus e to the x, plus c.", draw:s=>s.at(.4, ()=>s.callout("co2", 150, 316, "pick u so u′ simplifies", { c:"c", size:17 })) }]),
  scene({ title:"Another way: spot it in reverse", fig:true, gap:54, size:28 },
    ["You can often skip substitution: guess the answer, then differentiate to check.", "#∫ 2x(x^{2} + 1)^{3} dx", s=>{
      s.rect("g1", 34, 92, 224, 52, { fill:"a", fade:.16, stroke:"a", width:2.4 });
      s.math("gm1", "(x^{2} + 1)^{4}", 146, 126, { size:23, c:"a" });
    }],
    ["The power rises from 3 to 4, so try (x² + 1)⁴.", `"try" (x^{2} + 1)^{4}`, { say:"The power rises from three to four, so try x squared plus one to the power four." }],
    ["Check by differentiating with the chain rule: 4 comes down, times 2x.", "", s=>s.at(.3, ()=>s.arc("ga1", 146, 148, 146, 226, 36, "differentiate", { c:"b", width:2.6, size:17 }))],
    ["That gives 4 × 2x(x² + 1)³, which is 4 times too big.", "4 × 2x(x^{2} + 1)^{3}", s=>s.at(.3, ()=>{ s.rect("g2", 26, 230, 240, 52, { fill:"b", fade:.16, stroke:"b", width:2.4 }); s.math("gm2", "4 × 2x(x^{2} + 1)^{3}", 146, 264, { size:20, c:"b" }); })],
    ["Divide by 4 to adjust. Same answer in three lines.", "!@f{(x^{2} + 1)^{4}}{4} + c", s=>s.at(.4, ()=>s.callout("co3", 146, 336, "adjust by ÷ 4", { c:"c", size:18 }))]),
  scene("Now you try",
    ["Your turn. Find the area under y = 3x² from 1 to 2.", "#@i{1}{2} 3x^{2} dx", type("Area =", 7, "The integral is x³. Put in 2, then 1.", { slips:[[8, "Take away the value at 1 as well."], [9, "Subtract, don't add."]] })],
    ["x³ from 1 to 2 gives 8 − 1 = 7.", "!2^{3} − 1^{3} = 7", s=>s.at(.45, ()=>s.spot("sp1", "w1", { c:"c", pad:8 }))],
    ["Last one. Integrate cos 2x.", "#∫ cos 2x dx", pick("Choose the integral.", "½ sin 2x + c", "2 sin 2x + c", "Differentiating that gives 4 cos 2x.", "−½ sin 2x + c", "The integral of cos is plus sin.")],
    ["Differentiating sin 2x gives 2 cos 2x, so divide by 2.", "!@f{1}{2}sin 2x + c", s=>s.at(.45, ()=>s.spot("sp2", "w3", { c:"c", pad:8 }))])] });

// 12. DIFFERENTIAL EQUATIONS
add({ id:"al-differential", sound:2, paced:1, title:"Differential equations", card:"@f{dy}{dx} = ky", blurb:"Set one up from words, separate the variables, and find the constant.", topics:["Differential equations"], practise:boards("Differential equations", "Integration", "Integration", "Integration"),
  prior:[{ ...pick("What is ∫ 1/y dy?", "ln |y| + c", "y⁰ + c", "The power rule fails for y⁻¹.", "−1/y² + c", "That's the derivative."), why:"The integral of 1/y is ln |y| + c.", see:"Integration" }, { ...pick("If ln y = 2x, what is y?", "e²ˣ", "2eˣ", "The whole of 2x goes in the power."), why:"Take e to both sides: y = e²ˣ.", see:"Exponentials and logarithms" }],
  scenes:[
  scene({ title:"What one says", fig:true, gap:54, size:28 },
    ["A differential equation links a quantity to how fast it changes.", "#@f{dP}{dt} = 0.1P", s=>{
      const g = s.g1 = graph(s, "g", [28, 66, 256, 256], [0, 10], [0, 8]);
      g.curve("p", t=>1.5*Math.exp(.16*t), { stroke:"a" });
    }],
    ["Here dP/dt is the growth rate, which is 0.1 times the current size P.", "", { say:"Here d P by d t is the growth rate, which is nought point one times the current size P." }],
    ["Here, population grows faster as P gets bigger.", `"rate" ∝ "size"`, { ask:pick("Which says tea cools at a rate in proportion to how much hotter it is than a 20° room?", "dT/dt = −k(T − 20)", "dT/dt = −kT", "It depends on the difference from room temperature.", "dT/dt = k(T − 20)", "It's cooling, so the rate should be negative."), draw:s=>{
      const g = s.g1;
      s.at(.3, ()=>s.point("p1", g.X(8), g.Y(5.4), 132, 114, "bigger P, steeper", { c:"b", size:17, align:"middle", dy:-10 }));
    } }],
    ["Cooling means a negative rate, in proportion to T − 20.", "!@f{dT}{dt} = −k(T − 20)", { say:"Cooling means a negative rate, in proportion to T minus twenty.", draw:s=>s.at(.4, ()=>s.callout("co0", 156, 356, "cooling ⇒ minus sign", { c:"c", size:18 })) }]),
  scene({ title:"Example 1: separate the variables", fig:true, gap:48, size:26 },
    ["Solve dy/dx = 2xy, given that y = 3 when x = 0.", "#@f{dy}{dx} = 2xy", s=>{
      s.rect("l1", 28, 92, 100, 48, { fill:"a", fade:.16, stroke:"a", width:2.4 }); s.text("lt1", "y side", 78, 122, { size:18, c:"a", bold:true });
      s.rect("r1", 168, 92, 100, 48, { fill:"d", fade:.16, stroke:"d", width:2.4 }); s.text("rt1", "x side", 218, 122, { size:18, c:"d", bold:true });
    }],
    ["Move all the y terms to the left and all the x terms to the right.", "@f{1}{y} dy = 2x dx", { say:"Move all the y terms to the left and all the x terms to the right.", draw:s=>{
      s.at(.3, ()=>s.arc("sa1", 202, 144, 94, 144, 34, "÷ y", { c:"a", width:2.6, size:17 }));
      s.at(.55, ()=>s.arc("sa2", 94, 88, 202, 88, -30, "× dx", { c:"d", width:2.6, size:17 }));
    } }],
    ["Integrate both sides. You only need one constant c.", "ln y = x^{2} + c", type("When x = 0, y = 3. What is c, to 3 decimal places?", 1.0986, "ln 3 = 0 + c", { within:.0006, slips:[[3, "Put y = 3 into ln y."]] })],
    ["Substitute x = 0 and y = 3: ln 3 = 0 + c, so c = ln 3.", "c = ln 3"],
    ["Now take e of both sides to get y on its own.", "y = e^{x^{2} + ln 3}", { say:"Now take e of both sides to get y on its own.", draw:s=>{
      s.hide("l1"); s.hide("lt1"); s.hide("r1"); s.hide("rt1"); s.hide("sa1"); s.hide("sa2");
      s.g1 = graph(s, "g", [28, 66, 256, 256], [-1.5, 1.5], [0, 12]);
      s.g1.curve("f", x=>3*Math.exp(x*x), { stroke:"c" });
    } }],
    ["e to the ln 3 comes out as a multiplier of 3.", "!y = 3e^{x^{2}}", { say:"e to the natural log three comes out as a multiplier of three.", draw:s=>{ s.at(.3, ()=>s.g1.dot("d0", 0, 3, "(0, 3)", { dx:14, dy:6, c:"b", size:19 })); s.at(.55, ()=>s.ring("rg1", s.g1.X(0), s.g1.Y(3), 13, { stroke:"b", width:2.8 })); } }]),
  scene({ title:"Example 2: a cooling cup", fig:true, gap:50, size:26 },
    ["Tea at 80° cools in a 20° room. After 10 minutes it's 50°. Find k.", "#@f{dT}{dt} = −k(T − 20)", s=>{
      const g = s.g1 = graph(s, "g", [28, 66, 256, 256], [0, 30], [0, 95]);
      g.curve("c", t=>20+60*Math.exp(-.0693*t), { stroke:"a" });
      s.path("rm", `M28 ${g.Y(20)}H284`, { stroke:"sub", dash:"6 5", width:2.2 });
      s.text("rmt", "20°", 256, g.Y(20)-8, { size:17, c:"sub", bold:true });
    }],
    ["Separate the variables: divide by T − 20 and multiply by dt.", "@f{1}{T − 20} dT = −k dt", { say:"Separate the variables: divide by T minus twenty, and multiply by d t." }],
    ["Integrate both sides.", "ln(T − 20) = −kt + c"],
    ["At t = 0, T − 20 = 60, so T = 20 + 60e⁻ᵏᵗ.", "T = 20 + 60e^{−kt}", { say:"At t equals zero, the difference is sixty. So T is twenty plus sixty e to the minus k t.", ask:type("After 10 minutes T = 50. What is e⁻¹⁰ᵏ?", 0.5, "50 = 20 + 60 × ?"), draw:s=>s.at(.35, ()=>s.g1.dot("p0", 0, 80, "80°", { dx:12, dy:-4, c:"a", size:18 })) }],
    ["The gap drops from 60° to 30°, so e⁻¹⁰ᵏ = 0.5.", "e^{−10k} = 0.5", { say:"The gap drops from sixty to thirty, so e to the minus ten k equals a half.", draw:s=>{
      const g = s.g1;
      s.at(.3, ()=>g.dot("p1", 10, 50, "", { c:"c" }));
      s.at(.55, ()=>s.ring("rg2", g.X(10), g.Y(50), 13, { stroke:"c", width:2.8 }));
      s.at(.7, ()=>s.point("pt1", g.X(10), g.Y(50), 210, 118, "(10, 50°)", { c:"c", size:17 }));
    } }],
    ["Take logs and divide by −10: k = ln 2 / 10 = 0.0693.", "!k = @f{ln 2}{10} = 0.0693", { say:"Take logs and divide by minus ten: k is natural log two over ten, which is nought point nought six nine three.", draw:s=>s.at(.4, ()=>s.callout("co1", 156, 356, "gap halved in 10 min", { c:"c", size:18 })) }]),
  scene({ title:"Another way: use limits", fig:true, gap:54, size:28 },
    ["Instead of finding c, put the starting point straight into definite limits.", "#@i{3}{y} @f{1}{y} dy = @i{0}{x} 2x dx", s=>{
      s.rect("st", 46, 94, 200, 48, { fill:"b", fade:.18, stroke:"b", width:2.4 });
      s.text("stt", "start: x = 0,  y = 3", 146, 124, { size:19, c:"b", bold:true });
      s.at(.4, ()=>s.arrow("la1", 146, 146, 146, 198, { stroke:"b", width:2.8 }));
      s.at(.6, ()=>{ s.rect("lm", 34, 204, 224, 52, { fill:"a", fade:.14, stroke:"a", width:2.4 }); s.text("lmt", "bottom limits: 3 and 0", 146, 236, { size:18, c:"a", bold:true }); });
    }],
    ["The left integral gives ln y − ln 3.", "ln y − ln 3 = x^{2}"],
    ["Write the difference of logs as a single log: ln(y/3) = x².", "ln(@f{y}{3}) = x^{2}", { say:"Write the difference of logs as a single log: natural log of y over three equals x squared." }],
    ["Take e of both sides: y/3 = eˣ².", "@f{y}{3} = e^{x^{2}}", { say:"Take e of both sides: y over three equals e to the x squared." }],
    ["Multiply by 3 to get y = 3eˣ², the same answer.", "!y = 3e^{x^{2}}", { say:"Multiply by three to get y equals three e to the x squared, the same answer.", draw:s=>s.at(.4, ()=>s.callout("co2", 146, 314, "no + c needed!", { c:"c", size:18 })) }]),
  scene("Now you try",
    ["Your turn. Which line correctly separates dy/dx = x/y?", "#@f{dy}{dx} = @f{x}{y}", pick("Separate the variables.", "y dy = x dx", "dy/y = x dx", "Multiply both sides by y.", "y dy = dx/x", "The x is on top, so it stays on top.")],
    ["Multiply both sides by y. Integrating gives y² = x² + c.", "!y^{2} = x^{2} + c", s=>s.at(.45, ()=>s.spot("sp1", "w1", { c:"c", pad:8 }))],
    ["Last one. If y = 2 when x = 0, find y when x = 3, to 2 decimal places.", "#y^{2} = x^{2} + 4", { say:"Last one. If y is two when x is nought, find y when x is three, to two decimal places.", ask:type("y =", 3.606, "y² = 9 + 4", { within:.007, slips:[[13, "That's y²."]] }) }],
    ["y² = 9 + 4 = 13, so y = 3.61.", "!y = @r{13} = 3.61", s=>s.at(.45, ()=>s.spot("sp2", "w3", { c:"c", pad:8 }))])] });

// 13. VECTORS
add({ id:"al-vectors", sound:2, paced:1, title:"Vectors", card:"|@b{a}| = @r{x^{2} + y^{2} + z^{2}}", blurb:"Lengths, unit vectors, and proving that points lie on a line, in 2D and 3D.", topics:["Vectors"], practise:boards("Vectors"),
  prior:[{ ...type("A right-angled triangle has short sides 6 and 8. How long is the hypotenuse?", 10, "36 + 64 = 100"), why:"√(6² + 8²) = √100 = 10." }, { ...type("What is 2 − (−3)?", 5, "Taking away a negative means adding."), why:"2 − (−3) = 2 + 3 = 5." }],
  scenes:[
  scene({ title:"Example 1: from A to B", fig:true, gap:54, size:28 },
    ["A is at (1, 2) and B is at (4, 6). Find the vector AB and its length.", `#A(1, 2) | B(4, 6)`, { say:"Eh is at one, two, and B is at four, six. Find the vector from Eh to B, and its length.", draw:s=>{ const g = s.g1 = graph(s, "g", [24, 62, 266, 276], [-.5, 5.5], [-.5, 7]); g.dot("a", 1, 2, "A", { dx:-24, dy:4, c:"b" }); g.dot("b", 4, 6, "B", { c:"b" }); } }],
    ["Subtract the start from the end: AB = b − a.", "@b{AB} = @b{b} − @b{a}", { say:"Subtract the start from the end.", draw:s=>s.at(.35, ()=>s.arrow("v", s.g1.X(1), s.g1.Y(2), s.g1.X(3.9), s.g1.Y(5.87), { stroke:"c", width:4 })) }],
    ["Subtract the coordinates: 4 − 1 = 3 across, and 6 − 2 = 4 up.", "@b{AB} = @c{4 − 1}{6 − 2}"],
    ["So the vector AB is (3, 4).", "@b{AB} = @c{3}{4}", { say:"So the vector Eh B is three, four.", ask:type("How long is it?", 5, "Use Pythagoras on 3 and 4."), draw:s=>{
      const g = s.g1;
      s.at(.25, ()=>s.line("lx", g.X(1), g.Y(2), g.X(4), g.Y(2), { stroke:"a", dash:"6 5", width:2.6 }));
      s.at(.45, ()=>s.line("ly", g.X(4), g.Y(2), g.X(4), g.Y(6), { stroke:"d", dash:"6 5", width:2.6 }));
      s.at(.65, ()=>{ s.text("tx", "3", g.X(2.5), g.Y(2)+22, { size:19, c:"a", bold:true }); s.text("ty", "4", g.X(4)+16, g.Y(4)+6, { size:19, c:"d", bold:true }); });
    } }],
    ["By Pythagoras, its length is √(9 + 16) = 5.", "!|@b{AB}| = @r{3^{2} + 4^{2}} = 5", s=>s.at(.4, ()=>s.callout("co1", 156, 362, "3, 4, 5 triangle", { c:"c", size:18 }))]),
  scene({ title:"Example 2: three dimensions", fig:true, gap:54, size:28 },
    ["Now in 3D. Find the length of 2i − 3j + 6k.", "#@b{a} = @c{2}{−3}{6}", { say:"Now in three dimensions. Find the length of two i, minus three j, plus six k.", draw:s=>{
      // Isometric cuboid for 2 x 3 x 6
      s.path("cb1", "M68 270L158 270L218 226L128 226Z", { stroke:"sub", width:2 });
      s.path("cb2", "M68 120L158 120L218 76L128 76Z", { stroke:"sub", width:2 });
      s.line("v1", 68, 270, 68, 120, { stroke:"sub", width:2 }); s.line("v2", 158, 270, 158, 120, { stroke:"sub", width:2 });
      s.line("v3", 218, 226, 218, 76, { stroke:"sub", width:2 }); s.line("v4", 128, 226, 128, 76, { stroke:"sub", width:1.6, dash:"5 5" });
      s.text("d1", "2", 113, 292, { size:18, c:"a", bold:true });
      s.text("d2", "3", 200, 260, { size:18, c:"b", bold:true });
      s.text("d3", "6", 236, 156, { size:18, c:"d", bold:true });
    } }],
    ["Pythagoras works in 3D too: square 2, −3 and 6.", "|@b{a}| = @r{2^{2} + (−3)^{2} + 6^{2}}", { draw:s=>s.at(.35, ()=>s.arrow("dg", 68, 270, 214, 80, { stroke:"c", width:4 })) }],
    ["Add the three squares: 4 + 9 + 36.", "|@b{a}| = @r{4 + 9 + 36}", type("What's the length?", 7, "4 + 9 + 36 = 49", { slips:[[49, "Take the square root."]] })],
    ["√49 = 7, the space diagonal of the cuboid.", "|@b{a}| = 7", { say:"The square root of forty nine is seven, the space diagonal of the cuboid.", draw:s=>s.at(.35, ()=>s.point("pd", 142, 174, 108, 66, "length = 7", { c:"c", size:18, align:"middle", dy:-10 })) }],
    ["For a unit vector in the same direction, divide by the length 7.", "!@f{1}{7}(2@b{i} − 3@b{j} + 6@b{k})", s=>s.at(.4, ()=>s.callout("co2", 148, 336, "unit vector: ÷ length", { c:"c", size:18 }))]),
  scene({ title:"Example 3: points on a line", fig:true, gap:54, size:26 },
    ["Show that A(1, 0, 2), B(3, 1, 5) and C(7, 3, 11) lie on one line.", "#A(1,0,2),  B(3,1,5),  C(7,3,11)", { say:"Show that these three points lie on one straight line.", draw:s=>{
      s.dot("pa", 44, 268, 6, { fill:"ink" }); s.text("ta", "A", 44, 296, { size:20, c:"ink", bold:true });
      s.dot("pb", 116, 212, 6, { fill:"b" }); s.text("tb", "B", 116, 244, { size:20, c:"b", bold:true });
      s.dot("pc", 260, 100, 6, { fill:"ink" }); s.text("tc", "C", 260, 130, { size:20, c:"ink", bold:true });
    } }],
    ["First find AB by taking A from B: (2, 1, 3).", "@b{AB} = @c{2}{1}{3}", { say:"First find Eh B by taking Eh from B: two, one, three.", draw:s=>s.at(.3, ()=>s.arrow("ab", 50, 263, 110, 217, { stroke:"c", width:4 })) }],
    ["Next find BC by taking B from C: (4, 2, 6).", "@b{BC} = @c{4}{2}{6}", { say:"Next find B C by taking B from C: four, two, six.", at:.45, ask:pick("What do you notice?", "BC is 2 × AB", "They're the same length", "BC is twice as long.", "They're at right angles", "One is a multiple of the other, so they're parallel."), draw:s=>s.at(.3, ()=>s.arrow("bc", 122, 207, 254, 105, { stroke:"a", width:4 })) }],
    ["BC is twice AB, so they are parallel.", "@b{BC} = 2@b{AB}", s=>s.at(.35, ()=>s.callout("co3", 150, 344, "BC = 2 AB (parallel)", { c:"a", size:17 }))],
    ["And they share point B, so A, B and C must lie on one straight line.", `!"parallel + common point"`, { say:"And they share point B, so Eh, B and C must lie on one straight line.", draw:s=>{ s.at(.3, ()=>s.ring("rb", 116, 212, 16, { stroke:"b", width:3.2 })); s.at(.55, ()=>s.point("pbd", 116, 212, 76, 132, "shared B", { c:"b", size:18 })); } }]),
  scene({ title:"Another way: use ratios", fig:true, gap:54, size:28 },
    ["You can also check that each component scales by the same factor.", `#@c{2}{1}{3} "and" @c{4}{2}{6}`, s=>{
      s.math("v1", "@c{2}{1}{3}", 76, 178, { size:26, c:"a" });
      s.math("v2", "@c{4}{2}{6}", 216, 178, { size:26, c:"c" });
    }],
    ["4/2, 2/1 and 6/3 all equal 2, so the directions match.", "@f{4}{2} = @f{2}{1} = @f{6}{3} = 2", s=>{
      s.at(.3, ()=>s.arc("ra1", 104, 146, 188, 146, -28, "× 2", { c:"b", width:2.6, size:18 }));
      s.at(.6, ()=>s.arc("ra2", 104, 212, 188, 212, 28, "× 2", { c:"b", width:2.6, size:18 }));
    }],
    ["Quickest for finding an unknown: if (2, 1, 3) is parallel to (10, 5, p), scale by 5.", `"scale factor" = 5`, { say:"This is quickest for finding an unknown. If two, one, three is parallel to ten, five, p, the scale factor is five." }],
    ["So p = 3 × 5 = 15.", "!p = 3 × 5 = 15", s=>s.at(.4, ()=>s.callout("co4", 148, 308, "all components × 5", { c:"c", size:18 }))]),
  scene("Now you try",
    ["Your turn. Find the length of i + 4j + 8k.", "#@c{1}{4}{8}", { say:"Your turn. Find the length of one i, plus four j, plus eight k.", ask:type("Length =", 9, "1 + 16 + 64", { slips:[[81, "Take the square root."], [13, "Square each one before adding."]] }) }],
    ["Square and add: 1 + 16 + 64 = 81.", "1 + 16 + 64 = 81"],
    ["Take the square root: the length is 9.", "!@r{81} = 9", s=>s.at(.45, ()=>s.spot("sp1", "w2", { c:"c", pad:8 }))],
    ["Last one. (3, k) is parallel to (6, 10). What is k?", "#@c{3}{k} | @c{6}{10}", { say:"Last one. These two vectors are parallel. What is k?", ask:type("k =", 5, "3 is half of 6.", { slips:[[7, "Use a scale factor, not adding."], [20, "The first vector is half as long, not twice."]] }) }],
    ["3 is half of 6, so k is half of 10, which is 5.", "!k = 5", s=>s.at(.45, ()=>s.spot("sp2", "w4", { c:"c", pad:8 }))])] });
}

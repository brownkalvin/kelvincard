{
// Axes with a light grid and a few numbers. xl and yl say how often to write a number.
const axes = (s, id, box, xr, yr, { xl = 1, yl = 5, skip = [], names = true } = {})=>{
  const [l, t, w, h] = box, X = x=>l+(x-xr[0])/(xr[1]-xr[0])*w, Y = y=>t+(yr[1]-y)/(yr[1]-yr[0])*h, num = n=>String(n).replace("-", "−"); let d = "";
  for(let x = Math.ceil(xr[0]/xl)*xl; x<=xr[1]; x += xl) d += `M${X(x)} ${t}V${t+h}`;
  for(let y = Math.ceil(yr[0]/yl)*yl; y<=yr[1]; y += yl) d += `M${l} ${Y(y)}H${l+w}`;
  s.add(id+"grid", "path", { d, o:.3 }, { stroke:"sub", width:1, fill:null, enter:"fade" });
  const g = graph(s, id, box, xr, yr);
  const label = (k, n, x, y, o)=>{ const e = s.text(id+k+n, num(n), x, y, { size:16, c:"sub", enter:"fade", ...o }).el.style; e.stroke = "var(--panel)"; e.strokeWidth = 5; e.strokeLinejoin = "round"; e.paintOrder = "stroke"; };
  for(let x = Math.ceil(xr[0]/xl)*xl; x<=xr[1]; x += xl) if(x && !skip.includes(x)) label("nx", x, X(x), Y(0)+20);
  for(let y = Math.ceil(yr[0]/yl)*yl; y<=yr[1]; y += yl) if(y) label("ny", y, X(0)-9, Y(y)+6, { align:"right" });
  if(names){ s.math(id+"xn", "x", l+w+11, Y(0)+6, { size:20, c:"sub" }); s.math(id+"yn", "y", X(0), t-8, { size:20, c:"sub" }); }
  return g;
};
// A dot that marks an end of a range: hollow if the end isn't included, solid if it is.
const end = (s, id, x, y, solid, c = "c")=>s.dot(id, x, y, 7, { fill:solid ? c : "panel", stroke:c, width:3.5 });
// A number line. at(n) gives the x position of n.
const numberLine = (s, id, l, r, y, a, b, nums)=>{ const at = n=>l+(n-a)/(b-a)*(r-l); s.line(id, l, y, r, y, { stroke:"sub", width:2.5 }); s.path(id+"tk", nums.map(n=>`M${at(n)} ${y-6}V${y+6}`).join(""), { stroke:"sub", width:2, enter:"fade" }); nums.forEach(n=>s.text(id+"n"+n, String(n).replace("-", "−"), at(n), y+28, { size:19, c:"sub", enter:"fade" })); return at; };
const heads = s=>{ s.text("hb", "✗ Wrong", 165, 50, { size:24, c:"bad", bold:true }); s.text("hg", "✓ Right", 475, 50, { size:24, c:"c", bold:true }); };
const wrong = (s, id, str, y, size = 32)=>s.math(id, str, 165, y, { size, c:"bad", fit:290 }), right = (s, id, str, y, size = 32)=>s.math(id, str, 475, y, { size, c:"c", bold:true, fit:300 });
// A box with words in it, for function machines.
const machine = (s, id, x, y, w, h, str, c, size = 24)=>{ s.rect(id, x-w/2, y-h/2, w, h, { fill:c, fade:.18, stroke:c, width:3, rx:10 }); s.math(id+"t", str, x, y+size*.32, { size, c, bold:true, fit:w-12 }); };

LESSONS.push({ id:"gh-algebraic-fractions", title:"Algebraic fractions", group:"GCSE Maths Higher: Algebra", tier:"Higher", subjects:"gcse-maths-", card:"@f{x^{2} + 5x + 6}{x + 3}",
  blurb:"Simplify fractions with algebra in them, add and subtract them, and solve equations that contain them.",
  topics:["Algebraic fractions"], practise:[["gcse-maths-higher", "Algebraic fractions", "Higher"], ["gcse-maths-extended", "Algebraic fractions", "Extended"]],
  prior:[
    { ...type("2/3 + 1/4 is how many twelfths?", 11, "Change both fractions into twelfths first.", { slips:[[3, "You can't add the tops until the bottoms match."], [8, "That's just 2/3. Add on the 1/4 as well."]] }), why:"2/3 is 8 twelfths and 1/4 is 3 twelfths. Together that's 11 twelfths." },
    { ...pick("Factorise x² − 49", "(x + 7)(x − 7)", "(x − 7)²", "That has a middle term of −14x.", "x(x − 49)", "That multiplies out to x² − 49x."), why:"It's the difference of two squares, and 49 is 7²." },
  ],
  scenes:[
  scene({ title:"Why brackets cancel", fig:true },
    ["A fraction is a division. Think of a rectangle with area x² + 5x + 6, and width x + 3.", "#@f{x^{2} + 5x + 6}{x + 3}", { say:"A fraction is a division. Think of a rectangle with area x squared plus five x plus six, and width x plus three.", draw:s=>{
      const l = 62, t = 118, x = 130, u = 30, cell = (id, a, b, w, h, str, c)=>{ s.rect(id, a, b, w, h, { fill:c, fade:.18, stroke:"sub", width:2.5 }); s.math(id+"t", str, a+w/2, b+h/2+9, { size:26, c, bold:true }); };
      cell("r0", l, t, x, x, "x^{2}", "a"); cell("r1", l+x, t, 3*u, x, "3x", "b"); cell("r2", l, t+x, x, 2*u, "2x", "b"); cell("r3", l+x, t+x, 3*u, 2*u, "6", "d");
      s.math("tx", "x", l+x/2, t-14, { size:26 }); s.math("t3", "+ 3", l+x+1.5*u, t-14, { size:26 }); s.math("sq", "?", 36, t+x/2+u+9, { size:30, c:"c", bold:true }); } }],
    ["Area divided by width gives the height. So split the area into brackets first.", "@f{(x + 3)(\"height\")}{x + 3}", { ask:pick("What is the height?", "x + 2", "x + 5", "Factorise the area: 3 and 2 multiply to make 6.", "x² + 2", "Try it: x + 3 times this has to give x² + 5x + 6.") }],
    ["It's x + 2. The bracket x + 3 cancels because it multiplies the whole of the top.", "!x + 2", { say:"It's x plus two. The bracket x plus three cancels because it multiplies the whole of the top.", draw:s=>{ s.hide("sq"); s.math("sx", "x", 38, 192, { size:26, c:"c" }); s.math("s2", "+ 2", 36, 287, { size:26, c:"c" }); } }]),
  scene("Example 1: simplify fully",
    ["Example one. Simplify this fully. Don't cross anything out yet. Factorise the top and the bottom.", "#@f{3x^{2} + 14x − 5}{x^{2} − 25}"],
    ["The bottom is the difference of two squares, so that's quick. The top takes more work.", "x^{2} − 25 = (x − 5)(x + 5)", pick("Factorise 3x² + 14x − 5", "(3x − 1)(x + 5)", "(3x + 1)(x − 5)", "That gives −14x in the middle.", "(3x − 5)(x + 1)", "That gives −2x in the middle.")],
    ["It's (3x − 1)(x + 5), because 15x − x makes 14x.", "@f{(3x − 1)(x + 5)}{(x − 5)(x + 5)}", { say:"It's three x minus one, times x plus five, because fifteen x minus x makes fourteen x." }],
    ["The bracket x + 5 is on the top and the bottom, so it cancels. Nothing else matches, so stop there.", "!@f{3x − 1}{x − 5}"]),
  scene("Example 2: subtract",
    ["Example two. Write this as one fraction. It works like number fractions: the bottoms have to match.", "#@f{5}{x + 3} − @f{2}{x − 4}"],
    ["Multiply the bottoms together. Then multiply each top by the bracket that its bottom didn't have.", "@f{5(x − 4) − 2(x + 3)}{(x + 3)(x − 4)}", pick("Multiply out 5(x − 4) − 2(x + 3)", "3x − 26", "3x − 14", "−2 × 3 is −6, not 6.", "3x − 1", "The 5 and the −2 multiply both parts of their brackets.")],
    ["The −2 multiplies both parts, so it's 5x − 20 − 2x − 6. The bottom can stay in brackets.", "!@f{3x − 26}{(x + 3)(x − 4)}", { say:"The minus two multiplies both parts, so it's five x minus twenty, minus two x, minus six. The bottom can stay in brackets." }]),
  scene("Example 3: solve an equation",
    ["Example three. Solve this. Multiply every term by both bottoms, and the fractions disappear.", "#@f{8}{x + 1} + @f{3}{x − 2} = 5"],
    ["Each bottom cancels with its own bracket. The 5 had no bottom, so it's multiplied by both brackets.", "8(x − 2) + 3(x + 1) = 5(x + 1)(x − 2)", pick("Multiply out 5(x + 1)(x − 2)", "5x² − 5x − 10", "5x² − 10", "There are x terms too: −2x and x.", "5x² − x − 2", "The 5 multiplies every term, not just the first.")],
    ["The left side is 11x − 13. Move everything to one side, and you get a quadratic that factorises.", "5x^{2} − 16x + 3 = 0", { say:"The left side is eleven x minus thirteen. Move everything to one side, and you get a quadratic that factorises." }],
    ["Factorise, and x is 1/5 or 3. Neither of them makes a bottom zero, so both are fine.", "!(5x − 1)(x − 3) = 0,  \"so\"  x = @f{1}{5}  \"or\"  x = 3", { say:"Factorise, and x is one fifth, or three. Neither of them makes a bottom zero, so both are fine." }]),
  scene("Another way: put numbers in",
    ["Here's example two again. If you're told what the answer looks like, you can find p and q with numbers.", "#@f{5}{x + 3} − @f{2}{x − 4} = @f{px + q}{(x + 3)(x − 4)}"],
    ["Both sides match for any x that doesn't make a bottom zero. When x is 0, the left side is 5/3 + 1/2.", "@f{5}{3} + @f{1}{2} = @f{13}{6} | @f{13}{6} = @f{q}{−12}", { say:"Both sides match for any x that doesn't make a bottom zero. When x is zero, the left side is five thirds plus a half.", ask:type("What is q?", -26, "Multiply 13/6 by −12.", { slips:[[26, "The size is right, but the 12 is negative."]] }) }],
    ["q is −26. In the same way, putting x = 5 in both sides makes p equal to 3. It's a good check on your algebra too.", "!q = −26 | −11 = 5p − 26,  \"so\"  p = 3", { say:"q is minus twenty-six. In the same way, putting x equals five gives minus eleven equals five p minus twenty-six, so p is three. It's a good check on your algebra too." }]),
  scene({ title:"Mistakes to avoid" },
    ["Only cancel things that multiply. Here the x is added on, so it has to stay.", "", { draw:s=>{ heads(s); s.at(.3, ()=>wrong(s, "b1", "@f{x + 8}{x + 2} = @f{8}{2} = 4", 125)); s.at(.65, ()=>right(s, "g1", "@f{x + 8}{x + 2}  \"stays as it is\"", 125, 30)); },
      ask:pick("Which of these can be simplified?", "(4x + 8)/(x + 2)", "(x + 4)/(x + 2)", "The top won't factorise, so there's no shared bracket.", "(x² + 4)/(x + 2)", "x² + 4 isn't the difference of two squares. It won't factorise.") }],
    ["4x + 8 is 4 lots of x + 2. Now the bracket multiplies, so it cancels and leaves 4.", "", s=>s.at(.2, ()=>right(s, "g2", "@f{4(x + 2)}{x + 2} = 4", 225))],
    ["When you subtract a bracket, every sign inside it changes.", "", s=>{ s.at(.2, ()=>wrong(s, "b3", "3x − (x − 5) = 2x − 5", 325, 27)); s.at(.55, ()=>right(s, "g3", "3x − (x − 5) = 2x + 5", 325, 27)); }]),
  scene("Now you try",
    ["Your turn. Simplify this fully.", "#@f{x^{2} + 2x − 24}{x^{2} − 4x}", pick("Simplify (x² + 2x − 24)/(x² − 4x)", "(x + 6)/x", "(x − 6)/x", "Check the signs. You need two numbers that add to 2.", "(2x − 24)/(−4x)", "That crosses out x², which is added on. Factorise first.")],
    ["The top is (x + 6)(x − 4), and the bottom is x(x − 4). So x − 4 cancels.", "!@f{(x + 6)(x − 4)}{x(x − 4)} = @f{x + 6}{x}", { say:"The top is x plus six, times x minus four. The bottom is x, times x minus four. So x minus four cancels." }],
    ["Last one. This equation has two solutions. Find the positive one.", "#@f{4}{x} + @f{3}{x + 1} = 3", type("What is the positive solution?", 2, "Multiply every term by x(x + 1). You should reach 3x² − 4x − 4 = 0.", { slips:[[-2, "Check the signs in your brackets: (3x + 2)(x − 2) = 0."]] })],
    ["Clearing the fractions gives 3x² − 4x − 4 = 0. That's (3x + 2)(x − 2) = 0, so the positive one is 2.", "!(3x + 2)(x − 2) = 0,  \"so\"  x = 2  \"or\"  x = −@f{2}{3}", { say:"Clearing the fractions gives three x squared minus four x minus four equals zero. That factorises, and the positive solution is two." }]),
]});

LESSONS.push({ id:"gh-rearranging", title:"Rearranging harder formulae", group:"GCSE Maths Higher: Algebra", tier:"Higher", subjects:"gcse-maths-", card:"x = @f{3y + 7}{y − 2}",
  blurb:"Change the subject of a formula, even with roots and powers, or when the letter you want appears twice.",
  topics:["Rearranging formulae"], practise:[["gcse-maths-higher", "Rearranging formulae", "Higher"], ["gcse-maths-extended", "Rearranging formulae", "Extended"]],
  prior:[
    { ...pick("Factorise ax + 3x", "x(a + 3)", "3ax", "ax and 3x aren't multiplied together. They're added.", "a(x + 3)", "That gives ax + 3a. The letter in both terms is x."), why:"x is in both terms, so it goes outside: x(a + 3)." },
    { ...type("Solve 5x + 4 = 2x + 19", 5, "Get the x terms on one side and the numbers on the other.", { slips:[[15, "That's 3x. Divide by 3."]] }), why:"Take 2x and 4 from both sides: 3x = 15, so x = 5." },
  ],
  scenes:[
  scene({ title:"Undo it backwards", fig:true },
    ["To make x the subject, get x on its own. First, look at what's been done to x, in order.", "#y = @f{4x + 7}{3}", { say:"To make x the subject, get x on its own. First, look at what's been done to x, in order.", draw:s=>{ s.math("mx", "x", 85, 88, { size:30, bold:true }); s.math("my", "y", 85, 376, { size:30, bold:true });
      ["× 4", "+ 7", "÷ 3"].forEach((t, i)=>s.at(.4+i*.17, ()=>{ s.arrow("d"+i, 85, 98+i*76, 85, 122+i*76, { stroke:"a" }); machine(s, "m"+i, 85, 146+i*76, 104, 44, t, "a", 26); })); s.at(.9, ()=>s.arrow("d3", 85, 326, 85, 350, { stroke:"a" })); } }],
    ["x is multiplied by 4, then 7 is added, then it's divided by 3. To get back, undo each one.", "", pick("Which one do you undo first?", "÷ 3", "× 4", "That was done first, so it's undone last.", "+ 7", "The 7 is part of the top, so clear the fraction before you move it.")],
    ["Undo the last thing first. Multiply by 3, take away 7, then divide by 4.", "!x = @f{3y − 7}{4}", s=>{ s.math("ny", "y", 225, 376, { size:30, c:"c", bold:true }); [["× 3", 2], ["− 7", 1], ["÷ 4", 0]].forEach(([t, i], k)=>s.at(.2+k*.2, ()=>{ s.arrow("u"+i, 225, 350-k*76, 225, 326-k*76, { stroke:"c" }); machine(s, "v"+i, 225, 146+i*76, 104, 44, t, "c", 26); })); s.at(.85, ()=>{ s.arrow("u3", 225, 122, 225, 98, { stroke:"c" }); s.math("nx", "x", 225, 88, { size:30, c:"c", bold:true }); }); }]),
  scene("Example 1: a square root",
    ["Example one. Make h the subject. Work from the outside in, so divide by 2 first.", "#t = 2@r{@f{h − c}{g}}"],
    ["Now the root is on its own. Squaring undoes it, so square both sides.", "@f{t}{2} = @r{@f{h − c}{g}}", pick("What is t/2, squared?", "t²/4", "t²/2", "The 2 is squared as well.", "t/4", "The t is squared as well.")],
    ["The whole fraction is squared, so it's t² over 4. Then multiply by g, and add c.", "!h = @f{gt^{2}}{4} + c"]),
  scene({ title:"Example 2: x appears twice", size:32 },
    ["Example two. Make x the subject. It's there twice, so you can't just undo things. Clear the fraction first.", "#y = @f{2x + 7}{x − 3}"],
    ["Multiply both sides by x − 3, and multiply out the bracket.", "xy − 3y = 2x + 7", pick("What should be on each side next?", "xy − 2x = 3y + 7", "xy − 2x = 7 − 3y", "The −3y becomes +3y when you add 3y to both sides.", "xy − 3y − 2x = 7", "There's no x in 3y, so move it to the other side.")],
    ["Put every x term on one side, and the rest on the other. Then take x out as a factor.", "xy − 2x = 3y + 7 | x(y − 2) = 3y + 7"],
    ["Now x is written only once. Divide by the bracket, and you're done.", "!x = @f{3y + 7}{y − 2}"]),
  scene("Example 3: a root, and twice",
    ["Example three. Make n the subject. There's a square root, and n is there twice.", "#k = @r{@f{n + 5}{n}}"],
    ["Square both sides to clear the root. Then multiply by n to clear the fraction.", "k^{2}n = n + 5", pick("What's the best next step?", "Take n from both sides", "Divide by k²", "There would still be an n on both sides.", "Divide by n", "That takes you back to a fraction with n in it.")],
    ["Bring the n terms together and factorise. The single n leaves a 1 behind.", "k^{2}n − n = 5 | n(k^{2} − 1) = 5"],
    ["Divide by the bracket to finish.", "!n = @f{5}{k^{2} − 1}"]),
  scene("Another way: split the fraction",
    ["Here's example two again. This time, write the top using the bottom, x − 3.", "#y = @f{2x + 7}{x − 3}", type("2(x − 3) is 2x − 6. How much more is 2x + 7?", 13, "How far is it from −6 up to 7?", { slips:[[1, "It starts at −6, below zero. Go up 6 to reach 0, then 7 more."]] })],
    ["It's 13 more. So y is 2, plus 13 over x − 3. Now there's only one x.", "y = 2 + @f{13}{x − 3}"],
    ["Undo it as usual. It looks different, but put it over one bottom and it's the same answer.", "!x = 3 + @f{13}{y − 2} = @f{3y + 7}{y − 2}"]),
  scene({ title:"Mistakes to avoid" },
    ["If x is still on both sides, it isn't the subject yet. Collect the x terms and factorise.", "", s=>{ heads(s); s.at(.2, ()=>wrong(s, "b1", "x = @f{2x + 3y + 7}{y}", 125)); s.at(.6, ()=>right(s, "g1", "x = @f{3y + 7}{y − 2}", 125)); }],
    ["When you take a square root, take it of the whole side, not of each part.", "", { draw:s=>s.at(.4, ()=>s.math("m2", "s^{2} = t^{2} + 9", 320, 215, { size:34, c:"a", bold:true })),
      ask:pick("s² = t² + 9, and s is positive. What is s?", "√(t² + 9)", "t + 3", "Try t = 4. Then s² is 25, so s is 5, not 7.", "√t + 3", "t² + 9 has to stay together under the root.") }],
    ["Try t = 4 to see why. s² is 16 + 9, which is 25, so s is 5. But t + 3 would be 7.", "", { say:"Try t equals four to see why. s squared is sixteen plus nine, which is twenty-five, so s is five. But t plus three would be seven.", draw:s=>{ s.at(.1, ()=>wrong(s, "b3", "s = t + 3", 305)); s.at(.3, ()=>right(s, "g3", "s = @r{t^{2} + 9}", 305)); } }]),
  scene("Now you try",
    ["Your turn. Make x the subject of this formula.", "#5x + a = cx + 8", pick("What is x?", "(8 − a)/(5 − c)", "(8 − a)/(5c)", "5x − cx isn't 5cx. Take x out as a factor.", "(8 + a)/(5 − c)", "Take a from both sides, so it's 8 − a.")],
    ["Collect the x terms: 5x − cx = 8 − a. Factorise, then divide.", "!x(5 − c) = 8 − a,  \"so\"  x = @f{8 − a}{5 − c}", { say:"Collect the x terms. Five x minus c x equals eight minus eh. Factorise, then divide." }],
    ["Last one. Make x the subject again.", "#y = @f{4x − 1}{x + 2}", pick("What is x?", "(2y + 1)/(4 − y)", "(2y − 1)/(4 − y)", "Add 1 to both sides, so it's +1.", "(2y + 1)/(y − 4)", "Check the signs: 2y + 1 = 4x − xy, so the bracket is 4 − y.")],
    ["Clear the fraction to get xy + 2y = 4x − 1. Then 2y + 1 = 4x − xy, and x comes out as a factor.", "!2y + 1 = x(4 − y),  \"so\"  x = @f{2y + 1}{4 − y}", { say:"Clear the fraction to get x y plus two y equals four x minus one. Then two y plus one equals four x minus x y, and x comes out as a factor." }]),
]});

const q1 = x=>x*x-2*x-8, q2 = x=>2*x*x-5*x-3, q3 = x=>x*x-3*x-28, q4 = x=>2*x*x-9*x+4;
LESSONS.push({ id:"gh-quadratic-inequalities", title:"Quadratic inequalities", group:"GCSE Maths Higher: Algebra", tier:"Higher", subjects:"gcse-maths-higher", card:"x^{2} − 2x − 8 < 0",
  blurb:"Use a quick sketch to see which values of x work, then write them down properly.",
  topics:["Quadratic inequalities"], practise:[["gcse-maths-higher", "Quadratic inequalities", "Higher"]],
  prior:[
    { ...type("Solve x² − 9x + 20 = 0. What is the smaller solution?", 4, "Find two numbers that multiply to 20 and add to −9.", { slips:[[-5, "The brackets are (x − 4)(x − 5), so both solutions are positive."], [-4, "If x − 4 = 0, then x is positive."], [5, "That's the larger one."]] }), why:"(x − 4)(x − 5) = 0, so x is 4 or 5." },
    { ...pick("Which integers fit −2 < x ≤ 1?", "−1, 0, 1", "−2, −1, 0, 1", "x has to be more than −2, so −2 isn't included.", "−1, 0", "x can be equal to 1."), why:"−2 isn't included, but 1 is." },
  ],
  scenes:[
  scene({ title:"Read it from the curve", fig:true },
    ["This is y = x² − 2x − 8. It crosses the x-axis at −2 and at 4.", "#y = x^{2} − 2x − 8", { say:"This is y equals x squared minus two x minus eight. It crosses the x axis at minus two, and at four.", draw:s=>{ const g = s.g = axes(s, "g", [16, 84, 256, 286], [-4, 6], [-10, 10], { yl:10, skip:[-3, -2, 4, 5] }); s.at(.15, ()=>g.curve("c", q1)); s.at(.65, ()=>{ s.dot("r1", g.X(-2), g.Y(0), 7, { fill:"c" }); s.dot("r2", g.X(4), g.Y(0), 7, { fill:"c" }); s.math("l1", "−2", g.X(-2)-19, g.Y(0)+24, { size:21, c:"c", bold:true }); s.math("l2", "4", g.X(4)+15, g.Y(0)+24, { size:21, c:"c", bold:true }); }); } }],
    ["Now solve x² − 2x − 8 < 0. Less than zero means the part of the curve below the x-axis.", "x^{2} − 2x − 8 < 0", { say:"Now solve x squared minus two x minus eight is less than zero. Less than zero means the part of the curve below the x axis.", draw:s=>s.at(.7, ()=>s.g.curve("lo", q1, { from:-2, to:4, stroke:"b", width:7 })),
      ask:pick("Where is the curve below the x-axis?", "−2 < x < 4", "x < −2 or x > 4", "Out there, the curve is above the axis.", "x < 4", "At x = −3 the curve is above the axis, so that's too much.") }],
    ["It's below between −2 and 4. The ends aren't included, as y is exactly zero there.", "!−2 < x < 4", { say:"It's below between minus two and four. The ends aren't included, as y is exactly zero there.", draw:s=>{ const g = s.g; s.line("sg", g.X(-2), g.Y(0), g.X(4), g.Y(0), { stroke:"c", width:6 }); s.hide("r1", "r2"); end(s, "e1", g.X(-2), g.Y(0), false); end(s, "e2", g.X(4), g.Y(0), false); } }]),
  scene({ title:"Example 1: the outside parts", fig:true },
    ["Example one. Solve 2x² − 5x − 3 ≥ 0. First, find where the curve crosses the x-axis.", "#2x^{2} − 5x − 3 ≥ 0", { say:"Example one. Solve two x squared minus five x minus three is greater than or equal to zero. First, find where the curve crosses the x axis." , draw:s=>{ s.g = axes(s, "g", [16, 84, 256, 286], [-2, 5], [-8, 10], { skip:[-1, 3] }); } }],
    ["Put it equal to zero and factorise. One crossing is at 3.", "(2x + 1)(x − 3) = 0", { draw:s=>s.at(.7, ()=>{ s.dot("r2", s.g.X(3), s.g.Y(0), 7, { fill:"c" }); s.math("l2", "3", s.g.X(3)+14, s.g.Y(0)+24, { size:21, c:"c", bold:true }); }), ask:type("Where is the other crossing?", -.5, "Solve 2x + 1 = 0.", { slips:[[.5, "Check the sign: 2x + 1 = 0 means 2x = −1."], [-1, "That's 2x. Divide by 2."], [-2, "It's −1 ÷ 2, not 2 ÷ −1."]] }) }],
    ["It's −1/2. The x² term is positive, so the curve is U-shaped. A quick sketch is enough.", "x = −@f{1}{2} | x = 3", { say:"It's minus a half. The x squared term is positive, so the curve is U-shaped. A quick sketch is enough.", draw:s=>{ s.dot("r1", s.g.X(-.5), s.g.Y(0), 7, { fill:"c" }); s.math("l1", "−@f{1}{2}", s.g.X(-.5)-24, s.g.Y(0)+31, { size:21, c:"c", bold:true }); s.at(.45, ()=>s.g.curve("c", q2)); } }],
    ["We want y at zero or above. That's two separate parts, so write two inequalities with \"or\" between.", "!x ≤ −@f{1}{2}  \"or\"  x ≥ 3", { draw:s=>{ const g = s.g; s.at(.2, ()=>{ g.curve("u1", q2, { to:-.5, stroke:"b", width:7 }); g.curve("u2", q2, { from:3, stroke:"b", width:7 }); }); s.at(.5, ()=>{ s.line("s1", g.X(-2), g.Y(0), g.X(-.5), g.Y(0), { stroke:"c", width:6 }); s.line("s2", g.X(3), g.Y(0), g.X(5), g.Y(0), { stroke:"c", width:6 }); end(s, "e1", g.X(-.5), g.Y(0), true); end(s, "e2", g.X(3), g.Y(0), true); }); } }]),
  scene({ title:"Example 2: a real length", fig:true },
    ["Example two. A lawn is 3 metres longer than it is wide, and its area is over 40 square metres. How wide can it be?", "#w(w + 3) > 40", s=>{ s.rect("lawn", 66, 150, 210, 147, { fill:"c", fade:.2, stroke:"c", width:3 }); s.math("lw", "w", 42, 232, { size:28, bold:true }); s.math("ll", "w + 3", 171, 136, { size:28, bold:true }); s.text("nt", "not drawn to scale", 171, 330, { size:18, c:"sub" }); }],
    ["Get zero on one side before you factorise: w² + 3w − 40 > 0.", "(w + 8)(w − 5) > 0", { say:"Get zero on one side before you factorise. It's w squared plus three w minus forty, more than zero.", ask:pick("What does the algebra give?", "w < −8 or w > 5", "−8 < w < 5", "More than zero means above the axis, and that's outside the crossings.", "w > −8 or w > 5", "The left part is less than −8.") }],
    ["The algebra gives w < −8 or w > 5. But a width can't be negative, so only one part makes sense.", "!w > 5", { say:"The algebra gives w less than minus eight, or w more than five. But a width can't be negative, so only one part makes sense." }]),
  scene({ title:"Example 3: fit two rules", size:31 },
    ["Example three. Find the integers that fit both of these.", "#x^{2} < 2x + 24 | 2x − 1 ≥ 6"],
    ["Make one side zero in the first, and factorise. The second is an ordinary inequality.", "(x − 6)(x + 4) < 0 | 2x ≥ 7"],
    ["Draw both answers on one number line, and look for where they overlap.", "−4 < x < 6 | x ≥ 3.5", { draw:s=>{ const at = numberLine(s, "n", 60, 580, 352, -5, 8, [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8]); s.nl = at;
      s.at(.2, ()=>{ s.line("a1", at(-4), 296, at(6), 296, { stroke:"a", width:5 }); end(s, "a2", at(-4), 296, false, "a"); end(s, "a3", at(6), 296, false, "a"); }); s.at(.5, ()=>{ s.arrow("b1", at(3.5), 324, at(8), 324, { stroke:"b", width:5 }); end(s, "b2", at(3.5), 324, true, "b"); }); },
      ask:pick("Which integers fit both?", "4 and 5", "4, 5 and 6", "The first rule says less than 6, so 6 isn't included.", "3, 4 and 5", "3 is less than 3.5.") }],
    ["Only 4 and 5 are in both parts.", "!x = 4  \"or\"  x = 5", s=>s.at(.2, ()=>{ s.dot("k4", s.nl(4), 352, 9, { fill:"c" }); s.dot("k5", s.nl(5), 352, 9, { fill:"c" }); })]),
  scene({ title:"Another way: test a number", size:34 },
    ["You can do it without a graph. Here the left side is zero when x is −5 or 3.", "#x^{2} + 2x − 15 > 0", { say:"You can do it without a graph. Here the left side is zero when x is minus five, or three.", draw:s=>{ const at = s.nl = numberLine(s, "n", 60, 580, 290, -9, 7, [-5, 3]); s.at(.7, ()=>{ end(s, "e1", at(-5), 290, false); end(s, "e2", at(3), 290, false); }); } }],
    ["Those split the number line into three parts. Test one number from each, such as −6, 0 and 4.", "(x + 5)(x − 3) > 0", { say:"Those split the number line into three parts. Test one number from each, such as minus six, zero, and four.", draw:s=>[[-6, "x = −6"], [0, "x = 0"], [4, "x = 4"]].forEach(([n, t], i)=>s.at(.55+i*.13, ()=>{ s.dot("t"+i, s.nl(n), 290, 6, { fill:"b" }); s.math("tt"+i, t, [130, s.nl(0), 520][i], 264, { size:23, c:"b" }); })),
      ask:type("What is x² + 2x − 15 when x = 0?", -15, "Both x terms are zero.", { slips:[[15, "Keep the minus sign."], [-13, "2 × 0 is 0, not 2."]] }) }],
    ["−6 gives 9, 0 gives −15 and 4 gives 9. We want more than zero, so take the two outside parts.", "!x < −5  \"or\"  x > 3", { say:"Minus six gives nine, zero gives minus fifteen, and four gives nine. We want more than zero, so take the two outside parts.", draw:s=>{ [["9 > 0  ✓", 130, "c"], ["−15 < 0  ✗", s.nl(0), "bad"], ["9 > 0  ✓", 520, "c"]].forEach(([t, x, c], i)=>s.at(.05+i*.18, ()=>s.math("v"+i, t, x, 350, { size:24, c, bold:true }))); s.at(.75, ()=>{ s.line("o1", 60, 290, s.nl(-5)-9, 290, { stroke:"c", width:6 }); s.line("o2", s.nl(3)+9, 290, 580, 290, { stroke:"c", width:6 }); }); } }]),
  scene({ title:"Mistakes to avoid" },
    ["If x² > 36, x can be more than 6. But it can also be less than −6, as −7 squared is 49.", "", { say:"If x squared is more than thirty-six, x can be more than six. But it can also be less than minus six, as minus seven squared is forty-nine.", draw:s=>{ heads(s); s.at(.2, ()=>wrong(s, "b1", "x > 6", 120)); s.at(.6, ()=>right(s, "g1", "x < −6  \"or\"  x > 6", 120)); } }],
    ["Never join two outside parts into one. No number is more than 6 and less than −6 at once.", "", { say:"Never join two outside parts into one. No number is more than six and less than minus six at once.", draw:s=>{ s.at(.1, ()=>wrong(s, "b2", "6 < x < −6", 210)); s.at(.4, ()=>right(s, "g2", "x < −6  \"or\"  x > 6", 210)); },
      ask:pick("Solve x² ≤ 49", "−7 ≤ x ≤ 7", "x ≤ 7", "−10 is less than 7, but its square is 100.", "x ≤ −7 or x ≥ 7", "Try 8. Its square is 64, which is too big.") }],
    ["Here the square has to be small, so x is between −7 and 7. Both ends count.", "", { say:"Here the square has to be small, so x is between minus seven and seven. Both ends count.", draw:s=>{ s.at(.1, ()=>wrong(s, "b3", "x ≤ ±7", 300)); s.at(.4, ()=>right(s, "g3", "−7 ≤ x ≤ 7", 300)); } }]),
  scene({ title:"Now you try", fig:true },
    ["Your turn. Solve x² − 3x − 28 < 0.", "#x^{2} − 3x − 28 < 0", { say:"Your turn. Solve x squared minus three x minus twenty-eight is less than zero.", ask:pick("Solve x² − 3x − 28 < 0", "−4 < x < 7", "x < −4 or x > 7", "That's where the curve is above the axis.", "−7 < x < 4", "Check the signs: the brackets are (x − 7)(x + 4).") }],
    ["The crossings are −4 and 7, and the curve is below the axis between them.", "!−4 < x < 7", { say:"The crossings are minus four and seven, and the curve is below the axis between them.", draw:s=>{ const g = axes(s, "g", [20, 84, 250, 286], [-6, 9], [-35, 20], { xl:3, yl:30, skip:[-6, -3, 6] }); g.curve("c", q3); s.at(.5, ()=>{ g.curve("lo", q3, { from:-4, to:7, stroke:"b", width:7 }); end(s, "r1", g.X(-4), g.Y(0), false); end(s, "r2", g.X(7), g.Y(0), false); s.math("l1", "−4", g.X(-4)-17, g.Y(0)+24, { size:22, c:"c", bold:true }); s.math("l2", "7", g.X(7)+14, g.Y(0)+24, { size:22, c:"c", bold:true }); }); } }],
    ["Last one. How many integers fit 2x² − 9x + 4 ≤ 0?", "#2x^{2} − 9x + 4 ≤ 0", { say:"Last one. How many integers fit two x squared minus nine x plus four is less than or equal to zero?", draw:s=>Object.keys(s.items).filter(k=>!/^w/.test(k)).forEach(k=>s.hide(k)), ask:type("How many integers fit?", 4, "It factorises to (2x − 1)(x − 4).", { slips:[[3, "4 counts as well, because of the ≤ sign."], [5, "0 doesn't fit. It gives 4, which is above zero."]] }) }],
    ["x goes from 1/2 up to 4, with 4 included. So the integers are 1, 2, 3 and 4.", "!@f{1}{2} ≤ x ≤ 4", { say:"x goes from a half up to four, with four included. So the integers are one, two, three, and four.", draw:s=>{ const g = axes(s, "h", [20, 84, 250, 286], [-1, 6], [-8, 7], { yl:4, skip:[4] }); g.curve("c", q4); s.at(.3, ()=>g.curve("lo", q4, { from:.5, to:4, stroke:"b", width:7 })); s.at(.65, ()=>[1, 2, 3, 4].forEach(n=>s.dot("i"+n, g.X(n), g.Y(0), 7, { fill:"c" }))); s.at(.65, ()=>s.math("l4", "4", g.X(4)+15, g.Y(0)+24, { size:21, c:"c", bold:true })); } }]),
]});

// One or two function machines in a row, with a number going in and one coming out.
const chain = (s, y, bits)=>bits.forEach(([k, x, str, c, w], i)=>{ if(w) machine(s, k, x, y, w, 62, str, c, 24); else s.math(k, str, x, y+10, { size:30, c, bold:true }); });
LESSONS.push({ id:"gh-functions", title:"Functions: composite and inverse", group:"GCSE Maths Higher: Algebra", tier:"Higher", subjects:"gcse-maths-", card:"fg(x) = f(g(x))",
  blurb:"Use function notation, put one function inside another, and find an inverse.",
  topics:["Functions", "Functions (composite and inverse)"], practise:[["gcse-maths-higher", "Functions", "Higher"], ["gcse-maths-extended", "Functions (composite and inverse)", "Extended"]],
  prior:[
    { ...type("What is 3 × (−2)²?", 12, "Square first, then multiply by 3.", { slips:[[36, "Only the −2 is squared. Do that before you multiply."], [-12, "(−2)² is positive."]] }), why:"(−2)² = 4, and 3 × 4 = 12." },
    { ...pick("Make x the subject of y = 4x − 3", "x = (y + 3)/4", "x = (y − 3)/4", "Undo −3 by adding 3.", "x = y/4 + 3", "Add the 3 before you divide by 4."), why:"Add 3 to both sides, then divide by 4." },
  ],
  scenes:[
  scene({ title:"A function is a rule", size:34 },
    ["A function is a rule. A number goes in, the rule changes it, and a number comes out.", "#f(x) = x^{2} + 2x", s=>{ chain(s, 310, [["in", 150, "x", "a"], ["fm", 320, "f", "a", 130], ["out", 500, "f(x)", "a"]]); s.arrow("a1", 178, 310, 245, 310); s.arrow("a2", 392, 310, 458, 310); }],
    ["f(5) means put 5 in. Swap every x for 5, and 35 comes out.", "f(5) = 5^{2} + 2 × 5 = 35", { say:"f of five means put five in. Swap every x for five, and thirty-five comes out.", draw:s=>{ s.at(.2, ()=>{ s.hide("in"); s.math("in5", "5", 150, 320, { size:30, c:"b", bold:true }); }); s.at(.8, ()=>{ s.hide("out"); s.math("out5", "35", 500, 320, { size:30, c:"b", bold:true }); }); },
      ask:type("What is f(−3)?", 3, "(−3)² is 9, and 2 × (−3) is −6.", { slips:[[-15, "(−3)² is positive 9, not −9."], [15, "2 × (−3) is −6, so take 6 away."]] }) }],
    ["(−3)² is 9, and twice −3 is −6. So the answer is 3. Brackets round a negative number keep it safe.", "!f(−3) = 9 − 6 = 3", { say:"Minus three squared is nine, and twice minus three is minus six. So the answer is three. Brackets round a negative number keep it safe.", draw:s=>{ s.hide("in5", "out5"); s.math("in3", "−3", 150, 320, { size:30, c:"c", bold:true }); s.math("out3", "3", 500, 320, { size:30, c:"c", bold:true }); } }]),
  scene({ title:"Example 1: two in a row", size:34 },
    ["Example one. Find fg(2), using these two functions.", "#f(x) = 5x − 1 | g(x) = x^{2} + 3", { say:"Example one. Find f g of two, using these two functions." }],
    ["It means f of g of 2. The function next to the bracket goes first, so start with g.", "fg(2) = f(g(2))", { say:"It means f of g of two. The function next to the bracket goes first, so start with g.", draw:s=>s.at(.35, ()=>{ chain(s, 310, [["in", 60, "2", "b"], ["gm", 185, "g", "d", 110], ["mid", 320, "?", "b"], ["fm", 455, "f", "a", 110], ["out", 585, "?", "b"]]); [[82, 124], [246, 294], [346, 394], [516, 552]].forEach(([a, b], i)=>s.arrow("a"+i, a, 310, b, 310)); }),
      ask:type("What is g(2)?", 7, "Square 2, then add 3.", { slips:[[9, "That's f(2). Start with g."], [25, "Square first, then add 3."]] }) }],
    ["g turns 2 into 7. Then f turns 7 into 34. Order matters: gf(2) would be 84.", "!fg(2) = f(7) = 5 × 7 − 1 = 34", { say:"g turns two into seven. Then f turns seven into thirty-four. Order matters. g f of two would be eighty-four.", draw:s=>{ s.at(.1, ()=>{ s.hide("mid"); s.math("mid7", "7", 320, 320, { size:30, c:"b", bold:true }); }); s.at(.4, ()=>{ s.hide("out"); s.math("out34", "34", 585, 320, { size:30, c:"c", bold:true }); }); } }]),
  scene("Example 2: find an inverse",
    ["Example two. Find the inverse. It undoes f, so it takes each answer back to where it started.", "#f(x) = @f{2x + 1}{x − 3}"],
    ["Write y instead of f(x), and clear the fraction. Now make x the subject.", "y = @f{2x + 1}{x − 3} | xy − 3y = 2x + 1", { say:"Write y instead of f of x, and clear the fraction. Now make x the subject.", ask:pick("Collect the x terms. Which line is right?", "xy − 2x = 3y + 1", "xy − 2x = 1 − 3y", "Add 3y to both sides, so it's +3y.", "xy + 2x = 3y + 1", "Take 2x from both sides, so it's −2x.") }],
    ["Take x out as a factor, then divide by the bracket.", "x(y − 2) = 3y + 1 | x = @f{3y + 1}{y − 2}"],
    ["Last, change every y back to x, because we write a function using x.", "!f^{−1}(x) = @f{3x + 1}{x − 2}"]),
  scene("Example 3: solve with a composite",
    ["Example three. Solve gf(x) = 8. Find gf(x) first.", "#f(x) = x + 3 | g(x) = x^{2} − 2x", { say:"Example three. Solve g f of x equals eight. Find g f of x first." }],
    ["f goes first, so its answer, x + 3, goes into g. Swap every x in g for x + 3.", "gf(x) = (x + 3)^{2} − 2(x + 3)", { ask:pick("Multiply out and simplify", "x² + 4x + 3", "x² + 4x + 15", "−2 × 3 is −6, not 6.", "x² − 2x + 3", "(x + 3)² has a middle term, 6x.") }],
    ["It's x² + 4x + 3. Put that equal to 8, then make one side zero.", "x^{2} + 4x + 3 = 8 | x^{2} + 4x − 5 = 0"],
    ["Factorise and solve. There are two answers.", "!(x + 5)(x − 1) = 0,  \"so\"  x = −5  \"or\"  x = 1"]),
  scene({ title:"Another way: skip the inverse", size:34 },
    ["Using f from example two, find f⁻¹(3). You don't need the inverse function for that.", "#f(x) = @f{2x + 1}{x − 3}", { say:"Using f from example two, find f inverse of three. You don't need the inverse function for that.", draw:s=>{ chain(s, 335, [["in", 150, "?", "c"], ["fm", 320, "f", "a", 130], ["out", 500, "3", "b"]]); s.arrow("a1", 178, 335, 245, 335); s.arrow("a2", 392, 335, 470, 335); } }],
    ["It's asking which number goes into f and comes out as 3. So solve f(x) = 3.", "2x + 1 = 3(x − 3)", { say:"It's asking which number goes into f and comes out as three. So solve f of x equals three.", ask:type("What is x?", 10, "Multiply out the bracket to get 3x − 9.", { slips:[[4, "3 × (−3) is −9, not −3."], [-8, "Add 9 to both sides, so it's 1 + 9."]] }) }],
    ["It's 10. Use this for one value. For f⁻¹(x) itself, you still need to rearrange.", "!f^{−1}(3) = 10", { say:"It's ten. Use this for one value. For f inverse of x itself, you still need to rearrange.", draw:s=>{ s.hide("in"); s.math("in10", "10", 150, 345, { size:30, c:"c", bold:true }); } }]),
  scene({ title:"Mistakes to avoid" },
    ["fg doesn't mean f times g. It means do g, then put the answer into f.", "", { say:"f g doesn't mean f times g. It means do g, then put the answer into f.", draw:s=>{ heads(s); s.at(.1, ()=>wrong(s, "b1", "fg(2) = f(2) × g(2)", 120, 30)); s.at(.5, ()=>right(s, "g1", "fg(2) = f(g(2))", 120, 30)); } }],
    ["The −1 in f⁻¹ isn't a power. It means the inverse, not 1 over f.", "", { say:"The minus one in f inverse isn't a power. It means the inverse, not one over f.", draw:s=>{ s.at(.2, ()=>wrong(s, "b2", "f^{−1}(x) = @f{1}{f(x)}", 215, 30)); s.at(.5, ()=>right(s, "g2", "f^{−1}  \"undoes\"  f", 215, 30)); },
      ask:type("f(x) = x + 6. What is f⁻¹(10)?", 4, "What undoes adding 6?", { slips:[[16, "That's f(10). The inverse goes backwards."], [.0625, "That's 1 ÷ f(10). The inverse undoes f."]] }) }],
    ["Taking away 6 undoes adding 6, so it's 4. Check it: 4 + 6 is 10.", "", s=>s.at(.4, ()=>right(s, "g3", "f^{−1}(10) = 10 − 6 = 4", 315, 30))]),
  scene("Now you try",
    ["Your turn. Find gf(−1).", "#f(x) = 4x − 3 | g(x) = x^{2} − 1", { say:"Your turn. Find g f of minus one.", ask:type("What is gf(−1)?", 48, "Do f first, then put the answer into g.", { slips:[[-3, "That's fg(−1). The function next to the bracket goes first, so start with f."], [-50, "(−7)² is positive 49."], [0, "That's g(−1). Do f first."]] }) }],
    ["f goes first and gives −7. Then g squares it and takes away 1, which is 48.", "!gf(−1) = g(−7) = 49 − 1 = 48", { say:"f goes first and gives minus seven. Then g squares it and takes away one, which is forty-eight." }],
    ["Last one. For this function, solve f(x) = f⁻¹(x).", "#f(x) = @f{x + 5}{2}", { say:"Last one. For this function, solve f of x equals f inverse of x.", ask:type("What is x?", 5, "The inverse is 2x − 5.", { slips:[[-5, "Check the signs when you collect the terms: 15 = 3x."], [15, "That's 3x. Divide by 3."]] }) }],
    ["The inverse is 2x − 5. So x + 5 = 4x − 10, and 3x = 15.", "!@f{x + 5}{2} = 2x − 5,  \"so\"  x = 5", { say:"The inverse is two x minus five. So x plus five equals four x minus ten. Three x is fifteen, and x is five." }]),
]});

const it = [1.5]; for(let i = 0; i<5; i++) it.push(Math.cbrt(7-2*it[i]));        // the values in example 2
const tank = [800]; for(let i = 0; i<5; i++) tank.push(.85*tank[i]+60);           // the litres in example 3
const root3 = t=>`^{3}@r{${t}}`;
LESSONS.push({ id:"gh-iteration", title:"Iteration", group:"GCSE Maths Higher: Algebra", tier:"Higher", subjects:"gcse-maths-higher", card:"x_{n+1} = ^{3}@r{7 − 2x_{n}}",
  blurb:"Show that an equation has a solution, then get closer and closer to it with a formula you use again and again.",
  topics:["Iteration"], practise:[["gcse-maths-higher", "Iteration", "Higher"]],
  prior:[
    { ...type("What is the cube root of 64?", 4, "Which number, used three times in a multiplication, makes 64?", { slips:[[8, "That's the square root. 8 × 8 = 64."], [21.3, "That's 64 ÷ 3. A cube root undoes cubing."]] }), why:"4 × 4 × 4 = 64." },
    { ...type("What is x³ + 2x when x = 3?", 33, "Work out 3 × 3 × 3 first, then add 2 × 3.", { slips:[[15, "3³ is 27, not 9."], [27, "Now add 2 × 3."]] }), why:"3³ = 27 and 2 × 3 = 6. 27 + 6 = 33." },
  ],
  scenes:[
  scene({ title:"A change of sign", fig:true },
    ["Some equations are hard to solve exactly. This curve crosses the x-axis somewhere between 1 and 2.", "#x^{3} + 2x − 7 = 0", { say:"Some equations are hard to solve exactly. This curve crosses the x axis somewhere between one and two.", draw:s=>{ s.g = axes(s, "g", [46, 84, 222, 286], [0, 3], [-8, 12], { yl:4 }); s.at(.3, ()=>s.g.curve("c", x=>x**3+2*x-7)); } }],
    ["To prove it, put in the number at each end. When x is 1, it comes to −4.", "x = 1:  1 + 2 − 7 = −4", { say:"To prove it, put in the number at each end. When x is one, it comes to minus four.", draw:s=>s.at(.7, ()=>s.g.dot("p1", 1, -4, "−4", { c:"bad", dx:12, dy:8 })), ask:type("What is x³ + 2x − 7 when x is 2?", 5, "2³ is 8.", { slips:[[3, "2³ is 8, not 6."], [1, "2³ is 8, not 4."]] }) }],
    ["It's 5. One end is negative and the other is positive. The curve has no gaps, so it must cross zero.", "x = 2:  8 + 4 − 7 = 5", s=>{ s.g.dot("p2", 2, 5, "5", { c:"c", dx:-26, dy:0 }); s.at(.75, ()=>s.math("cs", "\"change of sign,\"", 465, 270, { size:28, c:"c", bold:true })); s.at(.85, ()=>s.math("cs2", "\"so there's a solution\"", 465, 308, { size:28, c:"c", bold:true })); }]),
  scene("Example 1: rearrange it",
    ["Example one. Show that this rearranges to x equals the cube root of 7 − 2x.", "#x^{3} + 2x − 7 = 0", { say:"Example one. Show that this rearranges to x equals the cube root of, seven minus two x." }],
    ["Look at where you're going. There's a cube root, so get x³ on its own first.", "x^{3} = 7 − 2x", pick("What undoes cubing?", "A cube root", "Dividing by 3", "Cubing is x × x × x, not 3 × x.", "A square root", "That undoes squaring.")],
    ["Take the cube root of the whole side. It's odd to have x on both sides, but that's what we want here.", `!x = ${root3("7 − 2x")}`]),
  scene({ title:"Example 2: use the formula", fig:true },
    ["Example two. Put a guess in on the right, and a better one usually comes out. Then put that one back in.", `#x_{n+1} = ${root3("7 − 2x_{n}")}`, s=>{ machine(s, "lp", 150, 150, 170, 66, root3("7 − 2x"), "a", 28); s.math("li", "x_{n}", 38, 244, { size:28, c:"b", bold:true }); s.math("lo", "x_{n+1}", 262, 244, { size:28, c:"b", bold:true });
      s.at(.2, ()=>{ s.path("p1", "M38 212V150H54", { stroke:"b" }); s.arrow("p2", 46, 150, 62, 150, { stroke:"b" }); }); s.at(.45, ()=>{ s.path("p3", "M238 150H262V200", { stroke:"b" }); s.arrow("p4", 262, 196, 262, 212, { stroke:"b" }); }); s.at(.75, ()=>{ s.path("p5", "M262 262V300H38V276", { stroke:"b" }); s.arrow("p6", 38, 280, 38, 260, { stroke:"b" }); s.text("pt", "use it again", 150, 326, { size:22, c:"b" }); }); }],
    ["Start with 1.5. The little number counts the steps, so x₀ is the start and x₁ comes next.", "x_{0} = 1.5", { say:"Start with one point five. The little number counts the steps, so x nought is the start, and x one comes next.", ask:type("What is x₁, to 4 decimal places?", 1.5874, "Work out 7 − 2 × 1.5, then take the cube root.", { within:.00006, slips:[[2, "That's the square root of 4. You need the cube root."], [4, "Now take the cube root of 4."], [1.587, "Give 4 decimal places."]] }) }],
    ["It's the cube root of 4. Keep the full number on your calculator, and put that back in.", `x_{1} = ${it[1].toFixed(4)}`],
    ["The next ones are 1.5639 and 1.5703. Keep going and they settle on 1.569, the solution to 3 decimal places.", `!x_{2} = ${it[2].toFixed(4)}, x_{3} = ${it[3].toFixed(4)}`, { say:"The next ones are one point five six three nine, and one point five seven oh three. Keep going and they settle on one point five six nine, the solution to three decimal places.", draw:s=>Object.keys(s.items).filter(k=>/^(l|p)/.test(k)).forEach(k=>s.hide(k)) && 0 || s.at(.1, ()=>{
      const X = v=>30+(v-1.49)/.11*250, Y = i=>112+i*43; s.line("rt", X(1.5689), 88, X(1.5689), 348, { stroke:"c", width:2.5, dash:"6 6" }); s.text("rtt", "1.569", X(1.5689), 373, { size:20, c:"c", bold:true });
      it.slice(0, 6).forEach((v, i)=>s.at(.1+i*.12, ()=>{ if(i) s.line("z"+i, X(it[i-1]), Y(i-1), X(v), Y(i), { stroke:"sub", width:2 }); s.dot("zd"+i, X(v), Y(i), 6, { fill:"b" }); s.math("zt"+i, `x_{${i}}`, X(v)+[0, 21, -21, 21, -21, 21][i], Y(i)+(i ? 7 : 27), { size:21, c:"b" }); })); }) }]),
  scene({ title:"Example 3: a story", fig:true },
    ["Example three. A tank holds 800 litres. Each day it loses 15%, then 60 litres are added.", "#V_{0} = 800", { draw:s=>{ s.line("bx", 34, 340, 290, 340, { stroke:"sub", width:2.5 }); s.rect("v0", 42, 340-tank[0]*.29, 32, tank[0]*.29, { fill:"a", fade:.35, stroke:"a", width:2.5 }); s.text("vt0", "800", 58, 98, { size:17, c:"a", bold:true }); [0, 1, 2, 3, 4, 5].forEach(i=>s.text("dn"+i, String(i), 58+i*42, 360, { size:17, c:"sub" })); s.text("dl", "day", 162, 384, { size:18, c:"sub" }); }, ask:type("To take off 15%, what do you multiply by?", .85, "What percentage is left?", { slips:[[.15, "That finds the 15% that's lost. You want what's left."], [1.15, "That adds 15%."], [85, "85% is right. Now write it as a decimal."]] }) }],
    ["85% is left, so multiply by 0.85, then add 60. Do that three times, and there are about 646 litres.", "V_{n+1} = 0.85V_{n} + 60", s=>[1, 2, 3, 4, 5].forEach(i=>s.at(.05+i*.15, ()=>{ s.rect("v"+i, 42+i*42, 340-tank[i]*.29, 32, tank[i]*.29, { fill:"a", fade:.35, stroke:"a", width:2.5 }); s.text("vt"+i, String(Math.round(tank[i])), 58+i*42, 340-tank[i]*.29-10, { size:17, c:"a", bold:true }); }))],
    ["In the end it settles. Then the next value is the same as this one, so call them both L.", "L = 0.85L + 60", s=>s.at(.4, ()=>{ s.line("lim", 34, 340-400*.29, 290, 340-400*.29, { stroke:"c", width:3.5, dash:"8 6" }); })],
    ["That gives 0.15L = 60, so L is 400. The tank gets closer and closer to 400 litres.", "!L = 60 ÷ 0.15 = 400", { say:"That gives nought point one five L equals sixty, so L is four hundred. The tank gets closer and closer to four hundred litres.", draw:s=>s.at(.4, ()=>s.text("lt", "400", 19, 340-400*.29+5, { size:14, c:"c", bold:true })) }]),
  scene("Another way: home in on it",
    ["You can find the solution without a formula. Put 1.5 and 1.6 into x³ + 2x − 7.", "#1.5: −0.625 | 1.6: +0.296", { say:"You can find the solution without a formula. Put one point five and one point six into x cubed plus two x minus seven." }],
    ["The sign changes, so it's between them. Now try half-way.", "1.55: −0.176", pick("Where is the solution now?", "Between 1.55 and 1.6", "Between 1.5 and 1.55", "Both of those are negative, so the sign doesn't change there.", "Exactly at 1.55", "It would be exactly zero there, and it's −0.176.")],
    ["The change is between 1.55 and 1.6. Everything in there rounds to 1.6, so that's the answer to 1 decimal place.", "!x = 1.6 \" to 1 decimal place\"", { say:"The change is between one point five five and one point six. Everything in there rounds to one point six, so that's the answer to one decimal place." }]),
  scene({ title:"Mistakes to avoid" },
    ["Don't round and then type the rounded number back in. Use the answer key, so nothing is lost.", "", s=>{ heads(s); s.at(.2, ()=>wrong(s, "b1", root3("7 − 2 × 1.6"), 125)); s.at(.55, ()=>right(s, "g1", root3("7 − 2 × \"ANS\""), 125)); }],
    ["For a proof, working out both ends isn't enough. Say the sign changes and the curve has no gaps, so it must cross zero.", "", { draw:s=>{ s.at(.1, ()=>wrong(s, "b2", "\"−4 and 5, so yes\"", 215, 28)); s.at(.5, ()=>right(s, "g2", "\"change of sign, no gaps,\"", 200, 28)); s.at(.55, ()=>right(s, "g2b", "\"so a solution from 1 to 2\"", 236, 28)); },
      ask:pick("A curve is at 3 when x is 2, and at 11 when x is 3. Does it cross zero in between?", "You can't tell", "Yes", "Both ends are positive, so there's no change of sign to prove it.", "No", "It could dip below zero and come back up.") }],
    ["With no change of sign, you can't say. The curve might stay above zero, or dip down and come back.", "", s=>{ s.line("ax", 170, 350, 470, 350, { stroke:"sub", width:2.5 }); s.at(.35, ()=>s.path("k1", "M200 328C280 326 360 310 440 268", { stroke:"a", width:4 })); s.at(.65, ()=>s.path("k2", "M200 328C250 400 330 400 440 268", { stroke:"b", width:4, dash:"8 6" })); }]),
  scene("Now you try",
    ["Your turn. Start with x₀ = 4, and find x₁.", "#x_{n+1} = @r{3x_{n} + 5}", { say:"Your turn. Start with x nought equals four, and find x one.", ask:type("What is x₁, to 4 decimal places?", 4.1231, "Work out 3 × 4 + 5, then take the square root.", { within:.00006, slips:[[17, "Now take the square root of 17."], [4.123, "Give 4 decimal places."]] }) }],
    ["3 × 4 + 5 is 17, and the square root of 17 is 4.1231 to 4 decimal places.", "!x_{1} = @r{17} = 4.1231"],
    ["Last one. The values get closer and closer to a number, L. Which equation does L fit?", "#L = @r{3L + 5}", pick("Which equation does L fit?", "L² − 3L − 5 = 0", "L² + 3L + 5 = 0", "Take 3L and 5 from both sides, so both signs change.", "2L + 5 = 0", "Square both sides first, to undo the root.")],
    ["Square both sides, and move everything to the left. So L is about 4.19.", "!L^{2} = 3L + 5,  \"so\"  L^{2} − 3L − 5 = 0", { say:"Square both sides, and move everything to the left. So L is about four point one nine." }]),
]});

LESSONS.push({ id:"gh-proof", title:"Algebraic proof", group:"GCSE Maths Higher: Algebra", tier:"Higher", subjects:"gcse-maths-higher", card:"2n + 1",
  blurb:"Use algebra to show that something is true for every number, and finish the proof properly.",
  topics:["Algebraic proof"], practise:[["gcse-maths-higher", "Algebraic proof", "Higher"]],
  prior:[
    { ...pick("Multiply out (2n + 1)²", "4n² + 4n + 1", "4n² + 1", "There's a middle term: 2n + 2n.", "2n² + 4n + 1", "2n × 2n is 4n²."), why:"(2n + 1)(2n + 1) gives 4n² + 2n + 2n + 1." },
    { ...pick("Factorise 6n + 9", "3(2n + 3)", "6(n + 3)", "That gives 6n + 18.", "3(2n + 9)", "Divide the 9 by 3 as well."), why:"3 goes into both terms: 3 × 2n and 3 × 3." },
  ],
  scenes:[
  scene({ title:"Letters for any number", fig:true },
    ["You can't test every number, so let n be any integer, or whole number. An even number is made of pairs, so it's 2n.", "#\"even\" = 2n", s=>{ s.at(.5, ()=>{ for(let i = 0; i<5; i++) for(let j = 0; j<2; j++) s.dot(`e${i}${j}`, 34+i*36, 170+j*40, 13, { fill:"a" }); s.path("br", "M21 142V134H191V142", { stroke:"sub", width:2.5 }); s.math("bn", "n \" pairs\"", 106, 122, { size:26, c:"a", bold:true }); }); }],
    ["Put one more on the end and it's odd. That's 2n + 1.", "\"odd\" = 2n + 1", { draw:s=>s.at(.2, ()=>{ s.dot("ex", 214, 210, 13, { fill:"b" }); s.math("exn", "+ 1", 214, 256, { size:26, c:"b", bold:true }); }), ask:pick("What is the next odd number after 2n + 1?", "2n + 3", "2n + 2", "That's one more, so it's even.", "3n + 1", "Odd numbers go up by 2. The number of n's stays the same.") }],
    ["Odd numbers are 2 apart, so it's 2n + 3. Next to each other like that is called consecutive.", "!\"next odd\" = 2n + 3", s=>s.at(.2, ()=>{ s.dot("x2", 214, 170, 13, { fill:"c" }); s.dot("x3", 250, 210, 13, { fill:"c" }); s.math("x2n", "+ 2", 240, 146, { size:26, c:"c", bold:true }); })]),
  scene("Example 1: odd times odd",
    ["Example one. Prove that an odd number times an odd number is always odd.", "#\"odd\" × \"odd\"", pick("How should you write the two odd numbers?", "2m + 1 and 2n + 1", "2n + 1 and 2n + 1", "That makes them the same number, like 7 × 7.", "2n + 1 and 2n + 3", "That only covers odd numbers next to each other.")],
    ["They could be any two odd numbers, so use two different letters. Then multiply out.", "(2m + 1)(2n + 1) = 4mn + 2m + 2n + 1"],
    ["Take 2 out of the first three terms. It's twice a whole number, plus 1, so it's always odd.", "!= 2(2mn + m + n) + 1"]),
  scene("Example 2: more than a multiple",
    ["Example two. Prove that the squares of two consecutive odd numbers add up to 2 more than a multiple of 8.", "#(2n + 1)^{2} + (2n + 3)^{2}"],
    ["Multiply out each square on its own first. Here's the first one.", "(2n + 1)^{2} = 4n^{2} + 4n + 1", pick("Multiply out (2n + 3)²", "4n² + 12n + 9", "4n² + 9", "There's a middle term: 6n + 6n.", "4n² + 6n + 9", "There are two lots of 6n.")],
    ["The second is 4n² + 12n + 9. Add them together, and collect the like terms.", "8n^{2} + 16n + 10"],
    ["Split the 10 into 8 + 2, then take out 8. The bracket is a whole number, so it's 2 more than a multiple of 8.", "!8(n^{2} + 2n + 1) + 2"]),
  scene({ title:"Example 3: always positive", fig:true },
    ["Example three. Prove that this is positive for every x. The graph looks right, but a graph isn't a proof.", "#x^{2} + 6x + 14", s=>{ s.g = axes(s, "g", [22, 84, 246, 286], [-7, 1], [-2, 16], { yl:8 }); s.at(.35, ()=>s.g.curve("c", x=>x*x+6*x+14)); }],
    ["Complete the square. Halve the 6 to get 3, and take off the 9 that makes.", "(x + 3)^{2} − 9 + 14", type("It's (x + 3)² plus what number?", 5, "What is −9 + 14?", { slips:[[23, "Take the 9 off, don't add it."], [-5, "14 is bigger than 9, so it's positive."]] })],
    ["It's (x + 3)² + 5. A square is never negative, so the smallest that (x + 3)² can be is 0.", "(x + 3)^{2} ≥ 0", { say:"It's x plus three, all squared, plus five. A square is never negative, so the smallest it can be is zero.", draw:s=>s.at(.7, ()=>s.g.dot("m", -3, 5, "(−3, 5)", { dx:-34, dy:32 })) }],
    ["So the whole thing is always at least 5. That makes it positive, whatever x is.", "!(x + 3)^{2} + 5 ≥ 5"]),
  scene("Another way: look at the factors",
    ["n is an integer. Prove that n² + 3n is always even. You don't need 2n or 2n + 1 for this. Just factorise.", "#n^{2} + 3n = n(n + 3)"],
    ["n and n + 3 are 3 apart. If n is even, the product is even straight away. So what if n is odd?", "n \" and \" n + 3", pick("If n is odd, what is n + 3?", "Even", "Odd", "Try it: 5 + 3 is 8.", "It could be either", "Odd plus odd is always even.")],
    ["Then n + 3 is even. So one of them is always even, and even times anything is even.", "!\"one factor is always even\""]),
  scene({ title:"Mistakes to avoid" },
    ["Examples don't prove that something is always true, however many you try. Use algebra.", "", s=>{ heads(s); s.at(.15, ()=>wrong(s, "b1", "3 × 5 = 15, 7 × 9 = 63", 115, 27)); s.at(.6, ()=>right(s, "g1", "(2m + 1)(2n + 1) = …", 115, 27)); }],
    ["But one example is enough to prove something false. Sam says two prime numbers always add up to an even number.", "", { draw:s=>s.at(.6, ()=>s.math("m2", "\"prime\" + \"prime\" = \"even?\"", 320, 205, { size:32, c:"a", bold:true })), ask:pick("Which one shows that Sam is wrong?", "2 + 3 = 5", "3 + 5 = 8", "8 is even, so that fits what Sam says.", "1 + 2 = 3", "1 isn't a prime number.") }],
    ["2 and 3 are both prime, and 5 is odd. That's called a counterexample, and you only need one.", "", s=>{ s.at(.1, ()=>s.math("m3", "2 + 3 = 5", 320, 280, { size:36, c:"c", bold:true })); s.at(.6, ()=>s.math("m4", "\"a counterexample\"", 320, 335, { size:28, c:"c" })); }]),
  scene("Now you try",
    ["Your turn. Prove that four consecutive integers never add up to a multiple of 4.", "#n + (n + 1) + (n + 2) + (n + 3) = 4n + 6", { say:"Your turn. Prove that four consecutive integers never add up to a multiple of four.", ask:pick("Which way of writing 4n + 6 proves it?", "4(n + 1) + 2", "4(n + 1) + 6", "That's 4n + 10. The bracket already makes 4 of the 6.", "4(n + 2)", "4 × 2 is 8, not 6.") }],
    ["4(n + 1) is a multiple of 4. Ours is 2 more than that, so it can't be one.", "!4(n + 1) + 2", { say:"Four times the bracket, n plus one, is a multiple of four. Ours is two more than that, so it can't be one." }],
    ["Last one. If n is an integer, this is always a multiple of one number. Multiply out, simplify and factorise.", "#(n + 6)^{2} − (n − 2)^{2}", type("It comes to k(n + 2). What is k?", 16, "You get 12n + 36 from the first and −4n + 4 from the second. Subtract the second.", { slips:[[8, "Taking away −4n adds 4n, so it's 12n + 4n."], [32, "That's the number on its own. Now take out a factor."]] })],
    ["The n² terms cancel and leave 16n + 32. That's 16(n + 2), so it's always a multiple of 16.", "!16n + 32 = 16(n + 2)", { say:"The n squared terms cancel, and leave sixteen n plus thirty-two. That's sixteen times the bracket, n plus two, so it's always a multiple of sixteen." }]),
]});
}

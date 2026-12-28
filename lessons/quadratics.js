{
// The multiplication grid: two columns and two rows, with the bracket terms along the top and down the side.
const G = { x:80, y:90, w:[150, 96], h:[120, 80] };
const cellAt = i=>{ const c = i%2, r = i>>1; return [G.x+(c ? G.w[0] : 0), G.y+(r ? G.h[0] : 0), G.w[c], G.h[r]]; };
const grid = (s, top, side)=>{ for(let i = 0; i<4; i++) s.rect("g"+i, ...cellAt(i), { fill:["a", "b", "b", "d"][i], fade:.16, stroke:"sub", width:2.5 });
  top.forEach((t, i)=>s.text("t"+i, t, G.x+(i ? G.w[0]+G.w[1]/2 : G.w[0]/2), 74, { size:31 })); side.forEach((t, i)=>s.text("s"+i, t, 44, G.y+(i ? G.h[0]+G.h[1]/2 : G.h[0]/2)+11, { size:31 })); };
const fill = (s, i, t, c)=>{ const [x, y, w, h] = cellAt(i); s.text("c"+i, t, x+w/2, y+h/2+11, { size:32, c:c||["a", "b", "b", "d"][i], bold:true }); };
const clear = s=>{ for(const k of Object.keys(s.items)) s.hide(k); };
LESSONS.push({
  id:"quadratics", group:"GCSE Maths", subjects:"gcse-maths-", topics:["Expanding and factorising", "Quadratic equations"], title:"Expanding and factorising quadratics", tier:"Foundation and Higher",
  blurb:"Multiply out two brackets with a grid, put them back together, and solve a quadratic.",
  practise:[["gcse-maths-foundation", "Expanding and factorising", "Foundation"], ["gcse-maths-higher", "Quadratic equations", "Higher"]],
  art:`<g stroke="var(--sub)" stroke-width="2.5"><rect x="60" y="45" width="90" height="62" fill="var(--a)" fill-opacity=".2"/><rect x="150" y="45" width="56" height="62" fill="var(--b)" fill-opacity=".25"/><rect x="60" y="107" width="90" height="44" fill="var(--b)" fill-opacity=".25"/><rect x="150" y="107" width="56" height="44" fill="var(--d)" fill-opacity=".25"/></g><g font-size="21" font-weight="600" text-anchor="middle" fill="var(--ink)"><text x="105" y="34">x</text><text x="178" y="34">+ 3</text><text x="105" y="83">x²</text><text x="178" y="83">3x</text><text x="105" y="137">2x</text><text x="178" y="137">6</text></g><text x="300" y="106" text-anchor="middle" font-size="25" font-weight="600" fill="var(--c)">(x + 3)(x + 2)</text>`,
  prior:[
    { ...type("What is −5 × 3?", -15, "A negative times a positive is negative.", { slips:[[15, "One of them is negative, so the answer is negative."], [-2, "That's adding. Multiply them."]] }), why:"−5 × 3 = −15. A negative times a positive is negative." },
    { ...pick("Multiply out 3(x + 4)", "3x + 12", "3x + 4", "The 3 multiplies the 4 as well.", "3x + 7", "Multiply 3 × 4, don't add."), why:"The 3 multiplies both parts: 3 × x and 3 × 4, giving 3x + 12." },
    { ...pick("What is x × x?", "x²", "2x", "2x means x + x."), why:"x × x = x², but x + x = 2x." },
  ],
  scenes:[
  { title:"Example 1: two brackets", steps:[
    { sub:"Worked example one. Expand (x + 3)(x + 2).", say:"Worked example one. Expand, x plus three, times, x plus two.", do(s){ s.text("e", "(*x* + 3)(*x* + 2)", 485, 74, { size:36 }); } },
    { sub:"Think of a rectangle. One side is x + 3 long, and the other is x + 2.", say:"Think of a rectangle. One side is x plus three long, and the other is x plus two.", do(s){ s.at(.15, ()=>grid(s, ["*x*", "+ 3"], ["*x*", "+ 2"])); } },
    { sub:"Its area is the answer, and it splits into four pieces. The first piece is x times x, which is x².", say:"Its area is the answer, and it splits into four pieces. The first piece is x times x, which is x squared.", do(s){ s.at(.8, ()=>fill(s, 0, "*x*^2")); },
      ask:{ q:"The top right piece is 3 wide and x tall. What's its area?", options:[["3x", true], ["x + 3", "That's adding. For an area, multiply."], ["3x²", "There's only one x here: 3 × x."]] } },
    { sub:"3 times x is 3x. Below, 2 times x is 2x. And 2 times 3 is 6.", say:"Three times x is three x. Below, two times x is two x. And two times three is six.", do(s){ s.at(.1, ()=>fill(s, 1, "3*x*")); s.at(.5, ()=>fill(s, 2, "2*x*")); s.at(.85, ()=>fill(s, 3, "6")); } },
    { sub:"Add up the four pieces: x² + 3x + 2x + 6.", say:"Add up the four pieces. X squared, plus three x, plus two x, plus six.", do(s){ s.at(.3, ()=>s.text("l1", "*x*^2 + 3*x* + 2*x* + 6", 485, 150, { size:33 })); } },
    { sub:"3x and 2x are alike, so they join up. The answer is x² + 5x + 6.", say:"Three x and two x are alike, so they join up. The answer is x squared, plus five x, plus six.", do(s){ s.at(.1, ()=>s.pulse("c1", "c2")); s.at(.55, ()=>s.text("l2", "= *x*^2 + 5*x* + 6", 485, 220, { size:37, c:"c", bold:true })); } },
    { sub:"Look closely. 3 + 2 made the 5, and 3 × 2 made the 6. That's the key to going backwards.", say:"Look closely. Three plus two made the five, and three times two made the six. That's the key to going backwards.", do(s){ s.at(.15, ()=>s.text("k1", "3 + 2 = 5", 485, 290, { size:29, c:"b" })); s.at(.45, ()=>s.text("k2", "3 × 2 = 6", 485, 335, { size:29, c:"d" })); } },
  ]},
  { title:"Example 2: a minus sign", steps:[
    { sub:"Worked example two. Expand (x + 4)(x − 3).", say:"Worked example two. Expand, x plus four, times, x minus three.", do(s){ s.text("e", "(*x* + 4)(*x* − 3)", 485, 74, { size:36 }); s.at(.4, ()=>grid(s, ["*x*", "+ 4"], ["*x*", "− 3"])); } },
    { sub:"Use the same grid, and keep the minus sign with the 3. The first three pieces are x², 4x and −3x.", say:"Use the same grid, and keep the minus sign with the three. The first three pieces are x squared, four x, and minus three x.", do(s){ s.at(.62, ()=>fill(s, 0, "*x*^2")); s.at(.76, ()=>fill(s, 1, "4*x*")); s.at(.9, ()=>fill(s, 2, "−3*x*")); },
      ask:{ q:"What goes in the last box, 4 × −3?", label:"4 × −3 =", answer:-12, hint:"A positive times a negative is negative.", slips:[[12, "Nearly. A positive times a negative is negative."], [1, "That's adding. Multiply them."], [-7, "Multiply, don't add: 4 × 3 is 12, and it's negative."]] } },
    { sub:"4 times −3 is −12.", say:"Four times minus three is minus twelve.", do(s){ s.at(.4, ()=>fill(s, 3, "−12")); } },
    { sub:"Now collect the x terms. 4x − 3x is just x. So it's x² + x − 12.", say:"Now collect the x terms. Four x minus three x is just x. So it's x squared, plus x, minus twelve.", do(s){ s.at(.1, ()=>s.text("l1", "*x*^2 + 4*x* − 3*x* − 12", 485, 150, { size:32 })); s.at(.65, ()=>s.text("l2", "= *x*^2 + *x* − 12", 485, 220, { size:37, c:"c", bold:true })); } },
  ]},
  { title:"Example 3: factorising", steps:[
    { sub:"Worked example three. Factorise x² + 7x + 12. That means put it back into brackets.", say:"Worked example three. Factorise x squared, plus seven x, plus twelve. That means put it back into brackets.", do(s){ s.text("e", "*x*^2 + 7*x* + 12", 320, 60, { size:40 }); s.at(.75, ()=>s.text("b", "(*x*  +  ?)(*x*  +  ?)", 320, 340, { size:38 })); } },
    { sub:"We need two numbers that multiply to make 12 and add to make 7.", say:"We need two numbers that multiply to make twelve, and add to make seven.", do(s){ s.at(.3, ()=>s.text("h1", "multiply to 12", 210, 120, { size:29, c:"d" })); s.at(.7, ()=>s.text("h2", "add to 7", 460, 120, { size:29, c:"b" })); } },
    { sub:"List the pairs that make 12: 1 and 12, 2 and 6, 3 and 4.", say:"List the pairs that make twelve. One and twelve. Two and six. Three and four.", do(s){ [["1 × 12", .4], ["2 × 6", .6], ["3 × 4", .8]].forEach(([t, k], i)=>s.at(k, ()=>s.text("p"+i, t, 210, 172+i*46, { size:31 }))); },
      ask:{ q:"Which pair adds up to 7?", options:[["3 and 4", true], ["2 and 6", "2 + 6 is 8."], ["1 and 12", "1 + 12 is 13."]] } },
    { sub:"1 + 12 = 13, 2 + 6 = 8, and 3 + 4 = 7. That's the pair we want.", say:"One plus twelve is thirteen. Two plus six is eight. And three plus four is seven. That's the pair we want.", do(s){ [["1 + 12 = 13", .05], ["2 + 6 = 8", .3], ["3 + 4 = 7", .55]].forEach(([t, k], i)=>s.at(k, ()=>s.text("q"+i, t, 460, 172+i*46, { size:31, c:i===2 ? "c" : "ink", bold:i===2 }))); s.at(.8, ()=>{ s.dim("p0", "p1", "q0", "q1"); s.colour("p2", "c"); }); } },
    { sub:"So the answer is (x + 3)(x + 4).", say:"So the answer is, x plus three, times, x plus four.", do(s){ s.at(.3, ()=>{ s.retext("b", "(*x* + 3)(*x* + 4)"); s.colour("b", "c"); s.pulse("b"); }); } },
    { sub:"You can always check by multiplying out again: x² + 4x + 3x + 12 is x² + 7x + 12.", say:"You can always check by multiplying out again. X squared, plus four x, plus three x, plus twelve, takes you back to where you started.", do(s){ s.at(.5, ()=>s.pulse("e")); } },
  ]},
  { title:"Example 4: solving", steps:[
    { sub:"Worked example four. Solve x² + 2x − 15 = 0.", say:"Worked example four. Solve x squared, plus two x, minus fifteen, equals zero.", do(s){ s.text("e", "*x*^2 + 2*x* − 15 = 0", 320, 56, { size:38 }); } },
    { sub:"Factorise first. We need two numbers that multiply to make −15 and add to make 2.", say:"Factorise first. We need two numbers that multiply to make minus fifteen, and add to make two.", do(s){ s.at(.5, ()=>s.text("h1", "multiply to −15", 175, 106, { size:28, c:"d" })); s.at(.8, ()=>s.text("h2", "add to 2", 470, 106, { size:28, c:"b" })); },
      ask:{ q:"Which two numbers work?", options:[["5 and −3", true], ["−5 and 3", "They multiply to −15, but add to −2."], ["5 and 3", "They multiply to +15, and we need −15."], ["15 and −1", "They multiply to −15, but add to 14."]] } },
    { sub:"5 and −3. They multiply to −15, and add to 2. So (x + 5)(x − 3) = 0.", say:"Five and minus three. They multiply to minus fifteen, and add to two. So, x plus five, times, x minus three, equals zero.", do(s){ s.at(.6, ()=>s.text("f", "(*x* + 5)(*x* − 3) = 0", 320, 162, { size:38 })); } },
    { sub:"If two things multiply to make zero, one of them must be zero.", do(s){ s.at(.5, ()=>s.pulse("f")); } },
    { sub:"Either x + 5 = 0, so x = −5, or x − 3 = 0, so x = 3.", say:"Either x plus five is zero, so x is minus five. Or x minus three is zero, so x is three.", do(s){ s.at(.05, ()=>s.text("a1", "*x* + 5 = 0", 150, 225, { size:31 })); s.at(.3, ()=>s.text("a2", "*x* = −5", 150, 280, { size:38, c:"c", bold:true })); s.at(.55, ()=>s.text("b1", "*x* − 3 = 0", 150+0, 335, { size:31 })); s.at(.82, ()=>s.text("b2", "*x* = 3", 150, 385, { size:38, c:"c", bold:true })); } },
    { sub:"On a graph, those are the two places where the curve crosses the x-axis.", say:"On a graph, those are the two places where the curve crosses the x axis.", do(s){ const X = x=>470+x*22, Y = y=>285-y*5.2; s.line("ax", X(-7.2), Y(0), X(5.6), Y(0), { width:2.5, stroke:"sub" }); s.line("ay", X(0), Y(18), X(0), Y(-18), { width:2.5, stroke:"sub" }); let d = ""; for(let x = -6.7; x<=4.71; x += .1) d += `${d ? "L" : "M"}${X(x).toFixed(1)} ${Y(x*x+2*x-15).toFixed(1)}`; s.at(.1, ()=>s.path("cv", d, { stroke:"a", width:4, ms:1300 })); s.at(.65, ()=>{ s.dot("r1", X(-5), Y(0), 7, { fill:"c" }); s.dot("r2", X(3), Y(0), 7, { fill:"c" }); s.text("r1t", "−5", X(-5)+22, Y(0)-12, { size:25, c:"c", bold:true }); s.text("r2t", "3", X(3)-17, Y(0)-12, { size:25, c:"c", bold:true }); }); } },
  ]},
  scene({ title:"Other ways to do it", gap:50 },
    ["You don't have to draw a grid. Multiply each part of the first bracket by the whole second bracket.", "#(x + 3)(x + 2) = x(x + 2) + 3(x + 2)"],
    ["That gives x² + 2x + 3x + 6, the same four pieces.", "= x^{2} + 2x + 3x + 6"],
    ["For Higher, there's another way to solve x² + 2x − 15 = 0. It's called completing the square.", "#x^{2} + 2x − 15 = 0"],
    ["Halve the 2 to get 1. (x + 1)² gives x² + 2x + 1, which is 1 too many, so take it off.", "(x + 1)^{2} − 1 − 15 = 0", { say:"Halve the two to get one. x plus one, all squared, gives x squared plus two x plus one, which is one too many. So take it off." }],
    ["So (x + 1)² = 16, and x + 1 is either 4 or −4.", "(x + 1)^{2} = 16 | x + 1 = ±4", { say:"So x plus one, all squared, is sixteen. And x plus one is either four or minus four." }],
    ["That gives x = 3 or x = −5, the same as before. It works even when the quadratic won't factorise.", "!x = 3  \"or\"  x = −5"]),
  { title:"Now you try", steps:[
    { sub:"Your turn. Question one: expand (x + 5)(x + 1).", say:"Your turn. Question one. Expand, x plus five, times, x plus one.", do(s){ s.text("n1", "Question 1", 320, 50, { size:26, c:"sub" }); s.text("q1", "(*x* + 5)(*x* + 1)", 320, 125, { size:40 }); },
      ask:{ q:"Expand (x + 5)(x + 1)", options:[["x² + 5x + 5", "There are two x terms, 5x and 1x. Add them."], ["x² + 6x + 5", true], ["x² + 6x + 6", "The last number is 5 × 1, not 5 + 1."], ["x² + 5", "There are x terms too: 5 × x and x × 1."]] } },
    { sub:"The four pieces are x², x, 5x and 5. Together, that's x² + 6x + 5.", say:"The four pieces are x squared, x, five x, and five. Together, that's x squared, plus six x, plus five.", do(s){ s.at(.1, ()=>s.text("a1", "*x*^2 + *x* + 5*x* + 5", 320, 210, { size:35 })); s.at(.65, ()=>s.text("a2", "= *x*^2 + 6*x* + 5", 320, 290, { size:40, c:"c", bold:true })); } },
    { sub:"Question two: factorise x² + 9x + 20.", say:"Question two. Factorise x squared, plus nine x, plus twenty.", do(s){ clear(s); s.text("n2", "Question 2", 320, 50, { size:26, c:"sub" }); s.text("q2", "*x*^2 + 9*x* + 20", 320, 125, { size:40 }); },
      ask:{ q:"Factorise x² + 9x + 20", options:[["(x + 2)(x + 10)", "2 × 10 is 20, but 2 + 10 is 12."], ["(x + 4)(x + 5)", true], ["(x + 9)(x + 20)", "Find two numbers that multiply to 20 and add to 9."], ["(x − 4)(x − 5)", "Those add to −9. We need +9."]] } },
    { sub:"4 × 5 = 20 and 4 + 5 = 9, so it's (x + 4)(x + 5).", say:"Four times five is twenty, and four plus five is nine. So it's, x plus four, times, x plus five.", do(s){ s.at(.05, ()=>s.text("b1", "4 × 5 = 20     4 + 5 = 9", 320, 210, { size:32 })); s.at(.6, ()=>s.text("b2", "(*x* + 4)(*x* + 5)", 320, 290, { size:40, c:"c", bold:true })); } },
    { sub:"Last one: solve x² − x − 6 = 0.", say:"Last one. Solve x squared, minus x, minus six, equals zero.", do(s){ clear(s); s.text("n3", "Question 3", 320, 50, { size:26, c:"sub" }); s.text("q3", "*x*^2 − *x* − 6 = 0", 320, 115, { size:40 }); },
      ask:{ q:"Solve x² − x − 6 = 0", options:[["x = −3 or x = 2", "Check the signs. If a bracket is (x − 3), then x is +3."], ["x = 3 or x = −2", true], ["x = 6 or x = −1", "6 × −1 is −6, but look at the middle term: these add to 5."], ["x = 3 or x = 2", "3 × 2 is +6. We need −6."]] } },
    { sub:"−3 and 2 multiply to −6 and add to −1, so (x − 3)(x + 2) = 0.", say:"Minus three and two multiply to minus six, and add to minus one. So, x minus three, times, x plus two, equals zero.", do(s){ s.at(.5, ()=>s.text("c1", "(*x* − 3)(*x* + 2) = 0", 320, 200, { size:38 })); } },
    { sub:"So x = 3 or x = −2.", say:"So x is three, or x is minus two.", do(s){ s.at(.2, ()=>s.text("c2", "*x* = 3  or  *x* = −2", 320, 285, { size:40, c:"c", bold:true })); } },
    { sub:"Remember: find two numbers that multiply to make the last number and add to make the middle one.", do(){} },
  ]},
]});
}

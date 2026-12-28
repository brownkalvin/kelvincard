{
// A right-angled triangle with its right angle at (x, y), base going right and height going up.
const tri = (s, k, x, y, b, h, L = {})=>{
  s.shape(k, [[x, y], [x+b, y], [x, y-h]], { fill:"a", width:4 });
  s.path(k+"r", `M${x+20} ${y}V${y-20}H${x}`, { width:2.5, stroke:"ink", enter:"fade" });
  if(L.h) s.text(k+"h", L.h, x-16, y-h/2+10, { size:28, align:"right", c:L.hc||"b" });
  if(L.b) s.text(k+"b", L.b, x+b/2, y+36, { size:28, c:L.bc||"d" });
  if(L.c) s.text(k+"c", L.c, x+b/2+18, y-h/2-14, { size:28, align:"left", c:L.cc||"c" });
};
const U = 32, C = [230, 250], centre = (i, j)=>[C[0]+(i+.5)*.8*U+(j+.5)*.6*U, C[1]-3*U+(i+.5)*.6*U-(j+.5)*.8*U];
const cell = (s, id, x, y, c, r = 0)=>{ s.add(id, "rect", { x, y, w:U-3, h:U-3, mid:true, rx:3, r }, { fill:c, fade:.75 }); };
LESSONS.push({
  id:"pythagoras", group:"GCSE Maths", subjects:"gcse-maths-", topics:["Pythagoras' theorem"], title:"Pythagoras' theorem", tier:"Foundation and Higher",
  blurb:"See why it works, then find the longest side, a shorter side, and the height of a ladder.",
  practise:[["gcse-maths-foundation", "Pythagoras' theorem", "Foundation"], ["gcse-maths-higher", "Pythagoras' theorem", "Higher"]],
  art:`<g stroke-width="3" stroke-linejoin="round"><path d="M175 105h64v0l-64-48z" fill="var(--ink)" fill-opacity=".12" stroke="var(--ink)"/><rect x="127" y="57" width="48" height="48" fill="var(--b)" fill-opacity=".4" stroke="var(--b)"/><rect x="175" y="105" width="64" height="64" fill="var(--d)" fill-opacity=".4" stroke="var(--d)"/></g><g font-size="26" font-weight="600" fill="var(--ink)"><text x="272" y="100" font-style="italic">a² + b² = c²</text></g>`,
  prior:[
    { ...type("What is 6²?", 36, "6² means 6 × 6.", { slips:[[12, "That's 6 × 2. Squaring means 6 × 6."]] }), why:"6² means 6 × 6, which is 36.", see:"Powers, roots and standard form" },
    { ...type("What is √49?", 7, "Which number times itself makes 49?"), why:"√49 = 7, because 7 × 7 = 49.", see:"Powers, roots and standard form" },
    { ...type("Round 8.246 to 1 decimal place", 8.2, "Look at the second decimal place."), why:"The second decimal place of 8.246 is 4, so it rounds down to 8.2." },
  ],
  scenes:[
  { title:"Why it works", steps:[
    { sub:"Pythagoras' theorem is about right-angled triangles. This one has sides of 3, 4 and 5.", say:"Pythagoras' theorem is about right angled triangles. This one has sides of three, four and five.", do(s){ s.shape("t", [C, [C[0]+4*U, C[1]], [C[0], C[1]-3*U]], { fill:"ink", fade:.1, width:4 }); s.path("ra", `M${C[0]+16} ${C[1]}V${C[1]-16}H${C[0]}`, { width:2.5, enter:"fade" }); s.at(.6, ()=>{ s.text("l3", "3", C[0]-16, C[1]-38, { size:28, c:"b" }); s.text("l4", "4", C[0]+64, C[1]+32, { size:28, c:"d" }); s.text("l5", "5", C[0]+80, C[1]-56, { size:28, c:"c" }); }); } },
    { sub:"The longest side is opposite the right angle. It's called the hypotenuse.", say:"The longest side is opposite the right angle. It's called the hypotenuse.", do(s){ s.at(.2, ()=>{ s.line("hyp", C[0], C[1]-3*U, C[0]+4*U, C[1], { stroke:"c", width:7 }); }); s.at(.65, ()=>s.text("hn", "hypotenuse", 500, 215, { size:27, c:"c" })); } },
    { sub:"Now draw a square on each of the short sides. This one has 9 little squares, and this one has 16.", say:"Now draw a square on each of the short sides. This one has nine little squares, and this one has sixteen.", do(s){ s.hide("l3", "l4", "l5", "hn");
      s.at(.42, ()=>{ for(let i = 0; i<9; i++) cell(s, "a"+i, C[0]-(i%3+.5)*U, C[1]-(Math.floor(i/3)+.5)*U, "b"); s.text("n9", "9", 100, 212, { size:34, c:"b", bold:true }); });
      s.at(.75, ()=>{ for(let i = 0; i<16; i++) cell(s, "b"+i, C[0]+(i%4+.5)*U, C[1]+(Math.floor(i/4)+.5)*U, "d"); s.text("n16", "16", 395, 325, { size:34, c:"d", bold:true }); }); } },
    { sub:"Watch what happens when they all move onto the longest side.", do(s){ s.at(.35, ()=>{ s.hide("n9", "n16"); for(let n = 0; n<25; n++){ const id = n<9 ? "a"+n : "b"+(n-9), [x, y] = centre(n%5, Math.floor(n/5)); s.to(id, { x, y, r:36.87 }, 900, n*45); } }); } },
    { sub:"They fill the big square exactly. 9 + 16 = 25.", say:"They fill the big square exactly. Nine plus sixteen is twenty five.", do(s){ s.at(.45, ()=>s.text("sum", "9 + 16 = 25", 520, 250, { size:32, bold:true })); } },
    { sub:"So the squares of the two short sides add up to the square of the hypotenuse: a² + b² = c².", say:"So the squares of the two short sides add up to the square of the hypotenuse. Eh squared, plus b squared, equals c squared.", do(s){ s.at(.6, ()=>s.text("f", "*a*^2 + *b*^2 = *c*^2", 510, 315, { size:36, c:"c", bold:true })); } },
    { sub:"It works for every right-angled triangle. Change the two short sides and watch c.", say:"It works for every right angled triangle. Change the two short sides, and watch c.", do(s){ s.at(.3, ()=>{ for(const k of Object.keys(s.items)) s.hide(k); s.shape("x", [[110, 330], [110+66, 330], [110, 330-88]], { fill:"a", width:4 }); s.text("xa", "4", 92, 296, { size:26, c:"b", align:"right" }); s.text("xb", "3", 143, 364, { size:26, c:"d" }); s.text("xc", "5", 165, 280, { size:26, c:"c", align:"left" }); s.text("s1", "4^2 + 3^2 = 25", 490, 170, { size:30 }); s.text("s2", "*c* = √25 = 5", 490, 225, { size:30, c:"c", bold:true }); }); },
      ask:{ q:"Can you make c exactly 10?", sliders:[{ label:"Height a", min:1, max:12, value:4 }, { label:"Base b", min:1, max:12, value:3 }],
        draw(s, a, b){ const k = 22, sq = a*a+b*b, c = Math.sqrt(sq), whole = Number.isInteger(c); s.to("x", { pts:[[110, 330], [110+b*k, 330], [110, 330-a*k]] }); s.to("xa", { y:340-a*k/2 }); s.to("xb", { x:110+b*k/2 }); s.to("xc", { x:122+b*k/2, y:322-a*k/2 }); s.retext("xa", a); s.retext("xb", b); s.retext("xc", whole ? c : c.toFixed(1)); s.retext("s1", `${a}^2 + `.replace(/\^2/, "²")+`${b}² = ${sq}`); s.retext("s2", `*c* = √${sq} ${whole ? "=" : "≈"} ${whole ? c : c.toFixed(1)}`); }, goal:(a, b)=>a*a+b*b===100, done:"Yes. 6² + 8² = 36 + 64 = 100, and the square root of 100 is 10." } },
    { sub:"6 and 8 give 10, because 36 + 64 = 100, and √100 = 10.", say:"Six and eight give ten, because thirty six plus sixty four is one hundred, and the square root of one hundred is ten.", do(s){ const k = 22; s.to("x", { pts:[[110, 330], [110+8*k, 330], [110, 330-6*k]] }); s.to("xa", { y:340-66 }); s.to("xb", { x:198 }); s.to("xc", { x:210, y:256 }); s.retext("xa", 6); s.retext("xb", 8); s.retext("xc", 10); s.retext("s1", "6² + 8² = 100"); s.retext("s2", "*c* = √100 = 10"); } },
  ]},
  { title:"Example 1: the longest side", steps:[
    { sub:"Worked example one. The short sides are 7 cm and 9 cm. Find c, to one decimal place.", say:"Worked example one. The short sides are seven centimetres and nine centimetres. Find c, to one decimal place.", do(s){ tri(s, "t", 90, 260, 198, 154, { h:"7", b:"9 cm", c:"*c*" }); s.retext("th", "7 cm"); s.to("th", { x:82 }); } },
    { sub:"c is opposite the right angle, so it's the hypotenuse. Square the short sides and add.", say:"C is opposite the right angle, so it's the hypotenuse. Square the short sides, and add.", do(s){ s.at(.1, ()=>s.arrow("p", 104, 246, 180, 192, { stroke:"c" })); s.at(.65, ()=>s.text("l1", "*c*^2 = 7^2 + 9^2", 475, 90, { size:34 })); },
      ask:{ q:"What is 7² + 9²?", label:"c² =", answer:130, hint:"7² means 7 × 7, and 9² means 9 × 9.", slips:[[32, "You doubled them. 7² is 7 × 7 = 49."], [256, "Square each side first, then add. Don't add first."]] } },
    { sub:"49 + 81 = 130. But that's c², not c.", say:"Forty nine plus eighty one is one hundred and thirty. But that's c squared, not c.", do(s){ s.at(.2, ()=>s.text("l2", "*c*^2 = 49 + 81 = 130", 475, 155, { size:34 })); } },
    { sub:"Take the square root to get c. √130 = 11.401…", say:"Take the square root to get c. The square root of one hundred and thirty is eleven point four nought one, and so on.", do(s){ s.at(.3, ()=>s.text("l3", "*c* = √130 = 11.401…", 475, 220, { size:34 })); } },
    { sub:"To one decimal place, c = 11.4 cm. It's longer than both other sides, as it should be.", say:"To one decimal place, c is eleven point four centimetres. It's longer than both of the other sides, as it should be.", do(s){ s.hide("p"); s.at(.15, ()=>{ s.text("l4", "*c* = 11.4 cm", 475, 290, { size:38, c:"c", bold:true }); s.retext("tc", "11.4 cm"); }); } },
  ]},
  { title:"Example 2: a shorter side", steps:[
    { sub:"Worked example two. The hypotenuse is 17 cm and one side is 8 cm. Find the side marked a.", say:"Worked example two. The hypotenuse is seventeen centimetres, and one side is eight centimetres. Find the side marked with the letter A.", do(s){ tri(s, "t", 90, 270, 120, 200, { h:"*a*", b:"8 cm", c:"17 cm" }); } },
    { sub:"First, label the hypotenuse. This time we already know it: it's the 17.", say:"First, label the hypotenuse. This time, we already know it. It's the seventeen.", do(s){ s.at(.55, ()=>s.line("h", 90, 70, 210, 270, { stroke:"c", width:7 })); },
      ask:{ q:"a² + 8² = 17². How do you find a²?", options:[["17² − 8²", true], ["17² + 8²", "That gives a side longer than 17, but nothing can be longer than the hypotenuse."], ["(17 − 8)²", "Square first, then subtract. (17 − 8)² is only 81."]] } },
    { sub:"We want a shorter side, so subtract. a² = 17² − 8².", say:"We want a shorter side, so subtract. That's seventeen squared, minus eight squared.", do(s){ s.text("l1", "*a*^2 + 8^2 = 17^2", 460, 90, { size:34 }); s.at(.45, ()=>s.text("l2", "*a*^2 = 17^2 − 8^2", 460, 150, { size:34 })); } },
    { sub:"289 − 64 = 225, and √225 = 15.", say:"Two hundred and eighty nine, minus sixty four, is two hundred and twenty five. And the square root of that is fifteen.", do(s){ s.at(.3, ()=>s.text("l3", "*a*^2 = 289 − 64 = 225", 460, 210, { size:34 })); s.at(.8, ()=>{ s.text("l4", "*a* = √225 = 15 cm", 460, 280, { size:36, c:"c", bold:true }); s.retext("th", "15"); }); } },
    { sub:"Add to find the hypotenuse. Subtract to find a shorter side.", do(s){ s.text("r", "longest side: add    shorter side: subtract", 320, 365, { size:27, c:"b" }); } },
  ]},
  { title:"Example 3: the ladder", steps:[
    { sub:"Worked example three. A 6.5 m ladder leans on a wall. Its foot is 2.5 m from the wall. How high does it reach?", say:"Worked example three. A six and a half metre ladder leans on a wall. Its foot is two and a half metres from the wall. How high does it reach?", do(s){
      s.line("ground", 40, 340, 300, 340, { width:5, stroke:"sub" }); s.rect("wall", 60, 40, 30, 300, { fill:"sub", fade:.3 }); s.group("lad", { x:200, y:340 });
      s.path("ld", "M-6 0L-6 -288M6 0L6 -288"+[...Array(9)].map((_, i)=>`M-6 ${-28-i*29}H6`).join(""), { stroke:"b", width:3.5, in:"lad", enter:"fade" }); s.at(.2, ()=>s.to("lad", { r:-22.6 }, 1000)); s.at(.3, ()=>s.text("t1", "6.5 m", 166, 180, { size:27, c:"b", align:"left" })); s.at(.6, ()=>s.text("t2", "2.5 m", 145, 376, { size:27, c:"d" })); s.at(.85, ()=>s.text("t3", "*h*", 44, 200, { size:32, c:"c" })); } },
    { sub:"The wall and the ground meet at a right angle, so there's a triangle. The ladder is the hypotenuse.", do(s){ s.at(.15, ()=>s.shape("t", [[90, 340], [200, 340], [90, 74]], { fill:"a", fade:.15, width:3 })); s.at(.25, ()=>s.path("ra", "M110 340V320H90", { width:3, enter:"fade" })); },
      ask:{ q:"The height is a shorter side. What is 6.5² − 2.5²?", label:"h² =", answer:36, hint:"6.5² is 42.25. Now work out 2.5² and subtract it.", slips:[[48.5, "You added. The ladder is the hypotenuse, so subtract."], [16, "Square each one first, then subtract."], [8, "You doubled instead of squaring."]] } },
    { sub:"42.25 − 6.25 = 36.", say:"Forty two point two five, minus six point two five, is thirty six.", do(s){ s.text("l1", "*h*^2 = 6.5^2 − 2.5^2", 460, 100, { size:33 }); s.at(.4, ()=>s.text("l2", "*h*^2 = 42.25 − 6.25", 460, 160, { size:33 })); s.at(.75, ()=>s.text("l3", "*h*^2 = 36", 460, 220, { size:33 })); } },
    { sub:"The square root of 36 is 6. So the ladder reaches 6 metres up the wall.", say:"The square root of thirty six is six. So the ladder reaches six metres up the wall.", do(s){ s.at(.3, ()=>s.text("l4", "*h* = 6 m", 460, 295, { size:40, c:"c", bold:true })); } },
  ]},
  scene({ title:"Another way: spot the triple", gap:52 },
    ["Some right-angled triangles have whole-number sides. It's worth knowing three of them.", "3, 4, 5"],
    ["5, 12, 13, and 8, 15, 17.", "5, 12, 13 | 8, 15, 17", { say:"Five, twelve, thirteen. And eight, fifteen, seventeen." }],
    ["If you multiply every side by the same number, it still works. Say the short sides are 9 and 12.", "#9, 12, \"?\""],
    ["9 is 3 × 3, and 12 is 3 × 4. So it's a 3, 4, 5 triangle, three times bigger.", "3 × 3,  3 × 4,  3 × 5"],
    ["The hypotenuse is 3 × 5 = 15, with no squaring at all.", "!\"hypotenuse\" = 15"],
    ["If you don't spot a triple, use a² + b² = c² as usual. It always works.", ""]),
  { title:"Now you try", steps:[
    { sub:"Your turn. Question one: the short sides are 5 cm and 12 cm. How long is the hypotenuse?", say:"Your turn. Question one. The short sides are five centimetres and twelve centimetres. How long is the hypotenuse?", do(s){ s.text("n1", "Question 1", 320, 40, { size:26, c:"sub" }); tri(s, "t", 110, 250, 240, 100, { h:"5 cm", b:"12 cm", c:"?" }); },
      ask:{ q:"Find the hypotenuse.", label:"c =", unit:"cm", answer:13, hint:"Square both short sides, add, then take the square root.", slips:[[169, "That's c². Now take the square root."], [17, "Square the sides before you add them."], [10.9, "That subtracts. The hypotenuse needs adding."]] } },
    { sub:"25 + 144 = 169, and √169 = 13. So it's 13 cm.", say:"Twenty five plus one hundred and forty four is one hundred and sixty nine. The square root of that is thirteen.", do(s){ s.at(.2, ()=>s.text("a1", "25 + 144 = 169", 490, 130, { size:31 })); s.at(.75, ()=>s.text("a2", "*c* = √169 = 13 cm", 485, 330, { size:31, c:"c", bold:true })); } },
    { sub:"Question two: the hypotenuse is 10 cm and one side is 4 cm. Find the other side to one decimal place.", say:"Question two. The hypotenuse is ten centimetres, and one side is four centimetres. Find the other side, to one decimal place.", do(s){ for(const k of Object.keys(s.items)) s.hide(k); s.text("n2", "Question 2", 320, 40, { size:26, c:"sub" }); tri(s, "u", 110, 310, 92, 210, { h:"?", b:"4 cm", c:"10 cm" }); },
      ask:{ q:"Find the missing side to 1 decimal place.", unit:"cm", answer:9.165, within:.066, hint:"The hypotenuse is 10, so this is a shorter side. Subtract.", slips:[[84, "That's the side squared. Now take the square root."], [10.8, "You added. A shorter side can't be longer than the hypotenuse."], [6, "Square the sides before you subtract."]] } },
    { sub:"100 − 16 = 84, and √84 = 9.165…, which is 9.2 cm.", say:"One hundred minus sixteen is eighty four. The square root of eighty four is nine point one six five, which rounds to nine point two centimetres.", do(s){ s.at(.15, ()=>s.text("b1", "100 − 16 = 84", 460, 130, { size:32 })); s.at(.45, ()=>s.text("b2", "√84 = 9.165…", 460, 190, { size:32 })); s.at(.8, ()=>s.text("b3", "9.2 cm", 460, 260, { size:40, c:"c", bold:true })); } },
    { sub:"Last one: is a triangle with sides 6, 7 and 9 right-angled?", say:"Last one. Is a triangle with sides six, seven and nine, right angled?", do(s){ for(const k of Object.keys(s.items)) s.hide(k); s.text("n3", "Question 3", 320, 40, { size:26, c:"sub" }); s.shape("v", [[180, 300], [441, 300], [320, 113]], { fill:"a", width:4 }); s.text("v1", "9 cm", 310, 338, { size:28 }); s.text("v2", "7 cm", 238, 200, { size:28, align:"right" }); s.text("v3", "6 cm", 400, 200, { size:28, align:"left" }); },
      ask:{ q:"Is a 6, 7, 9 triangle right-angled?", options:[["No, because 6² + 7² is not 9²", true], ["Yes, because 6² + 7² = 9²", "Work it out: 36 + 49 is 85, and 9² is 81."], ["Yes, because 9 is the longest side", "Every triangle can have a longest side. Check whether the squares add up."]] } },
    { sub:"36 + 49 = 85, but 9² = 81. They don't match, so it isn't right-angled.", say:"Thirty six plus forty nine is eighty five, but nine squared is eighty one. They don't match, so it isn't right angled.", do(s){ s.at(.2, ()=>s.text("d1", "36 + 49 = 85,  9^2 = 81", 320, 385, { size:30, c:"c", bold:true })); } },
    { sub:"Remember: find the hypotenuse first, then decide whether to add or subtract.", do(){} },
  ]},
]});
}

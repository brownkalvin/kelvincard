{
const stats = l=>LESSONS.push({ group:"GCSE Maths Foundation: Statistics", tier:"Foundation", subjects:"gcse-maths-", ...l });
const both = t=>[["gcse-maths-foundation", t, "Foundation"], ["gcse-maths-higher", t, "Higher"]], only = t=>[["gcse-maths-foundation", t, "Foundation"]];

// ---- tables: T is { x, y, ws:[column widths], h:row height, n:rows, size }. Cells are numbered from 0, headings included.
const grid = (s, T, heads, side = [])=>{ const w = T.ws.reduce((a, b)=>a+b, 0); s.rect("tb", T.x, T.y, w, T.h*T.n, { fill:"a", fade:.07, stroke:"sub", width:2 });
  for(let r = 1; r<T.n; r++) s.line("tr"+r, T.x, T.y+r*T.h, T.x+w, T.y+r*T.h, { stroke:"sub", width:r===1 ? 2.5 : 1.2, ms:300 });
  let x = T.x; T.ws.slice(0, -1).forEach((v, c)=>{ x += v; s.line("tc"+c, x, T.y, x, T.y+T.h*T.n, { stroke:"sub", width:1.2, ms:300 }); });
  heads.forEach((h, c)=>h && cell(s, T, 0, c, h, { bold:true })); side.forEach((h, r)=>h && cell(s, T, r+1, 0, h, { bold:true })); };
const cell = (s, T, r, c, t, o = {})=>s.text(`c${r}_${c}${o.k||""}`, String(t), T.x+T.ws.slice(0, c).reduce((a, b)=>a+b, 0)+T.ws[c]/2, T.y+(r+.5)*T.h+(T.size||22)*.36, { size:T.size||22, ...o });
const cells = (s, T, list, o)=>list.forEach(([r, c, t])=>cell(s, T, r, c, t, o));

// ---- Venn diagrams: a box and two circles, with the overlap in the middle
const V = { ax:112, bx:198, y:220, r:72, h:Math.sqrt(72**2-43**2) };
const lens = `M155 ${V.y-V.h}A72 72 0 0 1 155 ${V.y+V.h}A72 72 0 0 1 155 ${V.y-V.h}Z`, union = `M155 ${V.y-V.h}A72 72 0 1 0 155 ${V.y+V.h}A72 72 0 1 0 155 ${V.y-V.h}Z`;
const venn = (s, a = "A", b = "B", all = "ℰ")=>{ s.rect("box", 18, 82, 274, 258, { fill:"a", fade:.04, stroke:"ink", width:2.5 }); if(all) s.text("all", all, 40, 110, { size:24 }); circles(s, a, b); };
const circles = (s, a, b)=>{ s.dot("ca", V.ax, V.y, V.r, { fill:"a", fade:.14, stroke:"a", width:3 }); s.dot("cb", V.bx, V.y, V.r, { fill:"b", fade:.14, stroke:"b", width:3 }); s.text("la", a, 82, 138, { size:24, c:"a", bold:true }); s.text("lb", b, 228, 138, { size:24, c:"b", bold:true }); };
const nums = (s, id, list, o = {})=>list.forEach(([t, x, y])=>s.text(id+t, String(t), x, y, { size:24, ...o }));
const shade = (s, id, d, c)=>{ const it = s.add(id, "path", { d }, { fill:c, fade:.42 }); it.el.style.fillRule = "evenodd"; s.svg.insertBefore(it.el, s.items.ca.el); };
const TV = { x:80, y:40, ws:[130, 110, 130, 110], h:46, n:4, size:23 };
const EX1 = s=>{ venn(s); nums(s, "n", [[2, 155, 208], [10, 155, 248], [1, 80, 208], [5, 80, 248], [4, 226, 192], [6, 240, 228], [8, 226, 264], [3, 60, 325], [7, 122, 325], [9, 188, 325], [11, 250, 325]]); };

LESSONS.push({ id:"gf-venn", title:"Venn diagrams", group:"GCSE Maths Foundation: Probability", tier:"Foundation", subjects:"gcse-maths-foundation", card:"A ∩ B", topics:["Venn diagrams"], practise:only("Venn diagrams"),
  blurb:"Fill in a Venn diagram, read the symbols, and find probabilities from it.",
  prior:[{ ...pick("Which list is all the factors of 12?", "1, 2, 3, 4, 6, 12", "2, 3, 4, 6", "1 and 12 divide into 12 as well.", "12, 24, 36", "Those are multiples of 12."), why:"Factors divide in exactly. 1 × 12, 2 × 6 and 3 × 4 all make 12." }, { ...pick("A bag has 10 counters and 3 are red. What's the probability of red?", "3/10", "3/7", "It's out of all 10 counters, not only the others.", "3 : 10", "A probability is a fraction, a decimal or a percentage, not a ratio."), why:"3 of the 10 counters are red, so it's 3/10." }],
  scenes:[
  scene({ title:"The symbols", fig:true, size:32 },
    ["The box holds everything, and each circle is one set. The overlap is the intersection, which means in both A and B.", `#A ∩ B: "in both"`, { say:"The box holds everything, and each circle is one set. The overlap is the intersection, which means in both Eh and B.", draw:s=>{ venn(s); s.at(.6, ()=>shade(s, "lens", lens, "c")); } }],
    ["The other way up, the symbol is the union. It means in A or B or both, so it's everything inside the circles.", `#A ∪ B: "in "A" or "B`, { say:"The other way up, the symbol is the union. It means in Eh or B or both, so it's everything inside the circles.", draw:s=>{ s.hide("lens"); s.at(.4, ()=>shade(s, "uni", union, "c")); } }],
    ["A dash means not. So A dash is everything outside circle A.", `#A′: "not in "A`, { say:"A dash means not. So Eh dash is everything outside circle Eh.", draw:s=>{ s.hide("uni"); s.at(.4, ()=>shade(s, "notA", `M18 82H292V340H18ZM${V.ax-72} ${V.y}A72 72 0 1 0 ${V.ax+72} ${V.y}A72 72 0 1 0 ${V.ax-72} ${V.y}Z`, "c")); } }]),
  scene({ title:"Example 1: fill it in", fig:true, size:30 },
    ["Put the whole numbers from 1 to 11 in a Venn diagram. A is the factors of 10.", "#A = 1, 2, 5, 10", { say:"Put the whole numbers from one to eleven in a Venn diagram. Eh is the factors of ten.", draw:s=>venn(s) }],
    ["B is the even numbers. Start by looking for numbers in both lists.", "#B = 2, 4, 6, 8, 10", type("How many numbers are in both lists?", 2, "Look for numbers that are in A and also in B.", { slips:[[9, "That's the two lists added together. Look for numbers that are in both."]] })],
    ["2 and 10 are in both, so they go in the middle. Write each number only once.", "A ∩ B = 2, 10", s=>s.at(.3, ()=>nums(s, "n", [[2, 155, 208], [10, 155, 248]], { bold:true }))],
    ["The rest of each list goes in its own circle.", "", { draw:s=>s.at(.4, ()=>nums(s, "n", [[1, 80, 208], [5, 80, 248], [4, 226, 192], [6, 240, 228], [8, 226, 264]])), ask:pick("Where do 3, 7, 9 and 11 go?", "Inside the box, outside both circles", "Nowhere. Leave them out", "Every number from 1 to 11 has to go somewhere.", "In circle A, because they're odd", "A is the factors of 10, and none of these divide into 10.") }],
    ["They're in neither list, so they go outside the circles. Count up to check you have all 11.", "!2 + 2 + 3 + 4 = 11", s=>s.at(.3, ()=>nums(s, "n", [[3, 60, 325], [7, 122, 325], [9, 188, 325], [11, 250, 325]], { c:"d", bold:true }))]),
  scene({ title:"Example 2: probability", fig:true, size:32 },
    ["One of the 11 numbers is picked at random. What's the chance it's in A or B?", "#P(A ∪ B)", { say:"One of the eleven numbers is picked at random. What's the chance it's in Eh or B?", draw:s=>{ EX1(s); s.at(.6, ()=>shade(s, "uni", union, "c")); }, ask:type("How many numbers are inside the circles?", 7, "Count each number once, including the two in the middle.", { slips:[[9, "You've counted 2 and 10 twice."], [2, "That's the overlap, which is A and B. We want A or B."], [5, "Count the two in the middle as well."]] }) }],
    ["Seven numbers are inside the circles, out of 11 altogether.", "!P(A ∪ B) = @f{7}{11}"],
    ["Now find the chance that it's not in B. Look at everything outside circle B.", "#P(B′)", { draw:s=>{ s.hide("uni"); s.at(.4, ()=>shade(s, "notB", `M18 82H292V340H18ZM${V.bx-72} ${V.y}A72 72 0 1 0 ${V.bx+72} ${V.y}A72 72 0 1 0 ${V.bx-72} ${V.y}Z`, "c")); }, ask:type("How many numbers are not in B?", 6, "Count everything outside circle B.", { slips:[[5, "That's how many are in B. The dash means not."], [4, "1 and 5 aren't in B either."]] }) }],
    ["1, 5, 3, 7, 9 and 11 aren't in B. That's 6 out of 11.", "!P(B′) = @f{6}{11}"]),
  scene({ title:"Example 3: counting people", fig:true, size:32 },
    ["In a club of 40 people, 22 play chess, 15 play cards and 9 play both. Start with the 9 in the middle.", `#"chess 22, cards 15, both 9"`, { draw:s=>{ venn(s, "Chess", "Cards", ""); s.at(.8, ()=>s.text("m", "9", 155, 229, { size:28, bold:true })); }, ask:type("How many play chess but not cards?", 13, "All 22 chess players are in the chess circle, including the 9.", { slips:[[22, "22 is the whole chess circle. Take off the 9 in the middle."], [31, "The 9 are already part of the 22, so take them off."]] }) }],
    ["The 9 are already part of the 22, so take them off. Do the same for cards.", "22 − 9 = 13 | 15 − 9 = 6", s=>{ s.at(.4, ()=>s.text("l", "13", 82, 229, { size:28, bold:true })); s.at(.8, ()=>s.text("r", "6", 228, 229, { size:28, bold:true })); }],
    ["That's 28 people in the circles. The other 12 play neither, so they go outside.", "13 + 9 + 6 = 28", s=>s.at(.6, ()=>{ s.text("n", "12", 155, 327, { size:28, bold:true, c:"c" }); s.math("ans", "40 − 28 = 12", 465, 222, { size:32, c:"c", bold:true, fit:300 }); })]),
  scene({ title:"Another way: a two-way table", top:276, size:28 },
    ["You can put the same club in a two-way table. Every row and column adds up to its total.", "", s=>{ const T = TV; grid(s, T, ["", "Cards", "Not cards", "Total"], ["Chess", "Not chess", "Total"]); s.at(.4, ()=>cells(s, T, [[1, 1, 9], [1, 3, 22], [3, 1, 15], [3, 3, 40]])); s.at(.8, ()=>cells(s, T, [[1, 2, 13], [2, 1, 6], [2, 3, 18], [3, 2, 25]])); }],
    ["The last gap is the 12 who play neither. Choose a table when you're given lots of totals.", "!18 − 6 = 12", s=>s.at(.2, ()=>cell(s, TV, 2, 2, 12, { c:"c", bold:true }))]),
  scene({ title:"What examiners see", fig:true, size:30 },
    ["Here's a mistake examiners often see. The numbers are 1 to 8, A is odd, and B is the factors of 6.", `#A: "odd",  B: "factors of 6"`, { say:"Here's a mistake examiners often see. The numbers are one to eight, Eh is the odd numbers, and B is the factors of six.", draw:s=>{ venn(s); nums(s, "n", [[1, 155, 208], [3, 155, 248], [5, 80, 208], [7, 80, 248], [2, 230, 208], [6, 230, 248]]); }, ask:pick("What's wrong with this diagram?", "4 and 8 are missing", "1 shouldn't be in the middle", "1 is odd, and it's a factor of 6, so it's in both.", "7 should be in the middle", "7 isn't a factor of 6.") }],
    ["4 and 8 are in neither set, so they go outside the circles. They're easy to forget.", "!4, 8", s=>s.at(.3, ()=>nums(s, "n", [[4, 105, 325], [8, 205, 325]], { c:"c", bold:true }))],
    ["They also see A dash answered with the numbers in A. The dash means not, so it's these four.", "!A′ = 2, 4, 6, 8", { say:"They also see Eh dash answered with the numbers in Eh. The dash means not, so it's these four.", draw:s=>s.at(.6, ()=>shade(s, "notA", `M18 82H292V340H18ZM${V.ax-72} ${V.y}A72 72 0 1 0 ${V.ax+72} ${V.y}A72 72 0 1 0 ${V.ax-72} ${V.y}Z`, "c")) }]),
  scene({ title:"Now you try", fig:true, size:30 },
    ["Your turn. In a class of 28, 14 like tea, 16 like coffee and 7 like both. How many like neither?", `#"tea 14, coffee 16, both 7"`, { draw:s=>venn(s, "Tea", "Coffee", ""), ask:type("How many like neither?", 5, "Put 7 in the middle. Then work out tea only and coffee only.", { slips:[[23, "That's how many are inside the circles. Take it from 28."], [2, "14 + 16 counts the 7 in the middle twice."]] }) }],
    ["Tea only is 7, and coffee only is 9. With the 7 in the middle, that's 23, so 5 like neither.", "!28 − 23 = 5", s=>{ s.at(.1, ()=>s.text("l", "7", 82, 229, { size:28, bold:true })); s.at(.3, ()=>s.text("r", "9", 228, 229, { size:28, bold:true })); s.at(.5, ()=>s.text("m", "7", 155, 229, { size:28, bold:true })); s.at(.8, ()=>s.text("n", "5", 155, 327, { size:28, bold:true, c:"c" })); }],
    ["Last one. One student is picked at random. What's the chance they like tea but not coffee?", `#P("tea only")`, pick("Choose the probability.", "7/28", "14/28", "14 is everyone who likes tea. Some of them like coffee too.", "7/14", "They're picked from the whole class, so it's out of 28.")],
    ["7 students like only tea, out of 28. That's the same as a quarter.", "!@f{7}{28} = @f{1}{4}"])] });


// ---- averages
const SCORES = [9, 4, 12, 4, 7, 6], ORDER = [4, 0, 5, 1, 3, 2], tx = k=>95+k*90;
const PETS = { x:18, y:82, ws:[82, 88, 104], h:40, n:7, size:21 }, TIMES = { x:18, y:92, ws:[96, 78, 48, 62], h:46, n:5, size:19 };
stats({ id:"gf-averages", title:"Averages and range", card:`"mean, median, mode"`, topics:["Averages and range"], practise:both("Averages and range"),
  blurb:"Find the mean, median, mode and range of a list, find the mean and mode from a table, and compare two groups.",
  prior:[{ ...type("What is 36 ÷ 8?", 4.5, "4 × 8 = 32, and there's 4 left over.", { slips:[[4.4, "The 4 left over is half of 8, so it's 4 and a half."]] }), why:"4 × 8 = 32, with 4 left over. 4 is half of 8, so it's 4.5." }, { ...type("What number is halfway between 10 and 20?", 15, "Add them and halve."), why:"10 + 20 = 30, and half of 30 is 15." }],
  scenes:[
  scene({ title:"Example 1: a list", top:186, size:32 },
    ["Here are six quiz scores. The mode is the score that comes up most, so it's 4.", `"mode" = 4`, s=>{ SCORES.forEach((v, i)=>{ s.rect("q"+i, tx(i)-32, 50, 64, 64, { fill:"a", fade:.15, stroke:"a", width:2.5, rx:8 }); s.text("v"+i, String(v), tx(i), 94, { size:32, bold:true }); }); s.at(.7, ()=>{ s.colour("q1", "b"); s.colour("q3", "b"); s.pulse("v1", "v3"); }); }],
    ["For the median, put them in order first. Then look for the middle.", "", { draw:s=>s.at(.2, ()=>{ SCORES.forEach((v, i)=>{ s.to("q"+i, { x:tx(ORDER[i])-32 }, 900); s.to("v"+i, { x:tx(ORDER[i]) }, 900); s.colour("q"+i, i>3 ? "c" : "a"); }); }), ask:type("6 and 7 are both in the middle. What's the median?", 6.5, "It's halfway between 6 and 7.", { slips:[[13, "That's 6 + 7. Now halve it."], [8, "Use the ordered list, where the middle two are 6 and 7."]] }) }],
    ["With two in the middle, go halfway between them.", `"median" = 6.5`],
    ["The range is the biggest take away the smallest. It tells you how spread out they are.", `"range" = 12 − 4 = 8`],
    ["For the mean, add them all up. Then share the total between the 6 scores.", `!"mean" = 42 ÷ 6 = 7`]),
  scene({ title:"Example 2: a frequency table", fig:true, size:32 },
    ["This table shows how many pets 20 people have. 5 people have no pets, 8 people have one, and so on.", `#"mode and mean"`, { draw:s=>{ grid(s, PETS, ["Pets", "People", ""]); [[0, 5], [1, 8], [2, 4], [3, 2], [4, 1]].forEach(([p, f], i)=>cells(s, PETS, [[i+1, 0, p], [i+1, 1, f]])); cells(s, PETS, [[6, 0, "Total"], [6, 1, 20]], { bold:true }); }, ask:pick("What's the mode?", "1 pet", "8 pets", "8 is how many people. The mode is the number of pets they have.", "2 pets", "That's the middle row. The mode is the row with the most people.") }],
    ["1 pet is the most common, so the mode is 1. The 8 only tells you how many people.", `"mode" = 1`],
    ["For the mean, we need all the pets. Multiply across each row, then add those up.", "", { draw:s=>{ s.at(.3, ()=>cell(s, PETS, 0, 2, "All pets", { bold:true })); s.at(.5, ()=>[0, 8, 8, 6, 4].forEach((v, i)=>cell(s, PETS, i+1, 2, v, { c:"b" }))); }, ask:type("How many pets are there altogether?", 26, "Add the last column: 0, 8, 8, 6 and 4.", { slips:[[10, "That's 0 + 1 + 2 + 3 + 4. Use the last column, so everyone's pets are counted."], [20, "That's how many people there are."]] }) }],
    ["26 pets, shared between 20 people. Divide by the people, not by the number of rows.", "!26 ÷ 20 = 1.3", s=>cell(s, PETS, 6, 2, 26, { c:"b", bold:true })]),
  scene({ title:"Example 3: grouped data", fig:true, size:30 },
    ["These times are in groups. We don't know the exact times, so we can only estimate the mean.", `#"estimate the mean"`, s=>{ grid(s, TIMES, ["Minutes", "People", "", ""]); [["0 to 10", 6], ["10 to 20", 9], ["20 to 30", 5]].forEach(([g, f], i)=>cells(s, TIMES, [[i+1, 0, g], [i+1, 1, f]])); cells(s, TIMES, [[4, 0, "Total"], [4, 1, 20]], { bold:true }); }],
    ["Use the middle of each group, and pretend everyone in it took that long.", `"middles: 5, 15, 25"`, s=>s.at(.3, ()=>{ cell(s, TIMES, 0, 2, "Mid", { bold:true }); [5, 15, 25].forEach((v, i)=>cell(s, TIMES, i+1, 2, v, { c:"b" })); })],
    ["Multiply each middle by its number of people, and add. That's about 290 minutes in total.", "30 + 135 + 125 = 290", { draw:s=>s.at(.2, ()=>{ cell(s, TIMES, 0, 3, "×", { bold:true }); [30, 135, 125].forEach((v, i)=>cell(s, TIMES, i+1, 3, v, { c:"c" })); cell(s, TIMES, 4, 3, 290, { c:"c", bold:true }); }), ask:type("What do we divide 290 by?", 20, "How many people share those 290 minutes?", { slips:[[3, "3 is the number of groups. We're sharing between people."], [45, "That's the middles added up. We're sharing between people."]] }) }],
    ["20 people, so divide by 20. 14.5 is between 0 and 30, so it's sensible.", `!290 ÷ 20 = 14.5`]),
  scene("Another way: guess and adjust",
    ["If the numbers are close together, there's a quick way to find the mean without adding big numbers.", "#48,  52,  51,  47,  57"],
    ["Guess that it's 50. Then write down how far each number is above or below 50.", "−2,  +2,  +1,  −3,  +7", type("What do those five differences add up to?", 5, "−2 and +2 cancel out. What's left?", { slips:[[15, "Two of them are below 50, so they're negative."]] })],
    ["They add up to 5. Shared between 5 numbers, that's 1 each, so our guess was 1 too low.", "!50 + 1 = 51"]),
  scene({ title:"What examiners see", size:32 },
    ["Examiners often see the middle number picked from a list that isn't in order.", "#8,  3,  15,  5,  10", s=>s.at(.7, ()=>s.text("no", "The median isn't 15", 320, 110, { size:24, c:"bad" }))],
    ["Write the list in order first, and count that you haven't missed one. The median is 8.", "!3,  5,  8,  10,  15", s=>s.hide("no")],
    ["Another one is comparing two groups. The median score for class A is 62, and for class B it's 55.", `#"class A: 62" | "class B: 55"`, { say:"Another one is comparing two groups. The median score for class Eh is sixty two, and for class B it's fifty five.", ask:pick("Which sentence compares them?", "Class A did better on average, as their median is higher", "Class A is 62 and class B is 55", "That only repeats the numbers. Say whose is higher.", "The difference is 7", "Say which class is higher, and what that means.") }],
    ["Say whose is higher, and what it means. For the range, smaller means more consistent.", `!"who, and what it means"`]),
  scene("Now you try",
    ["Your turn. Find the mean of these five numbers.", "#3,  8,  5,  10,  4", type("The mean is", 6, "Add them all up, then divide by 5.", { slips:[[5, "That's the median. For the mean, add them up and divide by 5."], [7, "That's the range. For the mean, add them up and divide by 5."], [30, "That's the total. Now divide by 5."]] })],
    ["They add up to 30, and 30 shared by 5 is 6.", "!30 ÷ 5 = 6"],
    ["Last one. Four numbers have a mean of 9. Three of them are 7, 8 and 10. What's the fourth?", "#7,  8,  10,  ?", type("The fourth number is", 11, "First find what all four must add up to.", { slips:[[36, "That's the total of all four. Take away the three you know."], [25, "That's the total of the three you know."]] })],
    ["All four must add up to 36. The three we know make 25, so the last one is 11.", "4 × 9 = 36 | 36 − 25 = 11"])] });

// ---- charts
const PIE = [155, 215, 105], at = (deg, r = PIE[2])=>[PIE[0]+r*Math.sin(deg*Math.PI/180), PIE[1]-r*Math.cos(deg*Math.PI/180)];
const sector = (s, id, a, b, c)=>{ const [x1, y1] = at(a), [x2, y2] = at(b); s.add(id, "path", { d:`M${PIE[0]} ${PIE[1]}L${x1} ${y1}A${PIE[2]} ${PIE[2]} 0 ${b-a>180 ? 1 : 0} 1 ${x2} ${y2}Z` }, { fill:c, fade:.3, stroke:"ink", width:2.5 }); };
const inPie = (s, id, t, a, r, size = 21)=>{ const [x, y] = at(a, r); s.text(id, t, x, y+7, { size }); };
const LEAF = { x:56, y:120, h:50 }, leaf = (s, r, stem, list)=>{ const y = LEAF.y+r*LEAF.h; s.text("st"+r, stem, LEAF.x, y, { size:30, bold:true }); s.at(.6, ()=>list.forEach((v, i)=>s.text(`lf${r}_${i}`, String(v), LEAF.x+60+i*44, y, { size:30 }))); };
// graph paper with numbers on the axes; o.names = [along, up]
const paper = (s, id, box, xs, ys, dx, dy, names)=>{ const g = graph(s, id, box, xs, ys), [l, t, w, h] = box;
  for(let x = xs[0]+dx; x<=xs[1]+1e-9; x += dx) s.line(`${id}gx${x}`, g.X(x), t, g.X(x), t+h, { stroke:"line", width:1.2, ms:200 }); for(let y = ys[0]+dy; y<=ys[1]+1e-9; y += dy) s.line(`${id}gy${y}`, l, g.Y(y), l+w, g.Y(y), { stroke:"line", width:1.2, ms:200 });
  for(let x = xs[0]; x<=xs[1]+1e-9; x += dx) s.text(`${id}tx${x}`, String(x), g.X(x), t+h+20, { size:16, c:"sub", enter:false }); for(let y = ys[0]+dy; y<=ys[1]+1e-9; y += dy) s.text(`${id}ty${y}`, String(y), l-7, g.Y(y)+6, { size:16, c:"sub", align:"right", enter:false });
  s.text(id+"nx", names[0], l+w/2, t+h+42, { size:18 }); s.text(id+"ny", names[1], l-28, t-10, { size:18, align:"left" }); return g; };
const cross = (s, g, id, x, y, c = "a")=>{ const a = g.X(x), b = g.Y(y); s.path(id, `M${a-5} ${b-5}L${a+5} ${b+5}M${a-5} ${b+5}L${a+5} ${b-5}`, { stroke:c, width:3, ms:300 }); };
const BY = i=>300-i*40, COLOURS = [["Red", 4, 2], ["Blue", 10, 4], ["Green", 8, 3]];

stats({ id:"gf-charts", title:"Charts and diagrams", subjects:"gcse-maths-foundation", card:"360° ÷ 40 = 9°", topics:["Charts and diagrams"], practise:only("Charts and diagrams"),
  blurb:"Draw pie charts, stem and leaf diagrams and frequency polygons, and get the scale right on a bar chart. Pictograms, dual bar charts and time series graphs have a lesson of their own.",
  prior:[{ ...type("What is 360 ÷ 40?", 9, "36 ÷ 4 gives the same answer."), why:"360 ÷ 40 is the same as 36 ÷ 4, which is 9." }, { ...type("An axis goes 0, 10, 20, with 5 small squares between each number. What's one small square worth?", 2, "Share 10 between 5 squares."), why:"5 squares are worth 10, so each one is worth 10 ÷ 5 = 2." }],
  scenes:[
  scene({ title:"Example 1: a pie chart", fig:true, size:32 },
    ["40 people chose a favourite breakfast. Let's show it in a pie chart.", `#"cereal 18, toast 12, fruit 10"`, s=>s.dot("pie", ...PIE, { fill:"a", fade:.06, stroke:"ink", width:2.5 })],
    ["A full turn is 360°. Share it between 40 people, and each person gets 9°.", "360 ÷ 40 = 9", { draw:s=>{ s.at(.3, ()=>s.line("st", PIE[0], PIE[1], ...at(0), { width:2.5 })); s.at(.8, ()=>{ s.line("one", PIE[0], PIE[1], ...at(9), { stroke:"b", width:2.5 }); s.text("o9", "9°", 176, 98, { size:20, c:"b" }); }); }, ask:type("18 people chose cereal. What's the angle?", 162, "18 people, with 9° each.", { unit:"°", slips:[[18, "18 is the number of people. Each of them gets 9°."], [27, "Multiply by 9, don't add it."]] }) }],
    ["So cereal is 18 lots of 9, which is 162°. Measure it with a protractor from the start line.", "18 × 9 = 162", s=>{ s.hide("one", "o9"); s.at(.4, ()=>{ sector(s, "p1", 0, 162, "a"); inPie(s, "a1", "Cereal", 81, 58); }); }],
    ["Toast is 108° and fruit is 90°. Check they add up to 360, and write a name on every sector.", "!162 + 108 + 90 = 360", s=>{ s.at(.1, ()=>{ sector(s, "p2", 162, 270, "b"); inPie(s, "a2", "Toast", 216, 62); }); s.at(.35, ()=>{ sector(s, "p3", 270, 360, "c"); inPie(s, "a3", "Fruit", 315, 60); }); }]),
  scene({ title:"Example 2: stem and leaf", fig:true, size:32 },
    ["Here are the ages of 7 people. Show them in a stem and leaf diagram.", `#"34, 27, 41, 38, 29, 31, 46"`],
    ["The tens go down the stem. The units are the leaves, with the smallest first.", "", s=>{ s.line("bar", 84, 88, 84, 236, { width:2.5 }); leaf(s, 0, "2", [7, 9]); leaf(s, 1, "3", [1, 4, 8]); leaf(s, 2, "4", [1, 6]); }],
    ["It needs a key, so people know that 2 and 7 together mean 27.", "", { draw:s=>s.at(.2, ()=>{ s.rect("kb", 40, 274, 226, 54, { fill:"b", fade:.12, stroke:"b", width:2 }); s.text("key", "Key: 2 | 7 means 27", 153, 308, { size:20 }); }), ask:type("What's the median age?", 34, "There are 7 ages, so count to the 4th one.", { slips:[[4, "4 is only the leaf. Put it with its stem."], [38, "That's 4th in the list we started with. Use the diagram, where the ages are in order."]] }) }],
    ["The 4th age is the middle one. It's leaf 4 on stem 3, so it's 34, not 4.", `!"median" = 34`, s=>s.at(.3, ()=>{ s.dot("ring", LEAF.x+104, LEAF.y+LEAF.h-10, 19, { fill:"c", fade:.15, stroke:"c", width:3 }); })]),
  scene({ title:"Example 3: a frequency polygon", fig:true, size:28 },
    ["These groups are times in minutes. Let's draw a frequency polygon.", `#"0 to 10: 4,   10 to 20: 9"`, { draw:s=>paper(s, "g", [52, 92, 232, 224], [0, 40], [0, 14], 10, 2, ["Minutes", "People"]) }],
    ["The next two groups have 12 and 5 people. Each group gets one point.", `#"20 to 30: 12,   30 to 40: 5"`, pick("How far along do we plot the 10 to 20 group?", "At 15, the middle", "At 20, the end", "That's a common mistake. Use the middle of the group.", "At 10, the start", "Use the middle of the group, so it's fair to everyone in it.")],
    ["Plot each one at the middle of its group. Join them with straight lines, and don't join the last to the first.", `!"middles: 5, 15, 25, 35"`, s=>{ const g = { X:x=>52+x/40*232, Y:y=>92+(14-y)/14*224 }, P = [[5, 4], [15, 9], [25, 12], [35, 5]]; s.at(.1, ()=>P.forEach(([x, y], i)=>cross(s, g, "x"+i, x, y))); s.at(.5, ()=>s.path("poly", "M"+P.map(([x, y])=>`${g.X(x)} ${g.Y(y)}`).join("L"), { stroke:"b", width:3 })); }]),
  scene("Another way: use fractions",
    ["Without a calculator, fractions can be quicker. 10 of the 40 people chose fruit, which is a quarter.", "@f{1}{4} \"of\" 360 = 90"],
    ["12 of the 40 chose toast, which is three tenths.", "@f{12}{40} = @f{3}{10}", type("What is 3/10 of 360?", 108, "Find one tenth first, then times by 3.", { unit:"°", slips:[[36, "That's one tenth. We need three of them."]] })],
    ["A tenth is 36, so toast is 108°. Use this way when the fractions are easy.", "!3 × 36 = 108"]),
  scene({ title:"What examiners see", fig:true, size:30 },
    ["Examiners see lots of careful bars lose marks because of the scale. Look up the side here.", `#"What's wrong?"`, { draw:s=>{ [0, 1, 2, 3, 4, 5].forEach(i=>s.line("gl"+i, 60, BY(i), 285, BY(i), { stroke:i ? "line" : "sub", width:i ? 1.2 : 2.5, ms:200 })); s.line("ax", 60, 300, 60, 88, { stroke:"sub", width:2.5, ms:200 }); [0, 2, 4, 8, 10].forEach((v, i)=>s.text("n"+i, String(v), 50, BY(i)+7, { size:20, align:"right" })); COLOURS.forEach(([n, , i], k)=>{ s.rect("b"+k, 78+k*70, BY(i), 46, i*40, { fill:"a", fade:.4, stroke:"a", width:2.5 }); s.text("bn"+k, n, 101+k*70, 324, { size:19 }); }); }, ask:pick("What's wrong with the scale?", "It goes up by 2, 2, then 4", "It should start at 1", "Starting at 0 is right.", "It should show every number", "You don't need every number, only equal steps.") }],
    ["It jumps from 4 to 8. Every square has to be worth the same amount.", `!"2, 4, 6, 8, 10"`, s=>s.at(.4, ()=>{ s.retext("n3", "6"); s.retext("n4", "8"); s.text("n5", "10", 50, BY(5)+7, { size:20, align:"right" }); COLOURS.forEach(([, v], k)=>s.to("b"+k, { y:300-v*20, h:v*20 })); })],
    ["Start at 0, put the numbers on the lines, and label the axis. That label is the mark most people lose.", `!"label the axis"`, s=>s.at(.6, ()=>s.text("lab", "Number of people", 30, 80, { size:20, c:"c", bold:true, align:"left" }))],
    ["In pie charts, they see the number of people drawn as the angle. 12 people out of 40 isn't 12°.", `12 "people" → 108°`]),
  scene("Now you try",
    ["Your turn. 60 people are shown in a pie chart, and 14 of them chose tennis. What's the angle?", `#14 "out of" 60`, type("The angle for tennis is", 84, "How many degrees does each person get?", { unit:"°", slips:[[14, "14 is the number of people. How many degrees does each one get?"], [6, "That's for one person. There are 14."]] })],
    ["Each person gets 6°, and 14 lots of 6 is 84.", "360 ÷ 60 = 6 | 14 × 6 = 84"],
    ["Last one. A pie chart shows 72 students. The sector for blue is 100°. How many chose blue?", `#100° "of" 360°`, type("How many students chose blue?", 20, "Find the degrees for one student first. Then work backwards.", { slips:[[100, "100 is the angle. Turn it into students."], [500, "Each student gets 5°, so divide by 5."], [5, "That's the degrees for one student."]] })],
    ["Each student gets 5°. How many fives are in 100? 20 students.", "360 ÷ 72 = 5 | 100 ÷ 5 = 20"])] });

// ---- scatter graphs
const GB = [54, 92, 230, 222], TAXI = [[2, 6], [3, 7], [4, 10], [5, 11], [6, 13], [8, 17], [9, 18], [10, 20]], taxi = s=>{ const g = s.g1 = paper(s, "g", GB, [0, 12], [0, 25], 2, 5, ["Distance (km)", "Cost (£)"]); TAXI.forEach(([x, y], i)=>cross(s, g, "x"+i, x, y)); };
const CAFE = [[4, 52], [6, 50], [10, 41], [12, 40], [16, 30], [18, 28], [22, 20], [25, 14]], PLANT = [[1, 12], [2, 12.5], [4, 17], [5, 17], [7, 21], [8, 21.5], [10, 25]];
const straight = (s, g, id, [x1, y1], [x2, y2], o)=>s.line(id, g.X(x1), g.Y(y1), g.X(x2), g.Y(y2), { stroke:"b", width:3, ...o });
stats({ id:"gf-scatter", title:"Scatter graphs", card:`"correlation"`, topics:["Scatter graphs"], practise:both("Scatter graphs"),
  blurb:"Describe correlation, draw a line of best fit, and use it to make an estimate.",
  prior:[{ ...pick("To plot (3, 8), what do you do?", "Go 3 along and 8 up", "Go 8 along and 3 up", "The first number is how far along."), why:"The first number is how far along, and the second is how far up." }, { ...type("An axis goes 0, 20, 40, with 4 small squares between each number. What's one small square worth?", 5, "Share 20 between 4 squares."), why:"4 squares are worth 20, so each one is worth 20 ÷ 4 = 5." }],
  scenes:[
  scene({ title:"What it shows", fig:true, size:30 },
    ["Each cross is one taxi ride. How far along shows the distance, and how far up shows the cost.", `#"8 taxi rides"`, taxi],
    ["Now look at all the crosses together. Longer rides cost more.", "", pick("What type of correlation is this?", "Positive", "Negative", "Negative goes down from left to right. These go up.", "Increasing", "That describes it, but the word for the type is positive.")],
    ["They go up from left to right, so it's positive. Going down would be negative.", `!"positive correlation"`]),
  scene({ title:"Example 1: line of best fit", fig:true, size:30 },
    ["What would a 7 km ride cost? Draw one straight line that follows the crosses.", `#"7 km costs?"`, { say:"What would a seven kilometre ride cost? Draw one straight line that follows the crosses.", draw:s=>{ taxi(s); s.at(.5, ()=>straight(s, s.g1, "fit", [1, 4.25], [11, 21.75])); } }],
    ["Use a ruler, with about the same number of crosses on each side. Then go up from 7 to the line, and across.", "", { draw:s=>{ const g = s.g1; s.at(.5, ()=>s.line("up", g.X(7), g.Y(0), g.X(7), g.Y(14.75), { stroke:"c", width:3 })); s.at(.8, ()=>s.line("ac", g.X(7), g.Y(14.75), g.X(0), g.Y(14.75), { stroke:"c", width:3 })); }, ask:type("What cost do you read off?", 15, "Follow the green line across to the cost axis.", { label:"£", within:1 }) }],
    ["It's about £15. Leave those lines on your graph, because they show your method.", `!"about" £15`]),
  scene({ title:"Example 2: an outlier", fig:true, size:28 },
    ["A café counts the hot drinks it sells. The warmer the day, the fewer it sells.", `"negative correlation"`, { draw:s=>{ const g = s.g1 = paper(s, "g", GB, [0, 30], [0, 60], 5, 10, ["Temperature (°C)", "Hot drinks"]); CAFE.forEach(([x, y], i)=>cross(s, g, "x"+i, x, y)); cross(s, g, "odd", 20, 50); } }],
    ["One of these crosses doesn't fit the pattern. It's called an outlier.", "", pick("Which cross is the outlier?", "(20, 50)", "(4, 52)", "It was cold and they sold a lot, which fits the pattern.", "(25, 14)", "It was warm and they sold few, which fits the pattern.")],
    ["At 20 degrees they sold 50 drinks, a long way from the other crosses.", `!"outlier: "(20, 50)`, s=>s.at(.2, ()=>{ const g = s.g1; s.dot("ring", g.X(20), g.Y(50), 15, { fill:"c", fade:.12, stroke:"c", width:3 }); })],
    ["Could we estimate for 40 degrees? Not safely. The data stops at 25, and the pattern might not carry on.", `~"no data past 25°C"`]),
  scene({ title:"Another way: the crosses each side", fig:true, size:30 },
    ["You can check an estimate without a line. For 7 km, look at the crosses on each side.", `#"6 km: £13, 8 km: £17"`, { say:"You can check an estimate without a line. For seven kilometres, look at the crosses on each side.", draw:s=>{ taxi(s); s.at(.6, ()=>{ s.colour("x4", "b"); s.colour("x5", "b"); s.dot("r1", s.g1.X(6), s.g1.Y(13), 12, { fill:"b", fade:.1, stroke:"b", width:2.5 }); s.dot("r2", s.g1.X(8), s.g1.Y(17), 12, { fill:"b", fade:.1, stroke:"b", width:2.5 }); }); }, ask:type("What's halfway between £13 and £17?", 15, "Add them and halve.", { label:"£", slips:[[30, "That's both added. Now halve it."]] }) }],
    ["That's £15 again, so the estimate looks right.", "13 + 17 = 30 | 30 ÷ 2 = 15"],
    ["Only use this as a check. If the question says to draw a line of best fit, the line gets marks.", `~"use it as a check"`]),
  scene({ title:"What examiners see", fig:true, size:28 },
    ["This is a plant's height each week. Examiners often see the line start at zero, like this.", `"starts at (0, 0)"`, s=>{ const g = s.g1 = paper(s, "g", GB, [0, 12], [0, 30], 2, 5, ["Weeks", "Height (cm)"]); PLANT.forEach(([x, y], i)=>cross(s, g, "x"+i, x, y)); s.at(.6, ()=>straight(s, g, "bad", [0, 0], [12, 30], { stroke:"bad", dash:"8 6" })); }],
    ["A line of best fit doesn't have to start at zero. It only has to follow the crosses.", `!"follow the crosses"`, s=>{ s.at(.3, ()=>s.hide("bad")); s.at(.5, ()=>straight(s, s.g1, "fit", [0.5, 10.75], [11, 26.5])); }],
    ["Reasons lose marks too. The data here stops at 10 weeks.", `#"30 weeks?"`, pick("Why can't we trust an estimate for 30 weeks?", "30 weeks is far outside the data", "It's only an estimate", "That's too vague. Say what's wrong with using this data.", "The plant might get ill", "Talk about the data on the graph.")],
    ["Point to the data. There's nothing near 30 weeks, so we can't tell if the pattern carries on.", `!"no data near 30 weeks"`]),
  scene({ title:"Now you try", fig:true, size:28 },
    ["Your turn. The higher you climb up a mountain, the colder it gets. What type of correlation is that?", `#"height, temperature"`, pick("Choose the type.", "Negative", "Positive", "One goes up while the other goes down.", "None", "They are linked. One goes up while the other goes down.")],
    ["One goes up and the other goes down, so it's negative.", `!"negative correlation"`],
    ["Last one. This shows how long it takes to pack some boxes. Estimate the time for 3 boxes.", `#"3 boxes"`, { draw:s=>{ const g = s.g1 = paper(s, "g", GB, [0, 7], [0, 40], 1, 5, ["Boxes", "Minutes"]); [[1, 13], [2, 15], [4, 25], [5, 27], [6, 33]].forEach(([x, y], i)=>cross(s, g, "x"+i, x, y)); s.at(.5, ()=>straight(s, g, "fit", [0.5, 10], [6.5, 34])); }, ask:type("How many minutes for 3 boxes?", 20, "Go up from 3 to the line, then across.", { within:1, slips:[[3, "That's the number of boxes. Go up to the line, then across to the minutes."]] }) }],
    ["Go up from 3 to the line, then across to the side. It's about 20 minutes.", `!"about 20 minutes"`, s=>{ const g = s.g1; s.at(.2, ()=>s.line("up", g.X(3), g.Y(0), g.X(3), g.Y(20), { stroke:"c", width:3 })); s.at(.5, ()=>s.line("ac", g.X(3), g.Y(20), g.X(0), g.Y(20), { stroke:"c", width:3 })); }])] });

// ---- sampling
const people = (s, n = 60, cols = 10, w = 26, y0 = 100)=>{ for(let i = 0; i<n; i++) s.dot("d"+i, 38+(i%cols)*w, y0+Math.floor(i/cols)*36, 8, { fill:"sub", fade:.45, enter:false }); };
const chosen = (s, list, c = "b")=>list.forEach(i=>{ s.colour("d"+i, c); s.items["d"+i].el.style.fillOpacity = 1; s.to("d"+i, { rad:11 }, 300); });
stats({ id:"gf-sampling", title:"Sampling", card:`"population → sample"`, topics:["Sampling"], practise:both("Sampling"),
  blurb:"Spot a biased sample, choose a fair one, and use it to estimate for everyone.",
  prior:[{ ...type("What is 300 ÷ 25?", 12, "There are four 25s in 100."), why:"There are 4 lots of 25 in 100, so there are 12 in 300." }, { ...pick("15 out of 50 people say yes. What fraction is that?", "3/10", "1/5", "Divide the top and bottom by the same number. Both divide by 5.", "15/35", "It's out of all 50 people, not only the ones who said no."), why:"15/50 is the same as 3/10. Divide the top and bottom by 5." }],
  scenes:[
  scene({ title:"The idea", fig:true, size:30 },
    ["The population is everyone you want to find out about. Asking all of them often takes too long.", `#"population: everyone"`, s=>people(s)],
    ["So you ask a smaller group, called a sample, and use it to estimate for everyone.", `"sample: some of them"`, s=>s.at(.2, ()=>chosen(s, [3, 11, 18, 26, 32, 45, 49, 57]))],
    ["In a random sample, everyone has the same chance of being picked. If not, it could be biased.", `!"random: same chance"`]),
  scene("Example 1: is it fair?",
    ["Jo wants to know how much sport people in her town do. She asks 15 people at a gym.", `#"15 people at a gym"`, pick("What's the main problem?", "People at a gym probably do more sport than most", "She should have asked her friends", "Her friends might be alike, so that's biased too.", "15 is too many to ask", "More people would be better, not fewer.")],
    ["People at a gym probably do more sport than most, so it's biased.", `"biased: not like the whole town"`],
    ["And 15 is a small sample for a whole town. A bigger one is more reliable.", `!"ask more people, at random"`]),
  scene({ title:"Example 2: a random sample", fig:true, size:29 },
    ["Choose 8 people at random from 60. First give everyone a number, from 1 to 60.", `"number them 1 to 60"`, s=>{ people(s); s.at(.7, ()=>{ s.text("n1", "1", 38, 82, { size:18, c:"sub" }); s.text("n60", "60", 272, 312, { size:18, c:"sub" }); }); }],
    ["Then get random numbers from a calculator or a computer.", `"random numbers: 12, 4, 33"`, { draw:s=>s.at(.5, ()=>chosen(s, [11, 3, 32])), ask:pick("The next random number is 12 again. What do you do?", "Ignore it and get another", "Ask person 12 twice", "You need 8 different people.", "Start all over again", "You can keep the ones you have.") }],
    ["Ignore repeats, and carry on until you have 8 different people.", `!"8 different people"`, s=>s.at(.3, ()=>chosen(s, [18, 26, 45, 49, 57]))]),
  scene("Example 3: estimate for everyone",
    ["A school has 1000 students. In a random sample of 40, 14 of them cycle. Estimate how many cycle in all.", `#14 "out of" 40,  1000 "in all"`, type("How many times bigger is the school than the sample?", 25, "How many 40s make 1000?", { slips:[[960, "How many times bigger, not how many more."]] })],
    ["The school is 25 times the size of the sample.", "1000 ÷ 40 = 25"],
    ["So multiply the 14 cyclists by 25 as well. It's an estimate, because another sample could be different.", "!14 × 25 = 350"]),
  scene("Another way: every 12th person",
    ["A systematic sample is quicker when you have a list. Here, we want 25 people from a list of 300.", `#300 "people, choose" 25`],
    ["Divide to see how far apart to pick them. That's every 12th person.", "300 ÷ 25 = 12", type("We start at person 7, chosen at random. Who's next?", 19, "Count on 12 from 7.", { slips:[[12, "Count on 12 from where you started, which was 7."], [14, "Count on 12, not 7."]] })],
    ["Count on 12 each time. This is easier than random numbers when the list is long.", "!7,  19,  31,  43"]),
  scene({ title:"Mistakes to avoid", size:32 },
    ["If you're asked why a sample isn't good, don't only say \"it's just an estimate\". That's too vague.", `"just an estimate: too vague"`],
    ["Say what's wrong with this sample. For Jo, it's that people at a gym probably do more sport.", `!"who was asked, and why it matters"`],
    ["Another mistake is forgetting that groups can be different sizes. 40% cycle in Ayton, and 30% in Beeby.", `#40% "in Ayton" | 30% "in Beeby"`, { say:"Another mistake is forgetting that groups can be different sizes. Forty percent cycle in Ayton, and thirty percent in Beeby.", ask:pick("Do more people cycle in Ayton?", "We can't tell without the size of each town", "Yes, because 40% is bigger", "It's a bigger share, but of how many people?", "No, 30% is more", "30% is a smaller share, but we don't know how many people that is.") }],
    ["Say Ayton has 1000 people and Beeby has 2000. Then more people cycle in Beeby.", `!400 "in Ayton" | 600 "in Beeby"`]),
  scene("Now you try",
    ["Your turn. We want a systematic sample of 30 people from a list of 240. How far apart do we pick them?", `#240 "people, choose" 30`, type("Pick every ... person. What's the number?", 8, "Share 240 into 30 equal jumps.", { slips:[[210, "Divide, don't take away."], [30, "That's how many people we want."]] })],
    ["240 shared by 30 is 8. So pick every 8th person.", "!240 ÷ 30 = 8"],
    ["Last one. A shop has 900 customers. In a random sample of 60, 8 want longer opening hours. Estimate for all of them.", `#8 "out of" 60,  900 "in all"`, type("About how many of the 900?", 120, "How many times bigger is 900 than 60?", { slips:[[15, "That's how many times bigger. Now multiply the 8 by it."], [8, "That's only in the sample. Scale it up."]] })],
    ["900 is 15 times 60. So multiply 8 by 15, and that's about 120 customers.", "900 ÷ 60 = 15 | 8 × 15 = 120"])] });

// ---- two-way tables
const TT = { x:60, y:26, ws:[130, 95, 95, 95, 105], h:44, n:4, size:23 }, T2 = { x:18, y:100, ws:[90, 56, 72, 60], h:50, n:4, size:18 };
const travel = (s, full)=>{ grid(s, TT, ["", "Walk", "Bus", "Car", "Total"], ["Year 10", "Year 11", "Total"]); cells(s, TT, [[1, 1, 18], [1, 2, 20], [1, 4, 50], [2, 3, 9], [3, 1, 33], [3, 4, 90]]); if(full) cells(s, TT, [[1, 3, 12], [2, 1, 15], [2, 2, 16], [2, 4, 40], [3, 2, 36], [3, 3, 21]]); };
const mark = (s, T, id, r, c, k = 1, m = 1, col = "c")=>s.rect(id, T.x+T.ws.slice(0, c).reduce((a, b)=>a+b, 0)+3, T.y+r*T.h+3, T.ws.slice(c, c+k).reduce((a, b)=>a+b, 0)-6, T.h*m-6, { fill:col, fade:.12, stroke:col, width:3 });
stats({ id:"gf-two-way", title:"Two-way tables", subjects:"gcse-maths-foundation", card:`"across and down"`, topics:["Two-way tables"], practise:only("Two-way tables"),
  blurb:"Fill in a two-way table, make your own from a story, and find probabilities from it.",
  prior:[{ ...type("What is 90 − 50 − 15?", 25, "Take off 50 first, then 15."), why:"90 − 50 = 40, and 40 − 15 = 25." }, { ...pick("7 of the 20 counters in a bag are red. What's the probability of red?", "7/20", "7/13", "It's out of all 20, not only the others.", "7 : 20", "A probability is a fraction, a decimal or a percentage, not a ratio."), why:"7 out of 20 are red, so it's 7/20." }],
  scenes:[
  scene({ title:"Example 1: fill in the gaps", top:262, size:28 },
    ["This table shows how 90 students get to school. Every row and column adds up to its total.", "", s=>travel(s)],
    ["Look for a row or column with only one gap. The Year 10 row has one.", "", { draw:s=>s.at(.6, ()=>mark(s, TT, "hi", 1, 1, 4)), ask:type("How many Year 10 students come by car?", 12, "The row adds up to 50, and you know 18 and 20.", { slips:[[38, "That's walk and bus together. Take it from 50."], [32, "Take off the 20 as well."], [30, "Take off the 18 as well."]] }) }],
    ["Take 18 and 20 from 50, and 12 is left for the car.", "50 − 18 − 20 = 12", s=>s.at(.4, ()=>cell(s, TT, 1, 3, 12, { c:"c", bold:true }))],
    ["The walk column has one gap too, and so does the total column.", "33 − 18 = 15 | 90 − 50 = 40", s=>{ s.hide("hi"); s.at(.4, ()=>{ cell(s, TT, 2, 1, 15, { c:"c", bold:true }); cell(s, TT, 2, 4, 40, { c:"c", bold:true }); }); }],
    ["Now the Year 11 row has one gap, 16. Fill in the last totals, and check they make 90.", "!33 + 36 + 21 = 90", s=>{ s.at(.2, ()=>cell(s, TT, 2, 2, 16, { c:"c", bold:true })); s.at(.5, ()=>{ cell(s, TT, 3, 2, 36, { c:"c", bold:true }); cell(s, TT, 3, 3, 21, { c:"c", bold:true }); }); }]),
  scene({ title:"Example 2: make your own table", fig:true, size:30 },
    ["80 people each choose swimming or climbing. 45 are adults, and 30 of the adults swim. 22 children climb.", `#"How many swim?"`, s=>s.at(.4, ()=>{ s.text("i1", "80 people", 155, 130, { size:24 }); s.text("i2", "45 are adults", 155, 175, { size:24 }); s.text("i3", "30 adults swim", 155, 220, { size:24 }); s.text("i4", "22 children climb", 155, 265, { size:24 }); })],
    ["Draw a table to keep track. One group goes across the top, and the other goes down the side.", "", { draw:s=>{ s.hide("i1", "i2", "i3", "i4"); s.at(.2, ()=>grid(s, T2, ["", "Swim", "Climb", "Total"], ["Adults", "Children", "Total"])); }, ask:pick("Where does the 45 go?", "In the total for adults", "In adults who swim", "30 adults swim. The 45 is all the adults.", "In the bottom corner", "That's everyone, which is 80.") }],
    ["45 is all the adults, so it's a total. Then put in 80, 30 and 22.", "80 − 45 = 35", { draw:s=>s.at(.3, ()=>{ cells(s, T2, [[1, 3, 45], [3, 3, 80], [1, 1, 30], [2, 2, 22]]); cell(s, T2, 2, 3, 35, { c:"c", bold:true }); }), ask:type("There are 35 children. How many of them swim?", 13, "35 children, and 22 of them climb.", { slips:[[35, "That's all the children. 22 of them climb."], [57, "Take away, don't add."]] }) }],
    ["13 children swim. With the 30 adults, that's 43 people swimming.", "!30 + 13 = 43", s=>s.at(.1, ()=>{ cell(s, T2, 2, 1, 13, { c:"c", bold:true }); cells(s, T2, [[1, 2, 15], [3, 2, 37]]); cell(s, T2, 3, 1, 43, { c:"c", bold:true }); })]),
  scene({ title:"Example 3: probability", top:272, size:30 },
    ["Back to the 90 students. One is picked at random. What's the chance they're in Year 10 and take the bus?", "", { draw:s=>{ travel(s, true); s.at(.8, ()=>mark(s, TT, "one", 1, 2)); }, ask:pick("Choose the probability.", "20/90", "20/50", "50 is only Year 10. They're picked from all 90 students.", "20/36", "36 is only the bus. They're picked from all 90 students.") }],
    ["20 students fit, and they're picked from all 90.", "!@f{20}{90} = @f{2}{9}", s=>s.at(.5, ()=>mark(s, TT, "all", 3, 4))],
    ["This time, a Year 10 student is picked. What's the chance they take the bus?", "", { draw:s=>{ s.hide("all"); s.at(.2, ()=>mark(s, TT, "row", 1, 1, 4, 1, "b")); }, ask:type("20 out of how many?", 50, "We only choose from Year 10 now.", { slips:[[90, "We know they're in Year 10, so only count Year 10."], [36, "36 is everyone on the bus. We're choosing from Year 10."]] }) }],
    ["We're only choosing from Year 10, so it's out of 50. Always ask who we're picking from.", "!@f{20}{50} = @f{2}{5}"]),
  scene({ title:"Another way: a frequency tree" },
    ["The swimmers and climbers fit on a frequency tree too. Split the 80 people first.", "", s=>{ s.text("r", "80", 90, 208, { size:32, bold:true }); s.line("b1", 118, 190, 250, 116, { width:2.5 }); s.line("b2", 118, 206, 250, 290, { width:2.5 }); s.text("ta", "Adults", 172, 130, { size:20, c:"a", align:"right" }); s.text("tc", "Children", 172, 280, { size:20, c:"a", align:"right" }); s.at(.6, ()=>{ s.text("a", "45", 280, 118, { size:32, bold:true }); s.text("c", "35", 280, 304, { size:32, bold:true }); }); }],
    ["Then split each group again. Each pair adds back to the number before it. Use it if the story comes in stages.", "", s=>{ [[106, 62, 30, "swim"], [112, 152, 15, "climb"], [292, 248, 13, "swim"], [298, 338, 22, "climb"]].forEach(([y1, y2, n, w], i)=>{ s.line("e"+i, 308, y1, 440, y2, { width:2.5 }); s.at(.3, ()=>{ s.text("f"+i, String(n), 472, y2+10, { size:32, bold:true }); s.text("g"+i, w, 505, y2+8, { size:22, c:"b", align:"left" }); }); }); }]),
  scene({ title:"What examiners see", fig:true, size:30 },
    ["Examiners see numbers put in the wrong box. Here, 45 is all the adults, so it goes in the total, not in the middle.", `"45 adults: a total"`, s=>{ grid(s, T2, ["", "Swim", "Climb", "Total"], ["Adults", "Children", "Total"]); s.at(.5, ()=>{ cell(s, T2, 1, 3, 45, { c:"c", bold:true }); mark(s, T2, "ok", 1, 3); }); }],
    ["They also see small adding mistakes that a quick check would find. Check this one.", "", { draw:s=>{ s.hide("ok", "c1_3", "c0_1", "c0_2", "c1_0", "c2_0"); s.at(.2, ()=>{ cells(s, T2, [[0, 1, "Tea"], [0, 2, "Coffee"], [1, 0, "Men"], [2, 0, "Women"]], { bold:true, k:"b" }); cells(s, T2, [[1, 1, 12], [1, 2, 15], [1, 3, 27], [2, 1, 14], [2, 2, 9], [2, 3, 22], [3, 1, 26], [3, 2, 24], [3, 3, 50]], { k:"b" }); }); }, ask:type("One total is wrong. What should the 22 be?", 23, "Add across the women's row.", { slips:[[22, "Add 14 and 9 again."]] }) }],
    ["14 add 9 is 23. And 27 add 23 makes 50, so now it works across and down.", "!27 + 23 = 50", s=>s.at(.2, ()=>{ s.retext("c2_3b", "23"); s.colour("c2_3b", "c"); s.pulse("c2_3b"); })],
    ["Last, write a probability as a fraction, not a ratio. For men who chose tea, it's 12 out of 50.", "!@f{12}{50}"]),
  scene({ title:"Now you try", fig:true, size:30 },
    ["Your turn. 60 people chose a drink. Work out how many chose water in the evening.", "", { draw:s=>{ grid(s, T2, ["", "Juice", "Water", "Total"], ["Morning", "Evening", "Total"]); cells(s, T2, [[1, 1, 14], [1, 3, 26], [3, 1, 35], [3, 3, 60]]); cell(s, T2, 2, 2, "?", { c:"b", bold:true }); }, ask:type("How many chose water in the evening?", 13, "Find the evening total, and the evening juice.", { slips:[[34, "That's everyone in the evening. Take off the ones who chose juice."], [12, "That's the morning. You want the evening."], [25, "That's all the water. Take off the morning."], [21, "That's juice in the evening."]] }) }],
    ["34 people came in the evening, and 21 of them chose juice. That leaves 13.", "!34 − 21 = 13", s=>{ s.at(.1, ()=>{ cell(s, T2, 2, 3, 34, { c:"c", bold:true }); cell(s, T2, 2, 1, 21, { c:"c", bold:true }); }); s.at(.7, ()=>{ s.retext("c2_2", "13"); s.colour("c2_2", "c"); cells(s, T2, [[1, 2, 12], [3, 2, 25]]); }); }],
    ["Last one. Someone from the evening is picked at random. What's the chance they chose juice?", `#P("juice")`, pick("Choose the probability.", "21/34", "21/60", "60 is everyone. We're only picking from the evening.", "21/35", "35 is everyone who chose juice. We're picking from the evening.")],
    ["There are 34 people in the evening, and 21 of them chose juice.", "!@f{21}{34}", s=>s.at(.2, ()=>mark(s, T2, "row", 2, 1, 3))])] });
}

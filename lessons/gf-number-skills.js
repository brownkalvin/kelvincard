{
const base = { group:"GCSE Maths Foundation: Number", tier:"Foundation" };
const both = t=>({ subjects:"gcse-maths-", topics:[t], practise:[["gcse-maths-foundation", t, "Foundation"], ["gcse-maths-higher", t, "Higher"]] });
const only = t=>({ subjects:"gcse-maths-foundation", topics:[t], practise:[["gcse-maths-foundation", t, "Foundation"]] });
const red = (...ids)=>s=>s.at(.4, ()=>ids.forEach(i=>s.colour(i, "bad")));      // a mistake goes red (the line always says "not equal" too)

// A number line from lo to hi between two places on the stage. X(v) is where v sits.
const lineAt = (y, x0, x1, lo, hi)=>{ const X = v=>x0+(v-lo)/(hi-lo)*(x1-x0); return { X, y,
  draw(s, ticks, size = 24){ s.line("nl", x0-20, y, x1+20, y, { width:3, stroke:"sub" }); ticks.forEach(([v, t], i)=>{ s.line("nt"+i, X(v), y-9, X(v), y+9, { width:3, stroke:"sub", ms:300 }); s.text("nx"+i, t, X(v), y+38, { size, c:"sub" }); }); },
  band(s, a, b, la, lb, size = 24){ s.line("bd", X(a), y, X(b), y, { width:9, stroke:"b" }); s.dot("ba", X(a), y, 9, { fill:"b", stroke:"b" }); s.dot("bb", X(b), y, 9, { fill:"panel", stroke:"b", width:4 }); if(la) s.text("bl", la, X(a), y-22, { size, c:"b", bold:true }); if(lb) s.text("bh", lb, X(b), y-22, { size, c:"b", bold:true }); } }; };

// ---------- Fractions, decimals and percentages
const BX = 35, BW = 240;
const cut = (s, id, y, n, h = 44)=>{ for(let i = 1; i<n; i++) s.line(id+i, BX+BW*i/n, y, BX+BW*i/n, y+h, { width:1.8, stroke:"ink", ms:250 }); };
const strip = (s, id, y, part, c, label, h = 44)=>{ s.rect(id+"f", BX, y, BW*part, h, { fill:c, fade:.4 }); s.rect(id+"o", BX, y, BW, h, { fill:null, stroke:"ink", width:2.5 }); s.math(id+"l", label, BX+BW/2, y-24, { size:22, c }); };
LESSONS.push({ ...base, ...both("Fractions, decimals and percentages"), id:"gf-fdp", title:"Fractions, decimals and percentages", card:"@f{2}{5} = 0.4 = 40%",
  blurb:"Swap between all three, put them in order, and add, subtract and divide fractions.",
  prior:[
    { ...type("3/4 is the same as how many twelfths?", 9, "4 × 3 = 12, so do the same to the top.", { slips:[[3, "Multiply the top by 3 as well."], [11, "Multiply the top and bottom by the same number. Don't add."]] }), why:"4 × 3 = 12 and 3 × 3 = 9, so 3/4 is 9 twelfths." },
    { ...type("What is 60 ÷ 5?", 12, "How many fives make 60?"), why:"5 × 12 = 60, so 60 ÷ 5 = 12." },
  ],
  scenes:[
  scene({ title:"One amount, three names", fig:true },
    ["Here's a square cut into 100 equal parts. 40 of them are shaded, so that's 40%.", "#@f{40}{100} = 40%", s=>{ s.at(.5, ()=>s.rect("sh", BX, 90, BW, 96, { fill:"a", fade:.45 })); for(let i = 0; i<=10; i++){ s.line("h"+i, BX, 90+24*i, BX+BW, 90+24*i, { width:1.3, stroke:"sub", ms:300 }); s.line("v"+i, BX+24*i, 90, BX+24*i, 330, { width:1.3, stroke:"sub", ms:300 }); } }],
    ["Now count the rows. 4 rows out of 10 are shaded, and 4 tenths is 0.4.", "@f{4}{10} = 0.4", s=>s.at(.2, ()=>s.path("br", "M284 92H291V184H284", { stroke:"a", width:3 }))],
    ["Or split it into 5 equal blocks. 2 of the 5 are shaded, so it's two fifths.", "!@f{2}{5} = 0.4 = 40%", s=>s.at(.2, ()=>{ for(let i = 0; i<=5; i++) s.line("k"+i, BX, 90+48*i, BX+BW, 90+48*i, { width:4.5, stroke:"b" }); })]),
  scene("Example 1: put them in order",
    ["Put these in order, smallest first. They're hard to compare until they're written the same way.", "#@f{3}{8}      0.36      39%"],
    ["Turn them all into decimals. 39% is 39 hundredths. A fraction is a division, top divided by bottom.", "39% = 0.39 | @f{3}{8} = 3 ÷ 8", type("What is 3 ÷ 8 as a decimal?", 0.375, "Try 3.000 ÷ 8.", { slips:[[0.38, "If you rounded, give all three decimal places. If you put the digits side by side, divide 3 by 8 instead."], [3.8, "That's the digits put side by side. Divide 3 by 8."], [2.67, "That's 8 ÷ 3. The top number goes first."]] })],
    ["Three eighths is 0.375. Give them all three decimal places, then write the originals in order.", "0.360      0.375      0.390"],
    ["Zero point three six is smallest, then three eighths, then 39%.", "!0.36      @f{3}{8}      39%"]),
  scene({ title:"Example 2: subtract fractions", fig:true },
    ["Work out five sixths take away a quarter. Look at the sizes of the pieces. They don't match.", "#@f{5}{6} − @f{1}{4}", { draw:s=>{ strip(s, "p", 110, 5/6, "a", "@f{5}{6}"); cut(s, "pc", 110, 6); s.at(.4, ()=>{ strip(s, "q", 210, 1/4, "b", "@f{1}{4}"); cut(s, "qc", 210, 4); }); }, ask:type("What's the smallest number that 6 and 4 both go into?", 12, "Count up in sixes until you reach a number in the 4 times table.", { slips:[[24, "24 would work, but there's a smaller one."], [2, "2 goes into both of them. You want a number they both go into."]] }) }],
    ["It's 12, so cut both bars into twelfths. That's 10 twelfths and 3 twelfths.", "@f{10}{12} − @f{3}{12}", s=>s.at(.2, ()=>{ cut(s, "pd", 110, 12); cut(s, "qd", 210, 12); })],
    ["Now the pieces match. 10 take away 3 is 7, and they're still twelfths.", "!= @f{7}{12}", s=>s.at(.4, ()=>{ strip(s, "r", 310, 7/12, "c", "@f{7}{12}"); cut(s, "rc", 310, 12); })]),
  scene("Example 3: divide mixed numbers",
    ["Divide two and a quarter by one and a half. Make both numbers top-heavy first.", "#2@f{1}{4} ÷ 1@f{1}{2}", type("How many halves are in one and a half?", 3, "There are 2 halves in the whole one, plus 1 more.", { slips:[[2, "That's just the whole one. Add the extra half."]] })],
    ["One and a half is 3 halves. In the same way, two and a quarter is 9 quarters.", "@f{9}{4} ÷ @f{3}{2}"],
    ["Keep the first, flip the second, and multiply. 18 twelfths is the same as one and a half.", "!@f{9}{4} × @f{2}{3} = @f{18}{12} = 1@f{1}{2}"]),
  scene("Another way: use a percentage",
    ["To find two fifths of 60, divide by 5 to get one fifth. Then times by 2.", "60 ÷ 5 = 12 | 12 × 2 = 24"],
    ["Or remember that two fifths is 40%. 10% of 60 is 6, so 40% is 24.", "10% = 6 | 40% = 24"],
    ["If the bottom divides in nicely, use the fraction. If you know the percentage by heart, use that.", `!@f{2}{5} "of" 60 = 40% "of" 60 = 24`]),
  scene("What examiners see",
    ["Examiners often see tenths put in the wrong column. Here, nine tenths has been written as 0.09.", "@f{9}{10} ≠ 0.09", { draw:s=>s.at(.2, ()=>s.colour("w0", "bad")), ask:type("What is 9 tenths as a decimal?", 0.9, "The first place after the point is for tenths.", { slips:[[0.09, "The second place is for hundredths."], [9.1, "9 tenths is less than 1."]] }) }],
    ["Tenths go straight after the point, so it's 0.9. Nine hundredths is 0.09.", "@f{9}{10} = 0.9 | @f{9}{100} = 0.09"],
    ["Many students also take away the tops and the bottoms. Here that gives 4 over 2, which is 2.", "@f{5}{6} − @f{1}{4} ≠ @f{4}{2}", red("w2")],
    ["You started with less than 1, so it can't be 2. Always make the bottoms match first.", "!@f{10}{12} − @f{3}{12} = @f{7}{12}"]),
  scene("Now you try",
    ["Your turn. Write three twentieths as a percentage.", "#@f{3}{20}", type("As a percentage, it's", 15, "20 × 5 = 100, so do the same to the top.", { unit:"%", slips:[[3, "That's 3 out of 100. This is 3 out of 20."], [0.15, "That's the decimal. Times it by 100."], [60, "That's 3 × 20. Turn the 20 into 100 instead."]] })],
    ["Times the top and bottom by 5. That's 15 out of 100, or 15%.", "!@f{15}{100} = 15%"],
    ["Last one. Work out two and a third take away three quarters, as a mixed number.", "#2@f{1}{3} − @f{3}{4}", type("The answer is 1 and how many twelfths?", 7, "Two and a third is 28 twelfths.", { slips:[[19, "That's 19 twelfths in total. Take out the whole one."], [5, "That's 9 − 4. Turn the 2 wholes into twelfths too."]] })],
    ["28 twelfths take away 9 twelfths is 19 twelfths. That's 1 whole and 7 twelfths.", "!@f{28}{12} − @f{9}{12} = @f{19}{12} = 1@f{7}{12}"]),
  ] });

// ---------- Powers, roots and standard form
const isoCube = (s, n, u, cx, cy)=>{      // an n by n by n cube seen from a corner; (cx, cy) is the front top corner
  const a = [Math.cos(Math.PI/6)*u, -u/2], b = [-Math.cos(Math.PI/6)*u, -u/2], P = (i, j, k)=>[cx+a[0]*i+b[0]*j, cy+a[1]*i+b[1]*j+u*k], f = (id, q, c, o)=>s.shape(id, q, { fill:c, fade:o, in:"cube" }), l = (id, p, q)=>s.line(id, ...p, ...q, { width:2, stroke:"ink", in:"cube", ms:300 });
  f("ct", [P(0,0,0), P(n,0,0), P(n,n,0), P(0,n,0)], "a", .15); f("cr", [P(0,0,0), P(n,0,0), P(n,0,n), P(0,0,n)], "a", .35); f("cl", [P(0,0,0), P(0,n,0), P(0,n,n), P(0,0,n)], "a", .55);
  for(let i = 0; i<=n; i++){ l("ca"+i, P(i,0,0), P(i,n,0)); l("cb"+i, P(0,i,0), P(n,i,0)); l("cc"+i, P(i,0,0), P(i,0,n)); l("cd"+i, P(0,0,i), P(n,0,i)); l("ce"+i, P(0,i,0), P(0,i,n)); l("cf"+i, P(0,0,i), P(0,n,i)); } };
const digits = (s, id, str, x, y, dp)=>{ s.group(id); [...str].forEach((d, i)=>s.text(id+i, d, x+52*i, y, { size:46, bold:true, in:id })); s.dot(id+"p", x+52*(dp-.5), y-3, 5, { fill:"b", in:id }); };
const hops = (s, id, x, y, from, to)=>{ for(let i = from; i<to; i++){ const l = x+52*(i-.5), m = l+26; s.path(id+"h"+i, `M${l+3} ${y+12}Q${m} ${y+52} ${l+49} ${y+12}`, { width:3, stroke:"b", in:id }); s.text(id+"n"+i, String(i-from+1), m, y+60, { size:22, c:"b", in:id }); } };
LESSONS.push({ ...base, ...both("Powers, roots and standard form"), id:"gf-powers", title:"Powers, roots and standard form", card:"4.7 × 10^{4} = 47,000",
  blurb:"Squares, cubes and roots, the rules for powers, and writing very big and very small numbers.",
  prior:[
    { ...type("What is 2 × 2 × 2?", 8, "2 × 2 = 4. Then double it.", { slips:[[6, "That's 2 + 2 + 2."]] }), why:"2 × 2 = 4, and 4 × 2 = 8." },
    { ...type("What is 3.2 × 100?", 320, "Each digit moves 2 places.", { slips:[[32, "That's 3.2 × 10."], [3200, "That's 3.2 × 1000."]] }), why:"Each digit moves 2 places, so 3.2 × 100 = 320." },
  ],
  scenes:[
  scene({ title:"Squares, cubes and roots", fig:true },
    ["5 squared means 5 × 5. It's how many small squares fit in a square with side 5.", "#5^{2} = 5 × 5 = 25", s=>{ s.group("sq"); s.rect("sr", 60, 100, 200, 200, { fill:"a", fade:.25, in:"sq" }); for(let i = 0; i<=5; i++){ s.line("sh"+i, 60, 100+40*i, 260, 100+40*i, { width:2, in:"sq", ms:300 }); s.line("sv"+i, 60+40*i, 100, 60+40*i, 300, { width:2, in:"sq", ms:300 }); } s.text("s5", "5", 160, 332, { size:26, in:"sq" }); s.text("t5", "5", 38, 209, { size:26, in:"sq" }); }],
    ["A square root goes backwards. If the area is 25, the side is 5.", "@r{25} = 5", { draw:s=>s.at(.4, ()=>{ s.colour("s5", "b"); s.colour("t5", "b"); }), ask:type("3 cubed means 3 × 3 × 3. What is it?", 27, "3 × 3 = 9. Now times by 3 again.", { slips:[[9, "That's 3 squared, or 3 × 3. There's one more 3."], [6, "That's 3 + 3."]] }) }],
    ["3 cubed is 27, the small cubes in this block. So the cube root of 27 is 3.", `!3^{3} = 3 × 3 × 3 = 27`, s=>{ s.hide("sq"); s.at(.15, ()=>{ s.group("cube"); isoCube(s, 3, 40, 158, 210); }); }]),
  scene("Example 1: rules for powers",
    ["Write this as a single power of 2.", "#2^{5} × 2^{3}", type("Five 2s are multiplied together, then three more. How many 2s is that?", 8, "Count them all.", { slips:[[15, "That's 5 × 3. There are five 2s and then three more."], [256, "That's the final value. Just count the 2s."]] })],
    ["There are eight twos. When you multiply, add the powers. The 2 stays the same.", "!2^{5} × 2^{3} = 2^{8}"],
    ["When you divide, take the powers away. Six fives over four fives leaves two fives.", "!5^{6} ÷ 5^{4} = 5^{2} = 25"]),
  scene({ title:"Example 2: write in standard form", top:240 },
    ["Write 47,000 in standard form. The first number must be at least 1 but less than 10, so it's 4.7.", "", { draw:s=>{ digits(s, "A", "47000", 216, 110, 5); s.at(.7, ()=>s.to("Ap", { x:216+26 })); }, ask:type("How many places are there from the new point to the end?", 4, "Count every digit after the 4.", { slips:[[3, "That's just the zeros. Count the 7 as well."], [5, "Start counting after the 4."]] }) }],
    ["It's 4 places, so times by 10 to the power 4.", "!47,000 = 4.7 × 10^{4}", s=>hops(s, "A", 216, 110, 1, 5)],
    ["Now try a small number, 0.0062. The point goes after the 6, to make 6.2.", "", { draw:s=>{ s.hide("A"); s.at(.2, ()=>digits(s, "B", "00062", 216, 110, 1)); s.at(.7, ()=>s.to("Bp", { x:216+52*3.5 })); }, ask:pick("How should we write it?", "6.2 × 10⁻³", "6.2 × 10³", "That's 6,200. A small number needs a minus power.", "6.2 × 10⁻²", "Count the places again, up to just after the 6.", "62 × 10⁻⁴", "The first number has to be less than 10.") }],
    ["It's 3 places. The number is smaller than 1, so the power is minus 3.", "!0.0062 = 6.2 × 10^{−3}", s=>hops(s, "B", 216, 110, 1, 4)]),
  scene("Example 3: multiply",
    ["Work this out, and give your answer in standard form.", "#(4 × 10^{3}) × (6 × 10^{5})"],
    ["Do the ordinary numbers together, and then the powers of 10.", "4 × 6 = 24 | 10^{3} × 10^{5} = 10^{8}", pick("Is 24 × 10⁸ in standard form?", "No, 24 is too big", "Yes, it has a power of 10", "The first number must be at least 1 but less than 10.", "No, the power is too big", "The power can be any whole number. Look at the 24.")],
    ["24 is too big. Write it as 2.4 × 10, and that makes one more power of 10.", "!24 × 10^{8} = 2.4 × 10^{9}"]),
  scene("Another way: ordinary numbers",
    ["To add numbers in standard form, it's safer to write them out in full.", "#3 × 10^{4} + 5 × 10^{3}"],
    ["That's 30,000 and 5,000. Add them, then turn the answer back.", "30,000 + 5,000 = 35,000"],
    ["Use this to add or take away. To multiply or divide, work with the powers.", "!35,000 = 3.5 × 10^{4}"]),
  scene("What examiners see",
    ["Examiners often see a square root found by halving. But 50 × 50 is 2,500, not 100.", "@r{100} ≠ 50 | @r{100} = 10", { draw:s=>s.at(.35, ()=>s.colour("w0", "bad")), at:.3 }],
    ["Another common slip is leaving the first number too big. This one isn't finished.", "52 × 10^{4}", pick("Which is right?", "5.2 × 10⁵", "5.2 × 10³", "52 became 10 times smaller, so the power has to go up.", "5.2 × 10⁴", "That's 10 times too small. Change the power as well.")],
    ["52 is 5.2 × 10, so there's one more power of 10. The power goes up to 5.", "!5.2 × 10^{5}"],
    ["And students miss the minus sign in the power. A negative power means a small number, not a big one.", "!3.1 × 10^{−3} = 0.0031"]),
  scene("Now you try",
    ["Your turn. Write this as an ordinary number.", "#8.05 × 10^{−4}", type("As an ordinary number, it's", 0.000805, "The minus tells you it's small. Move the point 4 places left.", { slips:[[80500, "The power is minus 4, so the number is smaller than 1."], [0.00805, "That's 3 places. You need 4."], [0.0000805, "That's 5 places. You need 4."]] })],
    ["The point moves 4 places to the left, so there are three zeros between the point and the 8.", "!8.05 × 10^{−4} = 0.000805"],
    ["Last one. Work this out in standard form. Careful, the first number comes out too small.", "#(3 × 10^{8}) ÷ (6 × 10^{3})", type("The answer is 5 × 10 to the power what?", 4, "3 ÷ 6 = 0.5, and 8 − 3 = 5. Now make the 0.5 into 5.", { slips:[[5, "That goes with 0.5. To get 5, the power has to drop by one."], [6, "0.5 became 10 times bigger, so the power goes down, not up."], [11, "That's adding the powers. For dividing, take them away."]] })],
    ["3 ÷ 6 is 0.5, so you get 0.5 × 10⁵. That's the same as 5 × 10⁴.", "!0.5 × 10^{5} = 5 × 10^{4}"]),
  ] });

// ---------- Factors, multiples and primes
const dots = (s, id, rows, cols, x, y, c, gap = 26)=>{ for(let r = 0; r<rows; r++) for(let k = 0; k<cols; k++) s.dot(id+r+"_"+k, x+(k-(cols-1)/2)*gap, y+r*gap, 8, { fill:c }); };
const leaf = (s, id, n, x, y, prime)=>{ if(prime) s.dot(id+"c", x, y-10, 23, { fill:"c", fade:.18, stroke:"c", width:3 }); s.text(id, String(n), x, y, { size:28, bold:true, c:prime ? "c" : "ink" }); };
const twig = (s, id, x1, y1, x2, y2)=>s.line(id, x1, y1+10, x2, y2-36, { width:3, stroke:"sub" });
LESSONS.push({ ...base, ...both("Factors, multiples and primes"), id:"gf-factors", title:"Factors, multiples and primes", card:"84 = 2^{2} × 3 × 7",
  blurb:"Tell factors from multiples, draw a factor tree, and find the HCF and LCM.",
  prior:[
    { ...type("What is 7 × 12?", 84, "7 × 10 = 70 and 7 × 2 = 14.", { slips:[[74, "7 × 2 is 14, not 4."]] }), why:"7 × 10 = 70 and 7 × 2 = 14, so 7 × 12 = 84." },
    { ...type("What is 2² × 3?", 12, "Do the 2² first.", { slips:[[36, "Only the 2 is squared."], [18, "That's 2 × 3². The 2 is squared here."]] }), why:"2² = 4, and 4 × 3 = 12." },
  ],
  scenes:[
  scene({ title:"Factors, multiples and primes", fig:true, size:30 },
    ["Factors go into a number exactly. 12 dots make 3 rows of 4, or 2 rows of 6, so 2, 3, 4 and 6 are factors.", `#"factors of" 12:`, s=>{ dots(s, "da", 3, 4, 155, 85, "a"); s.at(.6, ()=>dots(s, "db", 2, 6, 155, 180, "b")); }],
    ["There's also 1 row of 12, so 1 and 12 are factors too. That makes six.", "1, 2, 3, 4, 6, 12", s=>s.at(.1, ()=>dots(s, "dc", 1, 12, 155, 250, "c", 22))],
    ["Multiples are the times table: 12, 24, 36. A prime has exactly two factors, 1 and itself.", `"multiples:" 12, 24, 36`, { draw:s=>s.at(.6, ()=>{ dots(s, "dd", 1, 7, 155, 315, "d"); s.text("p7", "7 is prime: only one row", 155, 360, { size:21, c:"d" }); }), ask:pick("Which of these is prime?", "31", "27", "27 = 3 × 9.", "39", "39 = 3 × 13.", "21", "21 = 3 × 7.") }],
    ["31 is prime. To test a number under 100, try dividing by 2, 3, 5 and 7. If none go in, it's prime.", `!31 "is prime"`]),
  scene({ title:"Example 1: a factor tree", fig:true },
    ["Write 84 as a product of prime factors. Start with any two numbers that multiply to make 84.", "#84 = 4 × 21", s=>{ leaf(s, "n84", 84, 155, 100); s.at(.6, ()=>{ twig(s, "t1", 145, 100, 95, 200); twig(s, "t2", 165, 100, 215, 200); leaf(s, "n4", 4, 95, 200); leaf(s, "n21", 21, 215, 200); }); }],
    ["Neither is prime, so keep splitting. 4 is 2 × 2. Circle the primes, because those branches are done.", "4 = 2 × 2", { draw:s=>s.at(.4, ()=>{ twig(s, "t3", 88, 200, 60, 300); twig(s, "t4", 102, 200, 125, 300); leaf(s, "a1", 2, 60, 300, true); leaf(s, "a2", 2, 125, 300, true); }), ask:type("21 is 3 times what?", 7, "Count up in threes to 21.", { slips:[[18, "That's 21 − 3. You need to multiply."]] }) }],
    ["21 is 3 × 7. Every branch now ends in a prime.", "21 = 3 × 7", s=>s.at(.15, ()=>{ twig(s, "t5", 208, 200, 185, 300); twig(s, "t6", 222, 200, 250, 300); leaf(s, "a3", 3, 185, 300, true); leaf(s, "a4", 7, 250, 300, true); })],
    ["A product means multiply, so join them up with times signs.", "!84 = 2 × 2 × 3 × 7"]),
  scene({ title:"Example 2: HCF and LCM", fig:true },
    ["Find the highest common factor of 84 and 60. We've already split 84 into primes.", "#84 = 2 × 2 × 3 × 7", s=>{ s.dot("va", 112, 215, 92, { fill:"a", fade:.18, stroke:"a", width:3 }); s.dot("vb", 202, 215, 92, { fill:"b", fade:.18, stroke:"b", width:3 }); s.text("la", "84", 70, 108, { size:26, c:"a", bold:true }); s.text("lb", "60", 244, 108, { size:26, c:"b", bold:true }); }],
    ["Now split 60. Both have 2, 2 and 3, so those go in the middle. 7 and 5 are left over.", "#60 = 2 × 2 × 3 × 5", { draw:s=>{ s.at(.2, ()=>[["m1", "2", 175], ["m2", "2", 222], ["m3", "3", 269]].forEach(([i, t, y])=>s.text(i, t, 157, y, { size:28, bold:true }))); s.at(.8, ()=>{ s.text("l7", "7", 66, 225, { size:28, bold:true }); s.text("r5", "5", 248, 225, { size:28, bold:true }); }); }, ask:type("Multiply the middle. What's the HCF?", 12, "2 × 2 × 3", { slips:[[7, "That's the biggest prime, but 7 doesn't go into 60."], [3, "3 is a common factor, but not the highest. Multiply everything in the middle."], [420, "That's the LCM. Just use the middle."]] }) }],
    ["2 × 2 × 3 is 12. That's the biggest number that goes into both.", `!"HCF" = 12`, s=>s.at(.2, ()=>["m1", "m2", "m3"].forEach(i=>s.colour(i, "c")))],
    ["For the lowest common multiple, multiply everything in the diagram, once each.", `!"LCM" = 7 × 12 × 5 = 420`, s=>s.at(.4, ()=>["l7", "r5"].forEach(i=>s.colour(i, "c")))]),
  scene("Another way: make a list",
    ["For small numbers, lists are quicker. Find the LCM of 8 and 20 by counting up in twenties.", "#20, 40, 60, 80"],
    ["8 doesn't go into 20, but it does go into 40. So the LCM is 40.", `!"LCM" = 40`],
    ["For the HCF, list the factors of 8. The biggest one that goes into 20 is 4.", `1, 2, 4, 8 | "HCF" = 4`]),
  scene("What examiners see",
    ["Examiners often see the HCF and the LCM swapped round. Try this one.", "#6 \"and\" 15", pick("What is the LCM of 6 and 15?", "30", "3", "That's the highest common factor. 3 goes into both, but a multiple is in both times tables.", "90", "90 is a common multiple, but there's a smaller one.")],
    ["Factors go in, so the HCF can't be bigger than your numbers. Multiples go up, so the LCM can't be smaller.", `"HCF" = 3 | "LCM" = 30`],
    ["Another common slip is stopping too soon. 15 isn't prime, so a branch can't end there.", "15 = 3 × 5"],
    ["And a list with commas loses a mark. The question asks for a product, so you need times signs.", `"not" 2, 2, 3, 7 | 2 × 2 × 3 × 7`, s=>s.at(.4, ()=>{ s.colour("w3", "bad"); s.colour("w31", "c"); })]),
  scene("Now you try",
    ["Your turn. Write 150 as a product of its prime factors.", "#150", pick("Which is right?", "2 × 3 × 5 × 5", "2 × 3 × 25", "25 isn't prime. Split it into 5 × 5.", "2 + 3 + 5 + 5", "A product means multiply. These add up to 15.", "10 × 15", "That's a factor pair. Keep going until they're all prime.")],
    ["150 is 10 × 15. That's 2 × 5 and 3 × 5, which are all prime.", "!150 = 2 × 3 × 5^{2}"],
    ["Last one. A red light flashes every 12 seconds and a blue one every 20 seconds. They've just flashed together.", "#12, 24, 36, … | 20, 40, …", type("How many seconds until they flash together again?", 60, "You want the first number in both times tables.", { slips:[[4, "That's the HCF. They flash at multiples of 12 and 20."], [240, "They do flash together then, but it isn't the first time."], [32, "That's 12 + 20. Find a number in both times tables."]] })],
    ["60 is the first number in both lists, so it's the LCM. They flash together after 60 seconds.", "!12 × 5 = 60 | 20 × 3 = 60"]),
  ] });

// ---------- Rounding and estimation
const R1 = lineAt(120, 80, 560, 3600, 3700);
LESSONS.push({ ...base, ...only("Rounding and estimation"), id:"gf-rounding", title:"Rounding and estimation", card:"29.4 × 6.1 ≈ 30 × 6",
  blurb:"Round to places and significant figures, estimate without a calculator, and say if it's too big or too small.",
  prior:[
    { ...type("What is 40 × 30?", 1200, "4 × 3 = 12, then put both zeros back.", { slips:[[120, "There are two zeros to put back."], [70, "That's 40 + 30."]] }), why:"4 × 3 = 12, and there are two zeros to put back: 1200." },
    { ...type("How many halves are there in 10?", 20, "There are 2 halves in each whole one.", { slips:[[5, "That's half of 10. Count how many halves fit into 10."]] }), why:"There are 2 halves in every 1, so 10 ÷ 0.5 = 20." },
  ],
  scenes:[
  scene({ title:"Which one is nearer?", top:225 },
    ["Round 3,640 to the nearest hundred. It sits between 3,600 and 3,700, and it's nearer to 3,600.", "!3,640 ≈ 3,600", { at:.75, draw:s=>{ R1.draw(s, [[3600, "3,600"], [3650, "3,650"], [3700, "3,700"]]); s.at(.3, ()=>{ s.dot("p", R1.X(3640), 120, 9, { fill:"a" }); s.text("pl", "3,640", R1.X(3640), 96, { size:26, c:"a", bold:true }); }); } }],
    ["You can do it without a line. Look at the next digit. 5 or more goes up, and 4 or less stays.", "", type("Round 3,682 to the nearest hundred.", 3700, "The hundreds digit is 6. Look at the digit after it.", { slips:[[3680, "That's to the nearest ten."], [4000, "That's to the nearest thousand."], [3600, "The next digit is 8, so go up."], [37, "Fill the empty places with zeros, so it stays about the same size."]] })],
    ["The next digit is 8, so the 6 goes up to 7. Zeros fill the gaps, so the number keeps its size.", "!3,682 ≈ 3,700", s=>{ s.at(.2, ()=>{ s.dot("q", R1.X(3682), 120, 9, { fill:"b" }); s.text("ql", "3,682", R1.X(3682), 96, { size:26, c:"b", bold:true }); }); }]),
  scene("Example 1: places and figures",
    ["Round this to 2 decimal places, and then to 2 significant figures.", "#0.04736"],
    ["For decimal places, count from the point. The second place is 4. The next digit is 7, so it goes up.", `2 "decimal places:" 0.05`],
    ["Significant figures start at the first digit that isn't zero. Here, that's the 4.", "", type("Round 0.04736 to 2 significant figures.", 0.047, "The 4 is first and the 7 is second. Look at the next digit.", { slips:[[0.05, "That's 2 decimal places. Start counting at the 4."], [0.048, "The next digit is 3, so the 7 stays."], [47, "Keep the zeros at the front, so it stays the same size."]] })],
    ["4 is the first figure and 7 is the second. The next digit is 3, so the 7 stays.", `!2 "significant figures:" 0.047`]),
  scene("Example 2: estimate",
    ["Estimate this. Round every number to 1 significant figure before you do anything else.", "#@f{29.4 × 6.1}{0.47}"],
    ["That's 30 × 6 on the top, and 0.5 on the bottom. Don't round 0.47 down to 0.", "@f{30 × 6}{0.5} = @f{180}{0.5}", type("What is 180 ÷ 0.5?", 360, "How many halves are there in 180?", { slips:[[90, "That's half of 180. You're dividing by a half."], [36, "Check the size. There are 2 halves in every 1."], [900, "That's 180 × 5."]] })],
    ["There are 2 halves in each whole one, so it's double. Dividing by less than 1 makes a number bigger.", "!180 ÷ 0.5 = 360"]),
  scene({ title:"Example 3: too big or too small?", fig:true },
    ["46 people each pay £7.60. Estimate the total. The blue rectangle's area is the exact cost.", "#46 × £7.60", { say:"Forty six people each pay seven pounds sixty. Estimate the total. The blue rectangle's area is the exact cost.", draw:s=>{ s.rect("ex", 60, 330-7.6*26, 46*4.7, 7.6*26, { fill:"a", fade:.35, stroke:"a", width:3 }); s.text("yl", "£7.60", 31, 330-3.8*26+7, { size:19, c:"a" }); s.text("xe", "46", 60+23*4.7, 358, { size:24, c:"a" }); s.text("ye", "exact cost", 60+23*4.7, 240, { size:24, c:"a" }); } }],
    ["Round 46 up to 50, and £7.60 up to £8. The orange rectangle is the estimate.", "50 × £8 = £400", { say:"Round forty six up to fifty, and seven pounds sixty up to eight pounds. The orange rectangle is the estimate.", draw:s=>s.at(.4, ()=>{ s.rect("es", 60, 330-8*26, 50*4.7, 8*26, { fill:"b", fade:.15, stroke:"b", width:3 }); s.text("xs", "50 × £8", 60+25*4.7, 108, { size:24, c:"b" }); }), ask:pick("Is £400 more or less than the exact cost?", "More", "Less", "Both numbers were made bigger. What does that do to the answer?", "It's exactly right", "It's an estimate, and both numbers were changed.") }],
    ["It's more, so it's an overestimate. The reason is that both numbers were rounded up.", `!"overestimate"`]),
  scene("Another way: trap a square root",
    ["Estimate the square root of 70. Rounding won't help here, so trap it between two square numbers.", "#@r{70}"],
    ["8 squared is 64, and 9 squared is 81. So the answer is between 8 and 9.", "8^{2} = 64 | 9^{2} = 81"],
    ["70 is closer to 64, so it's about 8. Use this for roots that don't work out exactly.", "!@r{70} ≈ 8"]),
  scene("What examiners see",
    ["Examiners often see students work out the exact answer first, then round it. That can score nothing.", "#19.8 × 31.2", pick("To estimate this, what should you write first?", "20 × 30", "617.76, then round it", "That's the exact answer. Round each number first.", "19 × 31", "That chops off the decimals. 19.8 rounds to 20.")],
    ["Write the rounded calculation down. It shows your method, and it's much easier to work out.", "!20 × 30 = 600"],
    ["They also see significant figures mixed up with decimal places. 1 significant figure means one digit here.", `6.27 ≈ 6 | "not" 6.3`],
    ["And when you say it's too big, mention every number you rounded. Just \"I rounded up\" may not be enough.", `!"Both were rounded up."`]),
  scene("Now you try",
    ["Your turn. Round 5,973 to 1 significant figure.", "#5,973", type("To 1 significant figure, it's", 6000, "The first figure is 5. Look at the digit after it.", { slips:[[6, "Keep the size. The 5 stands for 5,000."], [5000, "The next digit is 9, so go up."], [5970, "That's 3 significant figures."], [5900, "Only one digit can be kept, and it needs to go up."]] })],
    ["The 5 is first, and the 9 after it sends it up to 6. Three zeros keep it in the thousands.", "!5,973 ≈ 6,000"],
    ["Last one. Estimate this. Round every number to 1 significant figure.", "#@f{81.3 × 4.9}{0.19}", type("Your estimate is", 2000, "That's 80 × 5 on the top, and 0.2 on the bottom.", { slips:[[80, "You multiplied by 0.2. You need to divide."], [200, "Check 400 ÷ 0.2. There are 5 lots of 0.2 in every 1."], [400, "That's just the top. Now divide by 0.2."]] })],
    ["The top is 400. There are 5 lots of 0.2 in each 1, so it's 400 × 5.", "!@f{80 × 5}{0.2} = @f{400}{0.2} = 2000"]),
  ] });

// ---------- Error intervals
const E1 = lineAt(120, 80, 560, 13, 15), E2 = lineAt(200, 45, 265, 6.2, 6.4), E3 = lineAt(200, 65, 245, 5.7, 5.8), E4 = lineAt(120, 80, 560, .47, .49), E5 = lineAt(200, 45, 265, 240, 260);
LESSONS.push({ ...base, ...only("Error intervals"), id:"gf-error-intervals", title:"Error intervals", card:"6.25 ≤ m < 6.35",
  blurb:"Work out what a rounded number could have been, and write it with the right signs.",
  prior:[
    { ...pick("Which one means \"x is 5 or more, but less than 6\"?", "5 ≤ x < 6", "5 < x ≤ 6", "That leaves out 5 and lets in 6.", "5 ≥ x > 6", "The signs point the wrong way."), why:"≤ includes the 5, and < leaves out the 6, so it's 5 ≤ x < 6." },
    { ...type("What is half of 0.1?", 0.05, "0.1 is the same as 0.10.", { slips:[[0.5, "That's half of 1."]] }), why:"0.1 is 0.10, and half of 10 hundredths is 5 hundredths: 0.05." },
  ],
  scenes:[
  scene({ title:"What could it have been?", top:215 },
    ["A pencil is 14 cm long, to the nearest centimetre. It might not be exactly 14.", `#14 "cm to the nearest cm"`, { draw:s=>E1.draw(s, [[13, "13"], [14, "14"], [15, "15"]]), ask:type("What's the shortest length that rounds to 14?", 13.5, "It's halfway between 13 and 14.", { unit:"cm", slips:[[13, "13 rounds to 13. How far down can you go from 14?"], [13.9, "13.9 does round to 14, but so do shorter lengths."], [14, "Shorter lengths round up to 14 too."]] }) }],
    ["Halfway down is 13.5, and that rounds up to 14. Halfway up is 14.5.", "", s=>s.at(.2, ()=>E1.band(s, 13.5, 14.5, "13.5", "14.5"))],
    ["But 14.5 itself rounds up to 15, so it's not allowed. That's why the circle is empty.", "!13.5 ≤ l < 14.5"]),
  scene({ title:"Example 1: one decimal place", fig:true },
    ["A cat has a mass of m kg. It's 6.3 kg, correct to 1 decimal place. Write the error interval.", `#m "is" 6.3 "to 1 d.p."`, { say:"A cat has a mass of m kilograms. It's six point three kilograms, correct to one decimal place. Write the error interval.", draw:s=>E2.draw(s, [[6.2, "6.2"], [6.3, "6.3"], [6.4, "6.4"]]) }],
    ["1 decimal place goes up in steps of 0.1. Half a step is 0.05, so go 0.05 down and 0.05 up.", "0.1 ÷ 2 = 0.05", type("What goes at the top end of the interval?", 6.35, "6.3 + 0.05", { slips:[[6.349, "6.3495 is bigger than that, and it still rounds to 6.3."], [6.4, "That's a whole step. Only go up by half."], [6.25, "That's the bottom end."]] })],
    ["Take away for the bottom, and add for the top.", "6.3 − 0.05 = 6.25", s=>s.at(.3, ()=>E2.band(s, 6.25, 6.35, "6.25", "6.35"))],
    ["The bottom can be equal, and the top can't. The signs are always the same way round.", "!6.25 ≤ m < 6.35"]),
  scene({ title:"Example 2: to the nearest 10", fig:true },
    ["A plank is 250 cm long, to the nearest 10 cm. This time, each step is 10.", `#250 "to the nearest" 10`, { draw:s=>E5.draw(s, [[240, "240"], [250, "250"], [260, "260"]]), ask:pick("How far do you go each way?", "5 cm", "10 cm", "That's a whole step. Go half a step each way.", "0.5 cm", "That's for the nearest 1 cm. Here the step is 10 cm.") }],
    ["Half of 10 is 5. So the plank is from 245 up to 255 centimetres.", "245 ≤ p < 255", { say:"Half of ten is five. So the plank is from two hundred and forty five, up to two hundred and fifty five centimetres.", draw:s=>s.at(.4, ()=>E5.band(s, 245, 255, "245", "255")) }],
    ["What's the least that 4 of these planks could measure, end to end? Use the bottom end, 4 times.", `!4 × 245 = 980 "cm"`]),
  scene({ title:"Example 3: truncated numbers", fig:true },
    ["Truncated means the extra digits were chopped off, not rounded. Here, n was truncated to 5.7.", `#n = 5.7…`, { draw:s=>E3.draw(s, [[5.7, "5.7"], [5.75, "5.75"], [5.8, "5.8"]], 22), ask:pick("Could n have been 5.79?", "Yes, chop the 9 off and you get 5.7", "No, it rounds to 5.8", "It would round to 5.8, but this number was chopped, not rounded.", "No, it has too many digits", "The extra digits are the ones that get chopped off.") }],
    ["Yes, it could. Anything that starts 5.7 works, right up to 5.8. It can't be less than 5.7.", "", s=>s.at(.3, ()=>E3.band(s, 5.7, 5.8))],
    ["So don't go half a step each way. Start at the number, and go up one whole step.", "!5.7 ≤ n < 5.8"]),
  scene({ title:"Another way: look at the neighbours", top:215 },
    ["Take 0.48, correct to 2 decimal places. The numbers next door are 0.47 and 0.49.", "#0.48", s=>E4.draw(s, [[.47, "0.47"], [.48, "0.48"], [.49, "0.49"]])],
    ["Go halfway to each neighbour. That's 0.475 and 0.485.", "!0.475 ≤ x < 0.485", s=>s.at(.4, ()=>E4.band(s, .475, .485, "0.475", "0.485"))],
    ["Draw this line if you're not sure what half a step is. If you are, adding and taking away is quicker.", ""]),
  scene("What examiners see",
    ["A length is 8.7, to 1 decimal place. Examiners often see the bottom end right, but 8.74 for the top.", "8.65 ≤ x < 8.74", { draw:s=>s.at(.45, ()=>s.colour("w0", "bad")), at:.3, ask:type("What is 8.746 to 1 decimal place?", 8.7, "Look at the second decimal place.", { slips:[[8.8, "The second decimal place is 4, so it stays at 8.7."], [8.75, "That's 2 decimal places."]] }) }],
    ["8.746 rounds to 8.7 as well, so 8.74 leaves it out. The top end is 8.75, and < keeps 8.75 itself out.", "!8.65 ≤ x < 8.75", { say:"Eight point seven four six rounds to eight point seven as well, so stopping at eight point seven four leaves it out. The top end is eight point seven five, and the less than sign keeps that number itself out." }],
    ["They also see a whole step each way, like 8.6 and 8.8. That's too far. Use half a step.", "8.7 − 0.05 | 8.7 + 0.05"],
    ["And some have the right numbers in the wrong places. The smaller number always goes on the left.", `!"smaller" ≤ x < "bigger"`]),
  scene("Now you try",
    ["Your turn. A rope is 5.2 metres long, correct to 1 decimal place.", `#5.2 "m to 1 d.p."`, type("What's the bottom end of the interval?", 5.15, "Half of 0.1 is 0.05. Take it away.", { unit:"m", slips:[[5.1, "That's a whole step. Go down by half of 0.1."], [5.25, "The bottom end is less than 5.2. Take 0.05 away from 5.2."], [4.7, "That's taking off 0.5. Half of 0.1 is 0.05."]] })],
    ["Half a step is 0.05. So it's from 5.15 up to 5.25.", "!5.15 ≤ r < 5.25"],
    ["Last one. A square has sides of 9 cm, to the nearest centimetre. What must its perimeter be less than?", `#9 "cm to the nearest cm"`, type("The perimeter is less than", 38, "Find the top end for one side, then times by 4.", { unit:"cm", slips:[[36, "That uses 9 exactly. Find the top end of one side first."], [36.5, "Add the half to each side, not just once."], [34, "That uses 8.5, the bottom end."], [40, "That uses 10. Half a step is 0.5."]] })],
    ["Each side is less than 9.5. Four of those make 38 centimetres.", `!4 × 9.5 = 38 "cm"`]),
  ] });
}

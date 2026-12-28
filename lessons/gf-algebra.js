{
const both = t=>[["gcse-maths-foundation", t, "Foundation"], ["gcse-maths-higher", t, "Higher"]];
const add = l=>LESSONS.push({ group:"GCSE Maths Foundation: Algebra", tier:"Foundation", subjects:"gcse-maths-foundation", practise:[["gcse-maths-foundation", l.topics[0], "Foundation"]], ...l });
// Puts a red line through some maths already on the stage, to show it's a mistake.
const strike = (s, id, at = .5)=>s.at(at, ()=>{ const b = s.items[id].el.getBBox(), y = b.y+b.height*.52; s.colour(id, "bad"); s.line(id+"x", b.x-6, y, b.x+b.width+6, y, { in:id, stroke:"bad", width:3.5 }); });

// ---------- Expressions ----------
const tile = (s, id, x, y, k)=>{ s.group(id, { x, y, enter:"fade" }); s.rect(id+"r", 0, 0, k==="a" ? 60 : 32, 32, { in:id, fill:k==="a" ? "a" : "b", fade:.3, stroke:k==="a" ? "a" : "b", width:2.5, enter:false }); s.math(id+"t", k, k==="a" ? 30 : 16, 23, { in:id, size:22, enter:false }); };
add({ id:"gf-simplify", title:"Simplifying expressions", topics:["Expressions and simplifying"], card:"5a + 3b", blurb:"Collect like terms, multiply terms, and write your own expressions.",
  prior:[
    { ...type("What is 3 − 8?", -5, "Start at 3 and count down 8. You go past zero.", { slips:[[5, "That's 8 − 3. Start at 3 and go down 8."], [-11, "The 3 is positive, so start at 3, not at −3."]] }), why:"Start at 3 and go down 8. You pass zero and stop at −5.", see:"Place value, ordering and negatives" },
    { ...type("What is 2 × 2 × 2?", 8, "Do 2 × 2 first, then times by 2 again.", { slips:[[6, "That's 2 + 2 + 2. This is a multiplication."]] }), why:"2 × 2 = 4 and 4 × 2 = 8. We can write it as 2³.", see:"Powers, roots and standard form" } ],
  scenes:[
  scene({ title:"Like terms", fig:true },
    ["Each blue tile has length a, and each orange tile has length b. Here are some of each.", "#3a + 2b + 2a + b", { say:"Each blue tile has length eh, and each orange tile has length b. Here are some of each.", draw:s=>{ [18, 82, 146].forEach((x, i)=>tile(s, "a"+i, x, 120, "a")); [210, 246].forEach((x, i)=>tile(s, "b"+i, x, 120, "b")); [18, 82].forEach((x, i)=>tile(s, "a"+(i+3), x, 170, "a")); tile(s, "b2", 146, 170, "b"); } }],
    ["Like terms have the same letters, with the same powers. You can count those together.", "3a + 2a | 2b + b", type("How many blue tiles are there altogether?", 5, "There are 3 on the top row and 2 on the bottom row.", { slips:[[8, "That's all the tiles. Count only the blue ones."]] })],
    ["That makes 5a and 3b. Stop there, because a and b are different lengths.", "!5a + 3b", { say:"That makes five eh, and three b. Stop there, because eh and b are different lengths.", draw:s=>s.at(.15, ()=>{ s.to("a3", { x:18, y:156 }); s.to("a4", { x:82, y:156 }); s.to("b0", { x:18, y:240 }); s.to("b1", { x:54, y:240 }); s.to("b2", { x:90, y:240 }); s.math("la", "5a", 250, 164, { size:32, c:"a", bold:true }); s.math("lb", "3b", 250, 266, { size:32, c:"b", bold:true }); }) }]),
  scene("Example 1: watch the signs",
    ["Simplify this. The sign in front of a term belongs to that term.", "#6p + 3q − 2p − 8q"],
    ["So move the terms together, and take their signs with them.", "6p − 2p | 3q − 8q", type("Now the q terms. What is 3 − 8?", -5, "Start at 3 and go down 8.", { slips:[[5, "8 is bigger than 3, so you go below zero."], [-11, "The 3 is positive. Start at 3 and go down 8."], [11, "The 8 is being taken away, not added."]] })],
    ["6p take away 2p is 4p. 3q take away 8q is −5q.", "!4p − 5q", { say:"Six p take away two p is four p. Three q take away eight q is minus five q." }]),
  scene("Example 2: multiplying terms",
    ["Adding needs like terms, but multiplying doesn't. You can multiply any two terms.", "#3m × 8n"],
    ["Multiply the numbers. Then write the letters side by side.", "3 × 8 × m × n", pick("What is 3m × 8n?", "24mn", "11mn", "That adds the 3 and the 8. This is a multiplication.", "24m × n", "Nearly. Don't leave a times sign in your answer.", "24m + 24n", "Nothing is being added here. Multiply everything together.")],
    ["That's 24mn, with no times signs left.", "!24mn", { say:"That's twenty four m n, with no times signs left." }],
    ["When the letters match, use powers. The power tells you how many letters are multiplied.", "#2h^{3} × 5h^{4}", type("h³ × h⁴ is h to what power?", 7, "h³ is three h's multiplied, and h⁴ is four more.", { slips:[[12, "That's 3 × 4. Count the h's instead: three, then four more."]] })],
    ["Multiply the numbers to get 10. Add the powers to get 7.", "!10h^{7}"]),
  scene("Example 3: write an expression",
    ["A hall has x long tables with 8 seats each, and y round tables with 5 seats each.", "#x \"long\" | y \"round\""],
    ["Two long tables have 2 × 8 seats. So x long tables have x × 8, which is 8x.", "8 × x = 8x | 5 × y = 5y", pick("Which expression gives the total number of seats?", "8x + 5y", "13xy", "8x and 5y aren't like terms, so you can't join them.", "8 + 5", "That's one table of each. There are x long ones and y round ones.", "T = 8x + 5y", "That's a formula. An expression has no equals sign.")],
    ["Add the two parts together. An expression has no equals sign, so stop there.", "!8x + 5y"]),
  scene("Another way: test it with numbers",
    ["Not sure your answer is right? Pick easy numbers for the letters, and test it.", "#p = 10,  q = 1"],
    ["Put them into the question from example one. It comes to 35.", "60 + 3 − 20 − 8 = 35", type("Now test the answer. What is 4p − 5q?", 35, "4 × 10, then take away 5 × 1.", { slips:[[45, "The 5q is being taken away."]] })],
    ["Both give 35, so they agree. If they didn't match, you'd know there was a mistake.", "!4 × 10 − 5 × 1 = 35"]),
  scene("What examiners see",
    ["Someone simplifies an expression and gets this. It's right, and it's finished.", "#7b + 2c"],
    ["But examiners often see an extra step, where the two terms get squashed into one.", "9bc", { draw:s=>strike(s, "w1", .6), ask:pick("Why is 9bc wrong?", "7b and 2c aren't like terms", "It should be 14bc", "That's multiplying. These terms are being added.", "It should be 9b + c", "The 2 belongs to the c, so it can't move over to the b.") }],
    ["That extra step can lose you a mark. If the letters are different, leave the plus sign in.", "!7b + 2c \"is finished\""]),
  scene("Now you try",
    ["Your turn. Simplify this one, and watch the signs.", "#5x − 4y + 2x + y", pick("Choose the right answer.", "7x − 3y", "7x − 5y", "It's − 4y + y. Going up 1 from −4 gives −3.", "7x + 5y", "The 4y is being taken away.", "4xy", "x and y terms can't be joined into one.")],
    ["5 and 2 make 7. Then start at −4 and go up 1, to get −3.", "!7x − 3y"],
    ["Last one. Multiply these, and look after the powers.", "#6k^{2} × 3k^{5}", pick("Choose the right answer.", "18k⁷", "18k¹⁰", "Add the powers. Don't multiply them.", "9k⁷", "Multiply the 6 and the 3. Don't add them.", "18k² × k⁵", "You can go further. Join the two powers of k.")],
    ["6 × 3 = 18. Two k's and five more make seven.", "!18k^{7}"]) ]});

// ---------- Formulae ----------
const P1 = 10, bx = 20;       // one pound is 10 wide
const pill = (s, id, x, y, t, c = "a", w = 110)=>{ s.rect(id, x-w/2, y-28, w, 56, { fill:c, fade:.16, stroke:c, width:3, rx:9 }); s.text(id+"t", t, x, y+10, { size:29, bold:true }); };
add({ id:"gf-formulae", title:"Using and rearranging formulae", topics:["Formulae and substitution"], card:"C = 4h + 6", blurb:"Put numbers into a formula, work backwards, and change the subject.",
  prior:[
    { ...type("What is 3 × −4?", -12, "3 × 4 = 12. One of the numbers is negative, so what's the sign?", { slips:[[12, "A positive times a negative gives a negative."], [-1, "That's 3 + −4. This is a multiplication."]] }), why:"3 lots of −4 is −12.", see:"Place value, ordering and negatives" },
    { ...type("Solve 3x + 2 = 14", 4, "Take away 2 first, then divide by 3.", { label:"x =", slips:[[12, "That's 3x. Now divide by 3."]] }), why:"Take 2 from both sides to get 3x = 12. Then divide by 3, so x = 4.", see:"Linear equations and inequalities" } ],
  scenes:[
  scene({ title:"Example 1: put the number in", fig:true },
    ["Hiring a bike costs £6 to book, plus £4 for each hour. This formula gives the total cost.", "#C = 4h + 6", s=>{ s.rect("f", bx, 170, 6*P1, 56, { fill:"b", fade:.3, stroke:"b" }); s.text("ft", "£6", bx+30, 206, { size:24, bold:true }); s.text("fl", "to book", bx+30, 252, { size:20, c:"sub" }); s.at(.5, ()=>{ s.rect("h0", bx+60, 170, 4*P1, 56, { fill:"a", fade:.25, stroke:"a" }); s.text("h0t", "£4", bx+80, 206, { size:22, bold:true }); s.text("hl", "1 hour", bx+80, 156, { size:20, c:"sub" }); }); }],
    ["For 5 hours, put 5 in place of h. 4h means 4 × h, so write the times sign in.", "C = 4 × 5 + 6", { draw:s=>s.at(.3, ()=>{ s.hide("hl"); for(let i = 1; i<5; i++){ s.rect("h"+i, bx+60+i*40, 170, 40, 56, { fill:"a", fade:.25, stroke:"a" }); s.text("h"+i+"t", "£4", bx+80+i*40, 206, { size:22, bold:true }); } s.text("h5", "5 hours", bx+160, 156, { size:20, c:"sub" }); }), ask:type("How much is 5 hours?", 26, "Do 4 × 5 first, then add 6.", { label:"£", slips:[[51, "You've turned 4h into 45. It means 4 × 5."], [44, "You did 5 + 6 first. Multiply before you add."], [20, "That's just the hours. Add the £6 for booking."]] }) }],
    ["4 × 5 is 20, and 6 more makes 26. So it costs £26.", "!C = 26"]),
  scene("Example 2: negative numbers",
    ["Now find the value of x² + 5x when x is −3.", "#x^{2} + 5x | x = −3"],
    ["Put brackets round the negative number, so its sign can't get lost.", "(−3)^{2} + 5 × (−3)", type("What is (−3)²?", 9, "It means −3 × −3.", { slips:[[-9, "A negative times a negative is positive."], [-6, "That's −3 × 2. Squaring means −3 × −3."], [6, "Squaring means times by itself, not by 2."]] })],
    ["−3 × −3 is 9. And 5 × −3 is −15.", "9 − 15"],
    ["Start at 9 and go down 15. You pass zero and stop at −6.", "!9 − 15 = −6"]),
  scene("Example 3: work backwards",
    ["Back to the bikes. Another hire cost £34. That's the cost, so it goes in place of C.", "#34 = 4h + 6"],
    ["Get h on its own. Take 6 from both sides first.", "28 = 4h", type("How many hours was it?", 7, "4 times what makes 28?", { slips:[[142, "That uses 34 as the hours. It's the cost, so it goes in place of C."], [10, "Take the 6 away from 34. Don't add it."], [24, "4h means 4 × h, so divide by 4."]] })],
    ["Then divide both sides by 4. It was 7 hours.", "!h = 7"]),
  scene("Example 4: change the subject",
    ["\"Make h the subject\" means get h on its own. Use the same steps, but with letters.", "#C = 4h + 6"],
    ["Take 6 from both sides, just like before. You can't join C and 6, so leave them as C − 6.", "C − 6 = 4h", pick("What do you do next?", "Divide both sides by 4", "Subtract 4 from both sides", "4h means 4 × h, so undo it by dividing.", "Swap C and h over", "Swapping letters changes the formula. Do the same thing to both sides.")],
    ["Divide all of C − 6 by 4. Then write the whole answer, starting with h =.", "!h = @f{C − 6}{4}"]),
  scene({ title:"Another way: number machines", top:320 },
    ["You can draw the formula as a machine. h goes in, and C comes out.", "", s=>{ s.math("i", "h", 60, 90, { size:36, c:"a", bold:true }); s.arrow("p1", 85, 80, 152, 80); pill(s, "m1", 215, 80, "× 4"); s.arrow("p2", 275, 80, 362, 80); pill(s, "m2", 425, 80, "+ 6"); s.arrow("p3", 485, 80, 548, 80); s.math("o", "C", 580, 90, { size:36, c:"a", bold:true }); }],
    ["To find h, go back the other way, and do the opposite of each box.", "", { draw:s=>s.at(.25, ()=>{ s.math("o2", "C", 580, 220, { size:36, c:"b", bold:true }); s.arrow("q1", 548, 210, 488, 210); pill(s, "n1", 425, 210, "− 6", "b"); s.arrow("q2", 365, 210, 278, 210); pill(s, "n2", 215, 210, "?", "b"); }), ask:pick("What's the opposite of × 4?", "÷ 4", "− 4", "Subtracting undoes adding. Dividing undoes multiplying.", "× 4 again", "That would multiply by 4 twice.") }],
    ["You get the same answer. This works well when the letter you want appears once.", "!h = (C − 6) ÷ 4", s=>s.at(.1, ()=>{ s.retext("n2t", "÷ 4"); s.arrow("q3", 155, 210, 92, 210); s.math("i2", "h", 60, 220, { size:36, c:"b", bold:true }); })]),
  scene("What examiners see",
    ["Work out 7k when k is 2. Examiners often see the numbers put side by side, to make 72.", "#7k | 72", s=>strike(s, "w01", .7)],
    ["7k means 7 × k, so it's 14. Always write the times sign when you put a number in.", "!7 × 2 = 14"],
    ["Another common slip is with subtractions that start below zero, like this one.", "#−12 − 5", type("What is −12 − 5?", -17, "Start at −12 and go down 5 more.", { slips:[[-7, "That's going up 5. Taking away goes down."], [17, "These two minuses aren't next to each other, and nothing's being multiplied."], [7, "Start at −12 and go down, so it stays negative."]] })],
    ["You're below zero, and going down further. Two minuses only make a plus if they touch, or if you multiply or divide.", "!−12 − 5 = −17", { say:"You're already below zero, and going down further. Two minuses only make a plus if they're right next to each other, or if you're multiplying or dividing." }]),
  scene("Now you try",
    ["Your turn. Find the value of 7m − 3n, when m is 2 and n is −5.", "#7m − 3n | m = 2,  n = −5", type("What is the value?", 29, "7 × 2, then take away 3 × −5.", { slips:[[-1, "3 × −5 is −15, and taking away −15 is the same as adding 15."], [57, "7m is 7 × 2, not 72."], [87, "7m is 7 × 2, not 72."]] })],
    ["That's 14 take away −15. Those two minuses touch, so you add.", "!14 − (−15) = 29"],
    ["Last one. Make t the subject of this formula.", "#p = 3t − 8", pick("Which is right?", "t = (p + 8) ÷ 3", "t = (p − 8) ÷ 3", "Undo − 8 by adding 8.", "t = p + 8 ÷ 3", "This only divides the 8. All of p + 8 is divided by 3.", "t = 3p − 8", "That just swaps the letters. Do the opposite steps instead.")],
    ["Add 8 to both sides. Then divide everything by 3.", "!t = @f{p + 8}{3}"]) ]});

// ---------- Number machines ----------
// in ──> [box] ──> [box] ──> out, with the return journey drawn underneath by back()
const machine = (s, ops, i, o, y = 110)=>{ s.text("li", "input", 62, y-34, { size:20, c:"sub" }); s.text("lo", "output", 578, y-34, { size:20, c:"sub" }); if(i) s.text("i", i, 62, y+12, { size:36, c:"a", bold:true }); s.arrow("p1", 98, y, 152, y); pill(s, "m1", 215, y, ops[0]); s.arrow("p2", 275, y, 362, y); pill(s, "m2", 425, y, ops[1]); s.arrow("p3", 485, y, 540, y); if(o) s.text("o", o, 578, y+12, { size:36, c:"c", bold:true }); };
const mid = (s, t, y = 110)=>s.text("mid", t, 318, y-14, { size:26, c:"b", bold:true });
const back = (s, ops, y = 205)=>{ s.arrow("q1", 540, y, 488, y, { stroke:"b" }); s.arrow("q2", 362, y, 278, y, { stroke:"b" }); s.arrow("q3", 152, y, 98, y, { stroke:"b" }); pill(s, "n2", 425, y, ops[1], "b"); pill(s, "n1", 215, y, ops[0], "b"); };
const ends = (s, i, m, o, y = 205)=>{ if(o) s.text("bo", o, 578, y+12, { size:36, c:"b", bold:true }); if(m) s.text("bm", m, 322, y-14, { size:26, c:"b", bold:true }); if(i) s.text("bi", i, 62, y+12, { size:36, c:"b", bold:true }); };
add({ id:"gf-machines", title:"Number machines", topics:["Number machines"], card:"× 3  →  − 4", blurb:"Find the output, work back to the input, and fill in a missing box.",
  prior:[
    { ...pick("What undoes × 3?", "÷ 3", "− 3", "Subtracting undoes adding.", "× 3", "That multiplies by 3 again."), why:"Dividing undoes multiplying, so ÷ 3 undoes × 3." },
    { ...type("What is −2 + 6?", 4, "Start at −2 and go up 6.", { slips:[[8, "The 2 is negative. Start below zero, at −2."], [-8, "That's going down 6. Adding goes up."], [-4, "You go up past zero, so the answer is positive."]] }), why:"Start at −2 and go up 6. You pass zero and stop at 4.", see:"Place value, ordering and negatives" } ],
  scenes:[
  scene({ title:"Example 1: find the output", top:250 },
    ["A number goes in on the left. Each box changes it, and the answer comes out on the right.", "", s=>machine(s, ["× 3", "− 4"], "7", "?")],
    ["Finish the first box before you start the second one. 7 × 3 is 21.", "7 × 3 = 21", { draw:s=>s.at(.7, ()=>mid(s, "21")), ask:type("What comes out at the end?", 17, "21 goes into the second box. Take away 4.", { slips:[[21, "That's after the first box. Now do the second one."], [25, "The second box takes 4 away."]] }) }],
    ["Then 21 − 4 = 17, so the output is 17.", "!21 − 4 = 17", s=>s.at(.5, ()=>s.retext("o", "17"))]),
  scene({ title:"Example 2: adding comes first", top:250 },
    ["Careful here. The first box adds, and the second one multiplies.", "", { draw:s=>machine(s, ["+ 6", "× 5"], "−2", "?"), ask:type("What comes out?", 20, "Do the first box first: −2 + 6.", { slips:[[28, "You did 6 × 5 first. In a machine, always go box by box."], [40, "−2 + 6 is 4, not 8."], [-40, "Start at −2 and go up 6. That takes you to 4."]] }) }],
    ["−2 + 6 gives 4. Then multiply that 4 by 5.", "−2 + 6 = 4", s=>s.at(.35, ()=>mid(s, "4"))],
    ["So the output is 20. Go box by box, even when the adding comes first.", "!4 × 5 = 20", s=>s.at(.2, ()=>s.retext("o", "20"))]),
  scene({ title:"Example 3: find the input", top:290 },
    ["This time you know what came out. It's 29. What went in?", "", s=>machine(s, ["× 3", "− 4"], "?", "29")],
    ["Start at the output and go backwards. Do the opposite of each box.", "", { draw:s=>s.at(.4, ()=>{ ends(s, "", "", "29"); back(s, ["÷ 3", "+ 4"]); }), ask:type("What was the input?", 11, "Add 4 first, then divide by 3.", { slips:[[83, "You sent 29 forwards. It's the output, so go backwards."], [8.33, "Undo − 4 by adding 4."], [13.67, "Right opposites, wrong order. Undo the last box first."], [33, "One more step. Divide by 3."]] }) }],
    ["29 + 4 = 33. Then 33 ÷ 3 = 11.", "!29 + 4 = 33 | 33 ÷ 3 = 11", s=>{ s.at(.3, ()=>ends(s, "", "33", "")); s.at(.8, ()=>{ ends(s, "11", "", ""); s.retext("i", "11"); }); }],
    ["Check it by going forwards. 11 × 3 is 33, and take away 4 gives 29.", "~11 × 3 − 4 = 29"]),
  scene({ title:"Example 4: a missing box", top:250 },
    ["Here one box is empty. Fill in as much as you can from the left.", "", { draw:s=>machine(s, ["× 2", "?"], "6", "36"), ask:type("What number comes out of the first box?", 12, "The input is 6, and the first box is × 2.", { slips:[[72, "36 is the output. Start from the input, and work out 6 × 2."], [18, "Start from the input, not the output. What is 6 × 2?"], [6, "6 is what goes in. It has to go through × 2."]] }) }],
    ["12 goes in, and 36 comes out. So the box could be + 24, or it could be × 3.", "!12 + 24 = 36 | 12 × 3 = 36", s=>{ s.at(.1, ()=>mid(s, "12")); s.at(.6, ()=>s.retext("m2t", "+ 24")); }]),
  scene({ title:"Another way: use algebra", top:225 },
    ["Call the input x. After the first box it's 3x, and after the second it's 3x − 4.", "", s=>{ machine(s, ["× 3", "− 4"], "", "", 90); s.math("ax", "x", 62, 102, { size:36, c:"a" }); s.at(.35, ()=>s.math("a3", "3x", 318, 76, { size:26, c:"b" })); s.at(.75, ()=>s.math("a4", "3x − 4", 590, 100, { size:26, c:"c", fit:76 })); }],
    ["That helps with harder questions. When is the output the same as the input?", "#3x − 4 = x", type("Solve 3x − 4 = x", 2, "Take x from both sides, then add 4.", { label:"x =", slips:[[1, "Take x from 3x and you have 2x, not 4x."], [4, "That's 2x. Now divide by 2."], [-2, "The − 4 becomes + 4 on the other side."]] })],
    ["Take away x and add 4, and you get 2x = 4. So x is 2.", "!2x = 4 | x = 2"]),
  scene({ title:"What examiners see", top:290 },
    ["This machine gives an output of 42. Examiners often see 42 put in at the start instead.", "", { draw:s=>{ machine(s, ["+ 3", "× 6"], "", ""); s.at(.7, ()=>{ s.text("bad", "42", 62, 122, { size:36, c:"bad", bold:true }); s.line("badx", 38, 110, 86, 110, { stroke:"bad", width:3.5 }); }); }, ask:pick("Where should the 42 go?", "On the right, coming out", "On the left, going in", "42 is the output, so it's what comes out.", "In the first box", "The boxes hold the steps, not the output.") }],
    ["The output is on the right, so work back from there. Undo the last box first.", "42 ÷ 6 = 7 | 7 − 3 = 4", s=>{ s.hide("bad", "badx"); s.text("o42", "42", 578, 122, { size:36, c:"c", bold:true }); s.at(.45, ()=>{ ends(s, "", "", "42"); back(s, ["− 3", "÷ 6"]); }); s.at(.8, ()=>{ ends(s, "4", "7", ""); s.text("i4", "4", 62, 122, { size:36, c:"a", bold:true }); }); }],
    ["Another one is writing 3 in an empty box, instead of × 3. The box needs the sign too.", "!\"write\" × 3, \"not just\" 3"]),
  scene({ title:"Now you try", top:250 },
    ["Your turn. What's the output of this machine?", "", { draw:s=>machine(s, ["÷ 2", "+ 9"], "14", "?"), ask:type("What is the output?", 16, "Halve 14 first, then add 9.", { slips:[[11.5, "You added 9 first. Go through the boxes from the left."], [7, "That's after the first box. Now add 9."]] }) }],
    ["14 ÷ 2 is 7. Then 7 + 9 = 16.", "!14 ÷ 2 = 7 | 7 + 9 = 16", s=>{ mid(s, "7"); s.at(.6, ()=>s.retext("o", "16")); }],
    ["Last one. The output is −2. What was the input?", "", { draw:s=>{ s.hide("mid", "w0", "w01"); s.retext("m1t", "× 4"); s.retext("m2t", "− 10"); s.retext("i", "?"); s.retext("o", "−2"); }, ask:type("What was the input?", 2, "Go backwards. Add 10, then divide by 4.", { slips:[[-3, "Undo − 10 by adding 10."], [-18, "You sent −2 forwards. It's the output, so go backwards."], [8, "One more step. Divide by 4."], [-2, "−2 + 10 is 8, which is positive."]] }) }],
    ["Add 10 to get 8. Then divide by 4 to get 2.", "!−2 + 10 = 8 | 8 ÷ 4 = 2", s=>s.at(.8, ()=>s.retext("i", "2"))]) ]});

// ---------- Sequences ----------
const cross = (s, id, n, x, y, d = 14)=>{ s.dot(id+"c", x, y, 6, { fill:"b" }); for(let k = 1; k<=n; k++) [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([a, b], j)=>s.dot(id+k+j, x+a*k*d, y+b*k*d, 5.5, { fill:"a" })); s.text(id+"t", String(n), x, 275, { size:22, c:"sub" }); };
const cols = [270, 350, 430, 510], line4 = (s, id, label, y, v, c)=>{ s.math(id, label, 150, y, { size:27, c }); v.forEach((t, i)=>s.text(id+i, String(t), cols[i], y, { size:30, c, bold:c!=="sub" })); };
add({ id:"gf-sequences", title:"Sequences and the nth term", topics:["Sequences"], subjects:"gcse-maths-", practise:both("Sequences"), card:"5, 9, 13, …, 4n + 1", blurb:"Find the nth term, use it, and spot whether a number is in a sequence.",
  prior:[
    { ...type("What is 4 × 5 + 1?", 21, "Multiply before you add.", { slips:[[24, "You added first. Do 4 × 5, then add 1."]] }), why:"Multiply first. 4 × 5 = 20, and one more is 21.", see:"Order of operations" },
    { ...pick("What does 3n mean?", "3 × n", "3 + n", "A number next to a letter means multiply.", "A number in the thirties", "The n isn't a digit. It stands for a number."), why:"A number next to a letter means multiply, so 3n is 3 × n.", see:"Expressions and simplifying" } ],
  scenes:[
  scene({ title:"What's an nth term?", fig:true },
    ["Here are three patterns made of dots. Each one is a cross.", "#5, 9, 13, …", s=>{ cross(s, "p", 1, 45, 200); cross(s, "q", 2, 130, 200); s.at(.3, ()=>cross(s, "r", 3, 240, 200)); s.text("cap", "pattern number", 160, 310, { size:20, c:"sub" }); }],
    ["Each new cross has one more dot on every arm. That's 4 more dots each time.", "\"add 4 each time\"", type("How many dots are in pattern 5?", 21, "Pattern 4 has 13 + 4 = 17. Keep going.", { slips:[[17, "That's pattern 4. Go one more."]] })],
    ["Pattern n has 4 arms of n dots, and 1 in the middle. So the nth term is 4n + 1.", "!4n + 1", { say:"Pattern n has four arms with n dots on each, and one dot in the middle. So the nth term is four n plus one.", draw:s=>s.at(.6, ()=>s.pulse("pc", "qc", "rc")) }]),
  scene({ title:"Example 1: find the nth term", top:312 },
    ["Find the nth term of this sequence. That's a rule that turns a term's position, n, into the term.", "", { say:"Find the nth term of this sequence. That's a rule that turns a term's position, which we call n, into the term.", draw:s=>{ line4(s, "n", "n", 80, [1, 2, 3, 4], "sub"); s.line("hl", 90, 98, 550, 98, { stroke:"line", width:2 }); s.at(.3, ()=>line4(s, "t", `"term"`, 220, [8, 11, 14, 17], "a")); } }],
    ["It goes up by 3 each time. So compare it with the 3 times table, which is 3n.", "", { draw:s=>{ s.at(.1, ()=>[310, 390, 470].forEach((x, i)=>s.text("d"+i, "+3", x, 250, { size:20, c:"sub" }))); s.at(.5, ()=>line4(s, "m", "3n", 145, [3, 6, 9, 12], "b")); }, ask:type("What do you add to get from 3 to 8, and from 6 to 11?", 5, "8 − 3 = ?", { slips:[[3, "That's the gap along the row. Look down the columns."]] }) }],
    ["Every term is 5 more than the 3 times table. So the rule is 3n + 5.", "!3n + 5", s=>s.at(.2, ()=>cols.forEach((x, i)=>s.text("e"+i, "+5", x, 183, { size:20, c:"c", bold:true })))],
    ["Check it with the first term. When n is 1, you get 8, which is right.", "3 × 1 + 5 = 8"]),
  scene("Example 2: use the nth term",
    ["A different sequence has this nth term. Find its 20th term.", "#5n − 2", type("What's the 20th term?", 98, "Put 20 in place of n.", { slips:[[518, "5n means 5 × 20, not 520."], [90, "You took away 2 first. Do 5 × 20, then take away 2."], [100, "Now take away 2."]] })],
    ["Put 20 in place of n. You don't need to list all 20 terms.", "5 × 20 − 2 = 98"],
    ["Is 114 in this sequence? Make the rule equal 114, and see if n is a whole number.", "#5n − 2 = 114", pick("5n would have to be 116. Is 114 in the sequence?", "No", "Yes", "116 isn't in the 5 times table, so n isn't a whole number.")],
    ["n comes out as 23.2. There's no term number 23.2, so 114 isn't in the sequence.", "!n = 116 ÷ 5 = 23.2"]),
  scene("Example 3: Fibonacci-type",
    ["In a Fibonacci-type sequence, you add the last two terms to get the next one.", "#2, x, …"],
    ["So the third term is 2 + x. Add x to that, and the fourth is 2 + 2x.", "2, x, 2 + x, 2 + 2x", { say:"So the third term is two plus x. Add x to that, and the fourth is two plus two x.", ask:type("The fourth term is 20. What is x?", 9, "Solve 2 + 2x = 20.", { label:"x =", slips:[[18, "That's 2x. Now halve it."], [11, "Take 2 away from 20 before you halve."]] }) }],
    ["2x is 18, so x is 9. Check it by writing out the sequence.", "!2, 9, 11, 20"]),
  scene("Another way: step back one",
    ["Here's a quicker way to find an nth term. This sequence goes down by 4.", "#19, 15, 11, 7"],
    ["Going down by 4 means −4n. Now step back one place, to the term before the first.", "−4n", type("What number comes before 19?", 23, "The sequence goes down by 4, so going back you add 4.", { slips:[[15, "That's the next one along. Go back, not forwards."], [20, "The steps are 4, not 1."]] })],
    ["It's 23. That's the number to put with −4n. This is quickest when a sequence goes down.", "!23 − 4n"]),
  scene("What examiners see",
    ["This sequence goes up by 6. Examiners often see n + 6 as the nth term.", "#7, 13, 19, 25 | n + 6", s=>strike(s, "w01", .75)],
    ["But n + 6 gives 7, 8, 9, which only goes up by 1. Going up by 6 means 6n.", "6n", type("The first term is 7. So it's 6n plus what?", 1, "When n = 1, 6n is 6. You need 7.", { slips:[[7, "6 + 7 would be 13. You need 7."]] })],
    ["So it's 6n + 1. Test your rule on the first two terms every time.", "!6n + 1"]),
  scene("Now you try",
    ["Your turn. Find the nth term of this sequence.", "#5, 14, 23, 32", pick("Which is the nth term?", "9n − 4", "n + 9", "That only goes up by 1 each time.", "9n + 5", "When n = 1, that gives 14, but the first term is 5.", "41", "That's the next term. The nth term is a rule with n in it.")],
    ["It goes up by 9, so start with 9n. The first term is 5, which is 4 less than 9.", "!9n − 4"],
    ["Last one. The nth term of a sequence is 6n + 5. Which term is equal to 77?", "#6n + 5 = 77", type("Which term is it?", 12, "Take away 5, then divide by 6.", { slips:[[467, "That's the 77th term. Here 77 is the term itself."], [72, "That's 6n. Now divide by 6."]] })],
    ["6n is 72, so n is 12. It's the 12th term.", "!n = 12"]) ]});

// ---------- Simultaneous equations ----------
const Q = 38;                  // one pound is 38 wide: pasty £2.50, juice £2
const food = (s, id, x, y, k)=>{ const w = (k==="p" ? 2.5 : 2)*Q; s.rect(id, x, y, w, 50, { fill:k==="p" ? "a" : "b", fade:.25, stroke:k==="p" ? "a" : "b" }); s.text(id+"t", k==="p" ? "pasty" : "juice", x+w/2, y+33, { size:22 }); };
add({ id:"gf-simultaneous", title:"Simultaneous equations", topics:["Simultaneous equations"], subjects:"gcse-maths-", practise:both("Simultaneous equations"), card:"5x + 2y = 24,  3x + 2y = 16", blurb:"Find two unknowns at once, by making one of them disappear.",
  prior:[
    { ...type("2x + y = 10 and x = 3. What is y?", 4, "2x is 6. What do you add to get 10?", { label:"y =", slips:[[7, "2x means 2 × 3, which is 6."], [-13, "2x is 6, not 23."]] }), why:"2 × 3 = 6, and 6 + 4 = 10. So y = 4.", see:"Formulae and substitution" },
    { ...pick("Multiply x + 2y by 3", "3x + 6y", "3x + 2y", "The 2y needs multiplying as well.", "x + 6y", "The x needs multiplying as well.", "9xy", "x and 2y aren't like terms, so they can't be joined."), why:"Multiply both terms by 3. That gives 3x + 6y.", see:"Expanding and factorising" } ],
  scenes:[
  scene({ title:"Two facts, two unknowns", fig:true },
    ["Two pasties and a juice cost £7. We don't know the prices yet, so call them p and j.", "#2p + j = 7", s=>{ food(s, "a1", 20, 110, "p"); food(s, "a2", 115, 110, "p"); food(s, "a3", 210, 110, "j"); s.text("ta", "£7", 153, 98, { size:24, bold:true }); }],
    ["One pasty and a juice cost £4.50.", "#p + j = 4.50", { say:"One pasty and a juice cost four pounds fifty.", draw:s=>{ food(s, "b2", 115, 220, "p"); food(s, "b3", 210, 220, "j"); s.text("tb", "£4.50", 200, 208, { size:24, bold:true }); }, ask:type("What does one pasty cost?", 2.5, "Compare the two orders. What's extra in the first one?", { label:"£", slips:[[2, "That's the juice. Which one is extra in the first order?"], [11.5, "Take the smaller cost away from the bigger one."]] }) }],
    ["The only difference is one pasty, so that's £2.50. It leaves £2 for the juice.", "!p = 2.50 | j = 2", { say:"The only difference is one pasty, so that's two pounds fifty. It leaves two pounds for the juice.", draw:s=>s.at(.15, ()=>{ s.path("br", "M20 176L20 186L115 186L115 176", { stroke:"c", width:3 }); s.text("bt", "£2.50", 67, 210, { size:24, c:"c", bold:true }); }) }]),
  scene("Example 1: subtract",
    ["Now with x and y. We want the one pair of numbers that works in both equations.", "#5x + 2y = 24"],
    ["Both have + 2y. If you subtract one equation from the other, the y terms disappear.", "#3x + 2y = 16", pick("Take the second equation from the first. What's left?", "2x = 8", "8x = 40", "That adds them. The y terms wouldn't disappear.", "2x + 4y = 8", "2y take away 2y is zero.")],
    ["Now there's only one letter. 2x is 8, so x is 4.", "2x = 8 | x = 4"],
    ["Put 4 in place of x in one of the first two equations, to find y.", "12 + 2y = 16", type("What is y?", 2, "2y = 16 − 12", { label:"y =", slips:[[4, "That's 2y. Now halve it."], [14, "Take 12 from 16, then halve."]] })],
    ["So x is 4 and y is 2. In the other equation, 20 + 4 makes 24, so it's right.", "!x = 4,  y = 2"]),
  scene("Example 2: multiply first",
    ["Sometimes nothing matches yet. This one has 3y, but the next one has just y.", "#4x − 3y = 11"],
    ["So make them match. Multiply every part of the second equation by 3.", "#x + y = 8", pick("What does x + y = 8 become?", "3x + 3y = 24", "3x + 3y = 8", "The 8 needs multiplying too.", "x + 3y = 24", "The x needs multiplying too.")],
    ["Now one has − 3y and the other has + 3y. The signs are different, so add the equations.", "3x + 3y = 24", type("Add them. 7x equals what?", 35, "11 + 24", { label:"7x =", slips:[[13, "That's subtracting. Add 11 and 24."], [-13, "That's subtracting. Add 11 and 24."]] })],
    ["7x is 35, so x is 5. Then 5 + y = 8, so y is 3.", "!x = 5,  y = 3"]),
  scene({ title:"Another way: use a graph", fig:true },
    ["Every point on this line fits x + y = 6.", "#x + y = 6", s=>{ const g = s.gr = graph(s, "g", [30, 80, 255, 255], [-1, 7], [-2, 6]); let d = ""; for(let i = -1; i<=7; i++) d += `M${g.X(i)} 80V335`; for(let i = -2; i<=6; i++) d += `M30 ${g.Y(i)}H285`; s.path("grid", d, { stroke:"line", width:1, ms:200 }); [2, 4, 6].forEach(i=>s.text("x"+i, String(i), g.X(i), g.Y(0)+18, { size:16, c:"sub" })); [2, 4].forEach(i=>s.text("y"+i, String(i), g.X(0)-11, g.Y(i)+6, { size:16, c:"sub" })); s.math("ax", "x", 293, g.Y(0)+6, { size:20, c:"sub" }); s.math("ay", "y", g.X(0), 70, { size:20, c:"sub" }); g.curve("a", x=>6-x, { stroke:"a", from:0 }); s.math("l1", "x + y = 6", g.X(1.1), g.Y(5.2), { size:19, c:"a", align:"left" }); }],
    ["And every point on this one fits y = x − 2. The answer fits both, so it's where they cross.", "#y = x − 2", { draw:s=>{ s.gr.curve("b", x=>x-2, { stroke:"b", from:0 }); s.math("l2", "y = x − 2", s.gr.X(4.9), s.gr.Y(2.25), { size:19, c:"b", align:"left" }); s.at(.8, ()=>s.gr.dot("p", 4, 2)); }, ask:type("What is x where the lines cross?", 4, "Read down from the crossing point to the x-axis.", { label:"x =", slips:[[2, "That's y. Read down to the x-axis for x."]] }) }],
    ["x is 4 and y is 2. If the question gives you the graph, read the answer off it.", "!x = 4,  y = 2"]),
  scene("What examiners see",
    ["Double every part of this equation. Examiners often see one part left out.", "#2x + 5y = 19"],
    ["Here the 19 hasn't been doubled, so the rest of the working can't come out right.", "4x + 10y = 19", { draw:s=>strike(s, "w1", .6), ask:type("What should the right-hand side be?", 38, "Double 19.") }],
    ["Both sides have to be doubled to stay equal.", "!4x + 10y = 38"],
    ["Before you move on, put your x and y back into both equations. It helps you catch slips.", "~\"check it in both equations\""]),
  scene("Now you try",
    ["Your turn. Solve these two equations.", "#3x + y = 19 | x + y = 9", type("What is x?", 5, "Both have + y, so subtract. You get 2x = 10.", { label:"x =", slips:[[4, "That's y. The question asks for x."], [10, "That's 2x. Now halve it."], [7, "Subtract the equations, because both have + y."]] })],
    ["Subtract to get 2x = 10, so x is 5. Then y must be 4.", "!x = 5,  y = 4"],
    ["Last one. 2 adults and 3 children pay £36. 1 adult and 1 child pay £15.", "#2a + 3c = 36 | a + c = 15", { say:"Last one. Two adults and three children pay thirty six pounds. One adult and one child pay fifteen pounds.", ask:type("How much is a child's ticket?", 6, "Double the second equation. Then compare it with the first.", { label:"£", slips:[[9, "That's the adult ticket. Read what the question asks for."], [21, "Double all of the second equation before you subtract."]] }) }],
    ["Double the second one, so 2 adults and 2 children pay £30.", "2a + 2c = 30"],
    ["The first group has one more child, and pays £6 more. So a child is £6, and an adult is £9.", "!c = 6,  a = 9"]) ]});
}

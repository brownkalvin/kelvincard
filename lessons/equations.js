{
// A set of scales: the beam turns about its centre and the pans hang level from its ends.
const tilt = (s, deg)=>{ const dy = Math.sin(deg*Math.PI/180)*190; s.to("beam", { r:deg }, 700); s.to("L", { y:-dy }, 700); s.to("R", { y:dy }, 700); };
const weight = (s, id, x, y, side)=>s.dot(id, x, y, 13, { fill:"b", in:side });
const scales = s=>{
  s.path("stand", "M320 350L320 110M260 350L380 350", { width:6, stroke:"sub" });
  s.add("beam", "path", { d:"M-190 0L190 0", x:320, y:110 }, { stroke:"ink", width:7, fill:null });
  s.group("L"); s.group("R");
  for(const [k, x] of [["L", 130], ["R", 510]]) s.path("pan"+k, `M${x} 110L${x-88} 252M${x} 110L${x+88} 252M${x-98} 254L${x+98} 254`, { width:4, in:k });
};
const spots = [[446, 238], [474, 238], [502, 238], [530, 238], [558, 238], [460, 211], [488, 211], [516, 211]];
LESSONS.push({
  id:"equations", group:"GCSE Maths", subjects:"gcse-maths-", topics:["Linear equations and inequalities"], title:"Solving linear equations", tier:"Foundation and Higher",
  blurb:"Keep both sides balanced: two-step equations, x on both sides, and brackets.",
  practise:[["gcse-maths-foundation", "Linear equations and inequalities", "Foundation"], ["gcse-maths-higher", "Linear equations and inequalities", "Higher"]],
  art:`<g fill="none" stroke="var(--ink)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M200 146V38M170 146h60M90 38h220M90 38l-38 66M90 38l38 66M46 105h88M310 38l-38 66M310 38l38 66M266 105h88"/></g><rect x="60" y="67" width="36" height="36" rx="5" fill="var(--a)"/><text x="78" y="93" text-anchor="middle" font-size="24" font-style="italic" fill="var(--panel)">x</text><g fill="var(--b)"><circle cx="110" cy="95" r="8"/><circle cx="284" cy="95" r="8"/><circle cx="302" cy="95" r="8"/><circle cx="320" cy="95" r="8"/><circle cx="338" cy="95" r="8"/></g>`,
  prior:[
    { ...type("What is 7 − 12?", -5, "Start at 7 and count down 12.", { slips:[[5, "That's 12 − 7. Going down from 7 takes you below zero."]] }), why:"7 − 12 = −5. Counting down 12 from 7 takes you past zero." },
    { ...pick("Simplify 5x − 2x", "3x", "3", "The x is still there: 5 lots of x take away 2 lots of x.", "7x", "That's adding."), why:"5x − 2x = 3x: five lots of x take away two lots of x.", see:"Linear equations and inequalities" },
  ],
  scenes:[
  { title:"Keep it balanced", steps:[
    { sub:"An equation says that two things are equal. Think of it as a set of scales that balances.", do(s){ scales(s); } },
    { sub:"On the left there's a mystery box, x, and three weights. On the right there are eight weights.", say:"On the left there's a mystery box, x, and three weights. On the right, there are eight weights.", do(s){
      s.rect("box", 48, 190, 60, 60, { fill:"a", rx:8, in:"L" }); s.text("bx", "*x*", 78, 231, { c:"panel", size:36, in:"L" });
      s.at(.35, ()=>[0, 1, 2].forEach(i=>weight(s, "l"+i, 130+i*29, 238, "L")));
      s.at(.7, ()=>spots.forEach(([x, y], i)=>weight(s, "r"+i, x, y, "R"))); } },
    { sub:"Written as an equation, that's x + 3 = 8.", say:"Written as an equation, that's x plus three equals eight.", do(s){ s.at(.35, ()=>s.eq("e1", "*x* + 3", "8", 58, { size:40 })); } },
    { sub:"What happens if I take three weights off the left side only?", do(s){ s.at(.45, ()=>{ ["l0", "l1", "l2"].forEach(i=>s.to(i, { y:300, o:0 }, 600)); }); s.at(.75, ()=>tilt(s, 9)); } },
    { sub:"It tips over. The two sides aren't equal any more.", do(s){ s.dim("e1"); } },
    { sub:"So there's one rule: whatever you do to one side, do the same to the other.", do(){} },
    { sub:"Take three off the right as well, and it balances again. The box must weigh five.", do(s){
      s.at(.12, ()=>{ ["r5", "r6", "r7"].forEach(i=>s.to(i, { y:150, o:0 }, 600)); }); s.at(.3, ()=>tilt(s, 0));
      s.at(.65, ()=>{ s.hide("e1"); s.eq("e2", "*x*", "5", 58, { size:42, c:"c", bold:true }); }); },
      ask:{ q:"Which move gets x on its own in x + 7 = 12?", options:[["Subtract 7 from both sides", true], ["Subtract 7 from the left side only", "Then the scales tip over. The other side needs the same change."], ["Add 7 to both sides", "That keeps it balanced, but gives x + 14 = 19. You want the 7 to disappear."]] } },
    { sub:"Subtracting seven from both sides leaves x = 5.", say:"Subtracting seven from both sides leaves x equals five.", do(s){ s.hide("e2"); s.at(.25, ()=>s.text("q", "*x* + 7 − 7 = 12 − 7", 320, 58, { size:36 })); s.at(.7, ()=>{ s.hide("q"); s.eq("e3", "*x*", "5", 58, { size:42, c:"c", bold:true }); }); } },
  ]},
  { title:"Example 1: two steps", steps:[
    { sub:"Worked example one. Solve 3x + 4 = 19.", say:"Worked example one. Solve three x plus four equals nineteen.", do(s){ s.eq("e1", "3*x* + 4", "19", 60); } },
    { sub:"Start with what's happened to x. It was multiplied by 3, then 4 was added, and that made 19.", say:"Start with what's happened to x. It was multiplied by three, then four was added, and that made nineteen.", do(s){
      const y = 340, box = (id, t, x, c)=>{ s.rect(id+"b", x-38, y-27, 76, 52, { fill:c, fade:.16, rx:12 }); s.text(id, t, x, y+9, { size:27, c }); };
      box("f0", "*x*", 95, "a"); s.at(.42, ()=>{ s.arrow("g1", 140, y, 200, y); box("f1", "× 3", 245, "b"); }); s.at(.65, ()=>{ s.arrow("g2", 290, y, 350, y); box("f2", "+ 4", 395, "b"); }); s.at(.85, ()=>{ s.arrow("g3", 440, y, 500, y); box("f3", "19", 545, "a"); }); },
      ask:{ q:"To get back to x, what should we undo first?", options:[["The + 4, by subtracting 4 from both sides", true], ["The × 3, by dividing both sides by 3", "You could, but you'd have to divide the 4 by 3 as well, and that brings in fractions. Undo the last thing first."], ["Neither, just guess values of x", "That can work for easy numbers, but it won't get you far with harder ones."]] } },
    { sub:"Work backwards. Adding 4 happened last, so it comes off first.", say:"Work backwards. Adding four happened last, so it comes off first.", do(s){ s.at(.3, ()=>{ ["g1", "g2", "g3"].forEach(i=>s.hide(i)); s.arrow("h3", 500, 340, 440, 340, { stroke:"c" }); s.retext("f2", "− 4"); s.colour("f2", "c"); s.colour("f2b", "c"); s.pulse("f2"); }); } },
    { sub:"Subtract 4 from both sides. On the left, the 4s cancel. On the right, 19 − 4 = 15.", say:"Subtract four from both sides. On the left, the fours cancel. On the right, nineteen minus four is fifteen.", do(s){ s.both("o1", "− 4", 100); s.at(.45, ()=>{ s.eq("e2", "3*x*", "15", 142); }); s.at(.75, ()=>s.pulse("e2R")); } },
    { sub:"3x means 3 times x, so divide both sides by 3.", say:"Three x means three times x, so divide both sides by three.", do(s){ s.at(.5, ()=>{ s.both("o2", "÷ 3", 184); s.arrow("h2", 350, 340, 290, 340, { stroke:"c" }); s.retext("f1", "÷ 3"); s.colour("f1", "c"); s.colour("f1b", "c"); }); },
      ask:{ q:"So what is x?", label:"x =", answer:5, hint:"Work out 15 ÷ 3.", slips:[[45, "That's 15 × 3. To undo × 3, divide by 3."], [12, "That's 15 − 3. 3x means 3 times x, so divide."]] } },
    { sub:"15 ÷ 3 = 5, so x = 5.", say:"Fifteen divided by three is five, so x equals five.", do(s){ s.at(.45, ()=>{ s.eq("e3", "*x*", "5", 226, { c:"c", bold:true, size:40 }); s.arrow("h1", 200, 340, 140, 340, { stroke:"c" }); }); } },
    { sub:"Always check. Put 5 back into the original: 3 × 5 + 4 = 19. It works.", say:"Always check. Put five back into the original. Three fives are fifteen, plus four is nineteen. It works.", do(s){ s.at(.3, ()=>s.text("chk", "3 × 5 + 4 = 19  ✓", 320, 284, { size:28, c:"c" })); } },
  ]},
  { title:"Example 2: x on both sides", steps:[
    { sub:"Worked example two. Solve 5x − 3 = 2x + 9.", say:"Worked example two. Solve five x minus three equals two x plus nine.", do(s){ s.eq("e1", "5*x* − 3", "2*x* + 9", 52); } },
    { sub:"There's an x on both sides, so collect the x's together first.", say:"There's an x on both sides, so collect the exes together first.", do(s){ s.at(.2, ()=>{ s.colour("e1L", "a"); s.colour("e1R", "a"); }); } },
    { sub:"2x is the smaller amount, so take 2x away from both sides.", say:"Two x is the smaller amount, so take two x away from both sides.", do(s){ s.at(.5, ()=>s.both("o1", "− 2*x*", 92)); },
      ask:{ q:"What does the left side, 5x − 3, become?", options:[["3x − 3", true], ["3 − 3", "5x − 2x is 3x, not 3. The x is still there."], ["7x − 3", "That adds 2x. We're taking it away."]] } },
    { sub:"5x − 2x = 3x, and the 2x on the right has gone. That leaves 3x − 3 = 9.", say:"Five x minus two x is three x, and the two x on the right has gone. That leaves three x minus three equals nine.", do(s){ s.at(.55, ()=>s.eq("e2", "3*x* − 3", "9", 134)); } },
    { sub:"Now it's a two-step equation. Undo the − 3 by adding 3 to both sides.", say:"Now it's a two step equation. Undo the minus three by adding three to both sides.", do(s){ s.at(.55, ()=>s.both("o2", "+ 3", 174)); s.at(.85, ()=>s.eq("e3", "3*x*", "12", 216)); },
      ask:{ q:"3x = 12. What is x?", label:"x =", answer:4, hint:"3 times something makes 12.", slips:[[9, "That's 12 − 3. 3x means 3 times x, so divide."], [36, "That's 12 × 3. Divide instead."]] } },
    { sub:"Divide both sides by 3, and x = 4.", say:"Divide both sides by three, and x equals four.", do(s){ s.both("o3", "÷ 3", 256); s.at(.5, ()=>s.eq("e4", "*x*", "4", 300, { c:"c", bold:true, size:40 })); } },
    { sub:"Check both sides. 5 × 4 − 3 = 17, and 2 × 4 + 9 = 17. They match.", say:"Check both sides. Five fours are twenty, minus three is seventeen. Two fours are eight, plus nine is seventeen. They match.", do(s){ s.at(.15, ()=>s.text("c1", "5 × 4 − 3 = 17", 180, 362, { size:27, c:"c" })); s.at(.55, ()=>s.text("c2", "2 × 4 + 9 = 17", 460, 362, { size:27, c:"c" })); } },
  ]},
  { title:"Example 3: brackets", steps:[
    { sub:"Worked example three. Solve 4(x − 2) = 20.", say:"Worked example three. Solve four, brackets, x minus two, equals twenty.", do(s){ s.eq("e1", "4(*x* − 2)", "20", 60); } },
    { sub:"The 4 multiplies everything in the bracket, so multiply out first.", say:"The four multiplies everything in the bracket, so multiply out first.", do(s){ s.at(.2, ()=>{ s.path("j1", "M166 32C176 12 196 12 206 30", { stroke:"b", width:3 }); s.path("j2", "M166 32C186 -6 252 -6 272 30", { stroke:"b", width:3 }); }); },
      ask:{ q:"What is 4(x − 2) multiplied out?", options:[["4x − 8", true], ["4x − 2", "The 4 multiplies the 2 as well."], ["4x − 6", "4 × 2 is 8. Multiply, don't add."]] } },
    { sub:"4 × x = 4x, and 4 × −2 = −8. So 4x − 8 = 20.", say:"Four times x is four x, and four times minus two is minus eight. So four x minus eight equals twenty.", do(s){ s.at(.6, ()=>s.eq("e2", "4*x* − 8", "20", 132)); } },
    { sub:"Add 8 to both sides to get 4x = 28.", say:"Add eight to both sides, to get four x equals twenty eight.", do(s){ s.both("o1", "+ 8", 172); s.at(.5, ()=>s.eq("e3", "4*x*", "28", 212)); } },
    { sub:"Then divide both sides by 4. So x = 7.", say:"Then divide both sides by four. So x equals seven.", do(s){ s.both("o2", "÷ 4", 252); s.at(.6, ()=>s.eq("e4", "*x*", "7", 294, { c:"c", bold:true, size:40 })); } },
    { sub:"Check: 7 − 2 = 5, and 4 × 5 = 20.", say:"Check. Seven minus two is five, and four fives are twenty.", do(s){ s.at(.3, ()=>s.text("c1", "4 × (7 − 2) = 4 × 5 = 20  ✓", 320, 360, { size:27, c:"c" })); } },
  ]},
  scene({ title:"Another way: divide first", gap:56 },
    ["Here's another way to solve 4(x − 2) = 20, without multiplying out.", "#4(x − 2) = 20"],
    ["The whole bracket is multiplied by 4. So undo that first, and divide both sides by 4.", "x − 2 = 5"],
    ["Then add 2 to both sides. x = 7, just like before.", "!x = 7"],
    ["This is quicker when the number outside divides exactly into the other side, as 4 goes into 20.", "~20 ÷ 4 = 5"],
    ["For 3(x + 1) = 10, multiplying out is easier, because 10 ÷ 3 isn't a whole number.", "~3(x + 1) = 10   \"multiply out\""]),
  { title:"Now you try", steps:[
    { sub:"Your turn. Question one: solve 2x + 7 = 21.", say:"Your turn. Question one. Solve two x plus seven equals twenty one.", do(s){ s.text("n", "Question 1", 320, 50, { size:26, c:"sub" }); s.eq("e1", "2*x* + 7", "21", 120, { size:42 }); },
      ask:{ q:"Solve 2x + 7 = 21", label:"x =", answer:7, hint:"Undo the + 7 first, then the × 2.", slips:[[14, "That's 2x. Now halve it."], [28, "You added 7. Subtract it instead."]] } },
    { sub:"Take 7 from both sides to get 2x = 14, then halve it. x = 7.", say:"Take seven from both sides to get two x equals fourteen, then halve it. x equals seven.", do(s){ s.at(.2, ()=>{ s.both("o1", "− 7", 175); s.eq("e2", "2*x*", "14", 225, { size:42 }); }); s.at(.62, ()=>{ s.both("o2", "÷ 2", 280); s.eq("e3", "*x*", "7", 330, { size:42, c:"c", bold:true }); }); } },
    { sub:"Question two: solve 7x − 5 = 3x + 19.", say:"Question two. Solve seven x minus five equals three x plus nineteen.", do(s){ ["n", "e1", "e2", "e3", "o11", "o12", "o21", "o22"].forEach(i=>s.hide(i)); s.text("n2", "Question 2", 320, 40, { size:26, c:"sub" }); s.eq("f1", "7*x* − 5", "3*x* + 19", 90, { size:38 }); },
      ask:{ q:"Solve 7x − 5 = 3x + 19", label:"x =", answer:6, hint:"Take 3x from both sides first, then deal with the − 5.", slips:[[3.5, "19 − 5 is 14, but to undo − 5 you need to add 5."], [24, "That's 4x. Divide by 4."], [2.4, "Subtract the 3x, don't add it."]] } },
    { sub:"Take away 3x: 4x − 5 = 19. Add 5: 4x = 24. Divide by 4, and x = 6.", say:"Take away three x, and you have four x minus five equals nineteen. Add five to get four x equals twenty four. Divide by four, and x equals six.", do(s){ s.at(.1, ()=>{ s.both("p1", "− 3*x*", 130); s.eq("f2", "4*x* − 5", "19", 170, { size:38 }); }); s.at(.48, ()=>{ s.both("p2", "+ 5", 210); s.eq("f3", "4*x*", "24", 250, { size:38 }); }); s.at(.75, ()=>{ s.both("p3", "÷ 4", 290); s.eq("f4", "*x*", "6", 335, { size:42, c:"c", bold:true }); }); } },
    { sub:"Last one: solve 3(x + 4) = 27.", say:"Last one. Solve three, brackets, x plus four, equals twenty seven.", do(s){ ["n2", "f1", "f2", "f3", "f4", "p11", "p12", "p21", "p22", "p31", "p32"].forEach(i=>s.hide(i)); s.text("n3", "Question 3", 320, 40, { size:26, c:"sub" }); s.eq("g1", "3(*x* + 4)", "27", 90, { size:38 }); },
      ask:{ q:"Solve 3(x + 4) = 27", label:"x =", answer:5, hint:"Multiply out the bracket: 3 × x and 3 × 4.", slips:[[13, "You added 12. Subtract it instead."], [15, "That's 3x. Divide by 3."], [7.666667, "The 3 multiplies the 4 as well, so it's 3x + 12."], [23, "The 3 multiplies the whole bracket, so multiply out first."]] } },
    { sub:"Multiply out: 3x + 12 = 27. Take away 12: 3x = 15. So x = 5.", say:"Multiply out to get three x plus twelve equals twenty seven. Take away twelve, and three x equals fifteen. So x equals five.", do(s){ s.at(.1, ()=>s.eq("g2", "3*x* + 12", "27", 160, { size:38 })); s.at(.48, ()=>{ s.both("q1", "− 12", 203); s.eq("g3", "3*x*", "15", 245, { size:38 }); }); s.at(.8, ()=>{ s.both("q2", "÷ 3", 288); s.eq("g4", "*x*", "5", 335, { size:42, c:"c", bold:true }); }); } },
    { sub:"Remember: undo things in reverse order, do the same to both sides, and check your answer.", do(){} },
  ]},
]});
}

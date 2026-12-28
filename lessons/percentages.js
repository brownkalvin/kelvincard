{
const X = 70, W = 400;                          // the bar for 100% starts at X and is W wide; the stage has room for 125%
const at = p=>X+W*p/100;
const bar = (s, y = 170)=>{ s.rect("bar", X, y, W, 70, { fill:"a", fade:.28, stroke:"a", width:3 }); s.text("b0", "0%", X, y+104, { size:23, c:"sub" }); s.text("b100", "100%", at(100), y+104, { size:23, c:"sub" }); };
LESSONS.push({
  id:"percentages", group:"GCSE Maths", subjects:"gcse-maths-", topics:["Percentages and interest", "Percentage change and interest"], title:"Percentage change and reverse percentages", tier:"Foundation and Higher",
  blurb:"Use one multiplier to go up, come down, and work back to the original price.",
  practise:[["gcse-maths-foundation", "Percentages and interest", "Foundation"], ["gcse-maths-higher", "Percentage change and interest", "Higher"]],
  art:`<rect x="40" y="58" width="250" height="50" fill="var(--a)" fill-opacity=".28" stroke="var(--a)" stroke-width="3"/><rect x="290" y="58" width="52" height="50" fill="var(--b)" fill-opacity=".4" stroke="var(--b)" stroke-width="3"/><g font-size="24" font-weight="600" text-anchor="middle"><text x="165" y="92" fill="var(--ink)">100%</text><text x="316" y="44" fill="var(--b)">+ 20%</text><text x="191" y="146" fill="var(--c)">× 1.2</text></g>`,
  prior:[
    { ...type("What is 10% of £40?", 4, "10% is one tenth, so divide by 10.", { label:"£" }), why:"10% is one tenth, so 10% of £40 is £40 ÷ 10 = £4." },
    { ...pick("Write 35% as a decimal", "0.35", "3.5", "Divide by 100, not 10.", "0.035", "Divide by 100, not 1000."), why:"Per cent means out of 100, so 35% = 35 ÷ 100 = 0.35.", see:"Fractions, decimals and percentages" },
  ],
  scenes:[
  { title:"The whole is 100%", steps:[
    { sub:"The amount you start with is always 100%. Here's an £80 jacket.", say:"The amount you start with is always one hundred percent. Here's an eighty pound jacket.", do(s){ bar(s); s.at(.65, ()=>s.text("v", "£80", X+W/2, 217, { size:36 })); } },
    { sub:"Split it into ten equal parts, and each part is 10%. That's £8.", say:"Split it into ten equal parts, and each part is ten percent. That's eight pounds.", do(s){ s.at(.1, ()=>{ for(let i = 1; i<10; i++) s.line("t"+i, at(i*10), 170, at(i*10), 240, { width:2, stroke:"a", ms:300 }); s.to("v", { y:140 }); }); s.at(.6, ()=>{ s.rect("one", X, 170, W/10, 70, { fill:"b", fade:.5 }); s.text("o1", "£8", X+W/20, 214, { size:24, bold:true }); }); } },
    { sub:"A multiplier is a percentage written as a decimal: 100% is 1, and 10% is 0.1.", say:"A multiplier is a percentage written as a decimal. One hundred percent is one, and ten percent is nought point one.", do(s){ s.at(.45, ()=>s.text("m1", "100% = 1", 200, 335, { size:32 })); s.at(.75, ()=>s.text("m2", "10% = 0.1", 440, 335, { size:32, c:"b" })); } },
  ]},
  { title:"Example 1: an increase", steps:[
    { sub:"Worked example one. The £80 jacket goes up by 15%. What's the new price?", say:"Worked example one. The eighty pound jacket goes up by fifteen percent. What's the new price?", do(s){ s.text("t", "£80, up by 15%", 320, 56, { size:34 }); bar(s, 130); s.text("v", "£80", X+W/2, 177, { size:34 }); } },
    { sub:"You keep the whole 100%, and add another 15% on the end.", say:"You keep the whole hundred percent, and add another fifteen percent on the end.", do(s){ s.at(.5, ()=>{ s.rect("up", at(100), 130, 0, 70, { fill:"b", fade:.45, stroke:"b" }); s.to("up", { w:W*.15 }, 900); }); s.at(.75, ()=>s.text("ul", "+ 15%", at(107.5), 118, { size:25, c:"b" })); },
      ask:{ q:"100% + 15% = 115%. What multiplier is that?", options:[["1.15", true], ["0.15", "0.15 finds the 15% increase on its own, without the jacket."], ["1.5", "1.5 is 150%. For 115%, divide 115 by 100."]] } },
    { sub:"115% as a decimal is 1.15.", say:"One hundred and fifteen percent, as a decimal, is one point one five.", do(s){ s.at(.3, ()=>s.text("m", "115% = 1.15", 320, 285, { size:34, c:"b" })); } },
    { sub:"So multiply once. £80 × 1.15 = £92.", say:"So multiply once. Eighty times one point one five is ninety two pounds.", do(s){ s.at(.3, ()=>s.text("w", "£80 × 1.15 = £92", 320, 350, { size:40, c:"c", bold:true })); } },
    { sub:"Does that look right? 10% is £8 and 5% is £4. £80 + £12 = £92.", say:"Does that look right? Ten percent is eight pounds, and five percent is four pounds. Eighty plus twelve is ninety two.", do(s){ s.at(.5, ()=>s.pulse("w")); } },
  ]},
  { title:"Example 2: a decrease", steps:[
    { sub:"Worked example two. A £250 bike has 12% off. What does it cost now?", say:"Worked example two. A two hundred and fifty pound bike has twelve percent off. What does it cost now?", do(s){ s.text("t", "£250, 12% off", 320, 56, { size:34 }); bar(s, 130); s.text("v", "£250", X+W/2, 177, { size:34 }); } },
    { sub:"This time a piece is taken away, so less than 100% is left.", say:"This time a piece is taken away, so less than one hundred percent is left.", do(s){ s.at(.25, ()=>{ s.rect("cut", at(88), 130, W*.12, 70, { fill:"d", fade:.5, stroke:"d" }); s.text("cl", "− 12%", at(94), 118, { size:25, c:"d" }); }); s.at(.6, ()=>{ s.to("bar", { w:W*.88 }); s.to("cut", { x:at(88)+34, o:.45 }); s.to("cl", { x:at(94)+34 }); }); },
      ask:{ q:"What do you multiply £250 by?", options:[["0.88", true], ["0.12", "That finds the 12% that comes off, not what's left to pay."], ["1.12", "That's a 12% increase."], ["0.12 less than 250", "12% isn't £0.12. It's 12 out of every 100."]] } },
    { sub:"100% − 12% = 88%, which is 0.88.", say:"One hundred minus twelve is eighty eight percent, which is nought point eight eight.", do(s){ s.at(.35, ()=>s.text("m", "88% = 0.88", 320, 285, { size:34, c:"d" })); } },
    { sub:"£250 × 0.88 = £220.", say:"Two hundred and fifty times nought point eight eight is two hundred and twenty pounds.", do(s){ s.at(.5, ()=>s.text("w", "£250 × 0.88 = £220", 320, 350, { size:40, c:"c", bold:true })); } },
    { sub:"Try it yourself. Move the slider and watch the multiplier change.", do(s){ ["t", "bar", "b0", "b100", "v", "cut", "cl", "m", "w"].forEach(i=>s.hide(i)); s.at(.2, ()=>{ s.rect("s1", X, 150, W, 80, { fill:"a", fade:.28, stroke:"a", width:3 }); s.line("mark", at(100), 130, at(100), 250, { stroke:"sub", width:2.5, dash:"6 5" }); s.text("mk", "100%", at(100), 118, { size:23, c:"sub" }); s.text("sp", "No change", 320, 58, { size:34 }); s.text("sm", "multiplier 1", 320, 325, { size:40, bold:true }); }); },
      ask:{ q:"Set the slider so the multiplier is 0.7", sliders:[{ label:"Change", min:-50, max:25, step:5, value:0, show:v=>(v>0 ? "+" : v<0 ? "−" : "")+Math.abs(v)+"%" }],
        draw(s, v){ s.to("s1", { w:W*(100+v)/100 }); s.retext("sp", v ? `${Math.abs(v)}% ${v>0 ? "increase" : "decrease"}` : "No change"); s.retext("sm", `multiplier ${+(1+v/100).toFixed(2)}`); }, goal:v=>v===-30, done:"That's it. A 30% decrease leaves 70%, so you multiply by 0.7." } },
    { sub:"A 30% decrease leaves 70%, so the multiplier is 0.7. Above 1 is an increase, and below 1 is a decrease.", say:"A thirty percent decrease leaves seventy percent, so the multiplier is nought point seven. Above one is an increase, and below one is a decrease.", do(s){ s.to("s1", { w:W*.7 }); s.retext("sp", "30% decrease"); s.retext("sm", "multiplier 0.7"); } },
  ]},
  { title:"Example 3: working backwards", steps:[
    { sub:"Worked example three. In a 20% off sale, a coat costs £60. What was the original price?", say:"Worked example three. In a twenty percent off sale, a coat costs sixty pounds. What was the original price?", do(s){ s.text("t", "£60 after 20% off", 320, 50, { size:34 }); } },
    { sub:"It's tempting to add 20% of £60. But the 20% was taken from the original price, not from £60.", say:"It's tempting to add twenty percent of sixty pounds. But the twenty percent was taken from the original price, not from sixty pounds.", do(s){ s.at(.15, ()=>s.text("bad", "£60 × 1.2 = £72", 320, 215, { size:36, c:"bad" })); s.at(.5, ()=>s.line("x", 180, 203, 460, 203, { stroke:"bad", width:4 })); } },
    { sub:"So draw the original price as 100%, and take 20% off.", say:"So draw the original price as one hundred percent, and take twenty percent off.", do(s){ s.hide("bad", "x"); s.at(.25, ()=>{ bar(s, 115); for(let i = 1; i<10; i++) s.line("t"+i, at(i*10), 115, at(i*10), 185, { width:1.5, stroke:"a", ms:300 }); }); s.at(.7, ()=>s.rect("cut", at(80), 115, W*.2, 70, { fill:"d", fade:.5, stroke:"d" })); },
      ask:{ q:"What percentage of the original price is £60?", label:"£60 is", unit:"%", answer:80, hint:"It's what is left after 20% has gone from 100%.", slips:[[20, "20% is the part that was taken off. £60 is what's left."], [120, "The price went down, so it must be less than 100%."]] } },
    { sub:"£60 is the 80% that's left. So the original price × 0.8 = £60.", say:"Sixty pounds is the eighty percent that's left. So the original price, times nought point eight, is sixty pounds.", do(s){ s.path("br", `M${X} 104L${X} 92L${at(80)} 92L${at(80)} 104`, { width:3, stroke:"c" }); s.text("bl", "80% = £60", at(40), 84, { size:26, c:"c" }); s.at(.5, ()=>s.text("e", "original × 0.8 = £60", 320, 270, { size:34 })); } },
    { sub:"Undo × 0.8 by dividing by 0.8. £60 ÷ 0.8 = £75.", say:"Undo times nought point eight, by dividing by nought point eight. Sixty divided by nought point eight is seventy five pounds.", do(s){ s.at(.6, ()=>s.text("f", "original = £60 ÷ 0.8 = £75", 320, 325, { size:34, c:"c", bold:true })); } },
    { sub:"Check it forwards: £75 × 0.8 = £60. Correct.", say:"Check it forwards. Seventy five times nought point eight is sixty. Correct.", do(s){ s.at(.3, ()=>s.text("g", "£75 × 0.8 = £60  ✓", 320, 376, { size:28, c:"c" })); } },
  ]},
  scene({ title:"Another way: no calculator", gap:52 },
    ["Without a calculator, build the percentage out of easy pieces. Try £80 up by 15% again.", "#£80 \"up by\" 15%"],
    ["10% of £80 is £8. Halve it, and 5% is £4.", "10% = £8 | 5% = £4"],
    ["So 15% is £12. Add it on to get £92, the same answer as before.", "!£80 + £12 = £92"],
    ["You can work backwards this way too. The coat was £60 after 20% off, so £60 is 80%.", "#80% = £60"],
    ["Divide by 8 to get 10%. That's £7.50.", "10% = £7.50"],
    ["Then multiply by 10 to get the whole 100%. That's £75.", "!100% = £75"]),
  { title:"Now you try", steps:[
    { sub:"Your turn. Question one: increase £240 by 5%.", say:"Your turn. Question one. Increase two hundred and forty pounds by five percent.", do(s){ s.text("n1", "Question 1", 320, 60, { size:26, c:"sub" }); s.text("q1", "Increase £240 by 5%", 320, 140, { size:38 }); },
      ask:{ q:"Increase £240 by 5%", label:"£", answer:252, hint:"100% + 5% = 105%. Write that as a decimal and multiply.", slips:[[12, "That's the 5% on its own. Add it to £240."], [360, "1.5 is 150%. For 105%, use 1.05."], [228, "That's a decrease."]] } },
    { sub:"The multiplier is 1.05, and £240 × 1.05 = £252.", say:"The multiplier is one point nought five, and two hundred and forty times one point nought five is two hundred and fifty two pounds.", do(s){ s.at(.15, ()=>s.text("a1", "105% = 1.05", 320, 225, { size:34, c:"b" })); s.at(.6, ()=>s.text("a2", "£240 × 1.05 = £252", 320, 300, { size:40, c:"c", bold:true })); } },
    { sub:"Question two: a £90 ticket has 30% off. What do you pay?", say:"Question two. A ninety pound ticket has thirty percent off. What do you pay?", do(s){ s.hide("n1", "q1", "a1", "a2"); s.text("n2", "Question 2", 320, 60, { size:26, c:"sub" }); s.text("q2", "£90 ticket, 30% off", 320, 140, { size:38 }); },
      ask:{ q:"A £90 ticket has 30% off. What do you pay?", label:"£", answer:63, hint:"What percentage is left to pay?", slips:[[27, "That's the money off. What's left to pay?"], [117, "That's an increase."], [60, "That's £30 off. It should be 30% off."]] } },
    { sub:"70% is left, so £90 × 0.7 = £63.", say:"Seventy percent is left, so ninety times nought point seven is sixty three pounds.", do(s){ s.at(.1, ()=>s.text("b1", "70% = 0.7", 320, 225, { size:34, c:"d" })); s.at(.5, ()=>s.text("b2", "£90 × 0.7 = £63", 320, 300, { size:40, c:"c", bold:true })); } },
    { sub:"Last one: after a 10% rise, a train fare is £66. What was it before?", say:"Last one. After a ten percent rise, a train fare is sixty six pounds. What was it before?", do(s){ s.hide("n2", "q2", "b2"); s.hide("b1"); s.text("n3", "Question 3", 320, 60, { size:26, c:"sub" }); s.text("q3", "£66 after a 10% rise", 320, 140, { size:38 }); },
      ask:{ q:"After a 10% rise, a fare is £66. What was it before?", label:"£", answer:60, hint:"£66 is 110% of the old fare.", slips:[[59.4, "The 10% was 10% of the old fare, not of £66. Divide by 1.1 instead."], [72.6, "That raises it again. Work backwards."]] } },
    { sub:"£66 is 110% of the old fare, so divide by 1.1. £66 ÷ 1.1 = £60.", say:"Sixty six pounds is one hundred and ten percent of the old fare, so divide by one point one. The old fare was sixty pounds.", do(s){ s.at(.2, ()=>s.text("c1", "old fare × 1.1 = £66", 320, 225, { size:34, c:"b" })); s.at(.65, ()=>s.text("c2", "£66 ÷ 1.1 = £60", 320, 300, { size:40, c:"c", bold:true })); } },
    { sub:"Remember: multiply to go forwards, and divide by the same multiplier to go back.", do(){} },
  ]},
]});
}

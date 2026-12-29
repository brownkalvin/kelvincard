// Walkthroughs of Senior Maths Challenge style questions, one for each question at number 15 or harder. The questions are in ../questions/comp-maths-smc.json.
{
const S = id=>["smc-"+id, "comp-maths-smc", "Maths competitions: Senior Maths Challenge"];

walk(S("n09"), "When is a fraction a whole number?", "@f{n^{2} + 11}{n + 1}",
 ["Divide it out", null, ["We want every integer n that makes this fraction a whole number.", "#@f{n^{2} + 11}{n + 1}"],
  ["The top nearly has n plus 1 as a factor. What could we use in place of n squared?", "", pick("Which of these has n + 1 as a factor?", "n² − 1", "n² + 1", "Put n = −1 in. You get 2, not 0.", "n² + n + 1", "Put n = −1 in. You get 1, not 0.")],
  ["n squared minus 1 is a difference of two squares, so split the top into that and 12 more.", "n^{2} + 11 = (n + 1)(n − 1) + 12"],
  ["Divide through. The first part is always a whole number.", "@f{n^{2} + 11}{n + 1} = n − 1 + @f{12}{n + 1}"]],
 ["Count the factors", null, ["So it all depends on 12 over n plus 1.", "#@f{12}{n + 1}"],
  ["It's whole exactly when n plus 1 is a factor of 12.", "1, 2, 3, 4, 6, 12"],
  ["The question says integers, so negative factors count too. That's an easy mark to lose.", "−1, −2, −3, −4, −6, −12"],
  ["Six positive and six negative factors make 12 values of n.", "!12"]]);

walk(S("n10"), "Turning fractions into factors", "@f{1}{x} + @f{1}{y} = @f{1}{12}",
 ["Clear the fractions", null, ["We're counting pairs of positive integers that fit this equation.", "#@f{1}{x} + @f{1}{y} = @f{1}{12}"],
  ["Multiply everything by 12xy to clear the fractions.", "12y + 12x = xy", { say:"Multiply everything by 12, x and y to clear the fractions." }],
  ["Bring it all to one side.", "xy − 12x − 12y = 0"],
  ["This almost factorises. What do we need to add to both sides?", "", type("Add this number to both sides:", 144, "Expand (x − 12)(y − 12). What number is on the end?", { slips:[[12, "Expand (x − 12)(y − 12). The last term is 12 times 12."]] })],
  ["Adding 144 completes the brackets.", "(x − 12)(y − 12) = 144"]],
 ["Count the pairs", null, ["Now it's a question about factors.", "#(x − 12)(y − 12) = 144"],
  ["One over x is less than one twelfth, so x is more than 12, and so is y. Both brackets are positive.", "x > 12,  y > 12"],
  ["Every factor of 144 gives one value of x, and then y is fixed.", "144 = 2^{4} × 3^{2}"],
  ["Add one to each power and multiply to count the factors.", "5 × 3 = 15"],
  ["Pairs in a different order count separately here, so there are 15 pairs.", "!15"]]);

walk(S("n11"), "Remainders of huge powers", "2^{2026} ÷ 49",
 ["Look for a 1", null, ["We can't work out 2 to the power 2026, but we can follow its remainders.", `#2^{2026} "divided by" 49`],
  ["Look for a power that leaves remainder 1, because then the pattern starts again.", "2^{7} = 128 = 2 × 49 + 30"],
  ["To square the number, just square the remainder. 30 squared is 900.", "2^{14}:  900 = 18 × 49 + 18", { say:"To square the number, just square the remainder. 30 squared is 900, which leaves 18." }],
  ["Multiply those two remainders to reach the 21st power.", "2^{21}:  30 × 18 = 540", type("What remainder does 540 leave when divided by 49?", 1, "11 × 49 = 539.")],
  ["It leaves 1. So every 21 powers, the remainders repeat.", "540 = 11 × 49 + 1"]],
 ["Use the pattern", null, ["Now take as many 21s as we can out of 2026.", "2026 = 21 × 96 + 10"],
  ["Only the last 10 powers of 2 matter.", "2^{10} = 1024"],
  ["Divide by 49 once more.", "1024 = 20 × 49 + 44"],
  ["So the remainder is 44.", "!44"]]);

walk(S("a08"), "An equation that is really a circle", "x^{2} + y^{2} = 6x + 8y",
 ["Find the circle", null, ["We want the greatest value of x squared plus y squared.", "#x^{2} + y^{2} = 6x + 8y"],
  ["Collect the x terms and the y terms, then complete both squares.", "(x − 3)^{2} + (y − 4)^{2} = 9 + 16"],
  ["That's a circle. What is its radius?", "= 25", type("The radius is", 5, "The right-hand side is the radius squared.", { slips:[[25, "That's the radius squared."]] })],
  ["The centre is 3 across and 4 up, and the radius is 5.", `"centre" (3, 4),  "radius" 5`]],
 ["Read the question again", figure({ p:{ O:[0, 0], C:[3, 4], T:[6, 8] }, c:[[3, 4, 5, "a"]], l:[["OC", "b"], ["CT", "b"]], d:{ C:[16, 12] } }),
  ["x squared plus y squared is the square of the distance from the origin, O.", "x^{2} + y^{2} = OP^{2}"],
  ["The centre is 5 from O, and the radius is 5. So the circle goes through O.", "OC = 5"],
  ["The point furthest from O is at the other end of the diameter, at T.", "OT = 10"],
  ["Square the distance. The greatest value is 100.", "!10^{2} = 100"]]);

walk(S("a09"), "Two equations from one rule", "f(x) + 2f(@f{1}{x}) = 3x",
 ["Put numbers in", null, ["This rule works for every x except zero. We want f of 2.", "#f(x) + 2f(@f{1}{x}) = 3x"],
  ["So put x equal to 2.", "f(2) + 2f(@f{1}{2}) = 6"],
  ["There are two unknowns now. What should we put in to get a second equation?", "", pick("Which value of x helps?", "x = 1/2", "x = 1", "That tells you f(1), which isn't in our equation.", "x = 4", "That brings in f(4) and f(1/4), which are new unknowns.")],
  ["A half swaps the two terms round, so we get the same two unknowns again.", "f(@f{1}{2}) + 2f(2) = @f{3}{2}"]],
 ["Solve them", null, ["Now these are simultaneous equations.", "f(2) + 2f(@f{1}{2}) = 6"],
  ["Double the second equation so the halves match.", "4f(2) + 2f(@f{1}{2}) = 3"],
  ["Subtract the first from the second.", "3f(2) = −3"],
  ["So f of 2 is minus 1.", "!f(2) = −1"]]);

walk(S("a10"), "A product that nearly all cancels", "1 − @f{1}{n^{2}}",
 ["Split each bracket", null, ["Nineteen brackets multiplied together. There must be a short cut.", "#(1 − @f{1}{2^{2}})(1 − @f{1}{3^{2}}) … (1 − @f{1}{20^{2}})"],
  ["What do you notice about each bracket?", "", pick("One minus a square is...", "a difference of two squares", "a perfect square", "A perfect square would need a middle term too.", "always a half", "The first bracket is 3/4, and the next is 8/9.")],
  ["Each bracket splits into a minus part and a plus part.", "1 − @f{1}{n^{2}} = @f{n − 1}{n} × @f{n + 1}{n}"],
  ["Test it on the first one. Three quarters is one half times three halves.", "@f{3}{4} = @f{1}{2} × @f{3}{2}"]],
 ["Cancel", null, ["Collect all the minus parts. Each top cancels with the bottom before it.", "@f{1}{2} × @f{2}{3} × … × @f{19}{20} = @f{1}{20}"],
  ["Now the plus parts. This time each bottom cancels with the top before it.", "@f{3}{2} × @f{4}{3} × … × @f{21}{20} = @f{21}{2}"],
  ["Multiply the two together, and it's 21 over 40.", "!@f{1}{20} × @f{21}{2} = @f{21}{40}"]]);

{ const base = figure({ p:{ A:[0, 0], B:[14, 0], C:[5, 12], O:[6.5, 0] }, l:["AB", "BC", "CA", ["OC", "b", 1]], c:[], t:[["13", 1, 6.6], ["15", 11.2, 6.6]], d:{ O:[0, 20] } }), t = s=>{ base(s); const k = 226/14, x = 155+(6.5-7)*k, y = 222+6*k; s.path("semi", `M${x-6*k} ${y}A${6*k} ${6*k} 0 0 1 ${x+6*k} ${y}`, { stroke:"a", width:3 }); };
walk(S("g09"), "A semicircle inside a triangle", "13, 14, 15",
 ["Find the area", figure({ p:{ A:[0, 0], B:[14, 0], C:[5, 12], D:[5, 0] }, l:["AB", "BC", "CA", ["CD", "b", 1]], t:[["13", 1, 6.6], ["15", 11.2, 6.6]], d:{ D:[0, 20] } }),
  ["Start with the triangle. Its sides are 13, 14 and 15.", "#13, 14, 15"],
  ["The height splits it into two right-angled triangles you know: 5, 12, 13 and 9, 12, 15.", `"height" = 12`],
  ["What is the area?", "", type("Area =", 84, "Half of 14 × 12.", { slips:[[168, "Don't forget to halve it."]] })],
  ["Half of 14 times 12 is 84.", "@f{1}{2} × 14 × 12 = 84"]],
 ["Split it from the centre", t, ["O is the centre of the semicircle. Join it to the opposite corner, C.", "#OC"],
  ["Each piece has a slanted side as its base. The radius meets a tangent at a right angle, so its height is r.", "@f{1}{2} × 13r + @f{1}{2} × 15r"],
  ["Add them up. The two pieces make the whole triangle.", "14r = 84"],
  ["So the radius is 6.", "!r = 6"]]); }

{ const q = figure({ p:{ A:[0, 0], B:[1, 0], C:[1, 1], D:[0, 1], E:[.5, Math.sqrt(3)/2] }, l:["AB", "BC", "CD", "DA", ["AE", "b"], ["BE", "b"]], f:[["ABE", "b"]], d:{ E:[0, -18] } }), arcs = s=>{ q(s); const k = 226, x = 42, y = 335; s.path("arcA", `M${x+k} ${y}A${k} ${k} 0 0 0 ${x} ${y-k}`, { stroke:"a", width:3 }); s.path("arcB", `M${x} ${y}A${k} ${k} 0 0 1 ${x+k} ${y-k}`, { stroke:"a", width:3 }); };
walk(S("g10"), "Where two quarter circles overlap", "@f{π}{3} − @f{@r{3}}{4}",
 ["Find the hidden triangle", arcs, ["The two arcs cross at E. We want the region under both of them.", "#AB = 1"],
  ["E is on both arcs, so it's 1 away from A and 1 away from B.", "AE = BE = 1"],
  ["What does that tell you about triangle ABE?", "", pick("Triangle ABE is", "equilateral", "right-angled", "All three sides are 1, so no side is long enough to be a hypotenuse.", "isosceles, but not equilateral", "AB is a side of the square, so it's 1 as well.")],
  ["All three sides are 1, so every angle is 60 degrees.", "60°"]],
 ["Add two sectors", arcs, ["The 60 degree sector with centre A is under both arcs. So is the one with centre B.", "@f{60}{360} × π = @f{π}{6}"],
  ["Together they cover the whole region, but the triangle has been counted twice.", "2 × @f{π}{6} = @f{π}{3}"],
  ["The triangle has base 1 and height root 3 over 2.", `"triangle" = @f{@r{3}}{4}`],
  ["Take one triangle away, and that's the area.", "!@f{π}{3} − @f{@r{3}}{4}"]]); }

{ const A = [2, 6], B = [0, 0], C = [9, 0], D = [6, 0], E = [5.5, 3], P = (()=>{ const [a, b] = [[D[0]-A[0], D[1]-A[1]], [E[0], E[1]]], t = (A[0]*b[1]-A[1]*b[0])/(a[1]*b[0]-a[0]*b[1]); return [A[0]+t*a[0], A[1]+t*a[1]]; })();
const g = figure({ p:{ A, B, C, D, E, P }, l:["AB", "BC", "CA", ["AD", "b"], ["BE", "b"], ["CP", "a", 1]], f:[["PBC", "a"]], d:{ D:[0, 18], E:[16, -8], P:[6, -19] } });
walk(S("g11"), "Sharing out the area of a triangle", "BD : DC = 2 : 1",
 ["Use the ratios", g, ["The whole triangle has area 60. We want the shaded triangle, PBC.", "#60"],
  ["Join C to P. Call the area of triangle PDC x.", "PDC = x"],
  ["BD is twice DC, and the heights match. What is the area of PBD?", "", pick("Triangle PBD has area", "2x", "x", "Its base is twice as long, with the same height.", "4x", "Only the base is doubled. The height is the same.")],
  ["It's 2x, so the shaded triangle is 3x.", "PBC = 3x"],
  ["E is a midpoint, so A and C are the same distance from line BE. Triangle ABP matches CBP.", "ABP = 3x"]],
 ["Put it together", g, ["Triangle ABD has two thirds of the base, so two thirds of the area.", "ABD = @f{2}{3} × 60 = 40"],
  ["But it's also made of 3x and 2x.", "5x = 40"],
  ["So x is 8.", "x = 8"],
  ["The shaded triangle is three of those, which is 24.", "!3 × 8 = 24"]]); }

walk(S("c08"), "Putting twos in the gaps", "1 1 2 1 2 1 1 1",
 ["Think about gaps", null, ["Ravi climbs 10 stairs in ones and twos, but never two twos in a row.", "#1, 1, 2, 1, 2, 1, 1, 1"],
  ["Split it by the number of twos. With two of them, there are six ones to put down first.", "1  1  1  1  1  1"],
  ["Each two goes in a gap between ones, or at an end. How many gaps are there?", "", type("Number of gaps:", 7, "There are gaps between the ones, and one more at each end.", { slips:[[5, "Don't forget the two ends."], [6, "Six ones have five gaps between them, and two ends."]] })],
  ["Seven gaps, and at most one two in each. That's what stops them being next to each other.", "@f{7 × 6}{2} = 21"]],
 ["Every case", null, ["Now do the same for each number of twos. None gives 1 way.", `"no twos:" 1`],
  ["One two leaves eight ones and nine gaps.", `"one two:" 9`],
  ["Three twos leave four ones and five gaps, and we choose three of them.", `"three twos:" 10`],
  ["Four twos would leave two ones and only three gaps, so it can't be done.", `"four twos:" 0`],
  ["Add them up, including the 21. There are 41 ways.", "!1 + 9 + 21 + 10 = 41"]]);

walk(S("c09"), "One die equal to the other two", "a + b = c",
 ["Fix one die", null, ["Three dice are rolled. We want one score to be the sum of the other two.", "#a + b = c"],
  ["Suppose the third die is the sum. A total of 2 can happen in one way, and 3 in two ways.", "2: 1  |  3: 2", { say:"Suppose the third die is the sum. A total of 2 can happen in one way, and a total of 3 in two ways." }],
  ["The pattern carries on up to 6, the biggest score on a die.", "1 + 2 + 3 + 4 + 5 = 15"]],
 ["All three dice", null, ["Any of the three dice could be the sum.", "3 × 15 = 45"],
  ["Have we counted anything twice?", "", pick("Could two different dice both be the sum?", "No, the sum is always the largest score", "Yes, if two dice are equal", "Take 2, 2, 4. Only the 4 is a sum of the others.", "Yes, for 1, 2, 3", "Only 3 works there. 1 isn't 2 + 3, and 2 isn't 1 + 3.")],
  ["The sum is bigger than each of the others, so nothing is counted twice.", "6 × 6 × 6 = 216"],
  ["Divide and cancel by 9. It's 5 over 24.", "!@f{45}{216} = @f{5}{24}"]]);

walk(S("c10"), "Routes that miss a point", "(0, 0) → (4, 4)",
 ["Count them all", null, ["The ant takes 8 steps: 4 to the right and 4 up. Only the order changes.", "#R R U R U U R U"],
  ["So choose which 4 of the 8 steps go right.", "@f{8 × 7 × 6 × 5}{4 × 3 × 2 × 1} = 70"],
  ["Counting the routes that miss the middle is awkward. What's easier?", "", pick("It's easier to count", "the routes through (2, 2), then subtract", "each route one at a time", "There are 70 of them, so that's slow and easy to get wrong.", "the routes along the edges only", "Routes can miss the middle without staying on the edges.")],
  ["Count the ones that do go through it, and take them away.", `"all" − "through the middle"`]],
 ["Through the middle", null, ["From the start to the middle is 4 steps, with 2 of them to the right.", "@f{4 × 3}{2 × 1} = 6"],
  ["There are 6 ways to carry on as well, and any first half goes with any second half.", "6 × 6 = 36"],
  ["Subtract. There are 34 routes.", "!70 − 36 = 34"]]);

walk(S("f01"), "When is a quadratic a square?", "n^{2} + 20n + 4",
 ["Make two squares", null, ["Which positive integers make this a square number?", "#n^{2} + 20n + 4 = m^{2}"],
  ["Complete the square on the left.", "(n + 10)^{2} − 96 = m^{2}"],
  ["Now we have a difference of two squares, equal to 96.", "(n + 10 − m)(n + 10 + m) = 96"],
  ["The two brackets differ by 2m, which is even. What does that tell you?", "", pick("The two factors are", "both even", "both odd", "Two odd numbers can't multiply to give 96.", "one odd and one even", "Then their difference would be odd.")],
  ["They're both odd or both even, and 96 is even, so both are even.", "2 × 48,  4 × 24,  6 × 16,  8 × 12"]],
 ["Find each n", null, ["Add the two brackets and the m cancels. So n plus 10 is half of each sum.", `n + 10 = "half the sum"`],
  ["Half of each sum is 25, 14, 11 and 10.", "25, 14, 11, 10"],
  ["Take off 10. Zero isn't positive, so it doesn't count.", "n = 15, 4, 1"],
  ["Add them up. The total is 20.", "!15 + 4 + 1 = 20"]]);

walk(S("f02"), "19 times its digit sum", "100a + 10b + c",
 ["Write it with letters", null, ["Call the digits a, b and c. Then we can write the number in algebra.", "#100a + 10b + c = 19(a + b + c)", { say:"Call the digits Eh, b and c. Then we can write the number in algebra." }],
  ["Expand and collect the terms.", "81a = 9b + 18c"],
  ["Everything divides by 9.", "9a = b + 2c"],
  ["We want the number as large as possible. What's the biggest b plus 2c can be?", "", type("Largest value of b + 2c:", 27, "b and c are digits, so each is at most 9.", { slips:[[18, "c is doubled, so it can add up to 18 by itself."]] })],
  ["Both digits are at most 9, so it's at most 27.", "9a ≤ 27", { say:"Both digits are at most 9, so 9 lots of Eh is at most 27." }]],
 ["Finish it", null, ["So the first digit is at most 3.", "a ≤ 3"],
  ["To get exactly 27, both of the other digits have to be 9.", "a = 3,  b = 9,  c = 9"],
  ["Always check. The digits add to 21, and 19 times 21 is 399.", "19 × 21 = 399"],
  ["This is one of the last three questions, so you write in all three digits.", "!399"]]);

walk(S("f03"), "Take away the pattern", "p(1), p(2), p(3)",
 ["Spot the pattern", null, ["A cubic starting with x cubed takes the values 10, 20 and 30.", "#p(1) = 10,  p(2) = 20,  p(3) = 30"],
  ["You could solve three equations for the coefficients. But what simple expression gives those values?", "", pick("Which one gives 10, 20 and 30?", "10x", "x + 10", "That gives 11, 12 and 13.", "10x²", "That gives 10, 40 and 90.")],
  ["10x does. So take 10x away, and call what's left q.", "q(x) = p(x) − 10x"],
  ["Then q is zero at 1, 2 and 3.", "q(1) = q(2) = q(3) = 0"]],
 ["Use the factors", null, ["A cubic with those three roots has these three factors.", "q(x) = (x − 1)(x − 2)(x − 3)"],
  ["It starts with x cubed, just as p does, so there's no extra number in front.", "p(x) = 10x + (x − 1)(x − 2)(x − 3)"],
  ["Now put in 10.", "p(10) = 100 + 9 × 8 × 7"],
  ["That's 100 plus 504.", "!604"]]);

walk(S("f04"), "Rounding down square roots", "⌊@r{k}⌋",
 ["Look for groups", null, ["Round each square root down to a whole number, then add up all 99 of them.", `#⌊@r{1}⌋ + ⌊@r{2}⌋ + … + ⌊@r{99}⌋`],
  ["The first three are all 1, because the square root doesn't reach 2 until 4.", "1, 1, 1"],
  ["From 4 up to 8 they're all 2. How many is that?", "", type("How many 2s are there?", 5, "Count 4, 5, 6, 7, 8.", { slips:[[4, "Count both ends: 4, 5, 6, 7, 8."]] })],
  ["Five twos, then seven threes. Each group goes up by two.", "3, 5, 7, 9, …"],
  ["So the number m appears 2m plus 1 times.", `m "appears" 2m + 1 "times"`]],
 ["Add it up", null, ["99 is one before 100, so the last group is all the nines, and it's complete.", "m = 1, 2, …, 9"],
  ["Each group adds m times 2m plus 1.", "m(2m + 1) = 2m^{2} + m"],
  ["The first nine squares add to 285, and the numbers 1 to 9 add to 45.", "2 × 285 + 45"],
  ["So the total is 615.", "!615"]]);

walk(S("f05"), "Three circles in a circle", "1 + @f{2}{@r{3}}",
 ["Join the centres", figure({ p:{ A:[-1, 0], B:[1, 0], C:[0, Math.sqrt(3)] }, c:[[-1, 0, 1, "a"], [1, 0, 1, "a"], [0, Math.sqrt(3), 1, "a"], [0, 1/Math.sqrt(3), 1+2/Math.sqrt(3), "b"]], l:["AB", "BC", "CA"], d:{ A:[-6, 16], B:[6, 16], C:[0, -18] } }),
  ["Join the centres of the three small circles.", `#"radius" 1`],
  ["Each side goes through a touching point, so it's two radii long.", "AB = BC = CA = 2"],
  ["By symmetry the big circle's centre is the middle of this triangle.", `"height" = @r{3}`]],
 ["Reach the edge", figure({ p:{ A:[-1, 0], B:[1, 0], C:[0, Math.sqrt(3)], O:[0, 1/Math.sqrt(3)] }, l:["AB", "BC", "CA", ["OC", "b"], ["OA", "b"], ["OB", "b"]], d:{ O:[0, 20] } }),
  ["How far down from C is the middle, O?", "", pick("O is this far down the height from C:", "two thirds", "one half", "Half-way down is closer to C than to the other two corners.", "one third", "It's one third up from the bottom side.")],
  ["It's two thirds of the way down the height.", "OC = @f{2}{3} × @r{3} = @f{2}{@r{3}}"],
  ["From C, the big circle is one small radius further out.", "OC + 1"],
  ["So the radius is 1 plus 2 over root 3.", "!1 + @f{2}{@r{3}}"]]);

walk(S("f06"), "Slide a side of a trapezium", "20 and 45",
 ["Make a triangle", figure({ p:{ A:[0, 0], B:[45, 0], C:[29, 12], D:[9, 12], E:[20, 0] }, l:["AB", "BC", "CD", "DA", ["CE", "b"]], f:[["EBC", "b"]], d:{ E:[0, 20] }, t:[["20", 19, 15.5], ["15", 0, 7], ["20", 41, 7.5]] }),
  ["We know all four sides, but not the height.", "#20, 45, 15, 20"],
  ["From C, draw a line parallel to AD. The left-hand piece is a parallelogram.", "CE = 15,  AE = 20"],
  ["So how long is the bottom of the shaded triangle, EB?", "", type("EB =", 25, "The whole bottom side is 45.", { slips:[[65, "Subtract, don't add."]] })],
  ["It's 25, so the triangle has sides 15, 20 and 25.", "45 − 20 = 25"]],
 ["Find the height", null, ["Those are 3, 4, 5 times 5. The triangle has a right angle.", "15^{2} + 20^{2} = 25^{2}"],
  ["Find its area using the two short sides, then using the long side as the base.", "@f{1}{2} × 15 × 20 = 150"],
  ["Half of 25 times the height is 150 as well, so the height is 12.", "@f{1}{2} × 25 × h = 150,  h = 12"],
  ["The trapezium has the same height. Halve the sum of the parallel sides and multiply.", "!@f{20 + 45}{2} × 12 = 390"]]);

walk(S("f07"), "No three heads in a row", "H H T H T T",
 ["How can one end?", null, ["1024 sequences is too many to list, so build them up from shorter ones.", `#"no" H H H`],
  ["Think about what comes after the last tail. How many heads could there be?", "", pick("After the last tail there could be", "0, 1 or 2 heads", "any number of heads", "Three or more isn't allowed.", "exactly 2 heads", "It could be fewer than two.")],
  ["So a good sequence ends in T, in T H, or in T H H.", "T,  T H,  T H H"],
  ["Take off that ending. What's left is any good sequence that's 1, 2 or 3 shorter.", "a_{n} = a_{n−1} + a_{n−2} + a_{n−3}", { say:"Take off that ending. What's left is any good sequence that's one, two or three shorter. So each number is the sum of the three before it." }]],
 ["Build it up", null, ["For one toss there are 2. For two tosses there are 4.", "a_{1} = 2,  a_{2} = 4"],
  ["For three tosses there are 8, less the one that's all heads.", "a_{3} = 8 − 1 = 7"],
  ["Now keep adding the last three numbers.", "13, 24, 44, 81"],
  ["Three more steps take us to ten tosses.", "149, 274, 504"],
  ["So the answer is 504.", "!504"]]);

walk(S("f08"), "Let the last digit do the work", "a + b + c",
 ["Choose the first two", null, ["The digit sum has to be a multiple of 5.", "#a + b + c = 5, 10, 15, …", { say:"The digit sum has to be a multiple of 5." }],
  ["Going through each possible total is slow. Choose the first two digits freely instead.", "9 × 10 = 90"],
  ["Say the number starts 4, 8. Those add to 12. Which last digits work?", "4 + 8 = 12", pick("The last digit could be", "3 or 8", "3 only", "12 + 8 = 20 is a multiple of 5 too.", "0 or 5", "That gives 12 or 17, and neither is a multiple of 5.")],
  ["12 plus 3 is 15, and 12 plus 8 is 20. So there are two.", "15,  20"]],
 ["It always works", null, ["Whatever the first two are, the last digit needs one particular remainder on division by 5.", "0, 1, 2, 3, 4 | 5, 6, 7, 8, 9"],
  ["Each remainder appears once in each half, so there are always exactly two choices.", "90 × 2"],
  ["That makes 180 numbers.", "!180"]]);

walk(S("m15"), "Multiples of 12 from two neighbours", "n(n + 1)",
 ["Split up 12", null, ["We want n times n plus 1 to be a multiple of 12.", "#n(n + 1)"],
  ["12 is 4 times 3, so it has to be a multiple of 4 and a multiple of 3.", "12 = 4 × 3"],
  ["Can the two factors of 2 come from different numbers?", "", pick("Could n and n + 1 each give one factor of 2?", "No, only one of them is even", "Yes, always", "Neighbours are never both even.", "Only when n is even", "Then n + 1 is odd, so it has no factor of 2.")],
  ["Only one of them is even, so that one must be a multiple of 4 by itself.", `4 "divides" n "or" n + 1`]],
 ["Count in twelves", null, ["For 4, n leaves remainder 0 or 3 when divided by 4. For 3, it leaves 0 or 2 when divided by 3.", `n "from" 0 "to" 11`],
  ["In one block of 12, four values pass both tests.", "0, 3, 8, 11"],
  ["The numbers up to 96 make 8 blocks.", "8 × 4 = 32"],
  ["Check the last four. 99 is 3 more than 96, so it works too. That makes 33.", "!32 + 1 = 33"]]);

walk(S("m16"), "Use the roots without finding them", "(a^{2} + 1)(b^{2} + 1)",
 ["Sum and product", null, ["The roots are messy, so don't find them.", "#x^{2} − 7x + 3 = 0"],
  ["If the roots are a and b, the quadratic factorises like this.", "(x − a)(x − b) = 0", { say:"If the roots are Eh and b, the quadratic factorises like this." }],
  ["Compare the two. What are the sum and product of the roots?", "", pick("Which pair is right?", "a + b = 7, ab = 3", "a + b = −7, ab = 3", "The x term is minus (a + b), so a + b is positive 7.", "a + b = 3, ab = 7", "Those are the wrong way round. Expand (x − a)(x − b) and match it up.")],
  ["The sum is 7 and the product is 3.", "a + b = 7,  ab = 3"]],
 ["Expand", null, ["Now expand the thing we want.", "#(a^{2} + 1)(b^{2} + 1)"],
  ["There's the product squared, the two squares, and 1.", "(ab)^{2} + a^{2} + b^{2} + 1"],
  ["Get the sum of the squares from the square of the sum.", "a^{2} + b^{2} = 7^{2} − 2 × 3 = 43"],
  ["Put it together to get 53.", "!9 + 43 + 1 = 53"]]);

{ const A = [0, 0], B = [8, 0], C = [8, 6], D = [0, 6], M = [4, 3], P = [25/4, 0], Q = [7/4, 6];
walk(S("m17"), "How long is the fold?", "8 by 6",
 ["What is the crease?", figure({ p:{ A, B, C, D, M, P, Q }, l:["AB", "BC", "CD", "DA", ["AC", "a", 1], ["PQ", "b"]], d:{ M:[-18, -10] } }),
  ["Corner A is folded onto corner C. The crease is PQ.", "#A → C", { say:"Corner Eh is folded onto corner C. The crease is P Q." }],
  ["Every point on the crease is the same distance from A as from C. What is that line called?", "", pick("The crease is", "the perpendicular bisector of AC", "the other diagonal", "The other diagonal isn't at right angles to AC, unless the paper is square.", "the angle bisector at A", "The crease doesn't go through A.")],
  ["It's the perpendicular bisector of AC. So M is the midpoint, with a right angle there.", "AC = 10,  AM = 5"]],
 ["Similar triangles", figure({ p:{ A, B, C, M, P }, l:["AB", "BC", "CA", ["MP", "b"]], f:[["AMP", "b"]], d:{ M:[-10, -18], P:[0, 20] } }),
  ["Triangles AMP and ABC share the angle at A, and both have a right angle. So they're similar.", "@f{MP}{AM} = @f{BC}{AB}"],
  ["BC over AB is 6 over 8.", "MP = 5 × @f{6}{8} = @f{15}{4}"],
  ["M is the centre of the rectangle, so it's half-way along the crease. Double it.", "PQ = 2 × @f{15}{4}"],
  ["The crease is 7 and a half.", "!7@f{1}{2}"]]); }

walk(S("m18"), "The fussy friend", "A, B, C, D, E",
 ["Only one is fussy", null, ["Ben won't stand next to Ana, and he won't stand next to Cy.", "#A,  B,  C,  D,  E", { say:"Ben won't stand next to Ana, and he won't stand next to Cy. Use the first letter of each name." }],
  ["Nobody else minds, so start with Ben. Who can stand beside him?", `"next to" B: D "or" E`],
  ["At an end he has one neighbour. Anywhere else he has two. Do those separately.", `"end or middle"`]],
 ["Two cases", null, ["Ben at an end: two ends, two choices of neighbour, and the other three in any order.", "2 × 2 × 6 = 24"],
  ["Now Ben is not at an end. How many places is that?", "", type("Places for Ben:", 3, "There are five places, and two are ends.")],
  ["Three places. Dee and Eve go either side of him, in 2 ways.", "3 × 2"],
  ["Ana and Cy fill the last two places in 2 ways.", "3 × 2 × 2 = 12"],
  ["Add the cases. There are 36 ways.", "!24 + 12 = 36"]]);

walk(S("m19"), "Missing numbers of zeros", "n!",
 ["Count the fives", null, ["A zero on the end needs a 2 and a 5. There are plenty of 2s, so count the 5s.", "#n!"],
  ["So the number of zeros only changes when n is a multiple of 5.", "5!: 1 | 10!: 2", { say:"So the number of zeros only changes when n is a multiple of 5. It's 1 for five factorial, and 2 for ten factorial." }],
  ["20 factorial has 4 zeros. How many does 25 factorial have?", "20!: 4", type("Zeros at the end of 25!:", 6, "25 is 5 × 5.", { slips:[[5, "25 has two factors of 5, so it adds two zeros."]] })],
  ["It has 6, because 25 has two factors of 5. So 5 zeros never happens.", "25!: 6"]],
 ["Find every gap", null, ["The same jump of 2 happens at 25, 50, 75 and 100. Each one skips a number.", "5, 11, 17, 23"],
  ["125 is 5 times 5 times 5, so there it jumps by 3, from 28 to 31.", "125 = 5 × 5 × 5"],
  ["That skips two numbers.", "29, 30"],
  ["So 6 of the 31 values are missing. That leaves 25.", "!31 − 6 = 25"]]);

walk(S("m20"), "Perimeter 40, area 40", "a^{2} + b^{2} = c^{2}",
 ["Three facts", null, ["Call the short sides a and b, and the hypotenuse c. Write down everything we know.", "#a^{2} + b^{2} = c^{2}", { say:"Call the short sides Eh and b, and the hypotenuse c. Write down everything we know." }],
  ["The perimeter is 40.", "a + b = 40 − c"],
  ["The area is half of a times b. So what is a times b?", "", { ask:type("ab =", 80, "Half of ab is 40.", { slips:[[20, "Double 40, don't halve it."]] }), say:"The area is half of Eh times b. So what is Eh times b?" }],
  ["It's 80.", "ab = 80"]],
 ["Square the sum", null, ["Squaring the sum brings in all three facts at once.", "(a + b)^{2} = a^{2} + b^{2} + 2ab"],
  ["Swap in what we know. Only c is left.", "(40 − c)^{2} = c^{2} + 160"],
  ["Expand. The c squared terms cancel.", "1600 − 80c = 160"],
  ["So 80c is 1440, and c is 18.", "!c = 18"]]);

walk(S("m21"), "Add it forwards and backwards", "f(x) + f(1 − x)",
 ["Pair the ends", null, ["There are 2025 terms, so look for pairs. The first and last inputs add to 1.", "#@f{1}{2026} + @f{2025}{2026} = 1"],
  ["So look at f of x and f of 1 minus x.", "f(x) = @f{9^{x}}{9^{x} + 3}"],
  ["Put 1 minus x in, then multiply the top and bottom by 9 to the x.", "f(1 − x) = @f{9}{9 + 3 × 9^{x}}"],
  ["Divide the top and bottom by 3. What do you notice?", "= @f{3}{3 + 9^{x}}", pick("What is f(x) + f(1 − x)?", "1", "9ˣ", "The bottoms are the same, so add the tops: 9ˣ + 3 over 9ˣ + 3.", "1/2", "Add the tops: 9ˣ + 3. That's the same as the bottom.")],
  ["The bottoms match, and the tops add to the same thing. So the pair adds to 1.", "f(x) + f(1 − x) = 1"]],
 ["Add the pairs", null, ["Write the whole sum forwards, and again backwards underneath.", "S + S"],
  ["Each of the 2025 columns adds to 1.", "2S = 2025"],
  ["Halve it, and that's the total.", "!S = 1012@f{1}{2}"]]);

walk(S("m22"), "Colouring a pentagon", "3 × 2 × 2 × 2 × 2",
 ["Go round in order", figure({ p:Object.fromEntries([..."ABCDE"].map((n, i)=>[n, [Math.sin(i*2*Math.PI/5), Math.cos(i*2*Math.PI/5)]])), l:["AB", "BC", "CD", "DE", ["EA", "b"]] }),
  ["Colour A first. There are 3 choices.", "3", { say:"Colour corner Eh first. There are 3 choices." }],
  ["Each corner after that has to be different from the one before, so there are 2 choices each time.", "3 × 2 × 2 × 2 × 2 = 48"],
  ["But something can still go wrong. Where?", "", pick("Which side might have matching corners?", "EA", "AB", "B was chosen to be different from A.", "CD", "D was chosen to be different from C.")],
  ["We never checked E against A, where we joined up.", `E = A "is not allowed"`, { say:"We never checked E against Eh, where we joined up." }]],
 ["Take away the bad ones", null, ["If E matches A, squash them into one corner. That leaves a correctly coloured square.", `48 − "square"`, { say:"If E matches Eh, squash them into one corner. That leaves a correctly coloured square." }],
  ["Do the same for the square. It's 24, less the ways to colour a triangle.", `"square" = 24 − "triangle"`],
  ["A triangle needs three different colours, so there are 6 ways.", "24 − 6 = 18"],
  ["Take those away from 48. There are 30 ways.", "!48 − 18 = 30"]]);

{ const A = [0, 0], G = [6, 0], M = [9, 0], H = [12, 0], c = [12, -8], b = [6, 8];      // GC = 10, CH = 8, GH = 6, with the right angle at H
walk(S("m23"), "A triangle from its medians", "9, 12, 15",
 ["Thirds", null, ["We know the medians but none of the sides. Start with where the medians cross.", "#9, 12, 15"],
  ["The crossing point G is two thirds of the way along each median from its corner.", "GA = 6"],
  ["Do the same for the other two.", "GB = 8", type("The third median is 15. So GC =", 10, "Two thirds of 15.", { slips:[[5, "That's the short part, from G to the side."]] })],
  ["So we have three lengths from G. They look like a triangle we know.", "6, 8, 10"]],
 ["Build a parallelogram", figure({ p:{ A, B:b, C:c, G, M, H }, l:[["AB", "sub"], "BC", ["CA", "sub"], ["AG", "sub"], ["GH", "a"], ["GB", "a"], ["GC", "b"], ["CH", "b"], ["BH", "sub", 1]], f:[["GCH", "b"]], d:{ G:[-10, -16], M:[15, -13], H:[15, 0] } }),
  ["M is the midpoint of BC. Carry on the line AM until MH is the same as GM.", "GM = MH = 3"],
  ["Now GH and BC cut each other in half, so BGCH is a parallelogram.", "CH = GB = 8"],
  ["Triangle GCH has sides 6, 8 and 10. That's a right angle, so the area is easy.", "@f{1}{2} × 6 × 8 = 24"],
  ["Triangle GBC is half of the same parallelogram, so it's 24 as well.", "GBC = 24"],
  ["G splits the triangle into three equal areas. Write the answer as 0, 7, 2.", "!3 × 24 = 72"]]); }

walk(S("m24"), "Half a square, a third of a cube", "2^{a} × 3^{b}",
 ["Use primes", null, ["n over 2 is a square, and n over 3 is a cube.", "#@f{n}{2} = p^{2},  @f{n}{3} = q^{3}"],
  ["To keep n small, use only the primes 2 and 3.", "n = 2^{a} × 3^{b}"],
  ["Dividing by 2 lowers the first power by one. For a square, both powers must be even.", `a − 1 "even",  b "even"`],
  ["Dividing by 3 lowers the second power. For a cube, both must be multiples of 3.", `a, b − 1 "multiples of" 3`]],
 ["Find each power", null, ["So a is odd, and a multiple of 3. What's the smallest it can be?", "", { ask:type("Smallest a:", 3, "Go through 3, 6, 9 and pick the first odd one.", { slips:[[1, "1 isn't a multiple of 3."]] }), say:"So Eh is odd, and a multiple of 3. What's the smallest it can be?" }],
  ["It's 3.", "a = 3"],
  ["And b is even, and one more than a multiple of 3. That makes it 4.", "b = 4"],
  ["Multiply 8 by 81.", "2^{3} × 3^{4} = 648"],
  ["Check: half of it is 18 squared, and a third of it is 6 cubed.", "!648"]]);

{ const grid = (s, id, x, y, w, tiles, u = 40)=>{ tiles.forEach(([a, b, c, d], i)=>s.rect(id+i, x+a*u+2, y+b*u+2, c*u-4, d*u-4, { fill:"ab"[i%2], fade:.25, stroke:"ab"[i%2], width:2.4 })); };
walk(S("m25"), "Covering with dominoes", "3 by 8",
 ["Start small", s=>{ grid(s, "p", 30, 90, 2, [[0, 0, 2, 1], [0, 1, 2, 1], [0, 2, 2, 1]], 36); grid(s, "q", 120, 90, 2, [[0, 0, 2, 1], [0, 1, 1, 2], [1, 1, 1, 2]], 36); grid(s, "r", 210, 90, 2, [[0, 0, 1, 2], [1, 0, 1, 2], [0, 2, 2, 1]], 36); },
  ["A width of 2 can be covered in 3 ways.", "t_{1} = 3"],
  ["A width of 4 could be two of those side by side. How many ways is that?", "", type("Two blocks of width 2:", 9, "3 choices for each block.", { slips:[[6, "Any of the 3 goes with any of the 3, so multiply."]] })],
  ["That's 9. But some coverings of width 4 have no straight cut down the middle.", "3 × 3 = 9"]],
 ["Blocks with no cut", s=>{ grid(s, "p", 60, 90, 4, [[0, 0, 1, 2], [1, 0, 2, 1], [1, 1, 2, 1], [3, 0, 1, 2], [0, 2, 2, 1], [2, 2, 2, 1]], 44); },
  ["Here's one, and there's another upside down. So width 4 has 2 extra ways.", "t_{2} = 9 + 2 = 11"],
  ["Every longer even width has exactly 2 of these as well. The middle just stretches.", "2"],
  ["So look at the first block, which ends at the first straight cut.", `"first block, then the rest"`]],
 ["Build it up", null, ["If it's width 2 there are 3 ways, and if it's longer there are 2. Then cover what's left.", "t_{n} = 3t_{n−1} + 2t_{n−2} + … + 2", { say:"If it's width 2 there are 3 ways, and if it's longer there are 2. Then cover what's left." }],
  ["For width 6, that's 33 plus 6 plus 2.", "t_{3} = 3 × 11 + 2 × 3 + 2 = 41"],
  ["For width 8, do it once more.", "t_{4} = 3 × 41 + 2 × 11 + 2 × 3 + 2"],
  ["So there are 153 ways.", "!153"]]); }

walk(S("n15"), "Seven at a time", "n^{2} + n + 1",
 ["Only remainders matter", null, ["We want this to be a multiple of 7, for n from 1 to 100.", "#n^{2} + n + 1"],
  ["Testing 100 numbers is slow. How many do we really need to test?", "", type("How many remainders are there when you divide by 7?", 7, "They start at 0.", { slips:[[6, "Remember to count 0."]] })],
  ["Seven. Numbers with the same remainder all behave in the same way.", "n = 0, 1, 2, 3, 4, 5, 6"],
  ["Work out the value for each one.", "1, 3, 7, 13, 21, 31, 43"],
  ["7 and 21 are the multiples of 7. They came from n equal to 2 and 4.", `"remainder" 2 "or" 4`]],
 ["Count them", null, ["From 1 to 98 there are 14 blocks of seven, with two in each block.", "14 × 2 = 28"],
  ["99 and 100 are left over. Their remainders are 1 and 2.", "99 → 1 | 100 → 2", { say:"99 and 100 are left over. Their remainders are 1 and 2." }],
  ["So 100 works too, which makes 29. It's easy to forget the leftovers.", "!28 + 1 = 29"]]);

walk(S("n16"), "Which numbers are gaps between squares?", "a^{2} − b^{2}",
 ["What can't be made?", null, ["We want numbers that are one square take away another.", "#a^{2} − b^{2}"],
  ["Factorise it, and compare the two brackets.", "(a − b)(a + b)"],
  ["They differ by 2b. What does that tell us?", "", { ask:pick("The two brackets are", "both odd or both even", "always both odd", "Try a = 4 and b = 2. The brackets are 2 and 6.", "one odd and one even", "Then they would differ by an odd number."), say:"They differ by an even number. What does that tell us?" }],
  ["They match. So the product is odd, or it's a multiple of 4.", `"odd, or a multiple of 4"`],
  ["That rules out 2, 6, 10 and so on.", `"not" 2, 6, 10, …`]],
 ["Can we make the rest?", null, ["Neighbouring squares differ by an odd number, and every odd number turns up.", "(k + 1)^{2} − k^{2} = 2k + 1"],
  ["Squares two apart give every multiple of 4.", "(k + 1)^{2} − (k − 1)^{2} = 4k"],
  ["So one number in every four is missing. That's 250 of them.", "1000 ÷ 4 = 250"],
  ["Take those away, and 750 can be made.", "!1000 − 250 = 750"]]);

walk(S("f09"), "Sums that end in 00", "1 + 2 + … + n",
 ["Turn it into factors", null, ["Use the formula for the sum. It has to be a multiple of 100.", "#@f{n(n + 1)}{2}"],
  ["So n times the next number is a multiple of 200.", "200 = 8 × 25"],
  ["n and n plus 1 are neighbours. Could they share the factor 5?", "", pick("Two neighbouring numbers", "never share a factor above 1", "can both be multiples of 5", "Multiples of 5 are 5 apart.", "can both be even", "Even numbers are 2 apart.")],
  ["No. So one of them takes the whole 25, and one of them takes the whole 8.", `25 "and" 8`]],
 ["Four cases", null, ["If n takes both, it's a multiple of 200. There are 4 of those under 1000.", "200, 400, 600, 800"],
  ["If n plus 1 takes both, n is one less than a multiple of 200. That's 5 more.", "199, 399, …, 999"],
  ["n could take the 8, and n plus 1 the 25. The first is 24, and they repeat every 200.", "24, 224, …, 824"],
  ["The other way round starts at 175. That's 5 as well.", "175, 375, …, 975"],
  ["Add the four cases. There are 19, so write 0, 1, 9.", "!4 + 5 + 5 + 5 = 19"]]);

walk(S("a14"), "Fold the graph up", "|x^{2} − 6x + 5| = k",
 ["Sketch it", s=>{ const X = x=>155+(x-3)*36, Y = y=>250-y*17; s.line("ax", 25, Y(0), 290, Y(0), { stroke:"sub", width:2 }); const c = (id, a, b, f, o)=>{ let d = ""; for(let i = 0; i<=30; i++){ const x = a+(b-a)*i/30; d += `${i ? "L" : "M"}${X(x).toFixed(1)} ${Y(f(x)).toFixed(1)}`; } s.path(id, d, o); }, f = x=>x*x-6*x+5; c("l", -.4, 1, f, { stroke:"a", width:3.4 }); c("r", 5, 6.4, f, { stroke:"a", width:3.4 }); c("h", 1, 5, x=>-f(x), { stroke:"a", width:3.4 }); c("v", 1, 5, f, { stroke:"sub", width:2.4, dash:"6 6" }); s.line("k", 25, Y(2), 290, Y(2), { stroke:"b", width:3 }); s.text("t1", "1", X(1)-12, Y(0)+22, { size:17 }); s.text("t5", "5", X(5)+12, Y(0)+22, { size:17 }); s.text("tk", "k", 34, Y(2)-9, { size:19, c:"b", bold:true }); },
  ["Start with the curve inside the size signs. Complete the square.", "#(x − 3)^{2} − 4", { say:"Start with the curve inside the size signs, and complete the square." }],
  ["So its lowest point is 4 below the axis. It's the dotted part here.", `"lowest:" −4`, { say:"So its lowest point is 4 below the axis. It's the dotted part here." }],
  ["Taking the size makes everything positive, so the dotted part folds up.", `"hump:" 4 "high"`],
  ["Slide the orange line up and down. When does it meet the curve four times?", "", pick("There are four crossings when k is", "between 0 and 4", "more than 4", "Above the hump the line only meets the two outside parts.", "exactly 4", "Then it touches the top of the hump, which makes three.")],
  ["It must be above the axis and below the top of the hump.", "0 < k < 4"]],
 ["Count the values", null, ["Check the ends. With k equal to 4 there are three solutions, and with 0 there are two.", "k = 4: 3 | k = 0: 2", { say:"Check the ends. With k equal to 4 there are three solutions, and with 0 there are two." }],
  ["So neither end counts.", `k ≠ 0, 4`, { say:"So neither end counts." }],
  ["That leaves 1, 2 and 3, which is 3 values.", "!k = 1, 2, 3"]]);

walk(S("a15"), "Make the bottom simpler", "@f{x^{2} + 2x + 10}{x + 1}",
 ["Change the letter", null, ["The awkward part is the x plus 1 underneath.", "#@f{x^{2} + 2x + 10}{x + 1}"],
  ["Can the top be written using x plus 1 as well?", "", type("x² + 2x + 10 = (x + 1)² + ?", 9, "(x + 1)² is x² + 2x + 1.", { slips:[[10, "(x + 1)² already gives you 1 of the 10."]] })],
  ["Yes, with 9 left over.", "(x + 1)^{2} + 9"],
  ["Call x plus 1 u, and divide both parts by it. We know u is positive.", "u + @f{9}{u}", { say:"Call x plus 1 you, and divide both parts by it. We know it's positive." }]],
 ["Find the smallest value", null, ["Trying u equal to 3 gives 6. Is that the smallest?", "3 + @f{9}{3} = 6", { say:"Trying 3 gives 6. Is that the smallest?" }],
  ["Take 6 away and put it over u.", "u + @f{9}{u} − 6 = @f{u^{2} − 6u + 9}{u}", { say:"Take 6 away, and write it all as one fraction." }],
  ["The top is a perfect square, so this is never negative.", "= @f{(u − 3)^{2}}{u} ≥ 0"],
  ["So the smallest value is 6, and it happens when x is 2.", "!6"]]);

walk(S("f10"), "Find the easy root first", "x^{3} − 5x^{2} + 3x + 1 = 0",
 ["Break up the cubic", null, ["We need the sum of the cubes of the three solutions.", "#x^{3} − 5x^{2} + 3x + 1 = 0"],
  ["Try a small whole number first. Which of these works?", "", pick("Which is a solution?", "x = 1", "x = −1", "−1 − 5 − 3 + 1 is −8.", "x = 2", "8 − 20 + 6 + 1 is −5.")],
  ["1 works, so x minus 1 is a factor.", "(x − 1)(x^{2} − 4x − 1) = 0"],
  ["The other two solutions come from the quadratic. Read off their sum and product.", "b + c = 4 | bc = −1", { say:"The other two solutions come from the quadratic. Their sum is 4, and their product is minus 1." }]],
 ["Cube without solving", null, ["We don't need b and c. Start from the cube of their sum.", "(b + c)^{3} = b^{3} + c^{3} + 3bc(b + c)", { say:"We don't need the two solutions themselves. Start from the cube of their sum." }],
  ["Put in 4 and minus 1.", "64 = b^{3} + c^{3} − 12"],
  ["So those two cubes add to 76.", "b^{3} + c^{3} = 76"],
  ["Don't forget the first solution. Its cube is 1, so the total is 77.", "!76 + 1 = 77"]]);

{ const L = 12, P = [0, 0], Q = [L, 0], A = [0, 2], B = [L, -3], D = [L, 2];
walk(S("g15"), "Slide the tangent", "2, 3, 13",
 ["Draw the radii", figure({ p:{ A, B, P, Q }, c:[[...A, 2, "a"], [...B, 3, "a"]], l:[["PQ", "b"], "AP", "BQ", ["AB", "sub", 1]], d:{ A:[-4, -18], B:[4, 20], P:[-4, 19], Q:[2, -18] } }),
  ["A and B are the centres. We want the length of PQ, where the line touches.", "#AB = 13", { say:"The dotted line joins the centres. We want the orange length, between the two touching points." }],
  ["A radius meets a tangent at 90 degrees. So both radii are perpendicular to PQ.", "AP = 2,  BQ = 3", { say:"A radius meets a tangent at 90 degrees. So both radii are perpendicular to the orange line." }],
  ["That makes them parallel. We'd like a right-angled triangle with the 13 in it.", `"parallel"`]],
 ["Make a triangle", figure({ p:{ A, B, P, Q, D }, c:[[...A, 2, "sub"], [...B, 3, "sub"]], f:[["ABD", "b"]], l:[["PQ", "sub"], ["AP", "sub"], ["AD", "b"], "BD", ["AB", "a"]], d:{ A:[-4, -18], B:[4, 20], P:[-4, 19], Q:[15, 12], D:[4, -17] } }),
  ["Slide PQ up until it starts at A. Its length hasn't changed.", "AD = PQ", { say:"Slide the orange line up until it starts at the left centre. Its length hasn't changed." }],
  ["How long is BD, the upright side?", "", { ask:type("BD =", 5, "It's one radius and then the other.", { slips:[[1, "The centres are on opposite sides of the line, so add the radii."]] }), say:"How long is the upright side of the shaded triangle?" }],
  ["It's both radii, 3 and 2.", "BD = 3 + 2 = 5"],
  ["Now use Pythagoras. It's the 5, 12, 13 triangle, so the length is 12.", "!@r{13^{2} − 5^{2}} = 12"]]); }

{ const h = 6, a = 2*Math.sqrt(3), A = [-a, 0], B = [a, 0], C = [0, h], u = Math.sqrt(3), P = [(1*2-1*3)/u*1, 1]; // distances: 1 to AB, 2 to one slanted side, 3 to the other
const foot = (p, m, n)=>{ const d = [n[0]-m[0], n[1]-m[1]], t = ((p[0]-m[0])*d[0]+(p[1]-m[1])*d[1])/(d[0]**2+d[1]**2); return [m[0]+t*d[0], m[1]+t*d[1]]; }, X = foot(P, A, B), Y = foot(P, B, C), Z = foot(P, C, A);
walk(S("g16"), "Three small triangles", "1, 2, 3",
 ["Split it up", figure({ p:{ A, B, C, P, x:X, y:Y, z:Z }, l:["AB", "BC", "CA", ["PA", "a"], ["PB", "a"], ["PC", "a"], ["Px", "b", 1], ["Py", "b", 1], ["Pz", "b", 1]], t:[["1", X[0]+.42, .42, "b"], ["3", (P[0]+Y[0])/2-.1, (P[1]+Y[1])/2+.42, "b"], ["2", (P[0]+Z[0])/2+.1, (P[1]+Z[1])/2+.42, "b"]], d:{ P:[-12, -19] } }),
  ["We know the three distances from the point P, but not the side.", "#1, 2, 3", { say:"We know the three distances from the point inside, but not the side." }],
  ["Join P to the corners. The dotted lines are the heights of three triangles.", `"bases" s, s, s`, { say:"Join the point to the corners. The dotted lines are the heights of three triangles, and their bases are all equal." }],
  ["Add the three areas.", "@f{1}{2}s(1 + 2 + 3) = 3s"],
  ["The whole triangle has base s too. So what is its height?", "", { ask:type("Height of the big triangle:", 6, "½ × s × height = 3s.", { slips:[[3, "Half of the base times the height is 3s, so double it."]] }), say:"The whole triangle has the same base. So what is its height?" }],
  ["It's 6, the three distances added together.", "h = 6"]],
 ["Find the area", null, ["In an equilateral triangle, the height is root 3 over 2 times the side.", "@f{@r{3}}{2}s = 6"],
  ["So the side is 12 over root 3, which is 4 root 3.", "s = 4@r{3}"],
  ["The area is 3 times the side.", "!3 × 4@r{3} = 12@r{3}"]]); }

{ const y = Math.sqrt(393.75), g = figure({ p:{ A:[2.5, y], B:[0, 0], C:[25, 0], D:[10, 0] }, l:["AB", "BC", "CA", ["AD", "b"]], t:[["20", -1.6, 11], ["30", 16.5, 11.5]], d:{ D:[0, 20] } });
walk(S("f11"), "How long is the bisector?", "20, 25, 30",
 ["Where is D?", g, ["AD cuts the angle at A in half. The base BC is 25.", "#BC = 25", { say:"The orange line cuts the top angle in half. The base is 25." }],
  ["An angle bisector splits the opposite side in the ratio of the other two sides.", "BD : DC = 20 : 30", { say:"An angle bisector splits the opposite side in the ratio of the other two sides, 20 to 30." }],
  ["That's 2 to 3. So how long is BD?", "", { ask:type("BD =", 10, "Share 25 in the ratio 2 to 3.", { slips:[[15, "That's DC, the bigger part."]] }), say:"That's 2 to 3. So how long is the left-hand part of the base?" }],
  ["25 shared 2 to 3 gives 10 and 15.", "BD = 10,  DC = 15"]],
 ["Cosine rule, twice", g, ["The big triangle and the left-hand one share the angle at B.", "cos B"],
  ["Find its cosine from the big triangle, where we know all three sides.", "@f{400 + 625 − 900}{1000} = @f{1}{8}"],
  ["Use it again in triangle ABD, with sides 20 and 10.", "AD^{2} = 400 + 100 − 400 × @f{1}{8}", { say:"Use it again in the left-hand triangle, with sides 20 and 10." }],
  ["So the length squared is 450. That's all the question asks for.", "!AD^{2} = 450"]]); }

{ const V = k=>[Math.cos((22.5+45*k)*Math.PI/180), Math.sin((22.5+45*k)*Math.PI/180)], p = {}; [..."ABCDEFGH"].forEach((n, i)=>p[n] = V(i));
walk(S("c14"), "Right angles in a circle", `8 "corners"`,
 ["Draw the circle", figure({ p, c:[[0, 0, 1, "sub"]], l:["AB", "BC", "CD", "DE", "EF", "FG", "GH", "HA", ["AE", "b"], ["AC", "a"], ["CE", "a"]], f:[["ACE", "a"]] }),
  ["Every corner of a regular octagon lies on one circle.", `#8 "corners"`],
  ["When does a triangle in a circle have a right angle?", "", pick("There's a right angle when", "one side is a diameter", "two sides are equal", "An isosceles triangle doesn't have to have a right angle.", "it contains the centre", "Then every angle is less than 90°, unless the centre is on a side.")],
  ["When one side is a diameter. That's the angle in a semicircle.", `"diameter"`],
  ["Opposite corners make a diameter, and there are 4 pairs of them.", `4 "diameters"`]],
 ["Count the triangles", null, ["Pick a diameter. The third corner can be any of the 6 others.", "8 − 2 = 6"],
  ["Could a triangle be counted twice? It would need two diameters as sides.", `"two diameters?"`],
  ["Two diameters cross at the centre, not at a corner. So it can't happen.", `"no repeats"`],
  ["4 diameters with 6 triangles each makes 24.", "!4 × 6 = 24"]]); }

walk(S("c15"), "The game that starts again", "@f{1}{6}, @f{5}{6}",
 ["Look at one round", null, ["Ann goes first. Call her chance of winning p.", "#p"],
  ["She could win straight away.", "@f{1}{6}"],
  ["If she misses and Bo misses, what is her chance of winning now?", "", pick("Ann's chance is now", "p again", "smaller than p", "Past rolls don't change the die, and it's Ann's turn again.", "1/2", "Ann still has the advantage of going first.")],
  ["It's p again, because the game is back where it started.", "@f{5}{6} × @f{5}{6} = @f{25}{36}", { say:"It's the same as at the start, because the game is back where it began. Both missing has chance 25 over 36." }]],
 ["Solve it", null, ["So p is the chance of winning now, plus the chance of starting again and then winning.", "p = @f{1}{6} + @f{25}{36}p"],
  ["Collect the p terms.", "@f{11}{36}p = @f{1}{6}"],
  ["Write a sixth as 6 over 36, and compare the tops.", "@f{11}{36}p = @f{6}{36}"],
  ["It's a bit more than a half, which makes sense because she goes first.", "!p = @f{6}{11}"]]);

walk(S("f12"), "Exactly two right hats", `6 "hats"`,
 ["Choose the lucky two", null, ["Exactly two friends get their own hats. Choose who they are first.", `#6 "friends"`],
  ["How many pairs can be made from 6 people?", "", type("Number of pairs:", 15, "6 × 5 counts each pair twice.", { slips:[[30, "That counts each pair twice."]] })],
  ["There are 15.", "@f{6 × 5}{2} = 15"],
  ["Now the other four must all get a wrong hat. If one was right, we'd have three.", `4 "wrong"`]],
 ["Four wrong hats", null, ["Call them 1, 2, 3 and 4. Person 1 has 3 wrong hats to pick from. Say it's hat 2.", "1 → 2", { say:"Number them 1 to 4. The first person has 3 wrong hats to pick from. Say it's hat 2." }],
  ["If person 2 takes hat 1, then 3 and 4 have to swap.", "2 → 1,  3 → 4,  4 → 3", { say:"If person 2 takes hat 1, then the last two have to swap." }],
  ["If person 2 takes hat 3, person 4 can't have hat 4, so everything else is fixed.", "2 → 3,  3 → 4,  4 → 1", { say:"If person 2 takes hat 3, person 4 can't have hat 4, so everything else is fixed." }],
  ["Hat 4 works the same way. That's 3 ways for each choice of person 1's hat.", "3 × 3 = 9"],
  ["Put the two parts together.", "!15 × 9 = 135"]]);
}

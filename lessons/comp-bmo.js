// Walkthroughs of the British Maths Olympiad style problems in ../questions/comp-maths-bmo.json, one for each.
{
const O = id=>["bmo-"+id, "comp-maths-bmo", "Maths competitions: British Maths Olympiad"];

walk(O("a01"), "Three equations at once", "x^{2} + 1 = 2y",
 ["Treat them together", null, ["Three equations, and each one leads to the next. Substituting would give a power of 8.", "#x^{2} + 1 = 2y | y^{2} + 1 = 2z", { say:"Three equations, and each one leads to the next. Substituting would give a power of 8." }],
  ["The equations are symmetrical, so treat them equally. What should we try?", "", pick("A good first move is to", "add all three", "square the first one", "That raises the powers without linking all three.", "guess whole numbers", "The unknowns are real numbers, so checking whole ones proves nothing.")],
  ["Add them up.", "x^{2} + y^{2} + z^{2} + 3 = 2x + 2y + 2z"],
  ["Bring everything to one side, and share out the 3.", "(x^{2} − 2x + 1) + (y^{2} − 2y + 1) + … = 0"]],
 ["Finish the proof", null, ["Each bracket is a perfect square.", "(x − 1)^{2} + (y − 1)^{2} + (z − 1)^{2} = 0"],
  ["Real squares are never negative. If they add to zero, each one must be zero. Write that sentence down.", "x = y = z = 1"],
  ["We've shown it's the only possible answer. Now check it really works.", "1^{2} + 1 = 2 × 1"],
  ["It does, so that's the only solution.", "!x = y = z = 1"]]);

walk(O("i01"), "One bracket at a time", "1 + a ≥ 2@r{a}",
 ["Find a bound for one bracket", null, ["The product of a, b and c is 1. We want to show this is at least 8.", "#(1 + a)(1 + b)(1 + c) ≥ 8", { say:"The product of Eh, b and c is 1. We want to show this is at least 8." }],
  ["8 is 2 times 2 times 2. So we might hope each bracket gives a 2.", "8 = 2 × 2 × 2"],
  ["Is every bracket at least 2?", "", pick("Is 1 + a always at least 2?", "No, a could be small", "Yes, because a is positive", "If a is 0.1, then 1 + a is 1.1.", "Yes, because abc = 1", "a can still be tiny if b or c is large.")],
  ["No. But start from a square, which is never negative.", "(1 − @r{a})^{2} ≥ 0"],
  ["Expand and rearrange. That's the bound we need.", "1 + a ≥ 2@r{a}"]],
 ["Multiply", null, ["The same is true for b and for c.", "1 + b ≥ 2@r{b},  1 + c ≥ 2@r{c}"],
  ["Everything is positive, so we're allowed to multiply the three together. Say so.", "≥ 8@r{abc}"],
  ["And the product under the root is 1.", "= 8"],
  ["For equality each square is zero, so all three numbers are 1. Check that it gives 8.", "!a = b = c = 1", { say:"For equality each square is zero, so all three numbers are 1. Check that it gives 8." }]]);

walk(O("c01"), "What never changes?", "|a − b|",
 ["Look for something fixed", null, ["We can't control the moves, so look for something every move leaves alone.", "#a, b → |a − b|", { say:"We can't control the moves, so look for something every move leaves alone." }],
  ["The answer is about odd and even, so watch the total of all the numbers.", `"total"`],
  ["We rub out 7 and 3, and write 4. How much does the total go down?", "7 + 3 → 4", type("The total drops by", 6, "It goes from 10 to 4.")],
  ["By 6, which is twice the smaller number.", "(a + b) − (a − b) = 2b", { say:"By 6, which is twice the smaller number." }]],
 ["Write the proof", null, ["Every move lowers the total by an even number. So an odd total stays odd.", `"odd stays odd"`],
  ["Now the starting total: 1 up to 2026.", "@f{2026 × 2027}{2} = 1013 × 2027"],
  ["Odd times odd is odd, so the total starts odd.", `"odd" × "odd" = "odd"`],
  ["At the end there's one number, and it is the total. So it's odd.", `!"the last number is odd"`]]);

walk(O("n01"), "Trapping a square", "n^{2} + 7n + 3 = m^{2}",
 ["Complete the square", null, ["Find every integer n that makes this a square.", "#n^{2} + 7n + 3 = m^{2}"],
  ["7 is odd, so completing the square gives fractions. What can we multiply by to avoid them?", "", type("Multiply both sides by", 4, "We want the start to be (2n)².", { slips:[[2, "Then 2n² isn't a square."]] })],
  ["Multiply by 4, and the start is 2n squared.", "4n^{2} + 28n + 12 = 4m^{2}", { say:"Multiply by 4, and the start is the square of 2 n." }],
  ["Now complete the square.", "(2n + 7)^{2} − 37 = (2m)^{2}"],
  ["That's a difference of two squares.", "(2n + 7 − 2m)(2n + 7 + 2m) = 37"]],
 ["Use the prime", null, ["37 is prime, so there are very few ways to do this.", "1 × 37  | (−1) × (−37)", { say:"37 is prime, so there are very few ways to do this. Both positive, or both negative." }],
  ["Add the two factors, and m cancels.", "2(2n + 7) = 38 | or  −38", { say:"Add the two factors, and m cancels. The sum is 38, or minus 38." }],
  ["That gives two values of n. Many people forget the negative one.", "n = 6 | n = −13"],
  ["Check both. They each give 81, which is 9 squared.", "!n = 6,  n = −13"]]);

walk(O("n02"), "Break up the 252", "n^{8} − n^{2}",
 ["Split the job", null, ["252 is awkward, so break it into parts that share no factors.", "#252 = 4 × 7 × 9"],
  ["Take out n squared.", "n^{8} − n^{2} = n^{2}(n^{6} − 1)"],
  ["If each part divides this, so does 252. Start with 4. If n is even, n squared does it.", `n "even:" 4 "divides" n^{2}`],
  ["If n is odd, every odd square is 1 more than a multiple of 4.", `n "odd:" 4 "divides" n^{6} − 1`]],
 ["The other two parts", null, ["Now 7. If 7 divides n, we're done. If it doesn't, use Fermat's little theorem.", `7 "divides" n^{6} − 1`],
  ["Last, 9. If 3 divides n, what divides n squared?", "", type("If 3 divides n, then n² is a multiple of", 9, "Square 3.")],
  ["9 does. If not, n is 1 more or 1 less than a multiple of 3.", "n = 3k ± 1", { say:"9 does. If not, n is one more or one less than a multiple of 3." }],
  ["Cube that. Every term except the last is a multiple of 9.", `n^{3} = "a multiple of 9," ± 1`, { say:"Cube that. Every term except the last is a multiple of 9." }],
  ["Square it, and the remainder is 1. So all three parts divide it, and 252 does too.", `!9 "divides" n^{6} − 1`]]);

walk(O("n03"), "Odd and even powers", "3^{m} + 7 = n^{2}",
 ["Rule out odd powers", null, ["Try some small values first. m equal to 2 gives 16, which works. Are there any more?", "#3^{m} + 7 = n^{2}"],
  ["Squares leave remainder 0 or 1 when divided by 4. Compare the left-hand side.", `n^{2}: 0 "or" 1`, { say:"Squares leave remainder 0 or 1 when divided by 4. Compare the left-hand side." }],
  ["If m is odd, 3 to the power m leaves 3. What remainder does the whole left side leave?", "3 + 7 = 10", type("10 divided by 4 leaves remainder", 2, "4 × 2 = 8.")],
  ["It leaves 2, and no square does that. So m can't be odd.", `m "is even"`]],
 ["Even powers", null, ["If m is even, 3 to the power m is itself a square.", "m = 2k,  3^{m} = (3^{k})^{2}"],
  ["So we have two squares that differ by 7. Factorise.", "(n − 3^{k})(n + 3^{k}) = 7"],
  ["7 is prime, so the factors are 1 and 7.", "n − 3^{k} = 1,  n + 3^{k} = 7"],
  ["Add them to get n, and subtract to get the power of 3.", "n = 4,  3^{k} = 3"],
  ["So k is 1, and m is 2. That's the only solution.", "!m = 2,  n = 4"]]);

walk(O("n04"), "Only four factors", "p^{2} + pq + q^{2}",
 ["Compare with a square", null, ["Which primes make this a square?", "#p^{2} + pq + q^{2} = r^{2}"],
  ["It's very close to the square of p plus q. Only the middle term is different.", "(p + q)^{2} = p^{2} + 2pq + q^{2}"],
  ["Subtract, and we get a difference of two squares.", "(p + q)^{2} − r^{2} = pq"],
  ["Factorise it.", "(p + q − r)(p + q + r) = pq"]],
 ["Use the primes", null, ["pq only has four positive factors, because p and q are prime.", "1,  p,  q,  pq", { say:"The product of p and q only has four positive factors, because they're prime." }],
  ["The second bracket is bigger than p and bigger than q. Which factor is it?", "", pick("p + q + r must be", "pq", "p", "It's p plus something positive, so it's bigger than p.", "1", "It's far bigger than 1.")],
  ["It must be the whole product, so the first bracket is 1.", "p + q + r = pq,  p + q − r = 1"],
  ["Add them, and r goes.", "2(p + q) = pq + 1"]],
 ["One more factorisation", null, ["Rearrange it so that it factorises.", "pq − 2p − 2q + 4 = 3"],
  ["The brackets multiply to 3, and neither is negative.", "(p − 2)(q − 2) = 3"],
  ["So they are 1 and 3, which makes the primes 3 and 5.", "p, q = 3, 5"],
  ["Check: 9 plus 15 plus 25 is 49. Both orders count.", `!(3, 5) "and" (5, 3)`]]);

walk(O("a02"), "Choose what to put in", "f(x + f(y)) = x + y",
 ["Make a clever choice", null, ["This has to be true for all real x and y, so we may choose any values we like.", "#f(x + f(y)) = x + y"],
  ["The inside is awkward. We'd like it to become something simple, such as zero.", "x + f(y) = 0"],
  ["What should x be?", "", pick("Choose x equal to", "−f(y)", "f(y)", "Then the inside is 2f(y).", "−y", "Then the inside is f(y) − y, which we don't know yet.")],
  ["Put in minus f of y. The left side is now a fixed number.", "f(0) = −f(y) + y"],
  ["Rearrange, and call the fixed number c. We nearly know f.", "f(y) = y − c"]],
 ["Find the constant, then check", null, ["c is f of 0, so put in zero.", "f(0) = 0 − c = c", { say:"The constant c is f of 0, so put in zero." }],
  ["So c is zero, and f of y is just y.", "c = 0"],
  ["That shows nothing else can work. We still have to check that this does.", "f(x + f(y)) = f(x + y)"],
  ["Which is x plus y, as needed. Leaving this check out costs marks.", "= x + y"],
  ["So there is exactly one function.", "!f(x) = x"]]);

walk(O("a03"), "Four different factors of 7", "P(x) − 20",
 ["Use the roots", null, ["P is 20 at four different integers. Can it ever be 27 at an integer?", "#P(a) = P(b) = P(c) = P(d) = 20", { say:"P is 20 at four different integers. Can it ever be 27 at an integer?" }],
  ["Take 20 away. Then those four integers are roots, so we can factorise.", "P(x) − 20 = (x − a)(x − b)(x − c)(x − d)Q(x)"],
  ["Q has integer coefficients too, because we divided by brackets that start with a single x.", `Q(n) "is an integer"`],
  ["Now suppose P of n is 27, and look for something impossible.", "(n − a)(n − b)(n − c)(n − d)Q(n) = 7"]],
 ["Look at the factors", null, ["The four brackets are all different, and each one is a factor of 7.", `"four different factors of" 7`],
  ["How many integer factors does 7 have, counting negatives?", "", type("Factors of 7:", 4, "Two positive and two negative.", { slips:[[2, "Negative ones count too, because the brackets can be negative."]] })],
  ["Exactly four. So the brackets must use all of them.", "1, −1, 7, −7"],
  ["But those multiply to 49, and 49 doesn't divide 7.", "49 × Q(n) = 7"],
  ["That's impossible, so P is never 27.", "!P(n) ≠ 27", { say:"That's impossible, so P is never 27." }]]);

walk(O("i02"), "Two inequalities in one", "a < b + c",
 ["The left part", null, ["There are two inequalities here, so prove them one at a time.", "#ab + bc + ca ≤ a^{2} + b^{2} + c^{2}"],
  ["When you want to prove something is at least zero, look for squares.", "(a − b)^{2} + (b − c)^{2} + (c − a)^{2} ≥ 0"],
  ["Expand. Every square appears twice, and so does every product.", "2(a^{2} + b^{2} + c^{2}) ≥ 2(ab + bc + ca)"],
  ["Halve it. That's true for any real numbers, triangle or not.", "a^{2} + b^{2} + c^{2} ≥ ab + bc + ca"]],
 ["The right part", null, ["This part isn't true for all numbers, so we have to use the triangle.", "#a^{2} + b^{2} + c^{2} < 2(ab + bc + ca)"],
  ["In a triangle, each side is shorter than the other two together.", "a < b + c"],
  ["We want squares. What should we do to this?", "", { ask:pick("To get a² on the left,", "multiply both sides by a", "square both sides", "That gives a² < b² + 2bc + c². Adding the three doesn't help.", "add a to both sides", "That gives 2a, not a²."), say:"We want squares. What should we do to this?" }],
  ["Multiply by a. It's positive, so the inequality stays the same way round.", "a^{2} < ab + ac", { say:"Multiply by Eh. It's positive, so the inequality stays the same way round." }],
  ["Do the same for the other two sides, and add. Each product appears twice.", "!a^{2} + b^{2} + c^{2} < 2(ab + bc + ca)"]]);

walk(O("i03"), "Multiply by one", "@f{1}{x} + @f{4}{y} + @f{16}{z}",
 ["Use the condition", null, ["The three numbers add to 1. We want the smallest value of this.", "#@f{1}{x} + @f{4}{y} + @f{16}{z}"],
  ["Multiplying by 1 changes nothing. So multiply by x plus y plus z.", "(x + y + z)(@f{1}{x} + @f{4}{y} + @f{16}{z})"],
  ["Three of the terms are just numbers.", "1 + 4 + 16 = 21"],
  ["The others come in pairs that turn upside down.", "@f{y}{x} + @f{4x}{y}"]],
 ["Bound each pair", null, ["For positive numbers, a sum is at least twice the square root of the product.", "s + t ≥ 2@r{st}"],
  ["So what's the least the first pair can be?", "@f{y}{x} × @f{4x}{y} = 4", type("y/x + 4x/y is at least", 4, "Twice the square root of 4.", { slips:[[2, "That's the square root. Double it."]] })],
  ["It's at least 4. The other two pairs are at least 8 and 16.", "4,  8,  16"],
  ["So the whole thing is at least 49.", "21 + 4 + 8 + 16 = 49"]],
 ["Can it reach 49?", null, ["A bound isn't a minimum until we show it happens.", "49?", { say:"A bound isn't a minimum until we show it happens." }],
  ["Each pair is smallest when its two terms are equal.", "y = 2x,  z = 4x"],
  ["They add to 1, so x is one seventh.", "x = @f{1}{7},  y = @f{2}{7},  z = @f{4}{7}"],
  ["Put them in to check. The smallest value is 49.", "!7 + 14 + 28 = 49"]]);

{ const p = { A:[0, 1], B:[1, 1], C:[1, 0], D:[0, 0], P:[1, .6], Q:[3/7, 0], R:[-.4, 0] }; // BP = .4, DQ = tan(45° − atan .4) = 3/7
walk(O("g01"), "Turn a triangle round", "PQ = BP + DQ",
 ["Make one length", figure({ p, hide:"R", l:["AB", "BC", "CD", "DA", ["AP", "a"], ["AQ", "b"], ["PQ", "b"]], f:[["ABP", "a"]] }),
  ["We need BP plus DQ, but they're on different sides of the square.", "#PQ = BP + DQ"],
  ["So move one of them to sit next to the other.", `BP "next to" DQ`],
  ["What turn about A takes AB onto AD?", "", { ask:type("Angle of turn, in degrees:", 90, "Angle BAD is a corner of the square."), say:"What turn about corner Eh takes the side at the top onto the side on the left?" }],
  ["A quarter turn. It takes the shaded triangle to the other side of AD.", "90°"]],
 ["Two matching triangles", figure({ p, l:["AB", "BC", "CD", "DA", ["AP", "a"], ["AR", "a"], ["AQ", "b"], ["PQ", "b"], ["RD", "a"]], f:[["ADR", "a"], ["AQP", "b"]] }),
  ["P lands at R. Both angles at D are 90 degrees, so R, D and Q are in a straight line.", "RQ = BP + DQ"],
  ["The turn was 90 degrees, and angle PAQ is 45. So angle RAQ is 45 too.", "∠RAQ = 90° − 45° = 45°"],
  ["AR matches AP, and AQ is shared. So the triangles are congruent: side, angle, side.", "RAQ ≅ PAQ"],
  ["Matching sides are equal, and that's what we wanted.", "!PQ = RQ = BP + DQ"]]); }

{ const A = [0, 1.6], B = [0, -1.6], c1 = [-1.2, 0], c2 = [2, 0], r1 = Math.hypot(1.2, 1.6), r2 = Math.hypot(2, 1.6), u = [Math.cos(.12), Math.sin(.12)], end = c=>{ const t = -2*((A[0]-c[0])*u[0]+(A[1]-c[1])*u[1]); return [A[0]+t*u[0], A[1]+t*u[1]]; };
const g = figure({ p:{ A, B, P:end(c1), Q:end(c2) }, c:[[...c1, r1, "sub"], [...c2, r2, "sub"]], l:["PQ", ["PB", "a"], ["QB", "a"], ["AB", "b", 1]], d:{ A:[2, -17], B:[0, 18] } });
walk(O("g02"), "Angles that can't change", "∠PBQ",
 ["Draw the chord", g, ["As the line turns about A, P and Q both move. We want angle PBQ to stay the same.", "#∠PBQ", { say:"As the line turns about Eh, P and Q both move. We want the angle at B to stay the same." }],
  ["A and B never move, so join them. It's a chord of both circles.", "AB"],
  ["Which angles in triangle PBQ stand on AB?", "", { ask:pick("The angles standing on AB are at", "P and Q", "B only", "The angle at B isn't on either circle's far arc.", "A", "A is an end of the chord."), say:"Which angles in the big triangle stand on this chord?" }],
  ["The ones at P and Q. One is in the first circle, and one is in the second.", "∠BPA,  ∠BQA"]],
 ["Use the circle theorem", g, ["P always stays on the outer arc of its circle, so this angle is always the same size.", "∠BPA = α"],
  ["The same is true for Q in the other circle.", "∠BQA = β"],
  ["A lies between P and Q, so these are two of the angles of triangle PBQ.", "α + β + ∠PBQ = 180°"],
  ["Two angles are fixed, so the third is as well.", "!∠PBQ = 180° − α − β"]]); }

{ const A = [.6, 4], B = [0, 0], C = [5, 0], a = Math.hypot(C[0]-B[0], C[1]-B[1]), b = Math.hypot(A[0]-C[0], A[1]-C[1]), c = Math.hypot(A[0], A[1]), s = a+b+c, I = [0, 1].map(i=>(a*A[i]+b*B[i]+c*C[i])/s), ox = 2.5, oy = (A[0]**2+A[1]**2-2*ox*A[0])/(2*A[1]), R = Math.hypot(ox, oy), D = [ox, oy-R];
const g = figure({ p:{ A, B, C, D, I }, c:[[ox, oy, R, "sub"]], l:["AB", "BC", "CA", ["AD", "b"], ["DB", "a"], ["DC", "a"], ["BI", "b", 1]], d:{ I:[15, -8] } });
walk(O("g03"), "Three equal lengths", "DB = DI = DC",
 ["Label the angles", g, ["I is where the angle bisectors meet. Give each half angle a letter.", "#2α,  2β,  2γ", { say:"The point inside is where the angle bisectors meet. Give each half angle a letter." }],
  ["AD cuts the angle at A in half, so both halves are alpha.", "∠DAB = ∠DAC = α", { say:"The line from the top corner cuts its angle in half, so both halves are alpha." }],
  ["Use angles in the same segment to move them down to the bottom.", "∠DCB = ∠DBC = α", { say:"Use angles in the same segment to move them down to the bottom." }],
  ["Triangle DBC has two equal angles, so it's isosceles.", "DB = DC"]],
 ["Now bring in I", g, ["Look at triangle DBI. The angle at B is made of two parts.", "∠DBI = α + β", { say:"Look at the triangle on the left with D, B and the middle point. Its angle at B is made of two parts." }],
  ["The angle at I is an exterior angle of triangle ABI. So what is it?", "", { ask:pick("∠DIB =", "α + β", "180° − α − β", "That's angle AIB, inside the triangle.", "2α", "An exterior angle adds the two far angles, which are α and β."), say:"The angle at the middle point is an exterior angle of the triangle above it. So what is it?" }],
  ["It's the sum of the two far angles, alpha plus beta.", "∠DIB = α + β"],
  ["The angles match, so DB equals DI. All three lengths are equal.", "!DB = DI = DC", { say:"The angles match, so those two sides are equal. That makes all three lengths equal." }]]); }

{ const A = [2, 5], B = [0, 0], C = [6, 0], foot = (p, a, b)=>{ const d = [b[0]-a[0], b[1]-a[1]], t = ((p[0]-a[0])*d[0]+(p[1]-a[1])*d[1])/(d[0]**2+d[1]**2); return [a[0]+t*d[0], a[1]+t*d[1]]; }, E = foot(B, A, C), F = foot(C, A, B), H = [2, 2*E[1]/E[0]], M = [3, 0], o = [2, (5+H[1])/2, (5-H[1])/2];
const g = l=>figure({ p:{ A, B, C, E, F, H, M }, c:[[...o, "sub"]], l:["AB", "BC", "CA", ["BE", "a"], ["CF", "a"], ["AH", "a", 1], ["ME", "b"]], d:{ H:[0, 21], M:[0, 20], E:[17, -4], F:[-17, -2] } });
walk(O("g04"), "Proving a tangent", "ME",
 ["Find the circle", g(), ["We must show that ME touches the circle through A, E and F.", "#ME", { say:"We must show that the line from M to E touches the circle through the other three points." }],
  ["The two perpendiculars cross at H. The angles at E and F are 90 degrees.", "∠AEH = ∠AFH = 90°"],
  ["So what is AH in this circle?", "", { ask:pick("AH is", "a diameter", "a tangent", "Both ends are on the circle.", "a radius", "Both ends are on the circle, so it's a chord. The right angles say which one."), say:"So what is the dotted line in this circle?" }],
  ["It's a diameter, by the angle in a semicircle. So H is on the circle too.", `AH "is a diameter"`, { say:"It's a diameter, by the angle in a semicircle. So H is on the circle too." }],
  ["The altitudes meet at H, so AH is perpendicular to BC. That gives this angle.", "∠HAE = 90° − C", { say:"The altitudes meet at H, so the dotted line is perpendicular to the base. That gives this angle." }]],
 ["Use the midpoint", g(), ["Triangle BEC also has a right angle, so E is on the circle with diameter BC.", "∠BEC = 90°"],
  ["M is that circle's centre, so ME and MB are both radii.", "ME = MB"],
  ["Triangle MBE is isosceles, so its two base angles are equal.", "∠MEB = ∠MBE = 90° − C"],
  ["So the angle between ME and the chord EH equals the angle at A in the other segment.", "∠MEH = ∠HAE", { say:"So the angle between this line and the chord E H equals the angle in the other segment." }],
  ["That's the alternate segment theorem backwards, so ME is a tangent.", `!ME "is a tangent"`, { say:"That's the alternate segment theorem backwards, so the line is a tangent." }]]); }

{ const h = Object.fromEntries([..."ABCDEF"].map((n, i)=>[n, [Math.cos(i*Math.PI/3), Math.sin(i*Math.PI/3)]])), sides = ["AB", "BC", "CD", "DE", "EF", "FA"], dots = s=>[[.6, .25], [.7, .5], [-.1, .6], [-.6, .3], [-.5, -.3], [.1, -.7], [.6, -.3]].forEach(([x, y], i)=>s.dot("z"+i, 155+x*113, 222-y*113, 6, { fill:"b" }));
walk(O("c02"), "Seven points, six triangles", "7 > 6",
 ["Cut it up", s=>{ figure({ p:h, l:sides })(s); dots(s); }, ["Seven points in a hexagon. We must find two that are close together.", "#7", { say:"Seven points in a hexagon. We must find two that are close together." }],
  ["Being told there are more things than places is a hint. How many pieces do we want?", "", { ask:type("Number of pieces:", 6, "We want one fewer piece than points.", { slips:[[7, "Then each point could have its own piece."]] }) }],
  ["Six pieces, so that two points must share one.", "7 = 6 + 1"]],
 ["Share a triangle", s=>{ figure({ p:{ ...h, O:[0, 0] }, l:[...sides, ...[..."ABCDEF"].map(n=>["O"+n, "a"])], f:[["OAB", "b"]], d:{ O:[0, 24] } })(s); dots(s); }, ["Join the centre to every corner. That makes six equilateral triangles with sides of 1.", "6 △", { say:"Join the centre to every corner. That makes six equilateral triangles with sides of 1." }],
  ["Seven points, six triangles. By the pigeonhole principle, one triangle has at least two points.", `"two in one triangle"`],
  ["How far apart can two points of a triangle be? No further than its longest side.", `"at most" 1`],
  ["So those two points are at most 1 apart. In your answer, explain that last fact as well.", `!"distance" ≤ 1`, { say:"So those two points are at most 1 apart. In your answer, explain that last fact as well." }]]); }

{ const board = f=>s=>{ for(let i = 0; i<6; i++) for(let j = 0; j<6; j++) s.rect(`q${i}${j}`, 47+i*36, 114+j*36, 36, 36, { fill:"a", fade:f(i, j) ? .5 : .04, stroke:"sub", width:1.4 }); };
walk(O("c03"), "A colouring that helps", "6 × 6",
 ["The first idea fails", board((i, j)=>(i+j)%2===0), ["36 squares and nine tiles of 4. The numbers fit, so we need a cleverer reason.", "#9 × 4 = 36"],
  ["Try the ordinary chessboard colouring. What does every tile cover?", "", pick("Each tile covers", "2 black and 2 white", "4 of one colour", "The colours alternate along a row.", "3 of one and 1 of the other", "The colours alternate, so it's always two of each.")],
  ["Two of each. But the board also has equal numbers, so this proves nothing.", "18 = 18"]],
 ["A better colouring", board((i, j)=>((i>>1)+(j>>1))%2===0), ["Colour 2 by 2 blocks instead. Along any row, the colours go in pairs.", `"in pairs"`],
  ["So any four squares in a row still have two of each colour, wherever they start.", "2 + 2"],
  ["Nine tiles would then cover 18 dark squares.", "9 × 2 = 18"],
  ["But there are five dark blocks, which is 20 squares.", "5 × 4 = 20"],
  ["18 isn't 20, so the board can't be covered.", `!"impossible"`, { say:"18 isn't 20, so the board can't be covered." }]]); }

walk(O("c04"), "Hot and cold piles", "1, 3 or 4",
 ["Work up from nothing", null, ["A pile of 100 is too big to think about, so start with tiny piles.", `#"take" 1, 3 "or" 4`],
  ["With no counters left you've already lost. Call that a cold pile.", `0: "cold"`],
  ["From 1 you can take the last counter, so you win. What about 2?", `1: "hot"`, pick("With 2 counters, the player to move", "loses", "wins", "They can only take 1, and that leaves 1 for the other player.")],
  ["You can only take 1, so the other player wins. 2 is cold.", `2: "cold"`],
  ["Keep going. A pile is hot if some move leaves a cold one. A pattern appears.", "0, 2, 7, 9, 14, 16, …"]],
 ["Prove the pattern", null, ["The cold piles leave remainder 0 or 2 when divided by 7. A pattern isn't a proof, so check it.", `0 "or" 2`, { say:"The cold piles leave remainder 0 or 2 when divided by 7. A pattern isn't a proof, so check it." }],
  ["From a cold pile, every move leads to one of these remainders, and they're all hot.", "6, 4, 3 | 1, 6, 5"],
  ["From every hot pile, one of these moves leaves a cold pile.", `"take" 1, 3 "or" 4`],
  ["100 is 14 sevens and 2 more, so it's cold.", "100 = 7 × 14 + 2"],
  ["The first player always faces a cold pile. So the second player can always win.", `!"the second player wins"`]]);

walk(O("m01"), "Runs that add to 2026", "a + (a + 1) + …",
 ["Set it up", null, ["Say there are k numbers in the run, starting at a.", "#a, a + 1, …, a + k − 1", { say:"Say there are k numbers in the run, starting at Eh." }],
  ["Use the formula for the sum, and double both sides.", "k(2a + k − 1) = 4052"],
  ["Now factorise 4052. 1013 is prime.", "4052 = 4 × 1013"],
  ["The two factors on the left differ by 2a minus 1. What does that tell us?", "", { ask:pick("The two factors are", "one odd and one even", "both even", "Then their difference would be even, and 2a − 1 is odd.", "both odd", "Then their product would be odd, and 4052 is even."), say:"The two factors on the left differ by an odd number. What does that tell us?" }],
  ["An odd difference means one is odd and one is even.", `"one odd, one even"`]],
 ["Very few choices", null, ["The odd one must be 1 or 1013.", "1 × 4052 | 4 × 1013"],
  ["k is the smaller factor. In the first case it would be 1, but we need at least two numbers.", "k = 1  ✗", { say:"The number of terms is the smaller factor. In the first case it would be 1, but we need at least two numbers." }],
  ["In the second case k is 4, and we can find a.", "2a + 3 = 1013,  a = 505", { say:"In the second case it's 4, and we can find the starting number." }],
  ["Check that it works. So there is exactly one way.", "!505 + 506 + 507 + 508 = 2026"]]);

walk(O("m02"), "A sequence with no shared factors", "2, 3, 7, 43, …",
 ["Work some out", null, ["Start by finding the first few terms.", "#2, 3, 7, 43, …"],
  ["Now take 1 from each term after the first. What do you notice about 42?", "1 less:  2, 6, 42", pick("42 is", "2 × 3 × 7", "a square", "6² is 36 and 7² is 49.", "3 × 7 + 1", "3 × 7 is 21. Try including the 2.")],
  ["It's the product of all the terms before it. So here's what to prove.", "a_{n+1} − 1 = a_{1}a_{2} … a_{n}", { say:"It's the product of all the terms before it. So here's what to prove." }]],
 ["Prove it", null, ["Use induction. The rule factorises nicely if we take 1 away.", "a_{n+1} − 1 = a_{n}(a_{n} − 1)"],
  ["The last bracket is the product so far, so multiplying gives the next product.", "= a_{n} × a_{1}a_{2} … a_{n−1}", { say:"The last bracket is the product so far, so multiplying gives the next product." }],
  ["It's true at the start, because 3 minus 1 is 2. So it's always true.", "3 − 1 = 2"]],
 ["Common factors", null, ["Suppose d divides two of the terms. It divides the later one.", `d "divides" a_{j}`, { say:"Suppose a number d divides two of the terms. It divides the later one." }],
  ["The earlier term is in the product, so d divides the later term minus 1 as well.", `d "divides" a_{j} − 1`],
  ["Something that divides two neighbours divides their difference, which is 1.", `d "divides" 1`],
  ["So d is 1, and no two terms share a bigger factor.", "!d = 1"]]);

{ const X = [0, 0], A = [-3, 0], C = [4, 0], B = [0, -2], D = [0, 6], t = (()=>{ const d = [B[0]-A[0], B[1]-A[1]], k = -(A[0]*d[0]+A[1]*d[1])/(d[0]**2+d[1]**2); return [A[0]+k*d[0], A[1]+k*d[1]]; })(), M = [2, 3];
const g = figure({ p:{ A, B, C, D, X, M, N:t }, c:[[.5, 2, Math.hypot(3.5, 2), "sub"]], l:["AB", "BC", "CD", "DA", ["AC", "a"], ["BD", "a"], ["NM", "b"]], d:{ X:[14, 14], N:[-4, 18] } });
walk(O("m03"), "A right angle finds a midpoint", "MC = MD",
 ["Chase one angle", g, ["The diagonals cross at right angles. We want M to be the midpoint of CD.", "#MC = MD"],
  ["Call angle BAC theta, and see where else it turns up.", "∠BAC = θ", { say:"Call the angle at the left-hand corner theta, and see where else it turns up." }],
  ["It stands on the arc BC, so it's equal to the angle at D.", "∠BDC = θ", { say:"It stands on an arc, so it's equal to the angle at D on the same arc." }],
  ["XN is perpendicular to AB, so angle AXN is 90 minus theta. That leaves theta for angle NXB.", "∠NXB = θ", { say:"This line is perpendicular to the side, so one part of the right angle is 90 minus theta. That leaves theta for the other part." }],
  ["And that's vertically opposite angle DXM.", "∠DXM = θ", { say:"And that's vertically opposite the angle at the top of X." }]],
 ["Two isosceles triangles", g, ["Triangle MXD has theta at D and at X. So which sides are equal?", "", pick("In triangle MXD,", "MD = MX", "MD = XD", "Equal sides are opposite the equal angles, which are at D and X.", "MX = XD", "Equal sides are opposite the equal angles, which are at D and X.")],
  ["The ones opposite those angles.", "MD = MX"],
  ["Triangle CXD has a right angle, so the angle at C is 90 minus theta. Angle CXM is as well.", "∠XCM = ∠CXM = 90° − θ"],
  ["So triangle MXC is isosceles too.", "MC = MX"],
  ["Both lengths equal MX, so M is the midpoint.", "!MC = MX = MD"]]); }

walk(O("m04"), "Fitting in one more player", "A → B → C → …",
 ["Set up the induction", null, ["We want a line where each player beat the one behind them.", "#P_{1} → P_{2} → P_{3} → …"],
  ["With two players it's easy. Put the winner in front.", "P_{1} → P_{2}"],
  ["Now suppose it works for k players, and take one more. Which player should we leave out?", "", pick("Leave out", "any player at all", "the player with most wins", "You could, but there's no need. The argument works for anyone.", "the player with fewest wins", "You could, but there's no need. The argument works for anyone.")],
  ["Anyone. Call them Z. The other k players can be lined up already.", `Z "is left out"`]],
 ["Where does Z go?", null, ["Walk along the line from the front, and stop at the first player that Z beat.", `Z → P_{j}`],
  ["If Z beat the player at the front, Z goes first.", "Z → P_{1} → P_{2}"],
  ["If not, Z lost to everyone before that point. So Z fits in the gap.", "P_{j−1} → Z → P_{j}"],
  ["And if Z beat nobody, Z goes at the back.", "P_{k} → Z"],
  ["Every case works, so by induction it's true for any number of players.", `!"true for all" n ≥ 2`]]);

walk(O("m05"), "Start with the smallest prime", `n "divides" 2^{n} − 1`,
 ["Guess, then assume", null, ["Try some small numbers. 1 works, and nothing else seems to.", `#n "divides" 2^{n} − 1`],
  ["So suppose a bigger n works, and aim for something impossible.", "n > 1"],
  ["Let p be the smallest prime factor of n. 2 to the n, minus 1, is odd, so p is odd.", `p = "smallest prime factor"`],
  ["Then p divides 2 to the n, minus 1.", `p "divides" 2^{n} − 1`]],
 ["The first power that works", null, ["Let d be the smallest power for which p divides 2 to the d, minus 1.", `p "divides" 2^{d} − 1`],
  ["The remainders repeat every d steps, so p divides only when the power is a multiple of d.", `d "divides" n`],
  ["Fermat's little theorem says the power p minus 1 works as well.", `d "divides" p − 1`],
  ["So d divides n, and d is smaller than p. What must d be?", "", type("d =", 1, "p is the smallest factor of n that's bigger than 1.")],
  ["It must be 1, because p is the smallest factor of n above 1.", "d = 1"]],
 ["The contradiction", null, ["But then p divides 2 minus 1.", "2^{1} − 1 = 1"],
  ["No prime divides 1, so that's impossible.", `p "divides" 1  ✗`, { say:"No prime divides 1, so that's impossible." }],
  ["So the only answer is 1.", "!n = 1"]]);

walk(O("m06"), "Squeezed between two bounds", "f(f(n)) + f(n) = 2n",
 ["Try small numbers", null, ["Find f of 1 first.", "#f(f(1)) + f(1) = 2"],
  ["Both parts are positive integers. So what is f of 1?", "", type("f(1) =", 1, "Two positive integers add to 2.")],
  ["They're both 1. It looks as if f of n is always n, and that does work.", "f(1) = 1"],
  ["Next, show f never repeats a value. If two inputs gave the same output, the left sides would match.", "f(a) = f(b),  2a = 2b", { say:"Next, show f never repeats a value. If two inputs gave the same output, the left sides would match, so the inputs would too." }]],
 ["Strong induction", null, ["Suppose f of k is k for everything below n.", "f(1) = 1, …, f(n − 1) = n − 1", { say:"Suppose f of k is k for everything below n." }],
  ["Those values are used up, and nothing repeats. So f of n is at least n.", "f(n) ≥ n"],
  ["That's true for any input that's n or more. And f of n is one of those.", "f(f(n)) ≥ n"],
  ["But the two add up to exactly 2n, so neither can be any bigger.", "f(f(n)) + f(n) = 2n", { say:"But the two add up to exactly twice n, so neither can be any bigger." }],
  ["So f of n is n, and the induction carries on for ever.", "!f(n) = n"]]);

walk(O("a04"), "Subtract the twins", "x^{3} + 2 = 3y",
 ["Use the symmetry", null, ["Swap x and y, and one equation turns into the other.", "#x^{3} + 2 = 3y | y^{3} + 2 = 3x"],
  ["So subtract them. The 2s disappear.", "x^{3} − y^{3} = 3(y − x)"],
  ["Both sides have x minus y as a factor. Bring everything together.", "(x − y)(x^{2} + xy + y^{2} + 3) = 0"],
  ["Can the second bracket be zero?", "", pick("The second bracket is", "always at least 3", "zero when x = −y", "Then it's x² + 3, which is positive.", "sometimes negative", "Complete the square. x² + xy + y² is never negative.")],
  ["No. Complete the square to prove it.", "(x + @f{y}{2})^{2} + @f{3y^{2}}{4} + 3 ≥ 3"]],
 ["Solve what's left", null, ["So x equals y. You can't just assume that. You have to prove it, as we did.", "x = y"],
  ["Now there's one equation with one unknown.", "x^{3} − 3x + 2 = 0"],
  ["1 is a solution, and that helps you factorise.", "(x − 1)^{2}(x + 2) = 0"],
  ["That gives two pairs. Check both in the original equations.", "!(1, 1) | (−2, −2)", { say:"That gives two pairs, both 1 or both minus 2. Check them in the original equations." }]]);

walk(O("a05"), "Choose your inputs", "f(x)f(y) = f(x + y) + xy",
 ["Start with zeros", null, ["This is true for every x and y, so we can put in whatever helps.", "#f(x)f(y) = f(x + y) + xy"],
  ["Put zero in for both.", "f(0)^{2} = f(0)"],
  ["So f of 0 is 0 or 1. If it were 0, putting y equal to 0 makes f zero everywhere.", "f(0) = 0 → f(x) = 0", { say:"So f of 0 is 0 or 1. If it were 0, putting y equal to 0 would make f zero everywhere." }],
  ["Then x times y would always be 0, which is false. So f of 0 is 1.", "f(0) = 1"]],
 ["Make a product of zero", null, ["Now pick numbers that add to 0, so that we can use f of 0. What about 1 and minus 1?", "f(1)f(−1) = f(0) − 1"],
  ["What does the right-hand side come to?", "", type("f(0) − 1 =", 0, "We know f(0) = 1.")],
  ["Zero. So f of 1 is 0, or f of minus 1 is 0.", "f(1) = 0 | or  f(−1) = 0", { say:"Zero. So f of 1 is 0, or f of minus 1 is 0." }]],
 ["Two cases", null, ["If f of 1 is 0, put y equal to 1. The left-hand side vanishes.", "f(x + 1) = −x"],
  ["Replace x by x minus 1, and that's the first function.", "f(x) = 1 − x"],
  ["If f of minus 1 is 0, put y equal to minus 1 in the same way.", "f(x − 1) = x"],
  ["That gives 1 plus x. Put both back in the first equation to check them.", "!f(x) = 1 − x | f(x) = 1 + x", { say:"That gives 1 plus x. Put both back in the first equation to check them." }]]);

walk(O("i04"), "Simplify before you prove", "(1 + @f{1}{a})(1 + @f{1}{b}) ≥ 9",
 ["Tidy it up", null, ["The two numbers are positive and add to 1. Start by expanding.", "#(1 + @f{1}{a})(1 + @f{1}{b})", { say:"The two numbers are positive and add to 1. Start by expanding." }],
  ["The middle two fractions share a denominator.", "1 + @f{a + b}{ab} + @f{1}{ab}"],
  ["The sum on top is 1. So everything depends on the product.", "1 + @f{2}{ab}"],
  ["To make this small, do we want the product to be big or small?", "", pick("The product ab should be", "as big as possible", "as small as possible", "Dividing by something tiny gives something huge.", "equal to 1", "Two positive numbers that add to 1 can't multiply to 1.")],
  ["Big. So we need the largest the product can be.", `ab "as big as possible"`]],
 ["Bound the product", null, ["Start from a square, as usual.", "(a − b)^{2} ≥ 0"],
  ["Add 4ab to both sides.", "(a + b)^{2} ≥ 4ab", { say:"Add 4 lots of the product to both sides." }],
  ["The sum is 1, so the product is at most a quarter.", "ab ≤ @f{1}{4}"],
  ["Dividing 2 by it gives at least 8. That's allowed because the product is positive.", "1 + @f{2}{ab} ≥ 9"],
  ["Equality needs the two numbers to be equal, so each one is a half.", "!a = b = @f{1}{2}"]]);

walk(O("i05"), "One fraction at a time", "@f{a^{2}}{b} + @f{b^{2}}{c} + @f{c^{2}}{a}",
 ["Find a useful bound", null, ["We want this to be at least the sum of the three letters.", "#@f{a^{2}}{b} + @f{b^{2}}{c} + @f{c^{2}}{a}"],
  ["Look at just the first fraction. Is it always at least a?", "", { ask:pick("Is a²/b ≥ a always true?", "No, b could be bigger than a", "Yes, because a² is bigger than a", "With a = 1 and b = 2 it's only a half.", "Yes, because b is positive", "A big b makes the fraction small."), say:"Look at just the first fraction. Is it always at least as big as its first letter?" }],
  ["No. But squares are never negative, so start there.", "(a − b)^{2} ≥ 0"],
  ["Expand and rearrange.", "a^{2} ≥ 2ab − b^{2}"],
  ["Divide by b. It's positive, so the sign stays the same way round.", "@f{a^{2}}{b} ≥ 2a − b"]],
 ["Add three of them", null, ["The other two fractions work in the same way.", "@f{b^{2}}{c} ≥ 2b − c"],
  ["Here's the third.", "@f{c^{2}}{a} ≥ 2c − a"],
  ["Add them up. Each letter comes in twice and goes out once.", "(2a − b) + (2b − c) + (2c − a)"],
  ["That leaves one of each, which is what we wanted.", "!≥ a + b + c", { say:"That leaves one of each, which is what we wanted." }]]);

walk(O("n05"), "Five squares in a row", "5(n^{2} + 2)",
 ["Set it up neatly", null, ["We're adding the squares of five consecutive integers. Which one should we call n?", "", pick("The working is shortest if n is", "the middle one", "the smallest one", "It works, but the n terms won't cancel.", "the largest one", "It works, but the n terms won't cancel.")],
  ["The middle one, because the n terms cancel in pairs.", "#n − 2, n − 1, n, n + 1, n + 2"],
  ["Square them and add.", "5n^{2} + 10 = 5(n^{2} + 2)"]],
 ["Suppose it's a square", null, ["If this is a square, it's a square with a factor of 5.", "5(n^{2} + 2) = m^{2}"],
  ["5 is prime, so m is a multiple of 5 and the square is a multiple of 25.", `25 "divides" m^{2}`],
  ["So there's another 5 to find, and it has to come from the bracket.", `5 "divides" n^{2} + 2`]],
 ["Check the remainders", null, ["When you divide a square by 5, the remainder is only ever 0, 1 or 4.", "n^{2}: 0, 1, 4", { say:"When you divide a square by 5, the remainder is only ever 0, 1 or 4." }],
  ["Add 2, and you never get a multiple of 5.", "n^{2} + 2: 2, 3, 1", { say:"Add 2, and you never get a multiple of 5." }],
  ["That's a contradiction, so the sum is never a square.", `!"never a square"`]]);

walk(O("n06"), "Primes don't factorise", "n^{4} + n^{2} + 1",
 ["Factorise it", null, ["When is this a prime number? Primes and factorising go together.", "#n^{4} + n^{2} + 1"],
  ["It's close to a perfect square. Which one?", "", pick("Which square is closest to this form?", "(n² + 1)²", "(n² + n)²", "That has an n³ term.", "(n² − 1)²", "Its middle term is −2n², which is further away.")],
  ["That one has an extra n squared, so take one off.", "(n^{2} + 1)^{2} − n^{2}"],
  ["Now it's a difference of two squares.", "(n^{2} − n + 1)(n^{2} + n + 1)"]],
 ["Use the prime", null, ["A prime is only 1 times itself. So one bracket must be 1.", `"one bracket" = 1`],
  ["The second bracket is at least 3, so it's the first one.", "n^{2} − n + 1 = 1"],
  ["That gives 0 or 1, and n has to be positive.", "n(n − 1) = 0"],
  ["Check that 1 works. It gives 3, which is prime.", "!n = 1"]]);

walk(O("n07"), "Powers next door", "2^{a} + 1 = 3^{b}",
 ["Look for answers first", null, ["Find every power of 2 that is one less than a power of 3.", "#2^{a} + 1 = 3^{b}"],
  ["Small cases give two answers. Now we have to prove there are no more.", "2 + 1 = 3 | 8 + 1 = 9"],
  ["Split it by whether b is odd or even. Why would even help?", "", pick("If b is even, then 3 to the b is", "a square", "even", "Powers of 3 are always odd.", "a cube", "That needs b to be a multiple of 3.")],
  ["It's a square, and that lets us factorise.", "b = 2k"]],
 ["When b is even", null, ["Move the 1 across and use the difference of two squares.", "2^{a} = (3^{k} − 1)(3^{k} + 1)", { say:"Move the 1 across, and use the difference of two squares." }],
  ["Both brackets divide a power of 2, so both are powers of 2. And they're 2 apart.", "2, 4"],
  ["Only 2 and 4 do that. So k is 1, and we get 8 plus 1.", "a = 3, b = 2", { say:"Only 2 and 4 do that. So k is 1, and we get 8 plus 1." }]],
 ["When b is odd", null, ["Divide by 8. An odd power of 3 always leaves remainder 3.", `3^{b}: "remainder" 3`, { say:"Divide by 8. An odd power of 3 always leaves remainder 3." }],
  ["So the power of 2 leaves remainder 2. But 4 leaves 4, and 8 and above leave 0.", `2^{a}: "remainder" 2`, { say:"So the power of 2 leaves remainder 2. But 4 leaves 4, and 8 and above leave 0." }],
  ["The power of 2 can only be 2 itself.", "a = 1, b = 1", { say:"The power of 2 can only be 2 itself." }],
  ["So there are exactly two pairs.", "!(1, 1) | (3, 2)", { say:"So there are exactly two pairs. They are one, one, and three, two." }]]);

{ const A = [.6, 2.6], B = [-1, 0], C = [2.2, 0], u = [B[0]-A[0], B[1]-A[1]], w = [C[0]-A[0], C[1]-A[1]], E = [A[0]+u[1], A[1]-u[0]], D = [B[0]+u[1], B[1]-u[0]], G = [A[0]-w[1], A[1]+w[0]], F = [C[0]-w[1], C[1]+w[0]], p = { A, B, C, D, E, F, G };
const sq = ["AB", "BC", "CA", ["BD", "sub"], ["DE", "sub"], ["EA", "sub"], ["CF", "sub"], ["FG", "sub"], ["GA", "sub"]];
walk(O("g05"), "A quarter turn", "BG = CE",
 ["Find the turn", figure({ p, l:[...sq, ["CE", "a"], ["BG", "b"]], d:{ A:[0, -18] } }),
  ["We must show that the blue and orange lines are equal and perpendicular.", "#BG, CE", { say:"We must show that the blue and orange lines are equal and perpendicular." }],
  ["The two squares share the corner A, and each has a right angle there.", `90° "at" A`, { say:"The two squares share a corner of the triangle, and each has a right angle there." }],
  ["Turn the picture 90 degrees about A. Where does E go?", "", { ask:pick("The quarter turn that takes E along the square sends it to", "B", "D", "D is the opposite corner of the square, and it's further from A.", "C", "C isn't a corner of that square."), say:"Turn the picture 90 degrees about that corner. Where does the point E go?" }],
  ["E goes to B, because AE and AB are sides of one square.", "E → B", { say:"E goes to B, because they're next to the shared corner in the same square." }],
  ["The same turn takes C to G, using the other square.", "C → G"]],
 ["Finish it", figure({ p, l:[...sq, ["CE", "a"], ["BG", "b"]], f:[["AEC", "a"], ["ABG", "b"]], d:{ A:[0, -18] } }),
  ["Say why it's the same direction. Both squares are outside the triangle.", `"same direction"`],
  ["So the whole line EC turns onto BG.", "EC → BG", { say:"So the whole blue line turns onto the orange one." }],
  ["Turning doesn't change lengths, so they're equal.", "BG = CE", { say:"Turning doesn't change lengths, so they're equal." }],
  ["And a quarter turn moves every line through 90 degrees. So they're perpendicular.", "!BG ⊥ CE", { say:"And a quarter turn moves every line through 90 degrees. So they're perpendicular." }]]); }

{ const A = [1.6, 3], B = [-3, 0], C = [3, 0], oy = (A[0]**2+A[1]**2-9)/(2*A[1]), r = Math.hypot(3, oy), T = [A[0]+A[1]*(A[1]-oy)/A[0], 0], c = Math.hypot(4.6, 3), b = Math.hypot(1.4, 3), D = [-3+6*c/(b+c), 0];
const g = f=>figure({ p:{ A, B, C, D, T }, c:[[0, oy, r, "sub"]], l:["AB", "BT", "CA", ["AT", "b"], ["AD", "a"]], ...(f ? { f:[["ADT", "b"]] } : {}), d:{ C:[4, 20], D:[0, 20], A:[4, -17] } });
walk(O("g06"), "Tangent and bisector", "TA = TD",
 ["Mark the angles", g(), ["AT is a tangent, and AD cuts angle BAC in half. We want TA to equal TD.", "#TA = TD", { say:"The orange line is a tangent, and the blue line cuts the angle in half. We want two equal lengths from T." }],
  ["Equal lengths come from equal angles. So look for two in triangle TAD.", "∠DAT, ∠ADT", { say:"Equal lengths come from equal angles. So look for two in the triangle with the orange and blue sides." }],
  ["Call the two half angles alpha, and the angle at B beta.", "α, α, β"],
  ["Which other angle equals beta, by the alternate segment theorem?", "", { ask:pick("The angle equal to β is", "∠CAT", "∠ACB", "That's another angle of the triangle. The theorem needs the tangent.", "∠ATB", "T isn't on the circle."), say:"Which other angle equals beta, by the alternate segment theorem?" }],
  ["The one between the tangent and the chord AC.", "∠CAT = β", { say:"The one between the tangent and the short side of the triangle." }]],
 ["Compare", g(1), ["Add alpha and beta to get the whole angle at A.", "∠DAT = α + β", { say:"Add alpha and beta to get the whole angle at the top of the shaded triangle." }],
  ["The angle at D is an exterior angle of triangle ABD.", "∠ADT = α + β", { say:"The angle at D is an exterior angle of the triangle on the left. So it's alpha plus beta as well." }],
  ["They match, so the triangle is isosceles and the two sides are equal.", "!TA = TD", { say:"They match, so the triangle is isosceles and the two sides are equal." }]]); }

{ const A = [-1.2, 4], B = [-3, 0], C = [3, 0], M = [0, 0], m = Math.hypot(...A), k = m/(m+3), P = [A[0]+(B[0]-A[0])*k, A[1]*(1-k)], Q = [A[0]+(C[0]-A[0])*k, A[1]*(1-k)];
const g = figure({ p:{ A, B, C, M, P, Q }, l:["AB", "BC", "CA", "AM", ["MP", "a"], ["MQ", "a"], ["PQ", "b"]], d:{ M:[0, 20], Q:[17, -10] } });
walk(O("g07"), "Two bisectors, one ratio", `PQ "parallel to" BC`,
 ["Use the bisectors", g, ["The blue lines cut the two angles at M in half. We want PQ parallel to BC.", `#PQ, BC`, { say:"The blue lines cut the two angles at M in half. We want the orange line to be parallel to the base." }],
  ["An angle bisector splits the opposite side in the ratio of the sides next to it.", "@f{AP}{PB} = @f{AM}{MB}", { say:"An angle bisector splits the opposite side in the ratio of the sides next to it. That's the left-hand triangle." }],
  ["Do the same in the right-hand triangle.", "@f{AQ}{QC} = @f{AM}{MC}"],
  ["Why are these two ratios equal?", "", { ask:pick("They're equal because", "MB = MC", "AP = AQ", "Not in general. The two slanted sides can have different lengths.", "AB = AC", "We aren't told that the triangle is isosceles."), say:"Why are these two ratios equal?" }],
  ["M is the midpoint, so the bottoms match.", "@f{AP}{PB} = @f{AQ}{QC}"]],
 ["From ratios to parallel", g, ["So P and Q are the same fraction of the way along their sides.", "@f{AP}{AB} = @f{AQ}{AC}"],
  ["The small triangle and the big one share the angle at A too. So they're similar.", "APQ ∼ ABC", { say:"The small triangle and the big one share the top angle too. So they're similar." }],
  ["Matching angles are equal, and those are corresponding angles.", "∠APQ = ∠ABC", { say:"Matching angles are equal, and those are corresponding angles." }],
  ["So the lines are parallel. Give that reason, and don't just say it looks true.", `!PQ "is parallel to" BC`, { say:"So the lines are parallel. Give that reason, and don't just say it looks true." }]]); }

walk(O("c05"), "Three out of five", `5 "integers"`,
 ["Sort by remainder", null, ["The integers could be anything, so keep only what matters.", `#5 "integers"`],
  ["We want a multiple of 3. So look at each remainder when you divide by 3.", "0, 1, 2"],
  ["Suppose all three remainders turn up. Which three integers should we choose?", "", pick("Choose", "one with each remainder", "three with remainder 1", "There might not be three of those.", "the three smallest", "Their size doesn't matter, only their remainders.")],
  ["One of each. The remainders add to 3, so the sum is a multiple of 3.", "0 + 1 + 2 = 3"]],
 ["The other case", null, ["Otherwise at most two different remainders turn up, for five integers.", `5 "integers," 2 "remainders"`, { say:"Otherwise, at most two different remainders turn up, for five integers." }],
  ["Two of each would only be four. So some remainder turns up at least three times.", "2 + 2 < 5", { say:"Two of each would only be four. So some remainder turns up at least three times." }],
  ["Take three that match. Their remainders add to 3 lots of the same thing.", "r + r + r = 3r"],
  ["One of the two cases always happens, so the proof is complete.", `!"always possible"`]]);

walk(O("c06"), "Friends at a party", `0, 1, …, n − 1`,
 ["Count the options", null, ["There are n people. We want two with the same number of friends.", `#n "people"`],
  ["The number of friends goes from 0 up to n minus 1. How many options is that?", "", pick("The number of options is", "n", "n − 1", "Remember to count 0.", "n + 1", "Nobody can be friends with all n, because that includes themselves.")],
  ["n options for n people. So the pigeonhole principle doesn't work yet.", `n "options," n "people"`, { say:"There are n options for n people. So the pigeonhole principle doesn't work yet." }],
  ["We need to get rid of one option.", `"lose one option"`]],
 ["Two that can't mix", null, ["Suppose someone has no friends at the party.", `0 "friends"`],
  ["Then nobody is friends with everyone. So nobody has n minus 1 friends.", `n − 1 "is impossible"`, { say:"Then nobody is friends with everyone. So nobody has n minus 1 friends." }],
  ["The two ends can't both be used. That leaves at most n minus 1 options.", `n − 1 "options"`, { say:"The two ends can't both be used. That leaves at most n minus 1 options." }],
  ["n people share fewer than n options, so two of them must match.", `!"two people match"`]]);

walk(O("c07"), "Copy the other player", "20, 26",
 ["Try tiny piles", null, ["Two piles, and you can take as many as you like from one of them.", "#20, 26"],
  ["Start with 1 and 1. Would you want to go first?", "", pick("With piles of 1 and 1, the winner is", "the second player", "the first player", "They have to take one pile, and the other player takes the last.", "whoever plays better", "There's only one way the game can go.")],
  ["No. You take one, and the other player takes the last.", `1, 1: "second player wins"`, { say:"No. You take one, and the other player takes the last." }],
  ["With equal piles, the second player can always copy. So make the piles equal.", `"equal piles"`],
  ["The first player takes 6 from the bigger pile.", "26 − 6 = 20"]],
 ["Prove that it wins", null, ["Now copy. Whatever is taken from one pile, take the same from the other.", `"copy"`],
  ["Explain why you can. The piles were equal, so there are enough counters in the other one.", "20 − k, 20 → 20 − k, 20 − k", { say:"Explain why you can. The piles were equal, so there are enough counters in the other one." }],
  ["The piles get smaller every turn, so the game must end.", `"it ends"`],
  ["You always have a reply, so the other player never takes the last counter.", `!"the first player wins"`]]);
}

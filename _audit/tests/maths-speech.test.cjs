// Run: node --test _audit/tests/maths-speech.test.cjs
const test = require("node:test"), assert = require("node:assert/strict"), S = require("../../maths-speech.js");
const flat = s=>s.replace(/\s+/g, "");
const cases = {
  basics:[
    ["F = ma", "F=ma"], ["v = u + at", "v=u+at"],
    ["3x + 5 = 20", "3x+5=20"], ["three x plus five equals twenty", "3x+5=20"], ["y equals minus two x", "y=-2x"], ["x is 5", "x=5"],
    ["5 times 3 equals 15", "5\\times3=15"], ["3 x 4 = 12", "3\\times4=12"], ["12 divided by 4", "12\\div4"], ["one hundred and twenty three", "123"],
    ["three point one four", "3.14"], ["1,250 minus 50", "1250-50"], ["two thousand and six", "2006"], ["x equals plus or minus 3", "x=\\pm3"], ["5xy + 2", "5xy+2"],
    ["ex plus why equals for", "x+y=4"], ["x = 0.3 recurring", "x=0.\\dot{3}"], ["10% of 50 = 5", "10\\%\\text{ of }50=5"], ["5 pounds", "\\text{£}5"], ["£5.50 x 2", "\\text{£}5.50\\times2"]],
  powers:[
    ["x squared plus 5x plus 6 equals 0", "x^{2}+5x+6=0"], ["x² + 2x", "x^{2}+2x"], ["x^2 - 9", "x^{2}-9"], ["x to the power of 5 plus 1", "x^{5}+1"], ["x to the minus 2", "x^{-2}"],
    ["e to the 2x plus 1", "e^{2x}+1"], ["x to the fourth", "x^{4}"], ["x to the power of 3 y squared", "x^{3}y^{2}"], ["2 to the power of open bracket n plus 1 close bracket", "2^{n+1}"], ["x to the power of a half", "x^{\\frac{1}{2}}"]],
  fractions:[
    ["one over x plus two", "\\frac{1}{x}+2"], ["one all over x plus two", "\\frac{1}{x+2}"], ["x plus one all over two equals five", "\\frac{x+1}{2}=5"], ["three quarters", "\\frac{3}{4}"], ["3/4 x", "\\frac{3}{4}x"],
    ["2x over 3", "\\frac{2x}{3}"], ["open bracket x plus 1 close bracket over 2", "\\frac{x+1}{2}"], ["three and a half", "3\\frac{1}{2}"], ["2 thirds plus 1 fifth", "\\frac{2}{3}+\\frac{1}{5}"]],
  roots:[
    ["the square root of 16 plus 2", "\\sqrt{16}+2"], ["root 2 x", "\\sqrt{2x}"], ["cube root of 27", "\\sqrt[3]{27}"], ["root of 3 squared plus 4 squared equals 5", "\\sqrt{3^{2}+4^{2}}=5"], ["√2 + 1", "\\sqrt{2}+1"],
    ["x equals minus b plus or minus the square root of b squared minus 4ac all over 2a", "x=\\frac{-b\\pm\\sqrt{b^{2}-4ac}}{2a}"],
    ["x equals minus 5 plus or minus root 5 squared minus 4 times 1 times 6 all over 2", "x=\\frac{-5\\pm\\sqrt{5^{2}-4\\times1\\times6}}{2}"]],
  brackets:[
    ["open bracket x plus 2 close bracket open bracket x plus 3 close bracket equals 0", "\\left(x+2\\right)\\left(x+3\\right)=0"], ["(x+2)(x-3) = 0", "\\left(x+2\\right)\\left(x-3\\right)=0"], ["x plus 1 all squared", "\\left(x+1\\right)^{2}"],
    ["bracket x minus 1 close bracket squared", "\\left(x-1\\right)^{2}"], ["open bracket 3 comma 4 close bracket", "\\left(3,4\\right)"], ["2 open bracket x plus 1", "2\\left(x+1\\right)"]],
  functions:[
    ["sine squared x plus cos squared x equals one", "\\sin^{2}x+\\cos^{2}x=1"], ["sin 30 degrees equals a half", "\\sin30^{\\circ}=\\frac{1}{2}"], ["sin x over cos x equals tan x", "\\frac{\\sinx}{\\cosx}=\\tanx"], ["log base 2 of 8 equals 3", "\\log_{2}8=3"],
    ["natural log of x", "\\lnx"], ["inverse sin of 0.5", "\\sin^{-1}0.5"], ["f of x equals 2x", "f\\left(x\\right)=2x"], ["f inverse of x", "f^{-1}\\left(x\\right)"], ["f dash of x equals 3", "f'\\left(x\\right)=3"], ["modulus of x minus 1", "\\left|x\\right|-1"], ["2 sin theta cos theta", "2\\sin\\theta\\cos\\theta"]],
  calculus:[
    ["integral of e to the 3x dx", "\\inte^{3x}\\,dx"],
    ["dy by dx equals 3x squared", "\\frac{dy}{dx}=3x^{2}"], ["d y by d x equals 2x", "\\frac{dy}{dx}=2x"], ["dy/dx = 6", "\\frac{dy}{dx}=6"], ["d squared y by d x squared equals 6x", "\\frac{d^{2}y}{dx^{2}}=6x"], ["the integral of x squared dx", "\\intx^{2}\\,dx"],
    ["integral from 0 to 1 of 3x dx", "\\int_{0}^{1}3x\\,dx"], ["sum from r equals 1 to n of r squared", "\\sum_{r=1}^{n}r^{2}"], ["limit as x tends to 0 of x", "\\lim_{x\\to0}x"], ["d by dx of x squared", "\\frac{d}{dx}x^{2}"]],
  other:[
    ["u sub n plus 1", "u_{n}+1"], ["n choose r", "\\binom{n}{r}"], ["5 factorial", "5!"], ["vector AB equals b minus a", "\\overrightarrow{AB}=b-a"], ["column vector 3 and minus 2", "\\begin{pmatrix}3\\\\-2\\end{pmatrix}"], ["x is greater than or equal to 3", "x\\ge3"], ["x < 4", "x<4"],
    ["x is not equal to 2", "x\\ne2"], ["angle ABC equals 40 degrees", "\\angleABC=40^{\\circ}"], ["2 pi r", "2\\pir"], ["delta equals 5", "\\Delta=5"], ["25 cm squared", "25\\text{cm}^{2}"], ["speed equals 5 metres per second", "\\text{speed}=5\\text{m/s}"]],
  words:[
    ["so x equals 5", "\\text{so }x=5"], ["using Pythagoras", "\\text{using Pythagoras}"], ["therefore x equals 2", "\\therefore x=2"], ["a squared plus b squared equals c squared", "a^{2}+b^{2}=c^{2}"], ["this is a right angle", "\\text{this is a right angle}"], ["divide both sides by 3", "\\text{divide both sides by }3"],
    ["x equals 2 or x equals 3", "x=2\\text{ or }x=3"], ["I need to find x", "\\text{I need to find }x"]]
};
for(const [name, list] of Object.entries(cases)) for(const [said, tex] of list) test(`${name}: ${said}`, ()=>assert.equal(flat(S.toLatex(said)), flat(tex)));
// Speech gives capitals and sound-alikes, so "g of 2" can arrive as "G of 2" or "gee of to".
for(const [said, tex] of [["g of 2", "g(2)"], ["G of 2", "g(2)"], ["G of two.", "g(2)"], ["gee of 2", "g(2)"], ["g of to", "g(2)"], ["G off 2", "g(2)"], ["F of X equals 3", "f(x)=3"], ["H of 3 equals 5", "h(3)=5"], ["F of G of 2", "f(g(2))"],
  ["g of minus 2", "g(-2)"], ["g of 2x", "g(2x)"], ["g of 2 x plus 1", "g(2x)+1"], ["f of 2 g of 3", "f(2)g(3)"], ["g of a", "g(a)"], ["P of A", "P(A)"], ["G inverse of 2", "g^{-1}(2)"], ["F prime of 2", "f'(2)"], ["G equals 9.8", "G=9.8"], ["F(x) = 2", "F(x)=2"]])
  test(`function of: ${said}`, ()=>assert.equal(flat(S.toLatex(said)).replace(/\\left|\\right/g, ""), tex));
// Lines that were spoken keep maths and science words only. Typed words are left alone.
for(const [said, tex] of [["so I think x equals 5 because the dog is nice", "\\text{so }x=5"], ["x equals 2 or maybe x equals 3", "x=2\\text{ or }x=3"], ["using Pythagoras", "\\text{using Pythagoras}"], ["speed equals 5 metres per second", "\\text{speed}=5\\text{m/s}"],
  ["divide both sides by 3", "\\text{divide both sides by }3"], ["this is a right angle", "\\text{this is a right angle}"], ["x equals 5 thanks mate", "x=5"], ["the kinetic energy is conserved", "\\text{the kinetic energy is conserved}"], ["hello g of 2 equals 7", "g(2)=7"]])
  test(`spoken: ${said}`, ()=>assert.equal(flat(S.best([said]).join("|")).replace(/\\left|\\right/g, ""), flat(tex)));
test("chat alone gives no line", ()=>{ for(const s of ["can we get pizza tonight", "hello there mate", "is it the dog"]) assert.deepEqual(S.best([s]), [], s); });
test("a guess in maths words beats one that isn't", ()=>assert.deepEqual(S.best(["pizza equals 5", "gradient equals 5"]).map(flat), ["\\text{gradient}=5"]));
test("typed words are kept", ()=>assert.equal(flat(S.toLatex("pizza costs 5")), "\\text{pizzacosts}5"));
test("nothing said gives nothing", ()=>{ for(const s of ["", "   ", null, "…"]) assert.equal(S.toLatex(s), ""); });
test("commands", ()=>{ assert.equal(S.command("Undo."), "undo"); assert.equal(S.command("scratch that"), "undo"); assert.equal(S.command("stop listening"), "stop"); assert.equal(S.command("x equals 2"), ""); });
test("next line splits", ()=>assert.deepEqual(S.lines("x equals 2 next line y equals 3").map(flat), ["x=2", "y=3"]));
test("the clearest guess wins", ()=>assert.deepEqual(S.best(["ax squirt plus wine", "x squared plus 9"]).map(flat), ["x^{2}+9"]));
test("junk never throws, hangs or leaves braces open", ()=>{
  const w = "x y a 3 plus minus over all open close bracket root of squared to the power sin log base integral from sum d by dx vector column and point half ( ) = ^ / | choose sub f comma limit as £ % \\ { } $ so".split(" ");
  let seed = 7; const r = n=>(seed = (seed*48271)%2147483647)%n;
  for(let i = 0; i<20000; i++){ const s = Array.from({ length:1+r(12) }, ()=>w[r(w.length)]).join(" "), t = S.toLatex(s); let d = 0; for(const c of t){ d += c==="{" ? 1 : c==="}" ? -1 : 0; assert.ok(d>=0, s); } assert.equal(d, 0, s); assert.equal((t.match(/\\left/g)||[]).length, (t.match(/\\right/g)||[]).length, s); assert.ok(!t.includes("$"), s); }
});

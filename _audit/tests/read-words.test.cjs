// Run: node --test _audit/tests/read-words.test.cjs
const test = require("node:test"), assert = require("node:assert/strict"), fs = require("node:fs"), path = require("node:path"), R = require("../../read-words.js");
const cases = {
  algebra:[
    ["$x^2 + 5x - 6 = 0$", "x squared plus 5 x minus 6 equals 0"], ["$\\frac{x+1}{2}$", "x plus 1, all over 2"], ["$\\left(\\dfrac{27}{8}\\right)^{-2/3}$", "27 over 8, all to the power of minus 2 over 3"],
    ["$2\\frac{3}{4}$", "2 and 3 quarters"], ["$\\sqrt{3}$", "root 3"], ["$\\sqrt{x+1}$", "the square root of x plus 1"], ["$\\sqrt[3]{8}$", "the cube root of 8"], ["$(x-2)^2$", "open bracket x minus 2, close bracket, all squared"],
    ["$f(x)$", "f of x"], ["$f^{-1}(x)$", "f inverse of x"], ["$f'(x)$", "f dash of x"], ["$|x - 3|$", "the modulus of x minus 3"], ["$0 \\le x < 5$", "0 is less than or equal to x is less than 5"], ["$0.\\dot{3}$", "0. 3 recurring"], ["$10\\,000$", "10000"], ["$30^\\circ$", "30 degrees"], ["$\\dfrac\\pi4$", "pi over 4"]],
  calculus:[
    ["$\\frac{dy}{dx}$", "d y by d x"], ["$\\frac{\\mathrm{d}^2y}{\\mathrm{d}x^2}$", "d 2 y by d x squared"], ["$\\int_0^2 x\\,dx$", "the integral from 0 to 2 of x d x"], ["$\\sum_{r=1}^{n} r^2$", "the sum from r equals 1 to n of r squared"], ["$\\log_2 8$", "log base 2 of 8"], ["$\\sin^2\\theta$", "sine squared theta"]],
  statistics:[["$\\mathrm{P}(X = 6)$", "the probability that X equals 6"], ["$P(A \\mid B)$", "the probability of A given B"], ["$\\binom{5}{2}$", "5 choose 2"]],
  vectors:[["$\\begin{pmatrix}3\\\\4\\end{pmatrix}$", "the column vector 3, 4"], ["$\\overrightarrow{AB}$", "vector A B"], ["$|\\mathbf{v}|$", "the magnitude of v"]],
  science:[
    ["A 0.30, B 0.40, C 0.55", "A 0.30, B 0.40, C 0.55"], ["until \"stop\" is said", "until \"stop\" is said"], ["A $12\\text{ V}$ battery and $4\\,\\Omega$", "A 12 volt battery and 4 ohms"], ["$3 \\times 3$ matrices", "3 by 3 matrices"], ["a ratio of 3 : 1", "a ratio of 3 to 1"], ["length in µm", "length in micrometres"],
    ["${}^{31}_{15}\\text{P}^{3-}$", "31, 15, P 3 minus"], ["$a:b$", "A to b"], ["$(4, 1)$ and $(5, 5)$", "4 comma 1, and 5 comma 5"], ["$y(0.1)$", "y of 0.1"], ["$0\\text{–}19$", "0 to 19"], ["$g = 9.8$ m s⁻²", "g equals 9.8 metres per second squared"],
    ["25 cm³ of acid", "25 centimetres cubed of acid"], ["0.86 g of salt", "0.86 grams of salt"], ["8 mmol dm⁻³", "8 millimoles per decimetre cubed"], ["16 m/s", "16 metres per second"], ["$5\\text{ m s}^{-1}$", "5 metres per second"], ["a 250 g block", "a 250 gram block"], ["$x \\in [0, 2]$", "x is in the interval from 0 to 2 inclusive"], ["100 °C", "100 degrees Celsius"], ["2.2 × 10⁻²⁵ kg", "2.2 times 10 to the power of minus 25 kilograms"],
    ["CO₂", "C O 2"], ["Cu²⁺ ions", "C u 2 plus ions"], ["¹⁴C", "14 C"], ["Mg(NO3)2", "M g N O 3 2"], ["Calculate Mr.", "Calculate M r."], ["5–10 days", "5 to 10 days"], ["a £5 note", "a £5 note"]]
};
for(const [name, list] of Object.entries(cases)) test(name, ()=>{ for(const [from, want] of list) assert.equal(R.say(from).replace(/,$/, ""), want, from); });
test("marks, parts, tables and diagrams", ()=>{
  assert.deepEqual(R.question({ prompt:"Look.\n(a) Find $x$. (2)\n(b) Why? (1)", table:[["A", "B"], ["1", null]], diagram:true }), ["Look.", "Part A.", "Find x.", "2 marks.", "Part B.", "Why?", "1 mark.", "The table says: A, B.", "1, blank.", "There's a diagram on screen."]);
});
test("no code is read out in any question", ()=>{
  const dir = path.join(__dirname, "../../questions"), bad = []; let n = 0;
  for(const f of fs.readdirSync(dir)){ const d = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));
    for(const t of d.topics || d) for(const q of t.questions){ n++; const said = R.question({ prompt:q.prompt }).join(" "); if(!said || /[\\^_$]|\b(frac|mathrm|text|sqrt|begin|left|right)\{/.test(said) || /[^\x00-\x7f£€éáôçøÉ]/.test(said)) bad.push(`${q.id}: ${said.slice(0, 300)}`); } }
  assert.ok(n>10000); assert.deepEqual([...R.missing], []); assert.equal(bad.length, 0, `${bad.length} of ${n}\n${bad.slice(0, 25).join("\n")}`);
});

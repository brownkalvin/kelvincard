// Turns a subtitle into words for the voice: "x² + 3x = 10" becomes "x squared plus 3 x equals 10". A step's own `say` wins over this.
const spoken = t=>{
  const sup = { "⁰":0, "¹":1, "²":2, "³":3, "⁴":4, "⁵":5, "⁶":6, "⁷":7, "⁸":8, "⁹":9, "⁻":"minus ", "ⁿ":"n", "ˣ":"x", "ᵏ":"k", "ᵗ":"t" }, sub = "₀₁₂₃₄₅₆₇₈₉";
  const power = p=>{ const w = [...p].map(c=>sup[c]).join(""); return w==="2" ? " squared" : w==="3" ? " cubed" : ` to the power ${w}`; };
  return t.replace(/sin⁻¹/g, "inverse sine").replace(/cos⁻¹/g, "inverse cos").replace(/tan⁻¹/g, "inverse tan").replace(/f⁻¹/g, "f inverse")
    .replace(/d²y\/dx²/g, "d 2 y by d x squared").replace(/∂²(\w)\/∂(\w)²/g, "partial d 2 $1 by d $2 squared").replace(/∂²(\w)\/∂(\w)∂(\w)/g, "partial d 2 $1 by d $2 d $3").replace(/∂(\w)\/∂(\w)/g, "partial d $1 by d $2").replace(/\bd([a-zA-Zθ])\/d([a-zθ])\b/g, "d $1 by d $2").replace(/\bd\/d([a-z])\b/g, "d by d $1")
    .replace(/∇ ?× ?/g, "curl ").replace(/∇ ?[·⋅] ?/g, "div ").replace(/∇²/g, "del squared ").replace(/∇/g, "grad ").replace(/∬/g, "the double integral of ").replace(/∭/g, "the triple integral of ").replace(/∮/g, "the closed line integral of ").replace(/∫/g, "the integral of ")
    .replace(/f′′\(x\)/g, "f double dash of x").replace(/([fghuv])′\((\w)\)/g, "$1 dash of $2").replace(/([a-z])′/g, "$1 dash").replace(/\b([fgh])\((−?[\w.]+)\)/g, "$1 of $2")
    .replace(/\)([⁰¹²³⁴⁵⁶⁷⁸⁹⁻ⁿˣᵏᵗ]+)/g, (_, p)=>", all"+(p==="²" || p==="³" ? "" : " to the power "+[...p].map(c=>sup[c]).join(""))+(p==="²" ? " squared" : p==="³" ? " cubed" : ""))
    .replace(/([⁰¹²³⁴⁵⁶⁷⁸⁹⁻ⁿˣᵏᵗ]+)/g, (_, p)=>power(p)+" ").replace(/[₀-₉]/g, c=>" "+sub.indexOf(c)+" ")
    .replace(/£(\d[\d,.]*\d|\d)/g, "$1 pounds").replace(/(\d)%/g, "$1 percent").replace(/(\d) ?°/g, "$1 degrees").replace(/(\d) ?cm\b/g, "$1 centimetres").replace(/(\d) ?kg\b/g, "$1 kilogram").replace(/(\d) ?m\/s²/g, "$1 metres per second squared").replace(/(\d) ?m\/s/g, "$1 metres per second")
    .replace(/(\d+)\/(\d+)/g, "$1 over $2").replace(/\)\/(\w)/g, ") over $1").replace(/\b([a-z])\/([a-z\d])\b/g, "$1 over $2").replace(/√\(?/g, "the square root of ")
    .replace(/ − | - /g, " minus ").replace(/−/g, " minus ").replace(/ ?\+ ?/g, " plus ").replace(/ ?[×] ?/g, " times ").replace(/ ?· ?/g, " dot ").replace(/ ?÷ ?/g, " divided by ").replace(/±/g, " plus or minus ").replace(/ ?≤ ?/g, " is less than or equal to ").replace(/ ?≥ ?/g, " is greater than or equal to ").replace(/ ?< ?/g, " is less than ").replace(/ ?> ?/g, " is greater than ").replace(/ ?≈ ?/g, " is about ").replace(/ ?≠ ?/g, " is not equal to ").replace(/ ?= ?/g, " equals ").replace(/→/g, " to ").replace(/∞/g, "infinity")
    .replace(/π/g, " pi ").replace(/θ/g, " theta ").replace(/λ/g, " lambda ").replace(/μ/g, " mew ").replace(/σ/g, " sigma ").replace(/ϕ|φ/g, " fye ").replace(/ρ/g, " roe ").replace(/Δ/g, " delta ").replace(/Σ/g, " the sum of ")
    .replace(/(\d)([a-zA-Z])\b/g, "$1 $2").replace(/(\d) ?([xyz])([xyz])\b/g, "$1 $2 $3").replace(/\b([kxyz])([xyz])\b/g, "$1 $2").replace(/(\d) a\b(?! [a-z]{3,})/g, "$1 eh").replace(/\bdx\b/g, "d x").replace(/\bdy\b/g, "d y").replace(/\bdt\b/g, "d t").replace(/\)\(/g, ") times (").replace(/(\w)\(/g, "$1 (").replace(/[()]/g, ", ").replace(/\bln\b/g, "natural log").replace(/\bsin\b/g, "sine").replace(/\bA (squared|equals|plus|minus|times)/g, "Eh $1")
    .replace(/(^|[ ,])a (squared|cubed|equals|plus|minus|times|to the power|dot|is (?:less|greater))/g, "$1eh $2").replace(/(plus|minus|times|equals|dot|over|find) a\b(?! [a-z]{3,})/gi, "$1 eh")
    .replace(/ ?,( ?,)+/g, ",").replace(/ +([,.?])/g, "$1").replace(/,([.?:])/g, "$1").replace(/ {2,}/g, " ").trim();
};
if(typeof module==="object") module.exports = spoken;      // the lesson page loads this file too, to read feedback aloud

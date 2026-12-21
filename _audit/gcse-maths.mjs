import fs from "node:fs";
import vm from "node:vm";

const html = fs.readFileSync("index.html", "utf8");
const start = html.indexOf("function parseCell(");
const end = html.indexOf("// What the student typed", start);
const site = vm.createContext({});
vm.runInContext(html.slice(start, end), site);
const { answerSpec, checkPart } = site;
const rows = [];
const issues = [];
const seen = new Map();
const duplicates = new Map();
const templates = new Map();
const editorial = JSON.parse(fs.readFileSync("_audit/gcse-maths-editorial.json","utf8"));
const num = String.raw`([+-]?\d+(?:\.\d+)?)`;
const numbers = s => [...s.matchAll(/[+-]?\d+(?:\.\d+)?/g)].map(m => Number(m[0]));
const round = (x, n) => Number(x.toFixed(n));
const near = (a, b) => Number.isFinite(a) && Math.abs(a - b) < 1e-9 * Math.max(1, Math.abs(b));
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
const sum = a => a.reduce((s, x) => s + x, 0);
const product = a => a.reduce((s, x) => s * x, 1);
const rad = x => x * Math.PI / 180;

function plain(s) {
  const superscripts="⁰¹²³⁴⁵⁶⁷⁸⁹";
  return String(s).trim().replace(/[−–]/g, "-").replace(/\$/g, "")
    .replace(/[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+/g,s=>"^"+[...s].map(v=>v==="⁻"?"-":superscripts.indexOf(v)).join(""))
    .replace(/\\(?:tfrac|dfrac)/g, "\\frac").replace(/\\(?:left|right)/g, "")
    .replace(/\\(?:pounds)\s*/g, "£").replace(/\\(?:%|,|;| |quad\b|qquad\b)/g, m=>m==="\\%"?"%":" ")
    .replace(/\\(?:textbf|text|mathrm|mathbf)\{([^{}]*)\}/g, "$1")
    .replace(/\\times|×|\\cdot/g, "*").replace(/\\div|÷/g, "/")
    .replace(/([a-z\d])\^\{(-?\d+)\}/gi, "$1^$2");
}

// Restricted evaluator for numerical expressions only. Unsupported notation
// goes to editorial review. Bank content is never evaluated as JavaScript.
function arithmetic(raw) {
  let s = plain(raw).replace(/(\d+)\s*\\frac\{(\d+)\}\{(\d+)\}/g,
    (_, w, n, d)=>"("+w+"+"+n+"/"+d+")");
  for(let old; old!==s;){
    old=s;
    s=s.replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, "(($1)/($2))")
      .replace(/\\sqrt\{([^{}]+)\}/g,"sqrt($1)").replace(/\^\{([^{}]+)\}/g,"^($1)");
  }
  s = s.replace(/\s/g, "").replace(/[{}]/g, m=>m==="{"?"(":")")
    .replace(/(\d|\))(?=\(|sqrt)/g,"$1*").replace(/(\))(?=\d)/g,"$1*");
  const ts = s.match(/\d+(?:\.\d+)?|\.\d+|sqrt|[-+*/^()]/g) || [];
  if(!ts.length || ts.join("")!==s) return NaN;
  let i=0;
  function atom() {
    const t=ts[i++];
    if(t==="-" || t==="+") return (t==="-"?-1:1)*expr(3);
    if(t==="sqrt") return Math.sqrt(atom());
    if(t==="("){ const x=expr(0); if(ts[i++]!==")") return NaN; return x; }
    return /^\d|^\.\d/.test(t??"") ? Number(t) : NaN;
  }
  const precedence={"+":1,"-":1,"*":2,"/":2,"^":3};
  function expr(min) {
    let left=atom();
    while((precedence[ts[i]]??-1)>=min){
      const op=ts[i++], right=expr(precedence[op]+(op==="^"?0:1));
      if(op==="+") left+=right;
      if(op==="-") left-=right;
      if(op==="*") left*=right;
      if(op==="/") left/=right;
      if(op==="^") left**=right;
    }
    return left;
  }
  const value=expr(0);
  return i===ts.length && Number.isFinite(value) ? value : NaN;
}
function scalar(s) {
  const text=String(s).trim().replace(/^([a-z]\s*=\s*|£\s*)/i,"").replace(/(?<=\d),(?=\d{3}(?:\D|$))/g,"");
  const mixed=text.match(/^(-?\d+)\s+(\d+)\s*\/\s*(\d+)$/);
  if(mixed) return +mixed[1]+(mixed[1].startsWith("-")?-1:1)*+mixed[2]/+mixed[3];
  const superscripts="⁰¹²³⁴⁵⁶⁷⁸⁹";
  return arithmetic(text.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g,s=>"^"+[...s].map(v=>superscripts.indexOf(v)).join(""))
    .replace(/(?<=\d)\s*x\s*(?=\d)/gi,"*")
    .replace(/(?:\s*(?:cm³|cm²|cm\^3|cm\^2|cm|mm|km\/h|km|m|°|%|p|minutes?))$/i,"")
    .replace(/\bx\s*10\^/i,"*10^").replace(/(\d)\s+[xX]\s*10\^/,"$1 * 10^"));
}
const pairs = s => {
  const m = String(s).match(/^\(?\s*([+-]?\d+(?:\.\d+)?)\s*,\s*([+-]?\d+(?:\.\d+)?)\s*\)?$/);
  return m ? m.slice(1).map(Number) : [];
};
function proofMatches(s) {
  const exprs = [...s.matchAll(/(?<![\w}%])\$([^$\n]+)\$/g)].filter(m=>{
    // Skip inline TeX fragments of a longer prose calculation.
    return !/(?:[×÷*+−=]|\\times|\\div|\bof)\s*$/.test(s.slice(0,m.index));
  }).map(x=>x[1]);
  return exprs.flatMap(e=>{
    if(!e.includes("=") || /[<>≤≥]/.test(e)) return [];
    const parts=e.split("=").map(x=>x.trim());
    return parts.slice(1).flatMap((part,i)=>{
      const left=arithmetic(parts[i]), right=arithmetic(part);
      if(!Number.isFinite(left)||!Number.isFinite(right)|| near(left,right)) return [];
      const places=part.match(/^[-+]?\d+\.(\d+)$/)?.[1].length;
      if(places && Math.abs(left-right)<=0.50000001*10**(-places)) return [];
      return [{equation:e, left, right}];
    });
  });
}

function algebraValue(expr, env){
  // In the simple algebra supported here, single letters are variables.
  // Preserve TeX command names while substituting those letters.
  const text=plain(expr).replace(/√(\d+)/g,"\\sqrt{$1}");
  return arithmetic(text.replace(/\\[a-z]+|[a-z]/gi,(token,i)=>{
    if(!Object.hasOwn(env,token)) return token;
    const prev=text[i-1]||"", next=text[i+1]||"";
    return (/[a-z\d})]/i.test(prev)&&!Object.hasOwn(env,prev)?"*":"")+
      "("+env[token]+")"+(/\d/.test(next)?"*":"");
  }));
}

function expressionChecks(parts,cases){
  return parts.length===cases.length && parts.every((part,i)=>part.answers.every(s=>cases[i].every(({env,expected})=>
    near(algebraValue(String(s).replace(/^[a-z]\s*=\s*/i,""),env),expected))));
}

function workedFinal(q, plan){
  if(!["number","approx display","bearing","place value","surd"].includes(plan.format)) return null;
  const lines=q.solution.trim().split("\n");
  const answerLine=lines.findLast(line=>/\[(?:[MABPCE]\d+\s*)*[AB]\d+/.test(line))||lines.at(-1);
  const last=answerLine.replace(/(?:\s*\[(?:[MABPCE]\d+\s*)+\])+\s*$/g,"").trim();
  // Restrict this check to an explicit final, parseable number. A number in
  // prose, an intermediate calculation or a displayed expression is not enough.
  const s=plain(last).trim();
  const final=s.includes("=")?s.slice(s.lastIndexOf("=")+1).trim():s;
  if(!/^(?:£\s*)?[+-]?\d+(?:,\d{3})*(?:\.\d+)?(?:\s*(?:cm\^[23]|cm|km\/h|km|mm|m|°|%|p|minutes?))?\.?$/i.test(final)) return null;
  const v=final.replace(/\.$/,"");
  return {display:v,agrees:compare(v,plan)};
}

function independentlySolve(q) {
  const raw=q.prompt.replace(/[ \t]+\(\d{1,2}\)\s*$/,"").trim();
  const p=plain(raw), n=numbers(p);
  const result=(rule, expected, format="number", extra={})=>({rule, expected, format, ...extra});
  const m=(regex)=>p.match(regex);
  let x;
  if((x=raw.match(/^Work out\s+\$([^$]+)\$[.!]?$/i))){
    const v=arithmetic(x[1]); if(Number.isFinite(v)) return result("numerical expression",v);
  }
  if((x=raw.match(/^\(a\) Work out\s+\$([^$]+)\$[\s\S]*?\(b\) Show that\s+\$([^$]+)\$/i))){
    const value=arithmetic(x[1]), [left,right]=x[2].split("=").map(arithmetic);
    if([value,left,right].every(Number.isFinite)) return result("mixed-number arithmetic and stated identity",value,"number",{impossible:!near(left,right)});
  }
  if(/^Work out \(.+\)\(.+\)\. Give your answer in standard form\.$/.test(p)){
    const v=arithmetic(p.slice(9,p.indexOf(". Give"))); if(Number.isFinite(v)) return result("standard form product",v);
  }
  if((x=m(/^([+-]?\d+(?:\.\d+)?) \* 10\^(-?\d+) = k \* \(([+-]?\d+(?:\.\d+)?) \* 10\^(-?\d+)\)/))) return result("standard form quotient", +x[1]/+x[3]*10**(+x[2]-+x[4]));
  if(/^A two-way table contains four frequencies/.test(p)) return result("sum four frequencies",sum(n));
  if(/^A school has \d+ students\. A systematic sample/.test(p)){
    const exact=n[0]/n[1]; return result("systematic sample quotient",round(exact,1),"number",{exact});
  }
  if(/^Find the mean of these numbers:/.test(p)) return result("arithmetic mean",sum(n)/n.length);
  if(/^In a group of \d+ students, .* in A only, .* in B only and .* in both A and B/.test(p)){
    const v=sum(n.slice(1)); return result("union of disjoint Venn regions",v,"number",{impossible:v>n[0]});
  }
  if(/^Two angles in a triangle are/.test(p)) return result("triangle angle sum",180-sum(n));
  if((x=m(/^Solve\s+([+-]?\d*)x\s*([+-])\s*(\d+)\s*=\s*(-?\d+)\.?$/))){
    return result("linear equation",(+x[4]-(x[2]==="-"?-1:1)*+x[3])/(x[1]===""?1:x[1]==="-"?-1:+x[1]));
  }
  if((x=m(/^Simplify ([-+]?\d+)x\s*([+-])\s*(\d+)x\s*([+-])\s*(\d+)\.?$/))){
    return result("collect like terms",[+x[1]+(x[2]==="-"?-1:1)*+x[3],(x[4]==="-"?-1:1)*+x[5]],"linear x");
  }
  if(/^A length is given as .* correct to the nearest .* error interval/.test(p)) return result("rounding interval",[n[0]-n[1]/2,n[0]+n[1]/2],"interval");
  if(/^A rectangle has length .* width .* Work out its area/.test(p)) return result("rectangle area",product(n));
  if((x=m(new RegExp("^Work out "+num+"% of "+num+"[.]?$")))) return result("percentage of a number",+x[1]*+x[2]/100);
  if(/^Find an expression for the nth term of the sequence/.test(p)) return result("arithmetic sequence",[n[1]-n[0],2*n[0]-n[1]],"linear n",{impossible:n.some((v,i)=>v!==n[0]+i*(n[1]-n[0]))});
  if(/^A number machine multiplies a number by/.test(p)) return result("reverse number machine",(n[2]-n[1])/n[0]);
  if(/^A bag contains .* red counters and .* blue counters\. One counter is chosen at random\. Find the probability that it is red/.test(p)) return result("single draw probability",n[0]/sum(n));
  if((x=m(/^Solve\s+x\^2\s*([+-])\s*(\d+)x\s*([+-])\s*(\d+)\s*=\s*0\.?$/))){
    const b=(x[1]==="-"?-1:1)*+x[2], c=(x[3]==="-"?-1:1)*+x[4];
    const d=Math.sqrt(b*b-4*c);return result("quadratic roots",[(-b-d)/2,(-b+d)/2],"unordered");
  }
  if(/^A cuboid measures .* Work out its volume/.test(p)) return result("cuboid volume",product(n));
  if(/^The ratio of red counters to blue counters is .* How many are blue/.test(p)) return result("divide a total by a ratio",n[2]*n[1]/(n[0]+n[1]));
  if(/^Find the highest common factor \(HCF\) of/.test(p)) return result("highest common factor",gcd(n[0],n[1]));
  if(/^In a right-angled triangle, the hypotenuse is .* side opposite/.test(p)) return result("right triangle sine",round(n[0]*Math.sin(rad(n[1])),n[2]));
  if(/^A notebook costs .* buys .* pays .* Work out her change/.test(p)) return result("shopping change",round(n[2]-n[0]*n[1],2));
  if(/^A meal has .* starters, .* main courses and .* desserts/.test(p)) return result("product rule for counting",product(n));
  if((x=m(/^The line has equation y\s*=\s*([+-]?\d+)x\s*([+-])\s*(\d+)\. Work out the value of y when x\s*=\s*([+-]?\d+)\.?$/))) return result("straight-line substitution",+x[1]*+x[4]+(x[2]==="-"?-1:1)*+x[3]);
  if(/^£.* is invested at .* compound interest per year for .* years/.test(p)) return result("compound interest",round(n[0]*(1+n[1]/100)**n[2],2));
  if(/^An angle at the circumference standing on an arc is .* angle at the centre/.test(p)) return result("circle angle at centre",2*n[0]);
  if((x=m(/^Expand and simplify\s+\(x\s*([+-])\s*(\d+)\)\(x\s*([+-])\s*(\d+)\)\.?$/))){
    const a=(x[1]==="-"?-1:1)*+x[2], b=(x[3]==="-"?-1:1)*+x[4];
    return result("expand quadratic",[1,a+b,a*b],"quadratic x");
  }
  if((x=m(/^Solve the simultaneous equations\s+(\d+)x\+y=(-?\d+)\s+x-y=(-?\d+)\.?$/))){
    const a=(+x[2]+ +x[3])/(+x[1]+1);return result("simultaneous linear equations",[a,a- +x[3]],"xy");
  }
  if(/^P=.*x.*y\. Work out P when x=.* and y=/.test(p)) return result("two-variable substitution",n[0]*n[2]+n[1]*n[3]);
  if(/^A car travels .* km in .* hours\. Work out its average speed/.test(p)) return result("average speed",n[0]/n[1]);
  if(/^A velocity.time graph forms a triangle with base .* height .* distance/.test(p)) return result("distance from graph",product(n)/2);
  if(/^Two shapes are similar\. The scale factor from the smaller shape to the larger shape/.test(p)) return result("scale a side length",product(n));
  if(/^Point A has coordinates .* It is translated by the vector/.test(p)) return result("translate coordinates",[n[0]+n[2],n[1]+n[3]],"pair");
  if((x=m(/^f\(x\)=([+-]?\d+)x\s*([+-])\s*(\d+)\. Find f\(([+-]?\d+)\)\.?$/))) return result("function substitution",+x[1]*+x[4]+(x[2]==="-"?-1:1)*+x[3]);
  if(/^\\?a=.*\\begin\{pmatrix\}.*and.*b=.*\\begin\{pmatrix\}.*Find a\+b/.test(p)) return result("add column vectors",[n[0]+n[2],n[1]+n[3]],"pair");
  if((x=m(/^Convert ([+-]?\d+(?:\.\d+)?) metres to centimetres\.?$/))) return result("convert metres to centimetres",+x[1]*100);
  if(/^Write (?:these|the following) numbers in (?:ascending order|order of size|order)\b/.test(p)) return result("sort numerically",n.sort((a,b)=>a-b),"ordered");
  if(/^Simplify\s+\\sqrt\{\d+\}\.?$/.test(p)) return result("simplify surd",Math.sqrt(n[0]),"surd");
  if(/^A right-angled triangle has shorter sides .* hypotenuse/.test(p)) return result("Pythagoras",Math.hypot(...n));
  if(/^The probability that a machine produces a faulty item is .* both are faulty/.test(p)) return result("independent probability",n[0]**2);
  if((x=m(/^Write (\d+)\.\\overline\{(\d+)\} as a fraction/))) return result("recurring decimal",+x[1]+ +x[2]/(10**x[2].length-1));
  if((x=m(/^Simplify \\frac\{x\^2-(\d+)\}\{x-(\d+)\}\.?$/))&&Number(x[2])**2===+x[1]) return result("cancel algebraic factor",[1,+x[2]],"linear x",{domainExcluded:+x[2]});
  if(/^The circle has equation x\^2\+y\^2=.* radius/.test(p)) return result("circle radius",Math.sqrt(n.at(-1)));
  if(/^A ship travels from A on a bearing/.test(p)) return result("three-figure bearing",String(n[0]).padStart(3,"0"),"bearing");
  if(/^Use your calculator to work out the value of/.test(p)){
    const s=raw.match(/\$([^$]+)\$/)?.[1], v=s&&arithmetic(s);
    if(Number.isFinite(v)) return result("calculator expression",v,"approx display");
  }
  if(/^Find the number that is exactly halfway between/.test(p)) return result("midpoint of two numbers",sum(n)/2);
  if(/^Write \d+% as a fraction\./.test(p)) return result("percentage to fraction",n[0]/100);
  if(/^Work out +\\frac\{\d+\}\{\d+\} of/.test(p)) return result("fraction of an amount",n[0]*n[2]/n[1]);
  if(/^Find the value of +\\sqrt/.test(p)) return result("square root",Math.sqrt(n[0]));
  if(/^Jana used her calculator .*|^Jana used her calculator to find/.test(p)&&p.includes("calculator began")){
    const printed=p.match(/calculator began (\d+\.\d+)/)?.[1];
    if(printed){const v=Number(printed), step=10**(-printed.split(".")[1].length);return result("truncation interval",[v,v+step],"interval");}
  }
  if(/^Write \d+ minutes in hours and minutes/.test(p)) return result("convert minutes",[Math.floor(n[0]/60),n[0]%60],"time");
  if(/^There are \d+ football teams in a league/.test(p)) return result("count fixtures",n[0]*(n[0]-1)*n[1]/2);
  if(/^Of \d+ students who study French, .* also study Spanish/.test(p)) return result("conditional probability",n[1]/n[0]);
  if(/^Two sides of a triangle are .* included angle/.test(p)) return result("cosine rule",round(Math.sqrt(n[0]**2+n[1]**2-2*n[0]*n[1]*Math.cos(rad(n[2]))),n[3]));
  if(/^In a sale, the normal prices are reduced by/.test(p)) return result("reverse percentage",round(n[1]/(1-n[0]/100),2));
  if(/^The cost of a first class stamp increased from/.test(p)) return result("compare percentage increases",(n[1]-n[0])/n[0]>n[4]*(n[3]-n[2])/n[2]?"yes":"no","yes/no");
  return null;
}

function extraSolve(q) {
  const raw=q.prompt.replace(/[ \t]+\(\d{1,2}\)\s*$/,"").trim();
  const p=plain(raw).replace(/(?<=\d),(?=\d{3}(?:\D|$))/g,"");
  const maths=[...raw.matchAll(/\$([^$]+)\$/g)].map(m=>m[1]);
  const n=numbers(p.replace(/(?:^|\s)\(\d{1,2}\)(?=\s|$)/g," ").replace(/(\b(?:cm|m|mm|km))\^[23]/g,"$1"));
  const out=(rule,expected,format="number",extra={})=>({rule,expected,format,...extra});
  const series=(rule,expected)=>out(rule,expected,"separate numbers");
  const polynomial=(s,v,at)=>arithmetic(plain(s).replace(new RegExp("(\\d)?"+v,"g"),(_,d)=>(d?d+"*":"")+"("+at+")"));
  const lin=(s,v)=>[polynomial(s,v,1)-polynomial(s,v,0),polynomial(s,v,0)];
  const quadratic=(a,b,c)=>[(-b-Math.sqrt(b*b-4*a*c))/(2*a),(-b+Math.sqrt(b*b-4*a*c))/(2*a)].sort((u,v)=>u-v);
  const precise=(x,d)=>Number(x.toPrecision(d));
  const worked=(rule,expected,observed)=>out(rule,expected,"worked result",{observed});
  const custom=(rule,cases)=>out(rule,cases.map(test=>test.map(x=>x.expected)),"expression samples",{cases});
  const samplesFor=(expr, vars)=>[2,3,5,7].map((seed,i)=>{
    const env=Object.fromEntries(vars.map((v,j)=>[v,seed+2*j+i*j]));
    return {env,expected:algebraValue(expr,env)};
  });
  let x;
  if((x=p.match(/^Write down the value of the (\d) in the number ([\d .]+)$/))){
    const digits=x[2].trim().replace(/\s/g,""), [a,b=""]=digits.split(".");
    const slots=[...a].map((v,i)=>[v,a.length-i-1]).concat([...b].map((v,i)=>[v,-i-1]));
    const hit=slots.filter(([digit])=>digit===x[1]); if(hit.length===1) return out("digit place value",+x[1]*10**hit[0][1],"place value");
  }
  if(/^Write \d+% as a decimal/.test(p)) return out("percent to decimal",n[0]/100);
  if(/^Write [\d.]+ as a percentage/.test(p)) return out("decimal to percent",n[0]*100);
  if(/^There are \d+ people at a party\./.test(p)){
    const children=n[0]*n[1]/n[2];return out("percentage of two groups",n[0]-children*n[3]/100-(n[0]-children)*n[4]/100);
  }
  if(/^[(]a[)] Write .* as an ordinary number/.test(p) && n.length===4) return series("convert ordinary and standard form",[n[0]*n[1]**n[2],n[3]]);
  if((x=p.match(/^Write down the (multiple|factor) of (\d+) that is between (\d+) and (\d+)/))){
    const values=Array.from({length:+x[4]-+x[3]-1},(_,i)=>+x[3]+i+1).filter(v=>x[1]==="multiple"?v%+x[2]===0:+x[2]%v===0);
    if(values.length===1)return out("factor or multiple in range",values[0]);
    return out("factor or multiple in range",values,"one of",{impossible:values.length!==1});
  }
  if(/^Jo uses beads.*?For each one she uses/s.test(p)) return out("limiting material",Math.min(Math.floor(n[2]/n[0]),Math.floor(n[3]/n[1])));
  if(/^(?:Priya hires a bike|Tom rents a caravan|Aisha hires a van)/.test(p)){
    const count=p.includes("four £")?4:p.includes("nine £")?9:p.includes("thirty £")?30:NaN;
    return out("hire cost and change",count*n[3]-n[0]*n[1]-n[2]);
  }
  if(/^\d+ (?:sandwich|pen|adult ticket)/.test(p)&&p.includes("Work out the total cost")){
    const [a,b,c,d,e,f,g,h]=n, det=a*e-b*d;
    if(det) return out("price from simultaneous equations",round(g*(c*e-f*b)/det+h*(a*f-c*d)/det,2));
  }
  if(/^\(a\) Write \d+ as a product of its prime factors/.test(p)&&n.length===3) return series("prime factors product and greatest common divisor",[n[0],gcd(n[1],n[2])]);
  if(/^Nina orders some items from a DIY shop/.test(p)&&q.table){
    const t=site.parseTable(q.table).rows.slice(1);
    const stock=t.filter(r=>r[1]?.text||r[1]?.blank);
    const keys=stock.flatMap(r=>r.flatMap((c,i)=>c.blank?[i===1?scalar(r[3].text)/scalar(r[2].text):scalar(r[1].text)*scalar(r[2].text)]:[]));
    const total=sum(stock.map(r=>r[3].blank?scalar(r[1].text)*scalar(r[2].text):scalar(r[3].text)))+scalar(t.find(r=>r[0].text==="Delivery charge")[3].text);
    if(keys.length===2&&n.length===4) return out("receipt blanks and account balance",[...keys,total,n[0]+n[1]+n[2]-n[3]],"all input numbers");
  }
  if(/^\(a\) Solve/.test(p)&&maths.length===3){
    const solved=maths.map(e=>{
      const v=e.match(/[wxy]/)?.[0];
      if(!v||!e.includes("="))return NaN;
      const [l,r]=e.split("=").map(s=>lin(s,v));return (r[1]-l[1])/(l[0]-r[0]);
    });
    if(solved.every(Number.isFinite)) return series("three elementary linear equations",solved);
  }
  if(/^Line L is drawn on the grid/.test(p)){
    const alt=q.diagram?.alt.match(/passing through \((-?\d+),\s*(-?\d+)\) with gradient (-?\d+)/);
    if(alt) return out("line from diagram coordinates", [+alt[3],+alt[2]-(+alt[1]*+alt[3])],"linear x");
  }
  if(/^\d+ tickets are sold for a concert/.test(p)){
    const child=n[0]*n[1]/100;return out("unequal ticket prices",round((n[3]-child*n[4])/(n[0]-child),2));
  }
  if(/^From Monday to Friday/m.test(p)&&q.table){
    const hours=numbers(q.table.split("\n").at(-1));
    if(hours.length===7&&n.length===4)return out("weekday and weekend pay",round(n[0]*(sum(hours.slice(0,5))+(n[1]+n[2]/n[3])*sum(hours.slice(5))),2));
  }
  if(/^Here are the first four (odd numbers|multiples of|square numbers)/.test(p)){
    const k=n.at(p.includes("multiples of")?-2:-1);
    return out("nth term from named sequence",p.includes("odd")?2*k-1:p.includes("square")?k*k:k*n[0]);
  }
  if(/^There are .* red counters and .* yellow counters in a bag/.test(p)){
    const d=gcd(n[0],n[1]);return out("simplify counter ratio",[n[0]/d,n[1]/d],"ratio");
  }
  if(/^The table gives information about the ages/.test(p)&&q.table){
    const data=site.parseTable(q.table).rows.slice(1).map(r=>r.map(c=>+c.text));
    const total=sum(data.map(([,f])=>f));
    return out("weighted mean age",round(sum(data.map(([age,f])=>age*f))/total,n[1]),"number",{impossible:total!==n[0]});
  }
  if(/^You can use this graph to change between miles and kilometres/.test(p)&&q.diagram){
    const scale=q.diagram.alt.match(/(\d+) kilometres = (\d+) miles/);
    if(scale&&n.length===3) return series("miles and distance from conversion graph",[n[0]*+scale[1]/+scale[2],n[1]+n[2]*+scale[2]/+scale[1]]);
  }
  if(/^The diagram shows triangle ABC\./.test(p)&&p.includes("AC = BC")&&q.diagram?.alt){
    const lengths=q.diagram.alt.match(/AC\s*=\s*(.*?),\s*BC\s*=\s*(.*?)(?:,\s*| and )AB\s*=\s*([^;.]+)/);
    if(lengths){
      const [a,b,c]=lengths.slice(1).map(e=>lin(e,"x"));
      const hasVariable=lengths.slice(1).some(e=>e.includes("x"));
      const xVal=hasVariable?(b[1]-a[1])/(a[0]-b[0]):0;
      const sides=[a,b,c].map(([m,k])=>m*xVal+k), half=sum(sides)/2;
      if(sides.every(Number.isFinite)){
        const area=Math.sqrt(half*product(sides.map(l=>half-l)));
        return out("isosceles area from labelled sides",p.includes("1 decimal place")?round(area,1):area,"number",{impossible:!near(sum(sides),n[0])||!near(sides[0],sides[1])});
      }
    }
  }
  if(/^ABC is a triangle\. BCD is a straight line\./.test(p)&&p.includes("is isosceles")){
    const angles=[360-n[0],180-n[1],n[0]+n[1]-360];
    const equal=angles.find((v,i)=>angles.indexOf(v)!==i);
    const claimed=q.solution.match(/Two angles are equal \((\d+)° and \d+°\)/)?.[1];
    return worked("triangle angle proof",equal,Number(claimed));
  }
  if(/^Write down the mathematical name of this polygon/.test(p)&&q.diagram?.svg){
    const points=q.diagram.svg.match(/<polygon\b[^>]*\bpoints="([^"]+)"/)?.[1];
    if(points) return out("polygon side count",points.trim().split(/\s+/).length,"polygon");
  }
  if(/^Describe fully the single transformation/.test(p)&&/triangle A/i.test(q.diagram?.alt||"")){
    const points=[...q.diagram.alt.matchAll(/\((-?\d+(?:\.\d+)?), *(-?\d+(?:\.\d+)?)\)/g)].map(m=>m.slice(1).map(Number));
    if(points.length===6){
      const [a,b,c,d,e,f]=points, axis=b[0]===a[0]?1:0;
      const k=(e[axis]-d[axis])/(b[axis]-a[axis]), centre=a.map((v,i)=>(d[i]-k*v)/(1-k));
      const solution=q.solution.match(/scale factor ([^\n]+?)\s*\[B1\]/i)?.[1];
      const match=q.solution.match(/centre\s+\$\((-?\d+),\s*(-?\d+)\)\$/i);
      return out("enlargement from plotted coordinates",[k,...centre],"worked array",{
        observed:[scalar(solution),...(match?match.slice(1).map(Number):[])],
        impossible:!f.every((v,i)=>near(v,k*c[i]+(1-k)*centre[i]))
      });
    }
  }
  if(/^Aisha has two boxes of sweets/.test(p)) return worked("compare proportions in two boxes",n[0]/(n[0]+n[1])>n[2]/(n[2]+n[3])?"A":"B",q.solution.match(/Box ([AB]) gives the greater/i)?.[1]);
  if(/^Last year Emma's car insurance cost/.test(p)&&n.length===4) return series("reduce cost and reverse commission",[round(n[0]*(1-n[1]/100),2),round(n[3]*100/n[2],2)]);
  if(/^Robyn buys a total of .* pens and pencils/.test(p)){
    const [,a,b,pc,ps,qc,qs,dp]=n;
    return out("percentage profit across two items",round(100*(a*(ps-pc)+b*(qs-qc))/(a*pc+b*qc),dp));
  }
  if(/ invests £.*total amount of interest/s.test(p)&&n.length===3) return out("total compound interest",round(n[0]*((1+n[2]/100)**n[1]-1),2));
  if(/^The diagram shows a solid cylinder with base radius .* cylinder has a mass/s.test(p)&&n.length===4) return out("cylinder density",Number((n[2]/(Math.PI*n[0]**2*n[1])).toPrecision(n[3])));
  if((x=p.match(/^Change (\d+(?:\.\d+)?) (centimetres into millimetres|metres into centimetres|kilometres into metres)/))){
    const factors={"centimetres into millimetres":10,"metres into centimetres":100,"kilometres into metres":1000};return out("metric conversion",+x[1]*factors[x[2]]);
  }
  if(/^Cuboid A has length/.test(p)&&n.length>=7) return series("cuboid height and surface area",[n[3]?n[2]/(n[0]*n[1]):NaN,2*(n[4]*n[5]+n[5]*n[6]+n[4]*n[6])]);
  if(/^The diagram shows a crate and a box\./.test(p)) return out("volumes in common units",product(n.slice(0,3))*1e6/product(n.slice(3,6)));
  if(/^A map has a scale of 1 *:/.test(p)) return out("map scale in kilometres",n[1]*n[2]/100000);
  if(/^ABC is a right-angled triangle.*(?:Angle ABC = 90°|right angle at B)/.test(p)){
    const ns=n[0]===90?n.slice(1):n;return out("right triangle tangent",round(ns[1]*Math.tan(rad(ns[0])),ns[2]));
  }
  if(/(?:plays two games of cards|is playing cards)/i.test(p)&&q.table){
    const win=n[0];return out("two-game probability tree",[1-win,win,1-win,win,1-win,(1-win)**2],"all input numbers");
  }
  if(/^\(a\) Work out +\d+\^\{\\frac/.test(p)&&maths.length===2){
    const values=maths.map(arithmetic);if(values.every(Number.isFinite)) return series("fractional indices",values);
  }
  if(/^Use algebra to solve the simultaneous equations/.test(p)){
    const eq=maths.slice(0,2).map(y=>y.replace(/\s/g,"").match(/^([+-]?\d+)x([+-]\d+)y=([+-]?\d+)$/));
    if(eq.every(Boolean)){const [,a,b,c]=eq[0].map(Number), [,d,e,f]=eq[1].map(Number), det=a*e-b*d;return series("two linear equations",[(c*e-b*f)/det,(a*f-c*d)/det]);}
  }
  if(/^Solve the simultaneous equations\s+y\^2/.test(p)&&maths.length>=2){
    const eq=plain(maths[0]).replace(/\s/g,"").match(/^y\^2=(\d*)x\^2([+-]\d+)$/);
    const line=plain(maths[1]).replace(/\s/g,"").match(/^y([+-])(\d*)x=(-?\d+)$/);
    if(eq&&line){const k=(line[1]==="+"?-1:1)*Number(line[2]||1), d=+line[3], c=+eq[2], a=Number(eq[1]||1);
      const roots=quadratic(k*k-a,2*k*d,d*d-c);
      return series("linear and quadratic simultaneous equations",roots.flatMap(x=>[precise(x,n.at(-1)),precise(k*x+d,n.at(-1))]));
    }
  }
  if(/^The point P has coordinates.* PRQ is a right angle/s.test(p)&&maths.length>=3){
    const P=pairs(plain(maths[1])), Q=pairs(plain(maths[3])), kExpr=plain(maths[5]).match(/^\(k,\s*(.*?)\)$/)?.[1];
    if(P.length&&Q.length&&kExpr){const [m,c]=lin(kExpr,"k");
      const roots=quadratic(1+m*m,m*(2*c-P[1]-Q[1])-P[0]-Q[0],P[0]*Q[0]+(c-P[1])*(c-Q[1]));
      return out("right angle from perpendicular vector dot product",roots,"unordered",
        {verticalSpecial:roots.filter(r=>P[0]===r||Q[0]===r)});
    }
  }
  if(/^OBCD is a rectangle\. DCE is a straight line/.test(p)){
    const [bx,by,ex,ey]=n, d=(ex*(-by)+ey*bx)/(bx*bx+by*by);
    return series("rectangle from perpendicular projection",[-by*d,bx*d]);
  }
  if(/^Here is a velocity.time graph for an aeroplane/.test(p)&&q.diagram?.alt){
    const v=q.diagram.alt.match(/velocities ([\d, ]+) m\/s at/);
    const [time,strips]=n;
    const steps=time/strips;
    const labels=v&&numbers(v[1]);
    if(labels&&steps%5===0){
      const heights=Array.from({length:strips+1},(_,i)=>labels[i*steps/5]);
      return out("trapezium rule from velocity ordinates",steps*(sum(heights.slice(1,-1))+(heights[0]+heights.at(-1))/2));
    }
  }
  if(/^The diagram shows a solid triangular prism on a horizontal floor/.test(p)&&n.length===3) return out("pressure and rectangular contact area",n[2]/(n[0]*n[1]));
  if(/^The diagram shows a solid cylinder with base radius .* mass of the cylinder is equal/s.test(p)&&n.length===5){
    return out("equal mass cylinder and cube",round(Math.cbrt(Math.PI*n[0]**2*n[1]*n[2]/n[3]),n[4]));
  }
  if(/^Rudi invests £/.test(p)&&n.length===7) return series("different compound rates and reverse depreciation",[round(n[0]*(1+n[1]/100)*(1+n[2]/100)**(n[3]-1),2),100*(1-(n[6]/n[4])**(1/n[5]))]);
  if(/^OAB is a sector of a circle with centre O/.test(p)) return out("angle from sector perimeter",Math.round((n[1]-2*n[0])/(2*Math.PI*n[0])*360));
  if(/^The diagram shows a cone\. Curved surface area/.test(p)){
    const ratio=n[0]/n[1];
    return out("cone surface area",Math.sqrt(n[2]/(ratio*ratio+ratio*Math.hypot(1,ratio))));
  }
  if(/^VABC is a solid pyramid\.\s+ABC is an equilateral triangle/.test(p)){
    const fc=n[2]/Math.tan(rad(n[3])), mc=fc*(n[0]+n[1])/n[1];
    return out("equilateral pyramid with vertical height",round(2*mc/Math.sqrt(3),n[4]),"number",
      {impossible:n[0]*2!==n[1]&&p.includes("VA = VB = VC")});
  }
  if(/^Here is triangle ABC with AB =/.test(p)){
    const s=sum(n.slice(0,3))/2;return out("Heron area",Number(Math.sqrt(s*(s-n[0])*(s-n[1])*(s-n[2])).toPrecision(n[3])));
  }
  if(/^ABC is a triangle\.\s+.*angle ACB = .*angle ABC =/s.test(p)){
    const s=maths[1]?.match(/^AC\s*=\s*(.*?)\\text\{ cm\}/)?.[1];
    if(s){const len=arithmetic(s);return out("sine rule exact length",len*Math.sin(rad(n.at(-2)))/Math.sin(rad(n.at(-1))),"surd");}
  }
  if(/^ABC and AED are straight lines\. BE and CD are parallel/.test(p)) return out("similar triangles and trapezium area", (n[0]+n[1])*n[2]*(1-n[0]/n[1])/2);
  if(/^A, B and C are points on a circle, centre O/.test(p)&&p.includes("CD is a tangent")) return out("alternate segment and radius-tangent",90+n[0]/(1+n[1]));
  if(/^In the semi-finals of a chess tournament/.test(p)) return out("tournament probability tree",n[0]*(n[1]*n[3]+n[2]*(1-n[3])));
  if(/^There are only red counters and yellow counters in a box/.test(p)&&n.length===4){
    const r=n[0]/n[1], pSame=n[2]/n[3], total=(1-pSame)/(r*r+(1-r)**2-pSame);
    return out("same-colour draws without replacement",total*(1-r));
  }
  if(/^Maria wants to find an estimate for the number of/.test(p)&&n.length===3) return out("capture–recapture estimate",n[0]*n[1]/n[2]);
  if(/^The table shows the probabilities that a biased/.test(p)&&q.table){
    const probs=site.parseTable(q.table).rows.at(-1).slice(1).filter(c=>!c.blank).map(c=>Number(c.text));
    const repetitions=p.match(/(?:rolls|spins)[^\n]*?(\d+)\s+times/i);
    if(repetitions&&probs.every(Number.isFinite)) return out("expected frequency with equal unknown probabilities",(1-sum(probs))* +repetitions[1]/2);
  }
  if(/^The stem and leaf diagram shows the test scores/.test(p)&&q.table){
    const values=site.parseTable(q.table).rows.slice(1).flatMap(([stem,leaves])=>numbers(leaves.text).map(l=>10*Number(stem.text)+l)).sort((a,b)=>a-b);
    const median=values[Math.floor(values.length/2)], range=values.at(-1)-values[0];
    const saidMedian=q.solution.match(/School A median \$?=\s*(\d+)/i)?.[1];
    const rangeMath=q.solution.match(/School A range \$?=\s*([^$\n[]+)/i)?.[1];
    const saidRange=rangeMath===undefined?NaN:arithmetic(rangeMath.split("=").at(-1));
    return out("stem-and-leaf median and range",[median,range],"worked array",{observed:[Number(saidMedian),saidRange],impossible:values.length!==n[0]});
  }
  if(/^T = \\frac\{w\}\{a - c\}/.test(p)){
    const aText=p.match(/^a = (\d+(?:\.\d+)?) correct to (\d+) significant figures/m);
    const cText=p.match(/^c = (\d+(?:\.\d+)?) correct to (\d+) significant figures/m);
    if(aText&&cText){
      const [w,step]=n, a=+aText[1], c=+cText[1];
      const da=10**(Math.floor(Math.log10(a))-+aText[2]+1)/2, dc=10**(Math.floor(Math.log10(c))-+cText[2]+1)/2;
      const lower=(w-step/2)/(a+da-c+dc), upper=(w+step/2)/(a-da-c-dc);
      const agreement=[4,3,2,1].find(d=>precise(lower,d)===precise(upper,d));
      return out("interval propagation",precise(lower,agreement),"number",{
        impossible:a!==precise(a,+aText[2])||c!==precise(c,+cText[2]),bounds:[lower,upper]
      });
    }
  }
  if(/^A, B and C are three solid spheres/.test(p)){
    const volumes=[...p.matchAll(/volume of (\d+(?:\.\d+)?) cm/g)].map(x=>+x[1]);
    const percent=p.match(/radius of sphere C is\s+(\d+(?:\.\d+)?)%/);
    const a=Math.cbrt(volumes[0])**2, c=(Math.cbrt(volumes[1])*Number(percent?.[1])/100)**2;
    if(!Number.isFinite(a+c)) return null;
    for(let d=1;d<10000;d++){const x=Math.round(d*a/c);if(near(x/d,a/c))return out("surface area ratio from volume ratio",[x,d],"ratio");}
  }
  if(/^OXYZ is a parallelogram/.test(p)&&/ratio\s+XN : MN/.test(p)){
    const m=(n[0]+n[1])/n[0], b=1+(n[2]+n[3])/n[2];
    if(near(m,b))return out("vector coefficient ratio",[m,1],"ratio");
  }
  if(/^Last year Emma's car insurance cost/.test(p)&&n.length===5) return series("reduce cost and reverse commission",[round(n[0]*(1-n[1]/100),2),round((n[4]-n[2])*100/n[3],2)]);
  if(/^(?:A car|A van|A cyclist) travelled .*average speed/s.test(p)&&p.includes("an estimate for the time")){
    // These examples round the given values to whole numbers or to a convenient
    // multiple of ten. Use the numbers stated in the rounding step and check both directions.
    const method=plain(q.solution).match(/(?:Round:|Round)\s*([\d.]+)\s*≈\s*(\d+)\s+and\s+([\d.]+)\s*≈\s*(\d+)/i);
    if(method && near(+method[1],n[0])&&near(+method[3],n[1])){
      const approx=60* +method[2]/+method[4];
      const exact=60*n[0]/n[1];
      const said=q.solution.match(/(?:An|A) (overestimate|underestimate)/i)?.[1]?.toLowerCase();
      return out("estimated travel time",approx,"number",{wrongDirection:said&&said!==(approx>exact?"overestimate":"underestimate")});
    }
  }
  if(/^A square has a perimeter of .* squares are used to make the shape/s.test(p)&&q.diagram?.svg){
    const squares=[...q.diagram.svg.matchAll(/<rect x="(\d+)" y="(\d+)" width="(\d+)" height="(\d+)"/g)].map(m=>m.slice(1).map(Number));
    if(squares.length&&new Set(squares.map(([,,w,h])=>w+":"+h)).size===1){
      const w=squares[0][2], coords=new Set(squares.map(([x,y])=>x+","+y));
      let edges=0;
      for(const [x,y] of squares) for(const [a,b] of [[x+w,y],[x-w,y],[x,y+w],[x,y-w]]) if(!coords.has(a+","+b)) edges++;
      return out("perimeter from displayed grid cells",edges*n[0]/4,"number",{impossible:squares.length!==n[1]});
    }
  }
  if(/^Write down two factors of/.test(p)){
    const factors=Array.from({length:n[0]},(_,i)=>i+1).filter(i=>n[0]%i===0);
    return out("complete factor list",factors,"worked array",{observed:numbers(q.solution.replace(/\[B1\]/g,""))});
  }
  if(/can be written as.*\\frac/.test(p)&&p.includes("\\dot")){
    const m=raw.match(/(\d+)\.(\d+)\\dot\{(\d)\}\\dot\{(\d)\}/);
    if(m) return worked("recurring decimal stated identity",+m[1]+(+m[2]+(+m[3]*10+ +m[4])/99)/10**m[2].length,n.at(-2)/n.at(-1));
  }
  if(/^The diagram shows two congruent regular/.test(p)){
    const interior=180-360/n[0], expected=round(360-2*interior,1);
    return worked("angle between two regular polygons",expected,+q.solution.match(/but angle \$ABC = ([\d.]+)°/)?.[1]);
  }
  if(/^In London, a .* Choci bar costs/.test(p)&&n.length===6){
    const [, town]=p.match(/\nIn (.+?), a /)||[];
    const [m1,c1,m2,c2,pounds,fx]=n;
    const wanted=(c1/m1<c2*pounds/fx/m2)?"London":town;
    return worked("foreign-currency unit-price comparison",wanted,q.solution.match(/(?:^|\n)(.*?) is better value/)?.[1]);
  }
  if(/^A shop sells packs and boxes/.test(p)&&n.length===2) return out("total items as a two-variable expression", [n[0],n[1]],"linear xy");
  if(/^\(a\) Simplify/.test(p)&&maths.length===2){
    const cases=maths.map(e=>samplesFor(e,[...new Set(plain(e).replace(/\\[a-z]+/gi,"").match(/[a-z]/gi))]));
    if(cases.every(values=>values.every(s=>Number.isFinite(s.expected))))return custom("independent algebra substitutions",cases);
  }
  if(/^\(a\) Factorise/.test(p)&&maths.length===2){
    const [l,r]=maths[1].split("="), v=l.match(/[xy]/)?.[0], f=maths[0].match(/[bcm]/)?.[0];
    if(v&&f){const [m,k]=lin(l,v);return custom("factorisation and solving by substitution",[samplesFor(maths[0],[f]),[{env:{},expected:(arithmetic(r)-k)/m}]]);}
  }
  if(/^Make [a-z] the subject/i.test(p)&&maths.length===2){
    const variable=maths[0].trim(), [left,right]=plain(maths[1]).split("="), lhs=left.trim();
    const cases=[1,2,4,7,9].flatMap(expected=>{
      const value=algebraValue(right,{[variable]:expected});
      return Number.isFinite(value)?[{env:{[lhs]:value},expected}]:[];
    });
    if(cases.length>=3)return custom("verify rearrangement by substitution",[cases]);
  }
  if(/^f\(x\) = \\frac/.test(p)&&p.includes("g(x)")&&p.includes("h(x)")){
    const eq=p.match(/^f\(x\)\s*=\s*(.*?)\s*\n/), gh=p.match(/g\(x\)\s*=\s*(.*?)\s+and h\(x\)\s*=\s*(.*?)\s*\n/);
    const at=p.match(/gh\((-?\d+)\)/);
    if(eq&&gh&&at){
      const composed=algebraValue(gh[1],{x:algebraValue(gh[2],{x:+at[1]})});
      return custom("inverse and composite function",[[2,3,5,7].map(expected=>({env:{x:algebraValue(eq[1],{x:expected})},expected})),[{env:{},expected:composed}]]);
    }
  }
  if(/^C is the circle with equation/.test(p)&&p.includes("tangent to C at the point")){
    const r2=p.match(/x\^2\s*\+\s*y\^2\s*=\s*(\d+)/), y=p.match(/point \(p,\s*(\d+)\)/);
    if(r2&&y){const b=+r2[1]/+y[1], m=-Math.sqrt(+r2[1]-Number(y[1])**2)/+y[1];return out("tangent perpendicular to the radius",[m,b],"tangent");}
  }
  if(/^Here are the first five terms of a quadratic sequence/.test(p)){
    const seq=p.match(/^Here are the first five terms of a quadratic sequence\.\s*\n([^\n]+)/)?.[1];
    const balances=p.match(/u_1 = (\d+) and u_2 = (\d+)/);
    if(seq&&balances){
      const [first,second,third]=numbers(seq), a=(third-2*second+first)/2, b=second-first-3*a;
      const k=+balances[2]/(+balances[1]+1), u4=k*(k*(+balances[2]+1)+1);
      return out("quadratic sequence and recurrence",[[a,b,first-a-b],u4],"sequence pair");
    }
  }
  if(/^\(a\) Rationalise the denominator/.test(p)&&maths.length>=2){
    const values=maths.slice(0,2).map(arithmetic);
    if(values.every(Number.isFinite)) return out("numeric values of rationalised surds",values,"surd pair");
  }
  if(/^Here are two cuboids/.test(p)&&q.diagram?.alt){
    const verts=q.diagram.alt.match(/Cuboid A with edges (.*?)\. Cuboid B with edges (.*?)\.$/);
    if(verts){
      const edges=verts.slice(1).map(s=>s.split(/, | and /));
      const volume=(parts,x)=>product(parts.map(s=>polynomial(s,"x",x)));
      const equation=[0,1,2].map(x=>volume(edges[0],x)-volume(edges[1],x)-n[0]);
      const a=(equation[2]-2*equation[1]+equation[0])/2,b=equation[1]-equation[0]-a;
      if(a){
        const vals=quadratic(a,b,equation[0]).filter(x=>edges.flat().every(s=>polynomial(s,"x",x)>0));
        if(vals.length===1)return out("positive cuboid dimensions",vals[0]);
      }
    }
  }
  if(/^Show that\b/.test(p)&&p.includes("simplifies to \\frac{k}{y}")){
    const expr=maths[0], selected=q.solution.match(/k\s*=\s*(\d+)/)?.[1];
    const compute=(x,y)=>arithmetic(plain(expr).replace(/(?<=\d)(?=[xy])/g,"*")
      .replace(/xy/g,"x*y").replace(/x/g,"("+x+")").replace(/y/g,"("+y+")"))*y;
    const expected=compute(2,3);
    if(Number.isFinite(expected)&&near(compute(7,2),expected)) return worked("common algebraic denominator",expected,Number(selected));
  }
  if(/wants to make .* litres.*ratio/s.test(p)&&p.includes("have enough")){
    const [amount,a,b,c,na,nb,nc]=n, scale=amount/(a+b+c);
    const answer=[a,b,c].every((x,i)=>x*scale<=[na,nb,nc][i]);
    return worked("supplies required from a ratio",answer?"yes":"no",q.solution.match(/(?:^|\n)(Yes|No)\./i)?.[1]?.toLowerCase());
  }
  if(/Complete the two-way table below/.test(p)&&q.table){
    const grid=site.parseTable(q.table).rows.slice(1).map(r=>r.slice(1).map(c=>Number(c.blank?c.answers[0]:c.text)));
    if(grid.length===3&&grid.every(r=>r.length===4)){
      if(n[0]===n[2])return out("two-way table from group and category totals",null,"two-way derived",{grid,promptValues:n});
    }
  }
  if(/^Here are two number machines\./.test(p)&&q.diagram?.alt){
    const actions=[...q.diagram.alt.matchAll(/(?:then|box, then)\s+([−+×÷])\s*(\d+)/g)].map(x=>[x[1],+x[2]]);
    if(actions.length===3){
      const apply=(v,[op,n])=>op==="−"?v-n:op==="+"?v+n:op==="×"?v*n:v/n;
      const result=apply(apply(n[0],actions[0]),actions[1]);
      return out("forward and reverse number machines",[result,n[2]],"machine parts",{input:n[1],last:actions[2]});
    }
  }
  if(/is a parallelogram/.test(p)&&p.includes("All angles are measured in degrees")&&q.diagram?.alt){
    const [v]=p.match(/in terms of ([a-z])/i)?.slice(1)||[];
    if(v){
      const labels=[...q.diagram.alt.matchAll(new RegExp("(?:marked | and )(\\d*)"+v+"\\b","g"))];
      if(labels.length===2)return out("parallel lines and triangle angle sum",[-sum(labels.map(x=>Number(x[1]||1))),180],"linear "+v);
    }
  }
  if(/^Here is a pentagon/.test(p)){
    const word={two:2,three:3};
    const multiples=[...p.matchAll(/(two|three) times/g)].map(m=>word[m[1]]);
    const [fixed,offset]=n;
    const difference=p.includes("less than")?-Number(offset||0):Number(offset||0);
    let ans;
    if(multiples.length===2){
      const base=(540-fixed)/(2+sum(multiples));
      ans=/size of angle a\b/.test(p)?base:multiples[0]*base;
    }else if(multiples.length===1 && p.includes("more than")) ans=(540-fixed-difference)/(3+multiples[0])+difference;
    else if(multiples.length===1 && p.includes("less than")) ans=multiples[0]*(540-fixed-difference)/(3+multiples[0])+difference;
    if(Number.isFinite(ans))return out("pentagon interior angles",ans);
  }
  return null;
}

function compare(s, plan) {
  const e=plan.expected;
  if(plan.format==="number") return near(scalar(s),e);
  if(plan.format==="place value"){
    const word=String(s).match(/^(\d+)\s+(thousands?|hundreds?|tens?|ones?|tenths?|hundredths?|thousandths?)$/i);
    const multiplier={thousand:1000,hundred:100,ten:10,one:1,tenth:.1,hundredth:.01,thousandth:.001};
    return near(word?+word[1]*multiplier[word[2].toLowerCase().replace(/s$/,"")]:scalar(s),e);
  }
  if(plan.format==="one of") return e.some(value=>near(scalar(s),value));
  if(plan.format==="worked result") return typeof e==="number"?near(s,e):s===e;
  if(plan.format==="worked array") return Array.isArray(s)&&s.length===e.length&&s.every((v,i)=>near(v,e[i]));
  if(plan.format==="polygon"){
    const names={pentagon:5,hexagon:6,heptagon:7,septagon:7,octagon:8,nonagon:9,decagon:10};
    return names[String(s).trim().toLowerCase().replace(/^regular /,"")]===e;
  }
  if(plan.format==="linear xy"){
    const t=plain(s).replace(/\s/g,"").match(/^(\d+)([xy])\+(\d+)([xy])$/);
    return !!t&&t[2]!==t[4]&&+t[1]===e[t[2]==="x"?0:1]&&+t[3]===e[t[4]==="x"?0:1];
  }
  if(plan.format==="tangent"){
    const [l,r]=plain(s).split("=");
    if(r===undefined)return false;
    return [0,1,3].every(x=>{const env={x,y:e[0]*x+e[1]};return near(algebraValue(l,env),algebraValue(r,env));});
  }
  if(plan.format==="ratio"){
    const m=String(s).match(/^\s*(\d+)\s*:\s*(\d+)\s*$/);
    return !!m&&+m[1]===e[0]&&+m[2]===e[1];
  }
  if(plan.format==="approx display") return Math.abs(scalar(s)-e)<=1e-7*Math.max(1,Math.abs(e));
  if(plan.format==="bearing") return String(s).trim().replace(/°$/,"")===e;
  if(plan.format==="yes/no") return String(s).trim().toLowerCase()===e;
  if(plan.format==="surd"){
    const v=plain(s).replace(/\s+cm$/,"").replace(/([+-]?\d*)√(\d+)/g,(_,a,b)=>(a||"1")+"*\\sqrt{"+b+"}");
    return near(arithmetic(v),e);
  }
  if(plan.format==="interval"){
    const v=plain(s).replace(/\\leq?/g,"≤").replace(/\s+/g,"").replace(/<=/g,"≤");
    const m=v.match(/^([+-]?\d+(?:\.\d+)?)≤[a-z]<([+-]?\d+(?:\.\d+)?)$/i);
    if(m) return near(+m[1],e[0])&&near(+m[2],e[1]);
    return null;
  }
  if(plan.format==="pair" || plan.format==="xy" || plan.format==="ordered" || plan.format==="unordered" || plan.format==="time"){
    let got=plan.format==="pair" ? pairs(s) : numbers(plain(s));
    const want=plan.format==="unordered"?[...e].sort((a,b)=>a-b):e;
    if(plan.format==="unordered") got.sort((a,b)=>a-b);
    if(got.length!==want.length) return null;
    return want.every((v,i)=>near(got[i],v));
  }
  if(!/^(linear|quadratic) [a-z]$/.test(plan.format)) return null;
  const variable=plan.format.at(-1), polynomial=plan.format.startsWith("quadratic");
  const source=plain(s).replace(/^[a-z]\s*=\s*/i,"").replace(/[\s°]/g,"");
  const pattern=new RegExp("(\\d)?"+variable,"gi");
  const trials=[1,2,3,7].map(x=>arithmetic(source.replace(pattern,(_,digit)=>(digit?digit+"*":"")+"("+x+")")));
  if(trials.some(v=>!Number.isFinite(v))) return null;
  return [1,2,3,7].every((x,i)=>near(trials[i],polynomial?e[0]*x*x+e[1]*x+e[2]:e[0]*x+e[1]));
}

function flag(row, code, details, status="review") {
  row.flags.push(code);
  issues.push({tier:row.tier,id:row.id,topic:row.topic,status,code,details});
}

for(const tier of ["foundation","higher"]){
  const location="questions/gcse-maths-"+tier+".json", bank=JSON.parse(fs.readFileSync(location,"utf8"));
  for(const topic of bank.topics||bank)for(const q of topic.questions){
    const row={tier,id:q.id,topic:topic.topic,source:q.inspiredBy,calculator:q.calculator,marks:q.marks,
      diagram:Boolean(q.diagram),table:Boolean(q.table),flags:[],math:"manual review needed"};
    rows.push(row);
    if(seen.has(q.id)) flag(row,"duplicate-id",seen.get(q.id),"confirmed");
    seen.set(q.id,{tier,topic:topic.topic});
    for(const [field, value] of [["prompt",q.prompt],["solution",q.solution],...q.hints.map((h,i)=>["hint "+(i+1),h])]){
      if(typeof value!=="string"||!value.trim()) flag(row,"empty-field",field,"confirmed");
      if((value.match(/(?<!\\)\$/g)||[]).length%2) flag(row,"unbalanced-math-delimiters",field,"confirmed");
      if(/\\n(?![a-z])/.test(value)) flag(row,"literal-newline",field,"confirmed");
      if(/\b(?:TODO|FIXME|placeholder|Let's check exact arithmetic)\b/i.test(value)) flag(row,"draft-text",field);
    }
    if(!q.hints.length||!Number.isInteger(q.marks)||q.marks<1||typeof q.calculator!=="boolean") flag(row,"invalid-metadata", {marks:q.marks,calculator:q.calculator,hints:q.hints.length},"confirmed");
    const paper=q.inspiredBy.match(/Paper ([123])\s+\((Non-Calculator|Calculator)\)/i);
    if(paper && q.calculator!==(paper[2].toLowerCase()==="calculator")) flag(row,"calculator-source-conflict",q.inspiredBy,"confirmed");
    const promptMarks=[...q.prompt.matchAll(/(?:^|\s)\((\d{1,2})\)\s*$/gm)].map(m=>+m[1]);
    const schemeMarks=[...q.solution.matchAll(/\[((?:[MABPCE]\d+\s*)+)\]/g)].flatMap(m=>m[1].match(/\d+/g)).map(Number);
    if(promptMarks.length && sum(promptMarks)!==q.marks) flag(row,"prompt-marks-differ",{printed:promptMarks,declared:q.marks});
    if(!schemeMarks.length || sum(schemeMarks)!==q.marks) flag(row,"solution-marks-differ",{tags:schemeMarks,declared:q.marks});
    if(q.diagram && !q.diagram.image && !/^<svg\b[^]*<\/svg>$/.test(q.diagram.svg||"")) flag(row,"invalid-diagram",q.diagram.alt||"","confirmed");
    if(/\b(?:the diagram shows|as shown in the diagram|drawn on the grid|this polygon)\b/i.test(q.prompt) && !q.diagram) flag(row,"referenced-diagram-missing",q.prompt.slice(0,180));
    if(q.table && !site.parseTable(q.table)) flag(row,"invalid-table",q.table,"confirmed");
    if(/\b(?:the table (?:shows|gives)|complete the (?:two-way )?table below)\b/i.test(q.prompt) && !q.table && !q.diagram && !/\n[^\n]*\|/.test(q.prompt)) flag(row,"referenced-table-missing",q.prompt.slice(0,210),"confirmed");
    const spec=answerSpec(q)||[];
    row.inputParts=spec.length;
    row.solutionMarks=sum(schemeMarks);
    for(const [i, part] of spec.entries()){
      if(!checkPart(part.display,part)) flag(row,"checker-rejects-key",{part:i+1,key:part.display},"confirmed");
      for(const a of part.answers)if(!checkPart(a,part)) flag(row,"checker-rejects-alternative",{part:i+1,answer:a},"confirmed");
    }
    const template=q.prompt.replace(/\d+(?:\.\d+)?/g,"#");
    if(!templates.has(template)) templates.set(template,[]);
    templates.get(template).push(row);
    const signature=JSON.stringify([tier,q.prompt.trim(),q.table,q.diagram]);
    if(!duplicates.has(signature)) duplicates.set(signature,[]);
    duplicates.get(signature).push({row, key:spec.map(x=>x.display)});
    const plan=independentlySolve(q)||extraSolve(q);
    if(plan){
      row.method=plan.rule;
      row.expected=plan.expected;
      const plainParts=spec.filter(p=>!p.table);
      let keys=plainParts.flatMap(p=>p.answers);
      if(plan.format==="worked result"||plan.format==="worked array") keys=[plan.observed];
      if(plan.format==="interval"&&plainParts.length===2&&plainParts.every(x=>x.label||x.prefix)){
        keys=[plainParts[0].display+"≤x<"+plainParts[1].display];
      }
      if(plan.format==="unordered" && Array.isArray(q.roots)) keys=[q.roots.join(",")];
      if((plan.format==="xy"||plan.format==="time") && plainParts.length===2) keys=[plainParts.map(x=>x.display).join(",")];
      if(plan.format==="yes/no"&&!keys.length){
        const conclusion=q.solution.match(/(?:^|\n)\s*(Yes|No),\s+Filip/i)?.[1];
        if(conclusion) keys=[conclusion];
      }
      let comparisons=keys.map(value=>({value, matches:compare(value,plan)}));
      if(plan.format==="expression samples"){
        const ready=plan.cases.every(test=>test.every(c=>Number.isFinite(c.expected) && Object.values(c.env).every(Number.isFinite)));
        comparisons=ready?[{value:plainParts.map(p=>p.display),matches:expressionChecks(plainParts,plan.cases)}]:[];
      }
      if((plan.format==="sequence pair"||plan.format==="surd pair")&&plainParts.length===2){
        const formats=plan.format==="sequence pair"?["quadratic n","number"]:["surd","surd"];
        const checks=plainParts.map((part,i)=>part.answers.every(s=>compare(s,{expected:plan.expected[i],format:formats[i]})));
        comparisons=[{value:plainParts.map(p=>p.display),matches:checks.every(Boolean)}];
      }
      if(plan.format==="machine parts"&&plainParts.length===2){
        const canonical=plainParts[1].answers.every(s=>{
          const text=plain(s).trim().replace(/^(?:add|plus)\s+/i,"+").replace(/^(?:times|multiply by|x)\s+/i,"*");
          if(!/^[+*/-]/.test(text))return false;
          const intermediate=arithmetic(plan.input+text);
          const [op,n]=plan.last;
          const got=op==="−"?intermediate-n:op==="+"?intermediate+n:op==="×"?intermediate*n:intermediate/n;
          return near(got,plan.expected[1]);
        });
        comparisons=[{value:plainParts.map(p=>p.display),matches:canonical&&plainParts[0].answers.every(s=>near(scalar(s),plan.expected[0]))}];
      }
      if(plan.format==="two-way derived"){
        const [total,first,, firstItem, secondItem, cat1, cat2]=plan.promptValues;
        const [a,b,c]=plan.grid;
        const columnsCorrect=[0,1,2].every(i=>a[i]+b[i]===c[i]);
        const rowCloses=[a,b,c].every(r=>sum(r.slice(0,3))===r[3]);
        // The cast of each question names different categories. Check the supplied
        // values appear and cross-check the prompt's specifically named target below.
        const target=q.prompt.match(/probability that this person is (?:a |an )?([^.\n]+)\.?/i)?.[1];
        const t=site.parseTable(q.table).rows;
        const col=t[0].findIndex((cell,i)=>i>0&&target?.toLowerCase().includes(cell.text.toLowerCase()));
        const person=target?.split(" who ")[0].toLowerCase()||"";
        const singular=s=>({men:"man",women:"woman",children:"child"})[s]||s.replace(/s$/,"");
        const targetGroup=t.slice(1,3).findIndex(r=>singular(r[0].text.toLowerCase())===person);
        const groupOrder=a[3]===first?[a,b]:[b,a];
        const ok=columnsCorrect&&rowCloses&&c[3]===total&&groupOrder[0][3]===first&&
          groupOrder[0].includes(firstItem)&&groupOrder[1].includes(secondItem)&&c.includes(cat1)&&c.includes(cat2);
        row.tableTotalsVerified=ok;
        row.expected={tableTotalsVerified:ok,...(col>0&&targetGroup>=0?{probability:plan.grid[targetGroup][col-1]/total}:{})};
        if(col>0&&targetGroup>=0) comparisons=[{value:plainParts[0]?.display,matches:ok&&near(scalar(plainParts[0]?.display),row.expected.probability)}];
        else comparisons=[];
      }
      if(plan.format==="separate numbers"||plan.format==="all input numbers"){
        const actual=plan.format==="all input numbers"?spec:plainParts;
        comparisons=actual.length===plan.expected.length
          ? actual.map((part,i)=>({value:part.display,matches:part.answers.every(s=>near(scalar(s),plan.expected[i]))}))
          : [];
        if(comparisons.some(x=>x.matches===false)){
          comparisons=[{value:comparisons.map(v=>v.value),matches:false}];
        }
      }
      if(comparisons.some(x=>x.matches===true)){
        row.math="answer independently recomputed";
        for(const x of comparisons.filter(x=>x.matches===false)) flag(row,"wrong-accepted-alternative",{method:plan.rule,expected:plan.expected,stored:x.value},"confirmed");
      }else if(plan.rule==="systematic sample quotient" && keys.some(x=>near(scalar(x), Math.floor(plan.exact*10)/10)) && near(plan.exact*10%1,0.5)){
        row.math="recomputed, key needs review";
        flag(row,"sampling-halfway-rounding",{exact:plan.exact,halfUp:plan.expected,accepted:keys});
      }else if(comparisons.length && comparisons.every(x=>x.matches===false)){
        row.math="answer mismatch";
        flag(row,"answer-does-not-match-recalculation",{method:plan.rule,expected:plan.expected,accepted:keys},"confirmed");
      }else{
        row.math="recomputed, key needs review";
        flag(row,"recalculated-key-needs-interpretation",{method:plan.rule,expected:plan.expected,accepted:keys});
      }
      if(plan.impossible) flag(row,"inconsistent-prompt-data",plan,"confirmed");
      if(plan.wrongDirection) flag(row,"estimate-direction-incorrect",{method:plan.rule,solution:q.solution},"confirmed");
      if(plan.rule==="miles and distance from conversion graph"){
        const needed=q.prompt.match(/then drives (\d+) kilometres/)?.[1];
        const end=q.diagram.alt.match(/to (\d+) kilometres/)?.[1];
        if(+needed>+end) flag(row,"conversion-graph-needs-extrapolation",{distance:+needed,graphRange:+end});
      }
      if(plan.verticalSpecial?.length) flag(row,"worked-slope-division-by-zero",{values:plan.verticalSpecial,fix:"Use the dot product of vectors so vertical sides are included."},"confirmed");
      if(plan.domainExcluded!==undefined&&!new RegExp("!=|≠|not equal|restricted|except|\\\\ne").test(q.solution)) flag(row,"missing-domain-restriction",{excluded:plan.domainExcluded});
      if(plan.rule==="sort numerically"&&spec.length===1){
        const wrong=[...plan.expected].reverse().join(", ");
        if(new Set(plan.expected).size>1&&checkPart(wrong,spec[0])) flag(row,"checker-accepts-reversed-order",{input:wrong,key:spec[0].display},"confirmed");
      }
      if(plan.format==="interval"&&spec.length===1){
        const ascii=String(spec[0].display).replace(/≤|\\leq?/g,"<=").replace(/≥|\\geq?/g,">=");
        if(ascii!==spec[0].display&&!checkPart(ascii,spec[0])) flag(row,"checker-rejects-ascii-inequality",{input:ascii,key:spec[0].display},"confirmed");
      }
      if(plan.rule==="decimal to percent"&&spec.length===1&&checkPart(String(plan.expected/100),spec[0])) flag(row,"checker-accepts-decimal-in-percent-question",{input:String(plan.expected/100),key:spec[0].display},"confirmed");
      if((plan.rule==="triangle angle sum"||plan.rule==="cosine rule")&&
        q.diagram?.alt==="A right-angled triangle with labelled sides."){
        const shown=plan.rule==="triangle angle sum"?numbers(q.prompt):[];
        if((shown.length && ![...shown.slice(0,2),plan.expected].includes(90)) ||
          (plan.rule==="cosine rule"&&!/\b90°/.test(q.prompt))){
          flag(row,"contradictory-right-angle-diagram",{wrongDiagram:q.diagram.alt,prompt:q.prompt},"confirmed");
        }
      }
      if(plan.rule==="straight-line substitution"&&q.diagram?.alt==="A straight-line graph on coordinate axes."){
        const slope=plain(q.prompt).match(/y\s*=\s*([+-]?\d+)x/);
        if(slope&&Number(slope[1])<0 && q.diagram.svg.includes('x1="70" y1="138" x2="310" y2="42"')) flag(row,"graph-slopes-in-wrong-direction",{slope:+slope[1]},"confirmed");
      }
      if(plan.rule==="circle angle at centre"&&q.diagram?.alt==="A circle with its radius labelled.") flag(row,"diagram-omits-angles",{alt:q.diagram.alt});
      if(plan.rule==="arithmetic sequence"||plan.rule==="collect like terms"){
        const [a,b]=plan.expected, variable=plan.format.endsWith("n")?"n":"x";
        const first=a===0?"":a===1?variable:a===-1?"-"+variable:a+variable;
        const canonical=first?first+(b===0?"":b>0?"+"+b:b):String(b);
        if(spec.length===1&&!checkPart(canonical,spec[0])) flag(row,"checker-rejects-simplified-equivalent",{input:canonical,key:spec[0].display},"confirmed");
      }
      if(plan.rule==="systematic sample quotient"&&!Number.isInteger(plan.expected)) flag(row,"systematic-sample-fractional-step",{exact:plan.exact,key:plan.expected,reason:"A rounded non-integer is not an executable ‘every kth student’ instruction. Specify a fractional-index sampling procedure or use an integer interval question."});
      if(plan.format==="bearing"&&spec.length===1&&String(Number(plan.expected))!==plan.expected&&checkPart(String(Number(plan.expected)),spec[0])) flag(row,"checker-accepts-non-three-figure-bearing",{key:plan.expected,input:String(Number(plan.expected))},"confirmed");
      if(plan.rule==="standard form product"||plan.rule==="standard form quotient"){
        if(spec.length===1&&checkPart(String(plan.expected),spec[0])) flag(row,"checker-accepts-ordinary-number-in-standard-form",{key:spec[0].display,input:String(plan.expected)},"confirmed");
      }
      if(row.math==="answer independently recomputed"){
        const worked=workedFinal(q,plan);
        if(worked){
          row.workedFinal=worked;
          if(worked.agrees===false) flag(row,"worked-final-disagrees-with-recalculation",{worked:worked.display,expected:plan.expected});
        }
      }
    }
    const partBlocks=[...q.prompt.matchAll(/(?:^|\n)\s*\(([a-z])\)\s*([^\n]*(?:\n(?!\s*\([a-z]\))[^\n]*)*)/gi)];
    if(spec.length>0 && q.parts?.length && partBlocks.length>1){
      const covered=new Set(spec.filter(p=>!p.table).map(p=>String(p.label).trim().toLowerCase()));
      const missing=partBlocks.filter(m=>!covered.has(m[1].toLowerCase()) && !(q.table && /complete.*(?:table|bill|tree)/i.test(m[2])));
      if(missing.length) flag(row,"typed-score-omits-prompt-parts",{parts:missing.map(m=>m[1]),covered:[...covered],marks:q.marks},"confirmed");
    }
    const arithmeticFindings=proofMatches(q.solution);
    if(arithmeticFindings.length){
      const roundedInputs=q.prompt.startsWith("The cost of a first class stamp increased from");
      flag(row,roundedInputs?"worked-equality-uses-rounded-inputs":"worked-numeric-equality-review",arithmeticFindings,roundedInputs?"confirmed":"review");
    }
    const reviewed=editorial[q.id];
    if(reviewed){
      row.editorial=reviewed.result;
      if(row.math==="manual review needed") row.math="independent editorial check";
      for(const {code,details} of reviewed.findings||[]) flag(row,code,details,"confirmed");
    }
  }
}

for(const entries of duplicates.values()){
  if(entries.length<2) continue;
  const names=entries.map(({row})=>row.id);
  for(const {row,key} of entries) flag(row,"duplicate-visible-question",{ids:names,keys:entries.map(x=>x.key),thisKey:key},"confirmed");
}
const by=(list,key)=>Object.fromEntries([...new Set(list.map(key))].map(k=>[k,list.filter(x=>key(x)===k).length]));
const report={
  records:rows.length,
  uniqueTemplates:templates.size,
  byTier:Object.fromEntries(["foundation","higher"].map(tier=>{
    const rr=rows.filter(r=>r.tier===tier), ii=issues.filter(r=>r.tier===tier);
    return [tier,{records:rr.length,math:by(rr,r=>r.math),diagrams:rr.filter(r=>r.diagram).length,tables:rr.filter(r=>r.table).length,
      typed:rr.filter(r=>r.inputParts).length,issues:by(ii,x=>x.code)}];
  })),
  findings:issues
};
fs.writeFileSync("_audit/gcse-maths-ledger.jsonl",rows.map(r=>JSON.stringify(r)).join("\n")+"\n");
fs.writeFileSync("_audit/gcse-maths-findings.json",JSON.stringify(report,null,2)+"\n");
console.log(JSON.stringify({...report,findings:undefined},null,2));

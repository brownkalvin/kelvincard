import fs from "node:fs";
import vm from "node:vm";
import { createHash } from "node:crypto";

const html=fs.readFileSync("index.html","utf8");
const catalogue=html.slice(html.indexOf("const SUBJECTS ="),html.indexOf("const QUESTIONS_VERSION"));
const prior=/^gcse-maths-(?:foundation|higher)$|^(?:gcse-(?:combined-)?physics|alevel-physics)/;
const active=[...catalogue.matchAll(/id:"([^"]+)"/g)].map(m=>m[1]).filter(id=>!prior.test(id));
const archive=["gcse-biology-aqa","gcse-chemistry-aqa","gcse-combined-biology-aqa","gcse-combined-chemistry-aqa"];
const load=name=>JSON.parse(fs.readFileSync("_audit/"+name+".json","utf8"));
const readIfExists=(name,defaultValue)=>fs.existsSync("_audit/"+name+".json")?load(name):defaultValue;
const editorial=readIfExists("remaining-editorial",{});
const rendering=readIfExists("remaining-rendering",null);

// Reuse the restricted mathematical evaluator from the Physics audit. It
// parses numeric expressions and never evaluates the question text as code.
const physics=fs.readFileSync("_audit/physics.mjs","utf8");
const sandbox=vm.createContext({});
vm.runInContext(physics.slice(physics.indexOf('const sup='),physics.indexOf('function calculationPlans(')),sandbox);
const {plain,evaluate,printed,arithmeticChecks}=sandbox;
const sum=ns=>ns.reduce((a,b)=>a+b,0);
const near=(a,b)=>Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<=1e-9*Math.max(1e-30,Math.abs(a),Math.abs(b));
const text=x=>String(x??"").trim();
const oneSpace=x=>text(x).replace(/\s+/g," ");
const core=x=>oneSpace(x).replace(/\s+\(\d{1,2}\)$/,"");
const stripTags=x=>x.replace(/\[((?:[MABPCE]\d+\s*)+)\]/g,"");
const tags=x=>[...x.matchAll(/\[((?:[MABPCE]\d+\s*)+)\]/g)].flatMap(m=>m[1].match(/\d+/g)).map(Number);
const digit="[+-]?(?:\\d+(?:\\.\\d+)?|\\.\\d+)";
const scientific=digit+"(?:\\s*\\*\\s*10\\s*\\^\\s*(?:\\([+-]?\\d+\\)|[+-]?\\d+))?";
const unitVolume="(?:cm|dm|m)\\s*\\^?3";
const fallbackUnits={"cm3":.001,"dm3":1,"m3":1000,cm:.01,mm:.001,"µm":1e-6,nm:1e-9,m:1,metres:1,micrometres:1e-6};
const results=[], issues=[], signatures=new Map(), ids=new Map(), banks={};
const concepts={
  biology:[
    ["osmosis",/^(?:define|what is meant by|state what is meant by) osmosis\b/i,[/water/i,/membrane/i,/potential|dilute|concentra/i]],
    ["diffusion",/^(?:define|what is meant by|state what is meant by) diffusion\b/i,[/net|overall/i,/high|greater/i,/low|smaller/i,/gradient|concentration/i]],
    ["active transport",/^(?:define|what is meant by|state what is meant by) active transport\b/i,[/energy|ATP/i,/against|low.*high/i,/gradient|concentration/i]],
    ["food chain arrows",/^(?:explain|state) what the arrows .*food chain/i,[/transfer|flow/i,/energy|biomass/i]]
  ],
  chemistry:[
    ["isotopes",/^(?:define|what are|what is meant by|state what is meant by) isotopes/i,[/proton|atomic number/i,/neutron|mass number/i,/same/i,/different/i]],
    ["ionic bond",/^(?:define|what is meant by|state what is meant by) (?:an? )?ionic bond/i,[/electrostatic|attraction/i,/oppositely|positive.*negative/i,/ions/i]],
    ["oxidation electron transfer",/^(?:define|state what is meant by) oxidation.*electron/i,[/loss|lose/i,/electron/i]],
    ["dynamic equilibrium",/^(?:define|what is meant by|state what is meant by) dynamic equilibrium/i,[/forward/i,/backward|reverse/i,/same|equal/i,/rate/i]],
    ["catalyst definition",/^(?:define|what is meant by|state what is meant by) (?:a )?catalyst\b/i,[/rate|faster|speed/i,/not used|unchanged|not consumed|without being used up|chemically changed/i]],
    ["catalyst mechanism",/^explain how (?:a )?catalyst\b/i,[/lower.{0,12}activation energy/i]]
  ],
  computing:[
    ["binary search ordering",/why.*(?:binary search).*(?:sort|order)|why.*sorted.*binary search/i,[/sorted|sort|order/i,/half|discard|middle|compar/i]],
    ["lossless compression",/^(?:define|what is meant by|state what is meant by) lossless compression/i,[/original/i,/recover|reconstruc|restore|no data.*lost/i]],
    ["volatile memory",/^(?:define|what is meant by|state what is meant by) (?:the term )?volatile/i,[/lost|lose|retain/i,/power|switched off/i]]
  ]
};
function group(id){
  if(id.includes("maths"))return "maths";
  if(id.includes("biology"))return "biology";
  if(id.includes("chemistry"))return "chemistry";
  return "computing";
}
function matchNumbers(s,value){
  const expressions=[];
  for(const source of s.split(/\r?\n/)){
    const l=plain(stripTags(source)).trim();
    const pattern=new RegExp("(?<![\\w.])("+scientific+")(?!\\w|\\.\\d)","g");
    for(const m of l.matchAll(pattern)){
      const candidate=printed(m[1]);
      if(candidate)expressions.push({...candidate,line:source});
    }
  }
  return expressions.find(v=>near(v.value,value)||Math.abs(v.value-value)<=.50000001*v.precision+Math.abs(value)*.001)||null;
}
function amount(s, units){
  return [...s.matchAll(new RegExp("("+scientific+")\\s*("+units+")(?=$|[^A-Za-zµ\\d/^])","gi"))].map(m=>({value:evaluate(m[1]),unit:m[2].replace(/[\s^]/g,"").toLowerCase(),pos:m.index}));
}
function formulaMass(value,masses){
  const sub="₀₁₂₃₄₅₆₇₈₉";
  const s=value.replace(/[₀₁₂₃₄₅₆₇₈₉]/g,c=>sub.indexOf(c)).replace(/\s/g,"");
  const tokens=s.match(/[A-Z][a-z]?|\d+|[()]/g)||[];
  if(tokens.join("")!==s)return NaN;
  let i=0;
  const mult=()=>/^\d+$/.test(tokens[i]||"")?Number(tokens[i++]):1;
  function group(){
    let total=0;
    while(i<tokens.length&&tokens[i]!==")"){
      const t=tokens[i++];
      if(t==="("){
        const inside=group();
        if(tokens[i++]!==")")return NaN;
        total+=inside*mult();
      }else{
        if(!masses.has(t))return NaN;
        total+=masses.get(t)*mult();
      }
    }
    return total;
  }
  const result=group();
  return i===tokens.length?result:NaN;
}
function rules(q,subject){
  const s=plain(q.prompt), p=s.toLowerCase(), found=[];
  const add=(method,expected)=>{if(Number.isFinite(expected))found.push({method,expected});};
  const ask=(re)=>re.test(p);
  const find=(re)=>p.match(re);
  const nums=[...s.matchAll(new RegExp(scientific,"g"))].map(m=>evaluate(m[0]));
  if(subject==="maths"){
    const basic=q.prompt.match(/^\s*(?:calculate|find|work out|evaluate)\s+(?:the value of\s+)?\$([^$]+)\$\s*[.?!]?\s*(?:\(\d+\))?\s*$/i);
    if(basic)add("direct numeric expression",evaluate(basic[1]));
    return found;
  }
  if(subject==="computing"){
    const conv=q.prompt.match(/\bconvert\s+(?:the\s+)?(?:(binary|denary|decimal|hexadecimal|hex)\s+(?:number\s+)?)?([0-9A-F]+)\s+(?:from\s+(binary|denary|decimal|hexadecimal|hex)\s+)?(?:to|into)\s+(binary|denary|decimal|hexadecimal|hex)\b/i);
    const base=x=>({binary:2,denary:10,decimal:10,hexadecimal:16,hex:16})[x?.toLowerCase()];
    if(conv&&base(conv[1]||conv[3])){
      const source=base(conv[1]||conv[3]), target=base(conv[4]), raw=conv[2].toUpperCase();
      const allowed="0123456789ABCDEF".slice(0,source);
      if(!/two.s complement|floating.point|mantissa|fixed.point|signed binary/i.test(q.prompt)&&[...raw].every(ch=>allowed.includes(ch))){
        const expected=Number.parseInt(raw,source).toString(target).toUpperCase();
        found.push({method:"base conversion",expected,valueKind:"base representation"});
      }
    }
    if(ask(/bits per pixel|bit colour depth|bit color depth/)&&ask(/(?:calculate|work out|find).*(?:file size|number of bits|size in bits)/)&&!ask(/compress|byte|kb|mb/)){
      const size=find(/(\d+)\s*\*\s*(\d+)\s*pixels?/), depth=find(/(\d+)\s*[- ]?\s*bits?(?: per pixel| colour depth| color depth)/);
      if(size&&depth)add("uncompressed image bits",+size[1]*+size[2]*+depth[1]);
    }
    return found;
  }
  if(subject==="biology"){
    const lengths=amount(s,"micrometres?|mm|cm|nm|µm|m");
    if(lengths.length===2&&ask(/(?:calculate|work out|find).{0,28}magnification/)&&!ask(/area|diameter.* and .*diameter.* compare/)){
      const a=lengths[0], b=lengths[1], beforeA=p.slice(0,a.pos), beforeB=p.slice(a.pos,b.pos);
      const actual=/\b(?:actual(?:ly)?|real (?:width|length|size|diameter)|in real life)\b/;
      const image=/\b(?:image|photograph|drawing|diagram|picture)\b/;
      const x=a.value*fallbackUnits[a.unit], y=b.value*fallbackUnits[b.unit];
      if(actual.test(beforeA)&&image.test(beforeB)&&!actual.test(beforeB))add("linear magnification",y/x);
      if(image.test(beforeA)&&actual.test(beforeB)&&!image.test(beforeB))add("linear magnification",x/y);
    }
    const magnification=find(/(?:magnification (?:is|of)?\s*\*?|at\s*\*)\s*(\d+(?:\.\d+)?)/);
    if(magnification&&lengths.length===1&&!ask(/\bmean\b|(?:x|×|\*)\s*10\s*\^/)&&ask(/(?:real|actual) (?:length|width|size|diameter)/)&&ask(/(?:in|to) (?:µm|micrometres)/)){
      add("actual size in micrometres",lengths[0].value*fallbackUnits[lengths[0].unit]*1e6/+magnification[1]);
    }
    let m=find(/(\d+(?:\.\d+)?) bubbles(?: of oxygen)? in (\d+(?:\.\d+)?) minutes?/);
    if(m&&ask(/bubbles per minute|rate in bubbles/))add("mean bubble rate",+m[1]/+m[2]);
    m=find(/(\d+(?:\.\d+)?) beats? per minute/);
    if(m&&ask(/(?:number of beats|how many beats).*one hour/))add("beats in one hour",60*+m[1]);
    m=find(/(?:mass|potato|piece|cylinder|heart rate)[^\n.]{0,35}(?:from)\s*(\d+(?:\.\d+)?)\s*(?:g|beats\/min|beats per minute)?\s*to\s*(\d+(?:\.\d+)?)/);
    if(m&&ask(/percentage (?:increase|decrease|change)/)){
      let expected=100*(+m[2]-+m[1])/+m[1];
      if(ask(/percentage decrease/))expected=Math.abs(expected);
      add("percentage change from stated values",expected);
    }
    m=find(/(?:heart rate|cardiac cycle|consecutive r peaks)[^\n]{0,80}(\d+(?:\.\d+)?)\s*s(?:econds?)?\b/);
    if(ask(/consecutive r peaks|one cardiac cycle/) && ask(/calculate.*heart rate/)){
      const times=amount(s,"seconds?|s");
      if(times.length===1)add("heart rate from interval",60/times[0].value);
    }
    if(ask(/\bmitosis\b/) && ask(/how many chromosomes does each new cell have/)){
      const m=find(/(\d+)\s+chromosomes/);
      if(m)add("chromosome count after mitosis",+m[1]);
    }
    const genotype=q.prompt.match(/Two heterozygous parents have genotype ([A-Z])([a-z]).*?probability that a child will have genotype ([A-Za-z]{2})/i);
    if(genotype&&genotype[1].toLowerCase()===genotype[2]&&genotype[3]===genotype[2]+genotype[2])add("homozygous recessive from two heterozygous parents (%)",25);
    return found;
  }
  if(subject==="chemistry"){
    const masses=amount(s,"g"), volumes=amount(s,unitVolume);
    const count=volumes[0], volume=count?count.value*fallbackUnits[count.unit]:NaN;
    const mass=masses[0]?.value;
    if(masses.length===1&&volumes.length===1&&!ask(/\b(?:reacts?|excess|titrated?|mean|precipitate)\b/)&&ask(/(?:calculate|work out|find).{0,40}concentration/) && ask(/in g\s*\/\s*dm\^?3|in g\s+dm\^-3/)){
      add("mass concentration in g/dm³",mass/volume);
    }
    const mr=find(/\b(?:m_?r|molar mass)\s*(?:=|is|of|:)?\s*(\d+(?:\.\d+)?)/);
    if(masses.length===1&&mr&&ask(/(?:calculate|find|work out).{0,35}(?:amount in moles|number of moles|amount of .* in moles|moles of)/)){
      add("amount = mass / molar mass",mass/+mr[1]);
    }
    const m=find(/breaking bonds requires (\d+(?:\.\d+)?)\s*kj\/mol and making new bonds releases (\d+(?:\.\d+)?)/);
    if(m&&ask(/overall energy change/))add("bond energy difference in kJ/mol",+m[1]-+m[2]);
    const chromat=find(/(?:spot|substance|dye) moves (\d+(?:\.\d+)?)\s*cm.*solvent front moves (\d+(?:\.\d+)?)\s*cm/);
    if(chromat&&ask(/calculate.*r_?f/))add("chromatography Rf",+chromat[1]/+chromat[2]);
    const percentYield=find(/actual yield (?:is|was|=)\s*(\d+(?:\.\d+)?)\s*g.*theoretical yield (?:is|was|=)\s*(\d+(?:\.\d+)?)/s);
    if(percentYield&&ask(/percentage yield/))add("percentage yield",100*+percentYield[1]/+percentYield[2]);
    const formula=q.prompt.match(/relative formula mass[^.]*,\s*([A-Z][A-Za-z0-9₀-₉()]*)[.]\s*(?:Use|Given)\s*(?:A.r|A_r|Ar)?/);
    if(formula&&/relative formula mass/i.test(q.prompt)){
      const masses=new Map([...q.prompt.matchAll(/\b([A-Z][a-z]?)\s*=\s*(\d+(?:\.\d+)?)/g)].map(m=>[m[1],+m[2]]));
      add("molecular or formula mass from supplied atomic masses",formulaMass(formula[1],masses));
    }
    const dh=find(/δh\s*(?:=|is)\s*([+-]?\d+(?:\.\d+)?)\s*kj/);
    const ds=find(/δs\s*(?:=|is)\s*([+-]?\d+(?:\.\d+)?)\s*j/);
    if(dh&&ds){
      if(ask(/(?:calculate|find|determine) the temperature (?:above|below|where|at which)/)&&!ask(/same temperature/)){
        add("equilibrium temperature from ΔG = 0",1000*+dh[1]/+ds[1]);
      }
      const t=find(/calculate\s*δg\s*at\s*(\d+(?:\.\d+)?)\s*k/);
      if(t)add("Gibbs energy in kJ/mol",+dh[1]-+t[1]*+ds[1]/1000);
    }
  }
  return found;
}

function flag(row,code,details,status="review"){
  row.flags.push(code);
  issues.push({bank:row.bank,id:row.id,scope:row.scope,topic:row.topic,status,code,details});
}
function clear(row,codes){
  for(let i=issues.length-1;i>=0;i--){
    const x=issues[i];
    if(x.bank===row.bank&&x.id===row.id&&codes.includes(x.code))issues.splice(i,1);
  }
  row.flags=row.flags.filter(c=>!codes.includes(c));
}

const renderingById=new Map();
for(const error of rendering?.errors||[]){
  const refs=error.used||[{id:error.id,field:error.field}];
  for(const {id,field} of refs){
    if(!renderingById.has(id))renderingById.set(id,[]);
    renderingById.get(id).push({field,error:error.error,...(error.tex?{expression:error.tex}:{})});
  }
}

for(const bank of [...active,...archive]){
  const raw=fs.readFileSync("questions/"+bank+".json","utf8");
  const data=JSON.parse(raw), topics=data.topics||data, scope=active.includes(bank)?"active":"archive", subject=group(bank);
  banks[bank]={scope,subject,records:sum(topics.map(t=>t.questions.length)),topics:topics.length,
    emptyTopics:topics.filter(t=>!t.questions.length).map(t=>t.topic),
    sha256:createHash("sha256").update(raw).digest("hex")};
  const localIds=new Set(), topicNames=new Set();
  for(const t of topics){
    const duplicateTopic=topicNames.has(t.topic);
    topicNames.add(t.topic);
    for(const q of t.questions){
      const row={bank,scope,subject,id:q.id,topic:t.topic,category:t.category,subtopic:q.subtopic,marks:q.marks,
        checks:{structure:"checked",equations:0,verifiedEquations:0,calculations:0,calculationMatches:0,conceptCriteria:0},
        assets:{diagram:!!q.diagram,table:!!q.table},flags:[]};
      results.push(row);
      if(duplicateTopic)flag(row,"topic-overwrites-previous-topic",t.topic,"confirmed");
      if(localIds.has(q.id))flag(row,"duplicate-id-in-bank",q.id,"confirmed");
      localIds.add(q.id);
      if(scope==="active"){
        if(ids.has(q.id))flag(row,"duplicate-active-id",{otherBank:ids.get(q.id)},"confirmed");
        ids.set(q.id,bank);
      }
      if(!/^[A-Za-z0-9_.:-]+$/.test(q.id)||!Number.isInteger(q.marks)||q.marks<1)flag(row,"invalid-record-fields",{id:q.id,marks:q.marks},"confirmed");
      if(!Array.isArray(q.hints)||!q.hints.some(h=>text(h)))flag(row,"missing-hints",null,"confirmed");
      if(bank.startsWith("gcse-maths-")&&typeof q.calculator!=="boolean")flag(row,"missing-calculator-setting",null,"confirmed");
      const tier=bank.match(/-(foundation|higher)$/)?.[1];
      if(tier&&q.tier&&q.tier.toLowerCase()!==tier)flag(row,"tier-metadata-mismatch",{tier,stored:q.tier},"confirmed");
      for(const [field,value] of [["prompt",q.prompt],["solution",q.solution],...(q.hints||[]).map((v,i)=>["hint "+(i+1),v])]){
        if(typeof value!=="string"||!value.trim()){flag(row,"missing-or-empty-field",field,"confirmed");continue;}
        if((value.match(/(?<!\\)\$/g)||[]).length%2)flag(row,"unbalanced-maths-delimiters",field);
        const controls=[...new Set(value.match(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g)||[])];
        if(controls.length)flag(row,"invalid-text-control-character",{field,codePoints:controls.map(c=>"U+"+c.charCodeAt(0).toString(16).padStart(4,"0"))},"confirmed");
        if(/\\n(?![a-zA-Z])/.test(value)&&subject==="maths")flag(row,"literal-newline",{field,excerpt:value.slice(0,190)},"confirmed");
        if(/\b(?:TODO|FIXME|placeholder answer|let.s check (?:the|exact|clean)|let.s use clean|wait\s*[—:])\b/i.test(value)&&subject!=="computing")flag(row,"draft-language",{field,excerpt:value.slice(0,220)});
      }
      const marked=tags(q.solution);
      row.markSchemeTotal=sum(marked);
      let promptMarks=[...q.prompt.matchAll(/(?:^|[ \t])\((\d{1,2})\)[ \t]*$/gm)].map(m=>+m[1]);
      row.inlinePromptMarks=promptMarks;
      if(promptMarks.length&&sum(promptMarks)!==q.marks)flag(row,"printed-marks-vs-record",{printed:promptMarks,declared:q.marks});
      if(row.markSchemeTotal<q.marks)flag(row,"worked-mark-breakdown-short",{shown:row.markSchemeTotal,declared:q.marks});
      if(row.markSchemeTotal>q.marks){
        const optional=/\b(?:any\s+(?:one|two|three|four|five|\d+)|max(?:imum)?\s*(?:of\s*)?\d+|alternativ\w*|credit any|award up to|accept any|either|or equivalent)\b/i.test(q.solution);
        if(optional)row.optionalMarkPoints=true;
        else flag(row,"worked-mark-breakdown-exceeds-total",{shown:row.markSchemeTotal,declared:q.marks,excerpt:q.solution.slice(-260)});
      }
      if(q.diagram&&!q.diagram.image&&!/^<svg\b[^]*<\/svg>$/.test(q.diagram.svg||""))flag(row,"invalid-diagram-asset",q.diagram.alt||"","confirmed");
      if(q.diagram&&!q.diagram.alt)flag(row,"missing-diagram-description",null);
      if(!q.diagram&&!q.table&&/\b(?:the (?:diagram|figure|graph|table) (?:shown |given )?below|as shown in (?:the |this )?(?:diagram|figure|graph)|the (?:previous|preceding) question)\b/i.test(q.prompt)&&!/\n.*\|.*\|/.test(q.prompt)){
        flag(row,"possible-missing-reference-asset",q.prompt.slice(0,320));
      }
      if(!q.diagram&&!q.table&&/\b(?:choose from these options|which of the following)\b/i.test(q.prompt)&&!/\b(?:[A-D][.)]:?|\d[.)])\s+/.test(q.prompt)){
        flag(row,"possible-missing-options",q.prompt.slice(0,320));
      }
      for(const v of renderingById.get(q.id)||[])flag(row,"browser-asset-or-maths-error",v,
        row.flags.includes("invalid-text-control-character")?"confirmed":"review");
      if(scope==="active"&&subject==="biology"&&q.answer!==undefined)row.assets.answerMetadata={value:q.answer,usedForTypedPractice:false};
      if(/^(?:gcse-maths-extended|alevel-(?:further-)?maths)/.test(bank)&&/\b\$\s*(?:incorrect|wrong|oops)\b/i.test(q.solution))flag(row,"possible-unresolved-working",q.solution.slice(0,300));

      const numeric=subject==="computing"?[]:arithmeticChecks(q.solution).flatMap(check=>{
        if(check.agrees)return [check];
        const right=check.right.split(/\\(?:approx|implies|Rightarrow|therefore)|;/)[0].trim().replace(/\.$/,"");
        const exact=evaluate(right);
        if(Number.isFinite(exact))return [{...check,right,stated:exact,agrees:near(check.calculated,exact)}];
        if(/^\s*[+-]?\d*\.?\d+(?:\s*\*\s*10\^[-+]?\d+)?\s+(?:[a-zµ]{1,4}\b|%)/i.test(right))return [check];
        return [];
      });
      row.checks.equations=numeric.length;
      row.checks.verifiedEquations=numeric.filter(x=>x.agrees).length;
      const disagrees=numeric.filter(x=>!x.agrees);
      if(disagrees.length)flag(row,"worked-arithmetic-candidate",disagrees);
      row.recalculations=rules(q,subject).map(rule=>{
        const observed=rule.valueKind==="base representation"
          ?q.solution.toUpperCase().match(new RegExp("(?<![\\w])0*"+rule.expected+"(?![\\w])"))?.[0]
          :matchNumbers(q.solution,rule.expected);
        return {...rule,outcome:observed?"matches a worked value":"check result against worked solution",...(observed?{observed}: {})};
      });
      row.checks.calculations=row.recalculations.length;
      row.checks.calculationMatches=row.recalculations.filter(x=>x.observed).length;
      if(row.recalculations.some(x=>!x.observed))flag(row,"prompt-recalculation-candidate",row.recalculations.filter(x=>!x.observed));
      row.conceptChecks=(concepts[subject]||[]).filter(([,p])=>p.test(q.prompt)).map(([name,,criteria])=>{
        const missing=criteria.filter(re=>!re.test(q.solution)).map(re=>re.source);
        return {name,missing,covered:!missing.length};
      });
      row.checks.conceptCriteria=row.conceptChecks.filter(x=>x.covered).length;
      if(row.conceptChecks.some(x=>!x.covered))flag(row,"concept-rubric-candidate",row.conceptChecks.filter(x=>!x.covered));

      const signature=JSON.stringify([bank,core(q.prompt),q.table||null,q.diagram?.svg||q.diagram?.image||null]);
      if(!signatures.has(signature))signatures.set(signature,[]);
      signatures.get(signature).push({row,solution:oneSpace(stripTags(q.solution))});
      const manual=editorial[bank+"/"+q.id]||editorial[q.id];
      if(manual){
        row.editorial=manual.result;
        clear(row,manual.dismiss||[]);
        for(const f of manual.findings||[])flag(row,f.code,f.details,f.status||"confirmed");
      }
      row.evidence=row.editorial?"editorial check":row.checks.calculationMatches?"at least one prompt-derived value matched":
        row.checks.equations?"worked arithmetic checked":row.checks.conceptCriteria?"named concept rubric checked":"structural and targeted checks only";
    }
  }
}
for(const instances of signatures.values()){
  if(instances.length<2)continue;
  const recordIds=instances.map(x=>x.row.id), differingSolutionText=new Set(instances.map(x=>x.solution)).size>1;
  for(const {row} of instances)flag(row,"duplicate-visible-prompt",{ids:recordIds,differingSolutionText},"confirmed");
}
const by=(arr,key)=>Object.fromEntries([...new Set(arr.map(key))].map(k=>[k,arr.filter(x=>key(x)===k).length]));
function stats(scope){
  const rows=results.filter(x=>x.scope===scope), findings=issues.filter(x=>x.scope===scope);
  const countIds=arr=>new Set(arr.map(x=>x.bank+"/"+x.id)).size;
  return {records:rows.length,flaggedRecords:countIds(findings),confirmedRecords:countIds(findings.filter(x=>x.status==="confirmed")),
    evidence:by(rows,x=>x.evidence),calculatorOrArithmeticMatches:rows.filter(x=>x.checks.calculationMatches).length,
    arithmeticEqualities:sum(rows.map(x=>x.checks.equations)),matchedEqualities:sum(rows.map(x=>x.checks.verifiedEquations)),
    matchedConcepts:rows.filter(x=>x.checks.conceptCriteria).length,optionalMarkPoints:rows.filter(x=>x.optionalMarkPoints).length,
    findingTypes:by(findings,x=>x.code),confirmedFindingTypes:by(findings.filter(x=>x.status==="confirmed"),x=>x.code)
  };
}
const report={active:stats("active"),archive:stats("archive"),banks,rendering,findings:issues};
fs.writeFileSync("_audit/remaining-ledger.jsonl",results.map(x=>JSON.stringify(x)).join("\n")+"\n");
fs.writeFileSync("_audit/remaining-findings.json",JSON.stringify(report,null,2)+"\n");
console.log(JSON.stringify({...report,banks:undefined,findings:undefined,rendering:rendering?{records:rendering.records,texExpressions:rendering.texExpressions,errors:rendering.errors.length}:null},null,2));

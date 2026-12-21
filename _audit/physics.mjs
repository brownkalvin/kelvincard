import fs from "node:fs";
import { createHash } from "node:crypto";

const html=fs.readFileSync("index.html","utf8");
const block=html.slice(html.indexOf("const SUBJECTS ="),html.indexOf("const QUESTIONS_VERSION"));
const active=[...block.matchAll(/id:"((?:gcse-(?:combined-)?physics|alevel-physics)[^"]*)"/g)].map(m=>m[1]);
const archived=["gcse-physics-aqa","gcse-combined-physics-aqa"];
const notesPath="_audit/physics-editorial.json";
const notes=fs.existsSync(notesPath)?JSON.parse(fs.readFileSync(notesPath,"utf8")):{};
const sup="⁰¹²³⁴⁵⁶⁷⁸⁹";
const digit="[+-]?(?:\\d+(?:\\.\\d+)?|\\.\\d+)";
const number=digit+"(?:\\s*\\*\\s*10\\s*\\^\\s*(?:\\(\\s*[+-]?\\d+\\s*\\)|[+-]?\\d+)|e[+-]?\\d+)?";
const sum=xs=>xs.reduce((a,b)=>a+b,0);
const near=(a,b)=>Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<=1e-10*Math.max(Math.abs(a),Math.abs(b),1e-100);

function plain(value) {
  let s=String(value??"").normalize("NFC")
    .replace(/[⁻⁺⁰¹²³⁴⁵⁶⁷⁸⁹]+/g,v=>"^"+[...v].map(c=>c==="⁻"?"-":c==="⁺"?"+":sup.indexOf(c)).join(""))
    .replace(/[−–]/g,"-").replace(/[μµ]/g,"µ").replace(/\u00a0/g," ")
    .replace(/\$/g,"").replace(/\\(?:left|right)/g,"")
    .replace(/\\(?:text|mathrm|operatorname|mathbf)\{([^{}]*)\}/g,"$1")
    .replace(/\\(?:times|cdot)|[×·]|(?<=\d)\s+x\s+(?=\d)/g,"*").replace(/\\div|÷/g,"/")
    .replace(/\\pi/g,"π").replace(/\\mu/g,"µ").replace(/\\Omega/g,"Ω").replace(/\\%/g,"%")
    .replace(/\\ldots|\\dots|…/g,"").replace(/\\(?:quad|qquad|,|;|!| )/g," ")
    .replace(/\\circ/g,"°").replace(/\^\{([^{}]+)\}/g,"^($1)").replace(/\^°/g,"°")
    .replace(/(?<=\d)[ ,](?=\d{3}(?:\D|$))/g,"");
  for(let before; before!==s;){
    before=s;
    s=s.replace(/\\[td]?frac\{([^{}]+)\}\{([^{}]+)\}/g,"(($1)/($2))")
      .replace(/\\sqrt\{([^{}]+)\}/g,"sqrt($1)");
  }
  return s;
}
function evaluate(value) {
  const s=plain(value).trim()
    .replace(new RegExp("("+digit+")\\s*\\*\\s*10\\s*\\^\\s*(?:\\(\\s*([+-]?\\d+)\\s*\\)|([+-]?\\d+))","g"),(_,m,a,b)=>m+"e"+(a??b))
    .replace(/(?<=\d|\))\s+x\s+(?=[\d(])/g,"*").replace(/\\(sin|cos|tan|ln|exp)\b/g,"$1")
    .replace(/(sin|cos|tan)\s*([+-]?\d+(?:\.\d+)?)°/gi,(_,fn,d)=>fn.toLowerCase()+"("+d+"*π/180)")
    .replace(/(sin|cos|tan)\s*\(([+-]?\d+(?:\.\d+)?)°\)/gi,(_,fn,d)=>fn.toLowerCase()+"("+d+"*π/180)")
    .replace(/\/\s*(\d+\s*π(?:\^[-+]?\d+)?)(?![\d^])/g,"/($1)")
    .replace(/\b(ln|exp|sqrt)\s+(\d+(?:\.\d+)?(?:e[+-]?\d+)?)/g,"$1($2)")
    .replace(/\s/g,"").replace(/([\dπ)])(?=π|\(|sqrt|ln|exp)/g,"$1*").replace(/([π)])(?=\d)/g,"$1*");
  const items=s.match(/(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?|sqrt|sin|cos|tan|ln|exp|π|[-+*/^()]/g)||[];
  if(!items.length||items.join("")!==s)return NaN;
  const pr={"+":1,"-":1,"*":2,"/":2,"^":3}, fn={sqrt:Math.sqrt,sin:Math.sin,cos:Math.cos,tan:Math.tan,ln:Math.log,exp:Math.exp};
  let i=0;
  function atom(){
    const t=items[i++];
    if(t==="-"||t==="+")return (t==="-"?-1:1)*expr(3);
    if(t==="("){const x=expr(0);return items[i++]===")"?x:NaN;}
    if(Object.hasOwn(fn,t))return fn[t](atom());
    if(t==="π")return Math.PI;
    return t===undefined?NaN:Number(t);
  }
  function expr(min){
    let a=atom();
    while((pr[items[i]]??-1)>=min){
      const op=items[i++], b=expr(pr[op]+(op==="^"?0:1));
      if(op==="+")a+=b;
      else if(op==="-")a-=b;
      else if(op==="*")a*=b;
      else if(op==="/")a/=b;
      else a**=b;
    }
    return a;
  }
  const result=expr(0);
  return items.length===i&&Number.isFinite(result)?result:NaN;
}
const bare=new RegExp("^("+number+")(?![\\d.])");
function printed(s){
  const text=plain(s).trim(), m=text.match(bare);
  if(!m)return null;
  const value=evaluate(m[1]);
  if(!Number.isFinite(value))return null;
  const mantissa=m[1].match(/^[+-]?(\d*\.?\d+)/)?.[1]||"";
  const exponent=m[1].match(/(?:\^|e)\s*\(?([+-]?\d+)\)?$/i)?.[1];
  const places=mantissa.includes(".")?-(mantissa.split(".")[1].length):(mantissa.match(/(?<=\d)0+$/)?.[0].length||0);
  return {value,text:m[1],precision:10**((exponent===undefined?0:+exponent)+places),tail:text.slice(m[1].length).trim()};
}
const rounded=(v,q,relative=0)=>q&&(near(v,q.value)||Math.abs(v-q.value)<=.5000001*q.precision+relative*Math.abs(v));
const clean=line=>plain(line.replace(/\[((?:[MABPCE]\d+\s*)+)\]/g,"")).replace(/^\s*\((?:[a-z]|i{1,3}|iv|v|vi)\)\s*/i,"").trim();
const map={
  length:[["km",1000],["cm",.01],["mm",.001],["µm",1e-6],["nm",1e-9],["m",1]],
  area:[["cm\\^?2",1e-4],["mm\\^?2",1e-6],["m\\^?2",1]],
  volume:[["cm\\^?3",1e-6],["mm\\^?3",1e-9],["m\\^?3",1],["litres?",.001]],
  mass:[["kg",1],["mg",1e-6],["g",.001],["tonnes?",1000]],
  time:[["ns",1e-9],["µs",1e-6],["ms",.001],["minutes?|mins?",60],["hours?|hrs?|h",3600],["days?",86400],["seconds?|s",1]],
  speed:[["km\\s*(?:/\\s*h|h\\^-1)",1/3.6],["m\\s*(?:/\\s*s|s\\^-1|s-1|per second)",1]],
  acceleration:[["m\\s*(?:/\\s*s\\^?2|s\\^-2|s-2)",1]],
  field:[["N\\s*(?:/\\s*kg|kg\\^-1|kg-1)",1]],
  force:[["kN",1000],["mN",.001],["N",1]],
  energy:[["kWh",3.6e6],["MJ",1e6],["kJ",1000],["mJ",.001],["MeV",1.602176634e-13],["keV",1.602176634e-16],["eV",1.602176634e-19],["J",1]],
  power:[["MW",1e6],["kW",1000],["mW",.001],["W",1]],
  current:[["µA",1e-6],["mA",.001],["A",1]],
  voltage:[["kV",1000],["mV",.001],["V",1]],
  resistance:[["MΩ",1e6],["kΩ|kiloohms?",1000],["mΩ",.001],["Ω|ohms?",1]],
  frequency:[["GHz",1e9],["MHz",1e6],["kHz",1000],["Hz",1]],
  pressure:[["MPa",1e6],["kPa",1000],["Pa",1]],
  charge:[["nC",1e-9],["µC",1e-6],["mC",.001],["C",1]],
  temperature:[["°\\s*C",1],["K",1]],
  spring:[["N\\s*(?:/\\s*m|m\\^-1|m-1)",1]],
  heat:[["J\\s*(?:/\\s*kg\\s*(?:°\\s*C|K)|kg\\^-1\\s*(?:K\\^-1|°\\s*C\\^-1))",1]],
  latent:[["kJ\\s*(?:/\\s*kg|kg\\^-1)",1000],["J\\s*(?:/\\s*kg|kg\\^-1)",1]],
  density:[["g\\s*(?:/\\s*cm\\^?3|cm\\^-3)",1000],["kg\\s*(?:/\\s*m\\^?3|m\\^-3)",1]],
  magnetic:[["mT",.001],["T",1]],
  capacitance:[["pF",1e-12],["nF",1e-9],["µF",1e-6],["mF",.001],["F",1]],
  activity:[["kBq",1000],["Bq",1],["counts? per minute|counts?\\s*/\\s*min",1]],
  angle:[["°|degrees?",1]], percent:[["%",1]],
  momentum:[["kg\\s*m\\s*(?:/\\s*s|s\\^-1)|N\\s*s",1]], moment:[["N\\s*m",1]]
};
function quantities(s,key){
  const units=map[key];
  if(!units)return [];
  const r=new RegExp("("+number+")\\s*("+units.map(([u])=>"(?:"+u+")").join("|")+")(?=$|[^A-Za-zµΩ\\d/\\^])","g");
  return [...s.matchAll(r)].flatMap(m=>{
    const after=s.slice(m.index+m[0].length);
    const before=s.slice(Math.max(0,m.index-3),m.index);
    if(/±\s*$/.test(before))return [];
    if(key==="time"&&/^\s*\.?\s*f\./i.test(after))return [];
    if(key==="length"&&/^\s+s\s*\^-?[12]/.test(after))return [];
    if(key==="force"&&/^\s+(?:m\b|cm\b|s\b|kg\s*\^-1|C\s*\^-1)/.test(after))return [];
    if(key==="energy"&&/^\s+kg\s*\^-1/.test(after))return [];
    const factor=units.find(([u])=>new RegExp("^(?:"+u+")$").test(m[2]))?.[1], v=printed(m[1]);
    return v&&factor!==undefined?[{...v,value:v.value*factor,precision:v.precision*factor,unit:m[2],index:m.index}]:[];
  });
}
function solutionValues(solution,dim){
  return solution.split(/\r?\n/).flatMap(line=>{
    const s=clean(line);
    const tail=s.includes("=")?s.slice(s.lastIndexOf("=")+1).trim():s;
    if(dim)return quantities(tail,dim).map(x=>({...x,source:s}));
    const v=printed(tail);return v?[{...v,source:s}]:[];
  });
}
function arithmeticChecks(solution){
  const checks=[];
  let previous=null;
  for(const line of solution.split(/\r?\n/)){
    const s=clean(line), clauses=s.split(/\s*=\s*/);
    if(!s)continue;
    if(/\b(?:convert|uncertainty|percentage|ratio)\b/i.test(s)||/[±<>≤≥~≈]/.test(s)||clauses.length<2){
      previous=null;continue;
    }
    for(let i=1;i<clauses.length;i++){
      const left=clauses[i-1].trim()||(i===1?previous:"");
      const right=clauses[i].trim();
      if(!left||!/[*/^]|[+\-]\s*\d|\b(?:sin|cos|tan|ln|sqrt)\b/.test(left))continue;
      const calculated=evaluate(left);
      const whole=evaluate(right), stated=Number.isFinite(whole)?{value:whole,precision:0,tail:""}:printed(right);
      if(!Number.isFinite(calculated)||!stated||!/^(?:$|[A-Za-zµΩ°%£]|[.,;]\s*$)/.test(stated.tail)||/half.lives|log\b/.test(stated.tail))continue;
      const bareFinal=printed(right);
      const actual=bareFinal && !bareFinal.tail ? bareFinal : stated;
      const converted=Object.values(map).flat().flatMap(([u,k])=>new RegExp("^(?:"+u+")(?:$|\\s*[,;.]\\s*$)").test(actual.tail)?[{value:actual.value*k,precision:actual.precision*k}]:[]);
      if(actual.tail==="%")converted.push({value:actual.value/100,precision:actual.precision/100});
      checks.push({line,left,right,calculated,stated:actual.value,agrees:[actual,...converted].some(v=>rounded(calculated,v,.002))});
    }
    const last=clauses.at(-1).trim();
    previous=Number.isFinite(evaluate(last))?last:null;
  }
  return checks;
}

function calculationPlans(q){
  const s=plain(q.prompt), p=s.toLowerCase();
  const plans=[], cache={};
  const all=k=>cache[k]??(cache[k]=quantities(s,k).map(x=>x.value));
  const one=k=>all(k).length===1?all(k)[0]:NaN;
  const has=re=>re.test(p);
  const asked=re=>new RegExp("(?:calculate|work out|determine|find|what (?:is|was|would)|give|how (?:much|many))\\b[^.?!\\n]{0,35}"+re,"i").test(s);
  const add=(name,dimension,value,inputs,relative=.006)=>{
    if(Number.isFinite(value))plans.push({name,dimension,value,inputs,relative});
  };
  const force=one("force"), mass=one("mass"), distance=one("length"), time=one("time"),
    speed=one("speed"), voltage=one("voltage"), current=one("current"), R=one("resistance"),
    power=one("power"), energy=one("energy"), f=one("frequency"), acceleration=one("acceleration"),
    area=one("area"), volume=one("volume"), charge=one("charge"), C=one("capacitance"), B=one("magnetic");
  const g=Number(/\b(?:g|field strength)\s*(?:=|is|of)\s*(9\.8[01]?|10)\b/i.exec(s)?.[1]||one("field"));
  const vs=all("speed"), ts=all("time"), Es=all("energy"), Ps=all("power"), temp=all("temperature");
  if(asked("kinetic energy|energy in .*kinetic store")&&!has(/change in|increas|lost|initial.*final|maximum height|at an angle/))add("kinetic energy ½mv²","energy",mass*speed**2/2,[mass,speed]);
  if(asked("gravitational potential energy|\\bgpe\\b")&&has(/height|lift|rais|above|fall/))add("gravitational potential energy mgh","energy",mass*g*distance,[mass,g,distance]);
  if(asked("\\bweight\\b"))add("weight mg","force",mass*g,[mass,g]);
  if(asked("\\bmomentum\\b")&&!has(/change in momentum|momentum change|conservation|collid|component|bounces/))add("momentum mv","momentum",mass*speed,[mass,speed]);
  if(asked("\\bforce\\b")&&!has(/field|current|magnet|lever|momentum|elastic|spring|pressure|centripetal/))add("force ma","force",mass*acceleration,[mass,acceleration]);
  if(asked("\\b(?:acceleration|deceleration)\\b")){
    if(vs.length===2&&has(/from|initial|uniform/)&&!has(/graph|opposite direction/)){
      const delta=vs[1]-vs[0]; add("acceleration Δv/t","acceleration",has(/calculate (?:its |the )?deceleration/)?Math.abs(delta/time):delta/time,[...vs,time]);
    }else if(has(/from rest|starts at rest/))add("acceleration from rest","acceleration",speed/time,[speed,time]);
    if(!has(/drag|friction|resistance|weight|vertical|upward|downward|spring/))add("acceleration F/m","acceleration",force/mass,[force,mass]);
  }
  if(asked("\\b(?:work done|energy transferred|energy transfer|thermal energy)\\b")){
    if(!has(/efficien|temperature|latent|heat|electric|voltage|thermal|radiat|height|gpe|batter|charge|at \d+°|angle|field|electron/))add("work Fs","energy",force*distance,[force,distance]);
    if(!has(/efficien|per day for|each day|wasted|climbs|resistive force/))add("energy Pt","energy",power*time,[power,time]);
    if(!has(/capacitor/))add("energy QV","energy",voltage*charge,[voltage,charge]);
    if(!has(/efficien|resistance|wasted|per day for|each day|condens|latent heat/))add("energy VIt","energy",voltage*current*time,[voltage,current,time]);
  }
  if(asked("\\bpower\\b")&&!has(/efficien|capacitor|internal resistance|transmit|transformer|rms/)){
    if(!has(/half.life|decay|power per unit mass/))add("power E/t","power",energy/time,[energy,time]);
    if(!has(/power per unit mass/))add("power VI","power",voltage*current,[voltage,current]);
    if(!Number.isFinite(voltage))add("power I²R","power",current**2*R,[current,R]);
    if(!Number.isFinite(current))add("power V²/R","power",voltage**2/R,[voltage,R]);
  }
  if(asked("\\bcharge\\b")&&!has(/number of electrons|electrostat|capacitor/))add("charge It","charge",current*time,[current,time]);
  if(asked("\\bresistance\\b")&&!has(/internal|parallel|resistivity|wire of length|in series|resistance per|temperature rises/))add("resistance V/I","resistance",voltage/current,[voltage,current]);
  if(asked("\\bcurrent\\b")&&!has(/series|parallel|resistivity|internal resistance|charge carrier|capacitor|drift|transformer/)){
    if(Number.isFinite(voltage*R))add("current V/R","current",voltage/R,[voltage,R]);
    else if(Number.isFinite(charge*time))add("current Q/t","current",charge/time,[charge,time]);
    else add("current P/V","current",power/voltage,[power,voltage]);
  }
  if(asked("potential difference|\\bvoltage\\b")&&!has(/internal|capacitor|parallel|transformer|divider|threshold|emf|in series/)){
    add("potential difference IR","voltage",current*R,[current,R]);
    add("potential difference E/Q","voltage",energy/charge,[energy,charge]);
  }
  if(asked("\\bspeed\\b")&&has(/wavelength|wave has|frequency/)){
    const span=p.match(/(\d+) waves spanning/);
    add("wave speed fλ","speed",f*distance/(span?+span[1]:1),[f,distance]);
  }
  if(asked("\\bwavelength\\b")&&!has(/energy|photon|electron|diffraction|grating|double.slit|fringe|de broglie|momentum|redshift/))add("wavelength v/f","length",speed/f,[speed,f]);
  if(asked("\\bfrequency\\b")&&!has(/cut.off|threshold|photon|light of energy|work function|angular/)){
    if(has(/period|time for one oscillation/)&&!has(/oscilloscope|timebase|time.base/))add("frequency 1/T","frequency",1/time,[time]);
    else if(has(/wavelength|wave speed/))add("frequency v/λ","frequency",speed/distance,[speed,distance]);
  }
  if(asked("\\bperiod\\b")&&!has(/mass.spring|spring constant|orbital|pendulum|angular/))add("period 1/f","time",1/f,[f]);
  if(asked("\\bspeed\\b")&&!has(/wavelength|change in speed|after accelerating|terminal|from rest|echo|graph|refractiv|speed of light in|oscilloscope|spring|falls|maximum speed/)){
    if(has(/orbits at|orbit of radius|radius circle|circle of radius|orbits at radius|orbits at a radius|orbits .*centre|horizontal circle of radius/))add("circular orbit speed 2πr/T","speed",2*Math.PI*distance/time,[distance,time]);
    else add("average speed s/t","speed",distance/time,[distance,time]);
  }
  if(asked("\\bspeed\\b")&&has(/falls a further/))add("speed after falling √(u²+2gh)","speed",Math.sqrt(speed**2+2*g*distance),[speed,g,distance]);
  if(asked("\\bmaximum speed\\b")&&has(/spring|compress/))add("spring energy to kinetic energy","speed",distance*Math.sqrt(one("spring")/mass),[distance,one("spring"),mass]);
  if(asked("\\bdistance\\b")&&has(/constant speed|travels at|moves at/)&&!has(/echo|graph|accelerat|braking|height/))add("distance vt","length",speed*time,[speed,time]);
  if(asked("\\bdensity\\b")&&!has(/field|energy density|charge density|relative|gas mixture/))add("density m/V","density",mass/volume,[mass,volume]);
  if(asked("\\bpressure\\b")&&!has(/gas|temperature|depth|liquid|volume|atmospher|water pressure/))add("pressure F/A","pressure",force/area,[force,area]);
  if(asked("\\bpressure\\b")&&has(/depth|below the surface/)&&!has(/total pressure|including atmospheric/))add("liquid pressure ρgh","pressure",one("density")*g*distance,[one("density"),g,distance]);
  if(asked("\\bmoment\\b")&&!has(/momentum|resultant|two forces|opposing|equilibrium|balance|component/)){
    const angle=one("angle");
    add("moment Fd","moment",force*distance*(Number.isFinite(angle)?Math.sin(Math.PI*angle/180):1),[force,distance]);
  }
  if(asked("\\b(?:force|load)\\b")&&has(/spring constant|force constant/)&&!has(/energy|two springs|parallel|series/))add("Hooke's law F=kx","force",one("spring")*distance,[one("spring"),distance]);
  if(asked("\\b(?:extension|stretch)\\b")&&has(/spring constant|force constant/))add("extension F/k","length",force/one("spring"),[force,one("spring")]);
  if(asked("spring constant|force constant")&&has(/extension|stretch/)&&!has(/energy/))add("spring constant F/x","spring",force/distance,[force,distance]);
  if(asked("elastic potential energy|elastic energy|energy stored")&&has(/spring constant|force constant/))add("spring energy ½kx²","energy",one("spring")*distance**2/2,[one("spring"),distance]);
  if(asked("\\b(?:energy|heat)\\b")&&has(/specific heat capacity/)){
    const delta=temp.length===2?Math.abs(temp[1]-temp[0]):temp[0];
    add("heating energy mcΔT","energy",mass*one("heat")*delta,[mass,one("heat"),delta]);
  }
  if(asked("\\b(?:energy|heat)\\b")&&has(/specific latent heat/))add("latent heat mL","energy",mass*one("latent"),[mass,one("latent")]);
  if(asked("\\befficiency\\b")&&has(/useful|output|input/)){
    const a=Es.length===2?Es:Ps.length===2?Ps:[];
    if(a.length===2&&!has(/change|wasted|loss/))add("efficiency useful/total","percent",100*Math.min(...a)/Math.max(...a),a);
  }
  if(asked("\\benergy\\b")&&has(/capacitor|capacitance/))add("capacitor energy ½CV²","energy",C*voltage**2/2,[C,voltage]);
  if(asked("\\bcharge\\b")&&has(/capacitor|capacitance/)&&!has(/current at|slope|gradient|small|in the first|in the next|time interval|2.0 s/))add("capacitor charge CV","charge",C*voltage,[C,voltage]);
  if(asked("\\btime constant\\b")&&has(/capacitor|capacitance/))add("time constant RC","time",R*C,[R,C]);
  if(asked("\\bforce\\b")&&has(/flux density|magnetic field/)&&has(/right angles|perpendicular/))add("magnetic force BIL","force",B*current*distance,[B,current,distance]);
  if(asked("\\benergy\\b")&&has(/photon/)&&!has(/work function|minimum|kinetic energy|electron is emitted/)){
    if(Number.isFinite(f))add("photon energy hf","energy",6.62607015e-34*f,[f]);
    else if(has(/wavelength/))add("photon energy hc/λ","energy",6.62607015e-34*299792458/distance,[distance]);
  }
  if(asked("\\bwavelength\\b")&&has(/de broglie/)&&has(/mass|kg/))add("de Broglie wavelength h/mv","length",6.62607015e-34/(mass*speed),[mass,speed]);
  if(has(/half.life/)&&has(/after|remain/)&&ts.length===2&&!has(/background|falls from|decreases from|corrected|deduce the half/)){
    const a=all("activity"), nuclei=s.match(new RegExp("("+number+")\\s+(?:undecayed |radioactive )?nuclei","i"));
    if(a.length===1)add("activity after half-lives","activity",a[0]*2**(-ts[1]/ts[0]),[a[0],...ts]);
    else if(nuclei)add("nuclei after half-lives",null,evaluate(nuclei[1])*2**(-ts[1]/ts[0]),[evaluate(nuclei[1]),...ts]);
  }
  if(asked("refractive index|index of refraction")&&!has(/critical angle|uncertain|speed/)){
    const a=all("angle");
    if(a.length===2&&has(/air|enters|incident|refracts/))add("Snell's law",null,Math.sin(Math.PI*a[0]/180)/Math.sin(Math.PI*a[1]/180),a);
  }
  if(asked("critical angle")&&has(/refractive index/)){
    const d=s.match(/refractive index\s*(?:of|is|=)?\s*([\d.]+)/i);
    if(d)add("critical angle arcsin(1/n)","angle",180*Math.asin(1/+d[1])/Math.PI,[+d[1]]);
  }
  if(asked("percentage uncertainty")&&!has(/range|uncertain by|multiple|worst.fit|±[^.\n]*%|density|and thickness/)){
    const u=s.match(new RegExp("("+number+")\\s*±\\s*("+number+")"));
    if(u)add("measurement uncertainty","percent",100*evaluate(u[2])/evaluate(u[1]),u.slice(1).map(evaluate));
  }
  const resistors=quantities(s.split(/\b(?:calculate|work out|find)\b/i)[0],"resistance").map(x=>x.value);
  if(resistors.length>=2&&resistors.length<=4&&!has(/internal resistance|variable|switch|heats up|lamp/)){
    if(has(/resistors? (?:are )?(?:connected )?in parallel|resistors? .* connected in parallel|resistors? are placed in parallel/)){
      const total=1/sum(resistors.map(r=>1/r));
      if(asked("total resistance|combined resistance|equivalent resistance"))add("parallel resistors","resistance",total,resistors);
      if(asked("total current|current from the supply"))add("supply current in parallel","current",voltage/total,[voltage,...resistors]);
    }else if(has(/resistors? (?:are )?(?:connected )?in series|resistors? .* connected in series|resistor[^.]* in series with/)){
      const total=sum(resistors);
      if(asked("total resistance|combined resistance|equivalent resistance"))add("series resistors","resistance",total,resistors);
      if(asked("\\bcurrent\\b"))add("series circuit current","current",voltage/total,[voltage,...resistors]);
    }
  }
  const volumes=all("volume"), pressures=all("pressure");
  if(has(/constant temperature|temperature stays the same|temperature is unchanged/) && has(/gas|air|syringe/)){
    if(asked("new pressure|final pressure|pressure of the gas")&&volumes.length===2&&pressures.length===1)add("Boyle's law p₁V₁=p₂V₂","pressure",pressures[0]*volumes[0]/volumes[1],[pressures[0],...volumes]);
    if(asked("new volume|final volume|calculate its volume at")&&volumes.length===1&&pressures.length===2)add("Boyle's law volume","volume",volumes[0]*pressures[0]/pressures[1],[volumes[0],...pressures]);
  }
  if(asked("\\bdepth\\b")&&has(/ultrasound|echo|round trip|reflected pulse/))add("round-trip echo depth vt/2","length",speed*time/2,[speed,time]);
  if(asked("\\bwavelength\\b")&&has(/first harmonic|fundamental/)&&has(/string|wire/))add("first standing wave on a fixed string","length",2*distance,[distance]);
  if(asked("\\bwavelength\\b")&&has(/first harmonic|fundamental/)&&has(/closed at one end|one end closed/))add("first standing wave in a pipe closed at one end","length",4*distance,[distance]);
  if(has(/diffraction grating/)&&asked("wavelength|angle")){
    const per=s.match(/([\d.]+)\s*(?:lines|slits)\s*(?:per|\/)\s*(mm|m)\b/);
    const order=p.includes("first order")||p.includes("first-order")?1:p.includes("second order")||p.includes("second-order")?2:NaN;
    if(per&&Number.isFinite(order)){
      const slit=(per[2]==="mm"?.001:1)/+per[1];
      if(asked("wavelength"))add("grating wavelength d sin θ/n","length",slit*Math.sin(one("angle")*Math.PI/180)/order,[slit,one("angle"),order]);
      if(asked("\\bangle\\b"))add("grating angle arcsin(nλ/d)","angle",180*Math.asin(order*distance/slit)/Math.PI,[slit,distance,order]);
    }
  }
  if(has(/transformer/)){
    const pTurns=s.match(/primary(?: coil)? (?:has|with) ([\d ,]+) turns/i);
    const sTurns=s.match(/secondary(?: coil)? (?:has|with) ([\d ,]+) turns/i);
    if(pTurns&&sTurns&&asked("secondary (?:voltage|potential difference)"))add("ideal transformer turns ratio","voltage",voltage*evaluate(sTurns[1])/evaluate(pTurns[1]),[voltage,evaluate(pTurns[1]),evaluate(sTurns[1])]);
  }
  if(asked("maximum acceleration")&&has(/oscillat|simple harmonic/)&&has(/peak.to.peak|amplitude/)){
    const amplitude=has(/peak.to.peak/)?distance/2:distance;
    add("SHM maximum acceleration ω²A","acceleration",(2*Math.PI*f)**2*amplitude,[f,amplitude]);
  }
  if(has(/magnification/)&&asked("magnification")&&has(/image.{0,20}(?:height|tall|high)|image of .{0,10}(?:cm|mm)/)&&all("length").length===2&&!has(/distance|focal length/)){
    const lengths=all("length"), firstImage=p.indexOf("image")<p.indexOf("object");
    add("linear magnification image height/object height",null,firstImage?lengths[0]/lengths[1]:lengths[1]/lengths[0],lengths);
  }
  return plans;
}

const rows=[], findings=[], ids=new Map(), samePrompt=new Map(), crossBank=new Map(), bankMeta={};
function flag(row,code,details,status="review"){
  row.flags.push(code);
  findings.push({bank:row.bank,id:row.id,topic:row.topic,scope:row.scope,status,code,details});
}
function dismiss(row,codes){
  for(let i=findings.length-1;i>=0;i--){
    const f=findings[i];
    if(f.id===row.id&&f.bank===row.bank&&codes.includes(f.code))findings.splice(i,1);
  }
  row.flags=row.flags.filter(code=>!codes.includes(code));
}
const markTags=s=>[...s.matchAll(/\[((?:[MABPCE]\d+\s*)+)\]/g)].flatMap(m=>m[1].match(/\d+/g)).map(Number);
const syllabusRules=[
  ["physics-only moments and levers","4.5.4",/^(?:what is|define|state|explain|calculate|work out|describe).*\b(?:moment of a force|principle of moments|lever|gear system)\b|\b(?:from a pivot|about a pivot|about the pivot|clockwise moment|anticlockwise moment)\b/i],
  ["physics-only fluid pressure and upthrust","4.5.5",/\b(?:upthrust|atmospheric pressure.*altitude|floating and sinking|pressure due to (?:a )?(?:liquid|water)|pressure at (?:a )?depth|pressure difference.*depth|hydraulic)\b/i],
  ["physics-only static electricity","4.2.5",/\b(?:static electricity|electrostatic charging|charging by friction|charged by rubbing|electric field lines)\b/i],
  ["physics-only pressure and volume of gases","4.3.3.2",/\b(?:Boyle.s law|pressure.*volume.*constant temperature|volume.*pressure.*constant temperature)\b/i],
  ["physics-only fission and fusion","4.4.4",/\b(?:nuclear fission|nuclear fusion|control rods|fission chain reaction)\b/i],
  ["physics-only lenses and visible light filters","4.6.2.5–6",/\b(?:convex lens|concave lens|focal length|colour filter|specular reflection|diffuse reflection)\b/i],
  ["physics-only black body radiation","4.6.3",/\b(?:black.body radiation|perfect black body|blackbody)\b/i],
  ["physics-only detection and exploration","4.6.1.5",/\b(?:seismic waves|P-waves|S-waves|echo.sound(?:er|ing)?|ultrasound scan|ultrasound imaging)\b/i],
  ["physics-only generator effect or transformer construction","4.7.3",/\b(?:generator effect|electromagnetic induction|moving.coil microphone|turns ratio|number of turns on the (?:primary|secondary)|(?:primary|secondary) coil has \d+ turns|split.ring commutator)\b/i],
  ["physics-only loudspeakers","4.7.2.4",/\b(?:moving.coil loudspeaker|how (?:a )?loudspeaker works)\b/i],
  ["physics-only uses of radioactive emissions","4.4.3",/\b(?:radioactive tracer|radiotherapy|thickness monitoring with beta|sterilis\w+ .*gamma)\b/i]
];
const foundationRules=[
  ["momentum","AQA 8463 §4.5.7 / AQA 8464 §6.5.5",/\b(?:conservation of momentum|calculate (?:its|the|their) momentum|momentum (?:before|after|of the|is conserved)|total momentum|change in momentum|define momentum)\b/i],
  ["Fleming's left-hand rule and motor effect","AQA 8463 §4.7.2 / AQA 8464 §6.7.2",/\b(?:Fleming.s left.hand rule|motor effect|magnetic flux density)\b/i],
  ["separate Physics generator and transformers","AQA 8463 §4.7.3",/\b(?:generator effect|electromagnetic induction|turns ratio|number of turns on the (?:primary|secondary)|(?:primary|secondary) coil has \d+ turns)\b/i],
  ["separate Physics gas pressure and volume calculations","AQA 8463 §4.3.3.2",/\b(?:Boyle.s law|pressure.*volume.*constant temperature|volume.*pressure.*constant temperature)\b/i],
  ["separate Physics seismic and ultrasound detection","AQA 8463 §4.6.1.5",/\b(?:seismic waves|P-waves|S-waves|echo.sound(?:er|ing)?|ultrasound scan|ultrasound imaging)\b/i]
];
const wordingRules=[
  ["terminal-velocity-claim",/terminal (?:velocity|speed)/i,/\b(?:no forces act|gravity (?:stops|ceases)|weight (?:becomes|is) zero)\b/i],
  ["sound-in-vacuum-claim",/\b(?:sound|vacuum)\b/i,/\bsound (?:can|does) travel through (?:a |the )?vacuum\b/i],
  ["light-in-vacuum-claim",/\b(?:light|electromagnetic)\b/i,/\b(?:light|electromagnetic waves?) cannot travel through (?:a |the )?vacuum\b/i],
  ["phase-change-temperature-claim",/\b(?:melting|boiling|latent heat)\b/i,/\btemperature (?:keeps rising|continues to rise|increases continuously) (?:during|while)\b/i],
  ["charge-used-up-claim",/\b(?:current|circuits?)\b/i,/\b(?:current|charge|electrons) (?:is|are) used up\b/i],
  ["incorrect-energy-conservation-claim",/\benergy\b/i,/\benergy (?:is|can be) destroyed\b/i]
];
const conceptRubrics=[
  ["conservation of energy",/^(?:state|what is|explain) (?:the )?(?:principle|law) of conservation of energy\b/i,[/not (?:be )?(?:created|destroyed)|cannot be created|conserved/i,/transfer|transform|constant|unchanged|same|destroyed/i]],
  ["power definition",/^(?:define|what is meant by|state what is meant by) (?:the term )?power\b/i,[/energy|work done/i,/per (?:unit )?time|per second|rate/i]],
  ["internal energy",/^(?:define|what is meant by|state what is meant by) (?:the term )?internal energy\b/i,[/kinetic/i,/potential/i,/particles|molecules/i]],
  ["latent heat",/^(?:define|what is meant by|state what is meant by) (?:the term )?specific latent heat\b/i,[/state|melt|boil|fusion|vapori/i,/1\s*kg|one kilogram|unit mass|per kg/i,/same temperature|no (?:change|temperature)|constant temperature|without a change/i]],
  ["specific heat capacity",/^(?:define|what is meant by|state what is meant by) (?:the term )?specific heat capacity\b/i,[/energy|heat/i,/1\s*kg|one kilogram|unit mass|per kg/i,/(?:1|one)\s*(?:°|degree|K|kelvin)/i]],
  ["energy stores as bicycle stops",/explain the energy transfers when a moving bicycle slows to a stop/i,[/kinetic/i,/thermal|heat/i,/friction|brak/i]],
  ["series and parallel",/compare current and potential difference in a series circuit and a parallel circuit/i,[/series/i,/parallel/i,/current/i,/same|equal/i,/potential difference|voltage|p\.d\./i,/shared|split|divid/i]],
  ["current definition",/^(?:define|what is meant by|state what is meant by) (?:the term )?(?:electric(?:al)? )?current\b/i,[/charge/i,/rate|per (?:unit )?time|per second|flows each second/i]],
  ["potential difference definition",/^(?:define|what is meant by|state what is meant by) (?:the term )?potential difference\b/i,[/energy|work/i,/per (?:unit )?(?:charge|coulomb)|each coulomb/i]],
  ["emf definition",/^(?:define|what is meant by|state what is meant by) (?:the term )?(?:electromotive force|e\.m\.f\.)/i,[/energy|work/i,/per (?:unit )?(?:charge|coulomb)|each coulomb/i,/source|supply|cell|battery|provid/i]],
  ["half-life",/^(?:define|what is meant by|state what is meant by) (?:the term )?(?:radioactive )?half.life\b/i,[/time/i,/half/i,/nucle|activity|count rate/i]],
  ["random decay",/why radioactive decay is (?:described as )?random/i,[/predict|know|chance/i,/when|probab/i,/nucle/i]],
  ["positive ion formation",/explain how an atom becomes a positive ion/i,[/loses?|remove/i,/electron/i]],
  ["terminal velocity",/explain why (?:a|the) skydiver reaches terminal velocity/i,[/air resistance|drag/i,/weight|gravity/i,/equal|balance/i,/zero|constant/i]],
  ["Newton's third law",/^(?:state|give) Newton.s third law/i,[/equal|same magnitude/i,/opposite/i,/objects|bodies|each other/i]],
  ["Newton's first law",/^(?:state|give) Newton.s first law/i,[/rest|stationary/i,/constant velocity|constant speed/i,/resultant|net|unbalanced|external/i]],
  ["stopping distance",/explain why the stopping distance .* wet/i,[/friction|grip/i,/brak/i,/reduce|less|lower|longer|increase/i]],
  ["transverse wave definition",/^(?:define|what is meant by|state what is meant by) (?:the term )?(?:a )?transverse wave/i,[/oscill|vibrat/i,/perpendicular|at right angles/i,/travel|transfer|propagat/i]],
  ["longitudinal wave definition",/^(?:define|what is meant by|state what is meant by) (?:the term )?(?:a )?longitudinal wave/i,[/oscill|vibrat/i,/parallel|same direction/i,/travel|transfer|propagat/i]],
  ["frequency definition",/^(?:define|what is meant by|state what is meant by) (?:the term )?frequency\b/i,[/oscillat|cycle|waves|vibrat/i,/per second|per unit time|each second/i]],
  ["wavelength definition",/^(?:define|what is meant by|state what is meant by) (?:the term )?wavelength\b/i,[/distance|length/i,/same phase|crest|peak|trough|equivalent|cycle|consecutive/i]],
  ["critical angle definition",/^(?:define|what is meant by|state what is meant by) (?:the term )?(?:the )?critical angle\b/i,[/inciden/i,/90|right angle|along (?:the )?(?:boundary|interface)/i]],
  ["coherence definition",/^(?:define|what is meant by|state what is meant by|what does it mean for two) .*coheren/i,[/constant|fixed/i,/phase/i]],
  ["threshold frequency definition",/^(?:define|what is meant by|state what is meant by) (?:the term )?threshold frequency/i,[/minimum|lowest/i,/electron/i,/emit|eject|release/i]],
  ["work function definition",/^(?:define|what is meant by|state what is meant by) (?:the term )?work function/i,[/minimum|least/i,/energy/i,/electron/i,/surface|metal/i]],
  ["resistivity method",/describe how to investigate how the length of a wire affects its resistance/i,[/ammeter|current/i,/voltmeter|potential difference/i,/length/i,/temperature|heating/i]],
  ["Ohm's law",/^(?:define|state|what is) Ohm.s law/i,[/current/i,/potential difference|voltage/i,/proportional/i,/constant temperature|temperature .*constant/i]],
  ["elastic limit",/^(?:define|state what is meant by|what is meant by) (?:the term )?(?:the )?elastic limit/i,[/return|original|permanent/i,/load|force|deformation/i]],
  ["Young modulus",/^(?:define|state what is meant by|what is meant by) (?:the term )?(?:the )?Young.s modulus/i,[/stress/i,/strain/i]],
  ["capacitor definition",/^(?:define|what is meant by|state what is meant by) (?:the term )?capacitance\b/i,[/charge/i,/per|ratio|divide/i,/potential difference|voltage|volt/i]],
  ["SHM definition",/^(?:define|what is meant by|state what is meant by) (?:the term )?simple harmonic motion/i,[/acceleration/i,/proportional/i,/displacement/i,/opposite|towards|directed to/i]],
  ["gravitational field strength",/^(?:define|state what is meant by|what is meant by) (?:the term )?gravitational field strength/i,[/force/i,/per (?:unit )?mass|per kilogram|one kilogram/i]],
  ["electric field strength",/^(?:define|state what is meant by|what is meant by) (?:the term )?electric field strength/i,[/force/i,/per (?:unit )?(?:positive )?charge/i]],
  ["photoelectric intensity",/why the photocurrent increases with intensity.*threshold frequency/i,[/photons?/i,/electrons?/i,/energy|work function/i]],
  ["geostationary orbit",/why a geostationary satellite stays above the same point/i,[/24|sidereal|same period|time.*rotation/i,/direction|equator|aligned/i]]
];

for(const bank of [...active,...archived]){
  const raw=fs.readFileSync("questions/"+bank+".json","utf8"), data=JSON.parse(raw), topics=data.topics||data;
  const scope=active.includes(bank)?"active":"archive";
  bankMeta[bank]={scope,sha256:createHash("sha256").update(raw).digest("hex"),topics:topics.length,records:sum(topics.map(x=>x.questions.length))};
  const localIds=new Set();
  for(const t of topics)for(const q of t.questions){
    const row={bank,scope,id:q.id,topic:t.topic,category:t.category,subtopic:q.subtopic,marks:q.marks,diagram:!!q.diagram,table:!!q.table,
      checks:{structure:"checked",promptNumerals:/\d/.test(q.prompt),arithmeticEqualities:0,promptRecalculations:0},flags:[]};
    rows.push(row);
    if(localIds.has(q.id))flag(row,"duplicate-id-in-bank",q.id,"confirmed");
    localIds.add(q.id);
    if(scope==="active"){
      if(ids.has(q.id))flag(row,"duplicate-active-id",{other:ids.get(q.id)},"confirmed");
      ids.set(q.id,bank);
    }
    if(typeof q.id!=="string"||!/^[a-zA-Z0-9_.:-]+$/.test(q.id)||!Number.isInteger(q.marks)||q.marks<1)flag(row,"invalid-record-fields",{id:q.id,marks:q.marks},"confirmed");
    if(!Array.isArray(q.hints)||!q.hints.length)flag(row,"missing-hints",null,"confirmed");
    if(scope==="active"&&/\b(?:foundation|higher)$/.test(bank)&&q.tier?.toLowerCase()!==bank.split("-").at(-1))flag(row,"tier-metadata-mismatch",{stored:q.tier,bank},"confirmed");
    const fields=[["prompt",q.prompt],["solution",q.solution],...(q.hints||[]).map((s,i)=>["hint "+(i+1),s])];
    for(const [key,value] of fields){
      if(typeof value!=="string"||!value.trim()){flag(row,"missing-text",key,"confirmed");continue;}
      if((value.match(/(?<!\\)\$/g)||[]).length%2)flag(row,"unbalanced-maths-delimiters",key,"confirmed");
      if(/\\n(?![a-z])/.test(value))flag(row,"literal-line-break",key,"confirmed");
      if(/\b(?:TODO|FIXME|placeholder|let.s check|wait:)\b/i.test(value))flag(row,"draft-language",{field:key,text:value.slice(0,220)});
    }
    const printedMarks=[...q.prompt.matchAll(/(?:^|\s)\((\d{1,2})\)\s*$/gm)].map(m=>+m[1]), marks=markTags(q.solution);
    row.promptMarks=printedMarks;
    row.solutionMarkTotal=sum(marks);
    if(printedMarks.length&&sum(printedMarks)!==q.marks)flag(row,"printed-marks-vs-record",{printed:printedMarks,record:q.marks});
    if(!marks.length||sum(marks)!==q.marks)flag(row,"mark-scheme-vs-record",{tags:marks,record:q.marks});
    if(q.diagram&&!q.diagram.image&&!/^<svg\b[^]*<\/svg>$/.test(q.diagram.svg||""))flag(row,"invalid-diagram-asset",q.diagram.alt||"","confirmed");
    if(q.diagram&&!q.diagram.alt)flag(row,"missing-diagram-description",null);
    if(!q.diagram&&!q.table&&/\b(?:the diagram (?:shows|below)|as shown in the diagram|in the diagram below|in the figure below|the figure (?:shows|below)|the table below|the graph below|on the graph shown)\b/i.test(q.prompt))flag(row,"referenced-asset-may-be-missing",q.prompt);
    if(/\b(?:the (?:experiment|lorry|collision|ball|ion|drop|car|seat|capacitor) above|the mass above|the previous question|the preceding question|above in this question)\b/i.test(q.prompt))flag(row,"references-another-question",q.prompt);
    if(q.diagram?.alt==="Schematic diagram for Forces."&&/increas\w* speed from|decreas\w* speed from|accelerat\w* from/.test(q.prompt.toLowerCase())){
      flag(row,"misleading-force-diagram",{alt:q.diagram.alt,visibleLabels:"normal and weight only",problem:"The diagram omits the horizontal resultant force needed for the described acceleration."});
    }
    if(q.diagram?.alt?.startsWith("Spring hanging from a clamp stand")&&/spring.*\b(?:compressed|compression)\b/i.test(q.prompt)){
      flag(row,"compression-question-shows-hanging-load",{alt:q.diagram.alt,problem:"A mass hanging below a fixed spring stretches it. The prompt describes compression."},"confirmed");
    }
    if(/what do the gradient and area under a velocity.time graph represent/i.test(q.prompt)&&/area\s*=\s*distance/i.test(q.solution)){
      flag(row,"qualify-distance-from-velocity-graph","Signed area gives displacement. Distance is the sum of the magnitudes of areas when velocity changes sign. The shown graph has only non-negative velocity.");
    }
    if(bank.startsWith("gcse-combined-")){
      const topics=syllabusRules.filter(([, ,pattern])=>pattern.test(q.prompt)).map(([topic,section])=>({topic,section}));
      if(q.subtopic==="Static"&&!topics.length)topics.push({topic:"physics-only static electricity",section:"4.2.5"});
      if(q.subtopic==="Gas pressure"&&/constant temperature|doing work on a gas|pressure acts at right angles/.test(q.prompt)&&!topics.length)topics.push({topic:"physics-only pressure/volume or work on gases",section:"4.3.3.2–3"});
      if(topics.length)flag(row,"separate-physics-topic-in-combined-bank",topics,topics.every(x=>!x.topic.includes("transformer construction"))?"confirmed":"review");
    }
    if(bank.endsWith("-foundation")){
      const topics=foundationRules.filter(([, ,pattern])=>pattern.test(q.prompt)).map(([topic,section])=>({topic,section}));
      const bySubtopic={
        Momentum:["momentum","AQA 8463 §4.5.7 / AQA 8464 §6.5.5"],
        "Motor effect":["motor effect","AQA 8463 §4.7.2 / AQA 8464 §6.7.2"],
        "Generator effect":["generator effect","AQA 8463 §4.7.3"],
        "Seismic waves":["seismic detection","AQA 8463 §4.6.1.5"],
        Ultrasound:["ultrasound detection","AQA 8463 §4.6.1.5"]
      };
      if(!topics.length&&bySubtopic[q.subtopic]){
        const [topic,section]=bySubtopic[q.subtopic];
        topics.push({topic,section});
      }
      if(!topics.length&&/area under .*velocity.time/i.test(q.prompt))topics.push({topic:"area under a velocity–time graph",section:"AQA 8463 §4.5.6.1.5 / AQA 8464 §6.5.4.1.5"});
      if(topics.length)flag(row,"higher-tier-topic-in-foundation-bank",topics,"confirmed");
    }
    for(const [code,pr,sol] of wordingRules)if(pr.test(q.prompt)&&sol.test(q.solution))flag(row,code,q.solution);
    row.conceptChecks=conceptRubrics.filter(([,question])=>question.test(q.prompt)).map(([name,,criteria])=>{
      const missing=criteria.filter(re=>!re.test(q.solution)).map(re=>re.source);
      return {name,covered:!missing.length,missing};
    });
    if(row.conceptChecks.some(x=>!x.covered))flag(row,"concept-rubric-candidate",row.conceptChecks.filter(x=>!x.covered));
    const txt=q.prompt.trim().replace(/\s+/g," ");
    const signature=JSON.stringify([bank,txt,q.diagram?.svg||q.diagram?.image||null,q.table||null]);
    if(!samePrompt.has(signature))samePrompt.set(signature,[]);
    samePrompt.get(signature).push({row,solution:q.solution.trim()});
    if(scope==="active"){
      if(!crossBank.has(txt))crossBank.set(txt,[]);
      crossBank.get(txt).push(row);
    }
    const numbers=arithmeticChecks(q.solution);
    row.checks.arithmeticEqualities=numbers.length;
    row.checks.arithmeticEqualitiesAgree=numbers.filter(x=>x.agrees).length;
    const disagree=numbers.filter(x=>!x.agrees);
    if(disagree.length)flag(row,"worked-arithmetic-candidate",disagree);
    row.recalculations=calculationPlans(q).map(plan=>{
      const candidates=solutionValues(q.solution,plan.dimension);
      const matched=candidates.find(x=>rounded(plan.value,x,plan.relative));
      const evidence=matched||candidates.at(-1);
      const outcome=matched?"matches displayed value":evidence?"disagrees with a displayed value":"no comparable displayed value";
      return {...plan,outcome,...(evidence?{displayed:{value:evidence.value,unit:evidence.unit,source:evidence.source}}:{})};
    });
    row.checks.promptRecalculations=row.recalculations.length;
    if(row.recalculations.some(x=>x.outcome==="disagrees with a displayed value"))flag(row,"prompt-recalculation-candidate",row.recalculations.filter(x=>x.outcome==="disagrees with a displayed value"));
    const editorial=notes[bank+"/"+q.id]||notes[q.id];
    if(editorial){
      row.editorial=editorial.result;
      if(editorial.dismiss)dismiss(row,editorial.dismiss);
      if(editorial.findings?.some(item=>item.code==="missing-standalone-inputs"))dismiss(row,["references-another-question"]);
      for(const item of editorial.findings||[])flag(row,item.code,item.details,item.status||"confirmed");
    }
    row.subjectEvidence=row.editorial?"editorial check":row.recalculations.some(x=>x.outcome==="matches displayed value")?"at least one prompt-derived result matched":
      row.recalculations.length?"prompt-derived result needs review":numbers.length?"worked arithmetic checked":
        row.conceptChecks.some(x=>x.covered)?"named concept rubric checked":"structural and targeted checks only";
  }
}
for(const group of samePrompt.values()){
  if(group.length<2)continue;
  const ids=group.map(x=>x.row.id);
  const differs=new Set(group.map(x=>x.solution)).size>1;
  for(const {row} of group)flag(row,"duplicate-visible-question-in-bank",{ids,differentSolutionText:differs},"confirmed");
}
const sharedAcrossBanks=[...crossBank.values()].filter(group=>new Set(group.map(row=>row.bank)).size>1);
const reviewPackets=Object.fromEntries([...active,...archived].map(bank=>{
  const bankRows=rows.filter(x=>x.bank===bank);
  const bankFindings=findings.filter(x=>x.bank===bank);
  const by=(list,key)=>Object.fromEntries([...new Set(list.map(key))].map(k=>[k,list.filter(x=>key(x)===k).length]));
  return [bank,{...bankMeta[bank],evidence:by(bankRows,r=>r.subjectEvidence),flags:by(bankFindings,r=>r.code),
    equations:sum(bankRows.map(x=>x.checks.arithmeticEqualities)),
    promptMatches:bankRows.filter(x=>x.recalculations.some(r=>r.outcome==="matches displayed value")).length,
    diagrams:bankRows.filter(x=>x.diagram).length,
    confirmedRecords:new Set(bankFindings.filter(x=>x.status==="confirmed").map(r=>r.id)).size}];
}));
const renderPath="_audit/physics-rendering.json";
const rendering=fs.existsSync(renderPath)?JSON.parse(fs.readFileSync(renderPath,"utf8")):null;
const report={
  counts:{active:rows.filter(r=>r.scope==="active").length,archived:rows.filter(r=>r.scope==="archive").length},banks:reviewPackets,
  sharedAcrossBanks:{promptGroups:sharedAcrossBanks.length,records:sum(sharedAcrossBanks.map(x=>x.length))},rendering,
  findings
};
fs.writeFileSync("_audit/physics-ledger.jsonl",rows.map(x=>JSON.stringify(x)).join("\n")+"\n");
fs.writeFileSync("_audit/physics-findings.json",JSON.stringify(report,null,2)+"\n");
console.log(JSON.stringify({...report,findings:undefined,banks:Object.fromEntries(Object.entries(reviewPackets)
  .map(([k,{records,evidence,flags,equations,promptMatches}])=>[k,{records,evidence,flags,equations,promptMatches}]))},null,2));

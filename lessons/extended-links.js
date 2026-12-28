// The IGCSE Extended course gives some topics other names. These Foundation lessons teach the start of those topics too.
{
  const X = "gcse-maths-extended", also = {
    "Ratio and proportion":["gf-ratio", "gf-combined-ratios", "gf-proportion"], "Rates and compound measures":["gf-compound", "gf-units"], "Money and everyday calculations":["gf-money"], "Expressions and simplifying":["gf-simplify"],
    "Perimeter and area":["gf-area"], "Constructions and symmetry":["gf-loci"], "Right-angled trigonometry":["gf-trig", "gf-exact-trig"], "Tree diagrams and combined events":["gf-tree-diagrams"], "Charts and diagrams":["gf-charts", "gf-charts-more"] };
  for(const topic in also) for(const id of also[topic]){ const l = LESSONS.find(l=>l.id===id); if(!l) continue;
    l.subjects = "gcse-maths-"; if(!l.topics.includes(topic)) l.topics = [...l.topics, topic]; if(!l.practise.some(p=>p[0]===X && p[1]===topic)) l.practise = [...l.practise, [X, topic, "Extended"]]; }
}

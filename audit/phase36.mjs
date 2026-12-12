import fs from 'node:fs';
const p32=JSON.parse(fs.readFileSync('evidence/phase32-engine-results.json','utf8'));
const p33=JSON.parse(fs.readFileSync('evidence/phase33-convergence.json','utf8'));
const p35=JSON.parse(fs.readFileSync('evidence/phase35-rarity.json','utf8'));
if(p32.status!=='PASS'||p35.status!=='PASS')throw Error('Prior evidence must pass');
const rows=[...p33.monthlyHits].sort((a,b)=>a.start.localeCompare(b.start));
const edge=r=>r.edges.find(e=>e.c==='D')?.edge;
const groups=[[3],[1],[2]].map(([n])=>rows.filter(r=>edge(r)===n));
const triples=[];for(const a of groups[0])for(const b of groups[1]){if(b.i<=a.i)continue;for(const c of groups[2]){if(c.i<=b.i)continue;triples.push([a,b,c]);}}
const key=t=>t.map(x=>x.start).join('|');
const original=new Set(p35.allLifeSequences.map(x=>x.dates.join('|')));
const criteria={
 membership_2_7_10:{description:'Original Phase XXXII membership rule: every stage index belongs to {2,7,10}',test:t=>t.every(x=>[2,7,10].includes(x.lifeIndex))},
 exact_order_10_2_7:{description:'Stricter stage-specific ordering Property(10)→Health(2)→Life(7)',test:t=>t.map(x=>x.lifeIndex).join(',')==='10,2,7'},
 distinct_three_2_7_10:{description:'All three original indices represented once, any chronological ordering',test:t=>new Set(t.map(x=>x.lifeIndex)).size===3&&t.every(x=>[2,7,10].includes(x.lifeIndex))},
 any_two_membership:{description:'At least two of three stages in {2,7,10}',test:t=>t.filter(x=>[2,7,10].includes(x.lifeIndex)).length>=2},
 life_index_7_present:{description:'At least one monthly Life index 7',test:t=>t.some(x=>x.lifeIndex===7)},
 exact_life_7_each:{description:'All three stages have monthly Life index 7',test:t=>t.every(x=>x.lifeIndex===7)}
};
const sensitivity=Object.fromEntries(Object.entries(criteria).map(([name,c])=>{const matched=triples.filter(c.test);return [name,{description:c.description,count:matched.length,denominator:triples.length,proportion:matched.length/triples.length,originalCandidatesMatched:matched.filter(t=>original.has(key(t))).length,dates:matched.length<=15?matched.map(t=>t.map(x=>x.start)):undefined}]}));
const eligibleStageNodes=groups.map((g,i)=>({stage:i+1,edge:[3,1,2][i],total:g.length,qualifying:g.filter(r=>[2,7,10].includes(r.lifeIndex)).map(r=>({date:r.start,index:r.lifeIndex,stem:r.stem,leap:r.leap}))}));
const qualifyingTriples=triples.filter(criteria.membership_2_7_10.test);
const commonNodes={};for(const t of qualifyingTriples)for(const r of t)commonNodes[r.start]=(commonNodes[r.start]||0)+1;
const pairOverlap=qualifyingTriples.map((a,i)=>qualifyingTriples.slice(i+1).map((b,j)=>({a:i+1,b:i+j+2,sharedDates:a.filter(x=>b.some(y=>x.start===y.start)).map(x=>x.start)}))).flat();
const expected=new Set(qualifyingTriples.map(key));
const checks={fullPopulation:triples.length===p35.eligibleTriples,originalFourReproduced:expected.size===original.size&&[...original].every(x=>expected.has(x)),originalRate:qualifyingTriples.length===p35.allLifeTriples,strictSubset:sensitivity.exact_order_10_2_7.count<=qualifyingTriples.length};
const report={phase:'XXXVI',status:Object.values(checks).every(Boolean)?'PASS':'FAIL',sources:['evidence/phase32-engine-results.json','evidence/phase33-convergence.json','evidence/phase35-rarity.json'],method:'Re-enumerate all chronological D3→D1→D2 triples and compare explicitly different Life-index definitions; no inferential p-values.',eligibleTriples:triples.length,eligibleStageNodes,qualifyingTriples:qualifyingTriples.map(t=>({dates:t.map(x=>x.start),indices:t.map(x=>x.lifeIndex)})),sharedMilestones:Object.entries(commonNodes).map(([date,occurrences])=>({date,occurrences})).sort((a,b)=>b.occurrences-a.occurrences),pairOverlap,criteria:sensitivity,checks,interpretation:'Original four sequences reuse six distinct milestone dates; structural rarity depends strongly on the chosen Life-centered definition. Index recurrence follows calendar and stem-dependent mapping; this audit does not establish metaphysical causation.'};
fs.mkdirSync('results',{recursive:true});fs.writeFileSync('results/phase36-structure.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report,null,2));if(report.status!=='PASS')process.exitCode=1;

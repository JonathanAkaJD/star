import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync('evidence/phase33-convergence.json','utf8'));
const rows=d.monthlyHits;
const has=(r,c)=>r.edges.some(e=>e.c===c);
const signature=r=>r.edges.map(e=>e.c+e.edge).join('+')||'none';
const stems={};for(const r of rows){const s=stems[r.stem]??={count:0,signatures:{}};s.count++;const sig=signature(r);s.signatures[sig]=(s.signatures[sig]||0)+1;}
const dRows=rows.filter(r=>has(r,'D'));const withOthers=dRows.filter(r=>r.edges.some(e=>e.c!=='D'));
const milestones=[...new Set(d.windows.flatMap(w=>w.dates))].map(date=>{const r=rows.find(x=>x.start===date);if(!r)throw Error('missing '+date);return {date,stem:r.stem,signature:signature(r),lifeIndex:r.lifeIndex}});
const distribution={};for(const r of rows){const n=r.edges.filter(e=>e.c!=='D').length;distribution[n]=(distribution[n]||0)+1;}
const checks={source64:rows.length===64,allDCoactivate:dRows.length===withOthers.length,stemDeterminism:Object.values(stems).every(x=>Object.keys(x.signatures).length===1),allMilestonesCoactivate:milestones.every(m=>{const r=rows.find(x=>x.start===m.date);return has(r,'D')&&r.edges.some(e=>e.c!=='D')})};
const report={phase:'XXXIV',source:'evidence/phase33-convergence.json',scope:'64 iztro monthly period records (including split leap periods), 2027-2031',method:'Full-population descriptive baseline; no independent null model, therefore no p-value or statistical significance claim.',total:rows.length,circuitDMonths:dRows.length,circuitDWithOtherCircuit:withOthers.length,conditionalCoactivationRate:withOthers.length/dRows.length,otherCircuitActivationCountDistribution:distribution,byStem:stems,milestones,checks,status:Object.values(checks).every(Boolean)?'PASS':'FAIL',interpretation:'D coactivation is invariant within the observed dataset and is determined by stem-based mutation mapping. It is not an exceptional distinguishing feature of the three traversals. Test Life-centered positions and sequence against an explicitly specified null model separately.'};
fs.mkdirSync('results',{recursive:true});fs.writeFileSync('results/phase34-baseline.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report,null,2));if(report.status!=='PASS')process.exitCode=1;

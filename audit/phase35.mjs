import fs from 'node:fs';
const phase32=JSON.parse(fs.readFileSync('evidence/phase32-engine-results.json','utf8'));
const phase33=JSON.parse(fs.readFileSync('evidence/phase33-convergence.json','utf8'));
const rows=[...phase33.monthlyHits].sort((a,b)=>a.start.localeCompare(b.start));
if(phase32.status!=='PASS'||rows.length!==64||phase33.monthCount!==64)throw Error('Source integrity failed');
const target=new Set([2,7,10]); // Explicitly reproduce Phase XXXII Life-centered membership test.
const edge=r=>r.edges.find(e=>e.c==='D')?.edge??null;
const stages=[3,1,2]; // D chronology: 左辅科 → 天机科 → 太阴科
const groups=stages.map(e=>rows.filter(r=>edge(r)===e));
const triples=[];
for(const a of groups[0])for(const b of groups[1]){if(b.i<=a.i)continue;for(const c of groups[2]){if(c.i<=b.i)continue;
 const life=[a,b,c].map(x=>target.has(x.lifeIndex));
 triples.push({dates:[a.start,b.start,c.start],indices:[a.lifeIndex,b.lifeIndex,c.lifeIndex],lifeCount:life.filter(Boolean).length,allLife:life.every(Boolean),periodSpan:c.i-a.i+1,leapRecords:[a,b,c].filter(x=>x.leap).length});
}}
const observed=phase32.candidates.map(c=>({candidate:c.candidate,dates:c.steps.map(s=>s.date)}));
const exactMatches=observed.map(c=>({...c,found:triples.some(t=>t.dates.every((d,i)=>d===c.dates[i])),allLife:triples.find(t=>t.dates.every((d,i)=>d===c.dates[i]))?.allLife??false}));
const countLife=k=>triples.filter(t=>t.lifeCount===k).length;
const stageCounts=groups.map(g=>({edge:edge(g[0]),count:g.length,life:g.filter(r=>target.has(r.lifeIndex)).length}));
const uniqueDateRows=rows.filter(r=>!r.leap);const uniqueGroups=stages.map(e=>uniqueDateRows.filter(r=>edge(r)===e));
const dedupTriples=triples.filter(t=>t.dates.every(d=>uniqueDateRows.some(r=>r.start===d)));
const allLife=triples.filter(t=>t.allLife);
const perYear=Object.fromEntries([2027,2028,2029,2030,2031].map(y=>[y,rows.filter(r=>r.year===y).length]));
const checks={sourcePass:phase32.status==='PASS',allObservedEligible:exactMatches.every(x=>x.found),allObservedLife:exactMatches.every(x=>x.allLife),ordered:triples.every(t=>t.dates[0]<t.dates[1]&&t.dates[1]<t.dates[2]),noDuplicates:new Set(triples.map(t=>t.dates.join('|'))).size===triples.length};
const report={phase:'XXXV',status:Object.values(checks).every(Boolean)?'PASS':'FAIL',sources:['evidence/phase32-engine-results.json','evidence/phase33-convergence.json'],method:{population:'All strictly chronological monthly record triples matching D edges 3→1→2, within 2027–2031',lifeCenteredCriterion:'Phase XXXII criterion: each selected monthly lifeIndex is in [2,7,10]; this is membership, not a unique per-stage palace match',nullModel:'Uniform draw from enumerated eligible triples, descriptive finite-population proportion only. Overlapping triples are dependent, so no independent-trials probability or inferential p-value.',leapHandling:'Primary includes all 64 engine records, including split leap periods; sensitivity excludes leap records, rather than merging or silently double counting them.'},periods:rows.length,periodCounts:perYear,stageCounts,eligibleTriples:triples.length,lifeCounts:Object.fromEntries([0,1,2,3].map(k=>[k,countLife(k)])),allLifeTriples:allLife.length,allLifeFraction:triples.length?allLife.length/triples.length:null,observed:exactMatches,allLifeSequences:allLife.map(t=>({dates:t.dates,indices:t.indices,periodSpan:t.periodSpan,leapRecords:t.leapRecords})),sensitivity:{excludeLeap:{eligibleTriples:dedupTriples.length,allLifeTriples:dedupTriples.filter(t=>t.allLife).length,allLifeFraction:dedupTriples.length?dedupTriples.filter(t=>t.allLife).length/dedupTriples.length:null}},checks,interpretation:'Finite-population structural rarity under an explicit ordered-triple reference class. This is not a claim of predictive significance or external causality.'};
fs.mkdirSync('results',{recursive:true});fs.writeFileSync('results/phase35-rarity.json',JSON.stringify(report,null,2));console.log(JSON.stringify({...report,allLifeSequences:report.allLifeSequences.slice(0,30)},null,2));if(report.status!=='PASS')process.exitCode=1;

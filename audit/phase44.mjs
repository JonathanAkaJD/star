import fs from 'node:fs';
const prev=JSON.parse(fs.readFileSync('evidence/phase43-periodicity.json','utf8'));
const base=JSON.parse(fs.readFileSync('evidence/phase41-canonical.json','utf8'));
if(prev.status!=='PASS'||base.status!=='PASS')throw Error('Verified baseline required');
const stems=['壬','丁','癸'],target=[10,2,7],maxDays=36*365.2425/12;
function analyze(s){
 const rows=s.stemSequence.observed.map((r,i)=>({...r,ordinal:i}));
 const groups=stems.map(stem=>rows.filter(r=>r.stem===stem));
 const distributions=groups.map((g,i)=>({stem:stems[i],total:g.length,indices:Object.entries(Object.groupBy(g,r=>r.index)).map(([index,a])=>({index:Number(index),count:a.length})).sort((a,b)=>a.index-b.index),targetIndex:target[i],targetCount:g.filter(r=>r.index===target[i]).length}));
 const offsets=[...Array(12)].map((_,shift)=>({shift,stageCounts:groups.map((g,i)=>g.filter(r=>(r.index+shift)%12===target[i]).length)}));
 const tripleCounts=Array.from({length:12},(_,shift)=>({shift,eligible:0,compactEligible:0,exact:0,compactExact:0}));
 const stagePatterns={};
 for(const a of groups[0])for(const b of groups[1]){if(b.ordinal<=a.ordinal)continue;for(const c of groups[2]){if(c.ordinal<=b.ordinal)continue;const days=Math.round((Date.parse(c.date)-Date.parse(a.date))/86400000),compact=days<=maxDays;const key=[a.index,b.index,c.index].join(',');const x=stagePatterns[key]??={indices:[a.index,b.index,c.index],all:0,compact:0};x.all++;if(compact)x.compact++;for(let shift=0;shift<12;shift++){const z=tripleCounts[shift];z.eligible++;if(compact)z.compactEligible++;if((a.index+shift)%12===target[0]&&(b.index+shift)%12===target[1]&&(c.index+shift)%12===target[2]){z.exact++;if(compact)z.compactExact++;}}}}
 const patterns=Object.values(stagePatterns).sort((a,b)=>b.compact-a.compact||b.all-a.all);
 const exactPattern=patterns.find(x=>x.indices.join(',')===target.join(','))??{all:0,compact:0};
 const observed=tripleCounts[0];
 const matchingOffsets=tripleCounts.filter(x=>x.compactExact>0);
 const deterministicStemIndex=distributions.every(x=>x.indices.length===1);
 const transitionPairs=groups.map((g,i)=>({stem:stems[i],targetIndex:target[i],observedIndices:g.map(x=>x.index)}));
 return {hour:s.hour,months:rows.length,stemIndexDistributions:distributions,deterministicStemIndex,distinctPalacePatterns:patterns.length,mostCommonPatterns:patterns.slice(0,12),targetPattern:exactPattern,rotationCounterfactuals:tripleCounts,offsetsWithCompactMatches:matchingOffsets.map(x=>x.shift),targetStageFrequencies:offsets,interpretation:deterministicStemIndex?'Within this observed chart, each stem fixes a single monthly palace index.':'Within this observed chart, each stem admits multiple monthly palace indices; stem sequence alone does not fix the target.'};
}
const primary=analyze(prev.primary),comparison=analyze(prev.comparison);
const checks={canonical:base.canonicalPolicy.engine.hourIndex===10&&base.comparison.engineHourIndex===11,originalPrimary:primary.targetPattern.all===prev.primary.exactTriples&&primary.targetPattern.compact===prev.primary.compact.exact,originalComparison:comparison.targetPattern.all===prev.comparison.exactTriples&&comparison.targetPattern.compact===prev.comparison.compact.exact,rotationInvariantPopulation:[primary,comparison].every(s=>s.rotationCounterfactuals.every(x=>x.eligible===s.rotationCounterfactuals[0].eligible&&x.compactEligible===s.rotationCounterfactuals[0].compactEligible)),targetConsistency:[primary,comparison].every(s=>s.stemIndexDistributions.every(x=>x.targetCount<=x.total)),patternAccounting:[primary,comparison].every(s=>s.mostCommonPatterns.every(x=>x.compact<=x.all))};
const report={phase:'XLIV',status:Object.values(checks).every(Boolean)?'PASS':'FAIL',sources:['evidence/phase41-canonical.json','evidence/phase43-periodicity.json'],method:{population:'Full monthly rows from 2017–2051 as archived in Phase XLIII',stageCondition:'Heavenly stems 壬→丁→癸; monthly palace target 10→2→7',counterfactual:'Apply each uniform mod-12 offset to monthly palace indices, holding stem sequence and dates fixed',scope:'Empirical engine-output constraint and rotational sensitivity, not a proof of iztro source-level implementation',caution:'A uniform index offset is a mathematical counterfactual, not necessarily a valid alternative natal chart. Apparent scarcity does not imply predictive significance.'},primary,comparison,checks};
fs.mkdirSync('results',{recursive:true});fs.writeFileSync('results/phase44-palace-rotation.json',JSON.stringify(report,null,2));console.log(JSON.stringify({status:report.status,checks,primary:{deterministic:primary.deterministicStemIndex,patterns:primary.distinctPalacePatterns,target:primary.targetPattern,offsets:primary.offsetsWithCompactMatches},comparison:{deterministic:comparison.deterministicStemIndex,patterns:comparison.distinctPalacePatterns,target:comparison.targetPattern,offsets:comparison.offsetsWithCompactMatches}},null,2));if(report.status!=='PASS')process.exitCode=1;

// Reproducibility rerun requested after restoration of all 52 original artifacts.

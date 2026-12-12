import fs from 'node:fs';
const source=JSON.parse(fs.readFileSync('evidence/phase32-engine-results.json','utf8'));
if(source.status!=='PASS'||!source.control_pass||!source.calendarValid||source.candidates.some(c=>!c.pass))throw Error('Phase XXXII canonical evidence not passing');
const circuits={
 A:[['Wealth','Career','破军','lu'],['Career','Children','巨门','lu'],['Children','Wealth','廉贞','lu']],
 B:[['Career','Parents','太阳','quan'],['Parents','Health','太阴','quan'],['Health','Career','紫微','quan']],
 C:[['Siblings','Property','天机','quan'],['Property','Life','武曲','quan'],['Life','Siblings','天同','quan']],
 D:[['Life','Property','天机','ke'],['Property','Health','太阴','ke'],['Health','Life','左辅','ke']]
};
const norm=x=>String(x).normalize('NFKC').replaceAll('輔','辅').replaceAll('機','机').replaceAll('陰','阴').replaceAll('貞','贞').replaceAll('門','门').replaceAll('軍','军').replaceAll('貪','贪').replaceAll('陽','阳');
const offset={lu:0,quan:1,ke:2,ji:3};
const months=[...source.months].sort((a,b)=>a.start.localeCompare(b.start));
const hits=months.map((m,i)=>({i,start:m.start,end:m.end,year:m.year,month:m.month,leap:m.isLeapMonth,part:m.part,lifeIndex:m.index,stem:m.stem,edges:Object.entries(circuits).flatMap(([c,edges])=>edges.flatMap(([from,to,star,type],j)=>norm(m.mutagen[offset[type]])===norm(star)?[{c,edge:j+1,from,to,star,type}]:[]))}));
const byDate=new Map(hits.map(h=>[h.start,h]));
const windows=source.candidates.map(c=>{const dates=c.steps.map(s=>s.date);const selected=dates.map(d=>byDate.get(d));if(selected.some(x=>!x))throw Error('Missing candidate date '+dates);const first=selected[0].i,last=selected.at(-1).i;const period=hits.slice(first,last+1);const counts=Object.fromEntries(Object.keys(circuits).map(key=>[key,period.flatMap(x=>x.edges).filter(e=>e.c===key).length]));const unique=Object.fromEntries(Object.keys(circuits).map(key=>[key,[...new Set(period.flatMap(x=>x.edges).filter(e=>e.c===key).map(e=>e.edge))].sort()]));const sameMonth=selected.map(h=>({date:h.start,lifeIndex:h.lifeIndex,stem:h.stem,edges:h.edges,otherCircuits:[...new Set(h.edges.filter(e=>e.c!=='D').map(e=>e.c))]}));return {candidate:c.candidate,dates,spanPeriods:period.length,counts,uniqueEdges:unique,distinctCircuits:Object.keys(counts).filter(k=>counts[k]>0).length,distinctNatalPalaces:[...new Set(period.flatMap(h=>h.edges.flatMap(e=>[e.from,e.to])))].sort(),candidateMonths:sameMonth,monthsWithCrossCircuitHits:period.filter(h=>h.edges.some(e=>e.c==='D')&&h.edges.some(e=>e.c!=='D')).map(h=>h.start)}});
const report={phase:'XXXIII',source:'evidence/phase32-engine-results.json',engine:source.engine,method:'Exact star/type matches for defined circuit edges in monthly iztro transformations; counts across each candidate interval are descriptive, not probabilistic significance.',circuits,monthCount:months.length,windows,monthlyHits:hits};
fs.mkdirSync('results',{recursive:true});fs.writeFileSync('results/phase33-convergence.json',JSON.stringify(report,null,2));
console.log(JSON.stringify({phase:report.phase,windows:windows.map(({candidate,spanPeriods,counts,uniqueEdges,distinctCircuits,distinctNatalPalaces,candidateMonths,monthsWithCrossCircuitHits})=>({candidate,spanPeriods,counts,uniqueEdges,distinctCircuits,distinctNatalPalaces,candidateMonths,monthsWithCrossCircuitHits}))},null,2));

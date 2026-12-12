import {astro} from 'iztro';
import {lunar2solar} from 'lunar-lite';
import fs from 'node:fs';
const previous=JSON.parse(fs.readFileSync('evidence/phase36-structure.json','utf8'));
const p32=JSON.parse(fs.readFileSync('evidence/phase32-engine-results.json','utf8'));
if(previous.status!=='PASS'||p32.status!=='PASS')throw Error('Upstream evidence not PASS');
const norm=x=>String(x??'').normalize('NFKC').replaceAll('輔','辅').replaceAll('機','机').replaceAll('陰','阴');
const iso=x=>{const a=String(x).split('-').map(Number);return [a[0],String(a[1]).padStart(2,'0'),String(a[2]).padStart(2,'0')].join('-')};
const stages=['左辅','天机','太阴'];
const targets=[10,2,7];
function build(hour,from,to){
 const chart=astro.byLunar('1991-6-5',hour,'male',false,true,'zh-CN');
 const records=[];
 for(let year=from;year<=to;year++)for(const m of chart.monthlyList(year,true)){
  records.push({year,month:m.month,leap:m.isLeapMonth,part:m.part,start:iso(lunar2solar(year+'-'+m.month+'-'+m.dayRange[0],m.isLeapMonth).toString()),index:m.index,ke:norm(m.mutagen?.[2]),stem:m.heavenlyStem});
 }
 records.sort((a,b)=>a.start.localeCompare(b.start));
 return records;
}
function analyze(rows,from,to){
 const groups=stages.map(s=>rows.filter(r=>r.ke===s));
 let eligible=0,exact=0,membership=0;const exactSequences=[];const yearEnds={};
 for(const a of groups[0])for(const b of groups[1]){if(b.start<=a.start)continue;for(const c of groups[2]){if(c.start<=b.start)continue;
  eligible++;
  if([a,b,c].every(r=>[2,7,10].includes(r.index)))membership++;
  if(a.index===10&&b.index===2&&c.index===7){exact++;exactSequences.push({dates:[a.start,b.start,c.start],indices:[a.index,b.index,c.index],leapRecords:[a,b,c].filter(r=>r.leap).length});}
 }}
 return {years:[from,to],periods:rows.length,stageCounts:groups.map((g,i)=>({star:stages[i],records:g.length})),eligible,exact,membership,exactRate:eligible?exact/eligible:null,exactSequences};
}
const years=[[2027,2031],[2022,2036],[2017,2041]];
const hours=[10,11];
const scenarios=[];
for(const hour of hours){const all=build(hour,2017,2041);for(const [from,to] of years){
 const rows=all.filter(r=>r.year>=from&&r.year<=to);
 const primary=analyze(rows,from,to);
 const noLeap=analyze(rows.filter(r=>!r.leap),from,to);
 scenarios.push({hour,primary,noLeap});
}}
const base=scenarios.find(s=>s.hour===10&&s.primary.years[0]===2027);
const expected=previous.criteria.exact_order_10_2_7.count;
const original=['2027-02-06','2028-04-25','2029-09-08'].join('|');
const engineRows=build(10,2027,2031);
const consistency=p32.months.every(m=>engineRows.some(r=>r.start===m.start&&r.index===m.index&&norm(m.mutagen[2])===r.ke));
const checks={baselineCount:base.primary.exact===expected,baselineEligible:base.primary.eligible===previous.eligibleTriples,baselineDates:base.primary.exactSequences.some(x=>x.dates.join('|')===original),engineRecordMatch:consistency,allNonnegative:scenarios.every(s=>s.primary.exact>=0&&s.primary.eligible>=s.primary.exact)};
const report={phase:'XXXVII',status:Object.values(checks).every(Boolean)?'PASS':'FAIL',engine:'iztro@2.6.5',sources:['evidence/phase32-engine-results.json','evidence/phase36-structure.json'],method:{birth:'Lunar 1991-6-5 male; alternative iztro hour values 10 (xu) and 11 (hai)',windows:'2027–2031, 2022–2036, 2017–2041; each sequence fully contained in window',eligibility:'Strict chronological Ke stars 左辅→天机→太阴',strictCriterion:'Stage-specific monthly Life indices 10→2→7',leap:'Primary includes engine split leap records; noLeap excludes them for sensitivity',interpretation:'Counts and fractions are descriptive conditional on chosen birth-chart inputs and year windows, not predictive p-values.'},scenarios,checks};
fs.mkdirSync('results',{recursive:true});fs.writeFileSync('results/phase37-robustness.json',JSON.stringify(report,null,2));console.log(JSON.stringify({status:report.status,checks,scenarios:scenarios.map(s=>({hour:s.hour,years:s.primary.years,periods:s.primary.periods,eligible:s.primary.eligible,exact:s.primary.exact,rate:s.primary.exactRate,noLeapExact:s.noLeap.exact,exactSequences:s.primary.exactSequences}))},null,2));if(report.status!=='PASS')process.exitCode=1;

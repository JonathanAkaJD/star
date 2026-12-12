import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {astro} from 'iztro';
const names={32:'phase32-engine-results',33:'phase33-convergence',34:'phase34-baseline',35:'phase35-rarity',36:'phase36-structure',37:'phase37-robustness',38:'phase38-duration',39:'phase39-time-conventions',40:'phase40-convention'};
const evidence=Object.fromEntries(Object.entries(names).map(([n,name])=>{const path='evidence/'+name+'.json';const bytes=fs.readFileSync(path);return [n,{path,sha256:createHash('sha256').update(bytes).digest('hex'),data:JSON.parse(bytes)}];}));
const get=n=>evidence[n].data;
const p32=get(32),p33=get(33),p34=get(34),p35=get(35),p36=get(36),p37=get(37),p38=get(38),p39=get(39),p40=get(40);
const chart=astro.byLunar('1991-6-5',10,'male',false,true,'zh-CN');
const alt=astro.byLunar('1991-6-5',11,'male',false,true,'zh-CN');
const windows=[2027,2031];
const find=(phase,hour,from,to)=>phase.scenarios.find(s=>s.hour===hour&&(phase===p37?s.primary.years[0]===from&&s.primary.years[1]===to:true));
const xu37=find(p37,10,2027,2031).primary;
const hai37=find(p37,11,2027,2031).primary;
const xu38=find(p38,10),hai38=find(p38,11);
const exactDates=['2027-02-06','2028-04-25','2029-09-08'];
const checks={
 phase32:p32.status==='PASS'&&p32.overall_pass===true,
 phase33:!!p33.monthlyHits&&p33.monthCount===64,
 phase34:p34.status==='PASS',
 phase35:p35.status==='PASS',
 phase36:p36.status==='PASS',
 phase37:p37.status==='PASS',
 phase38:p38.status==='PASS',
 phase39:p39.status==='PASS',
 phase40:p40.status==='PASS',
 birthDate:p40.birth.date==='1991-07-16'&&p40.independentLunar.lunarLite==='1991-6-5',
 birthClock:p40.birth.clock==='21:43'&&p40.birth.zone==='America/New_York',
 convention:p40.method.primaryPolicy==='local_apparent_solar'&&p40.calculations.conventions.find(x=>x.id==='local_apparent_solar')?.index===10,
 alternative:p40.calculations.conventions.find(x=>x.id==='recorded_civil')?.index===11,
 originalPopulation:xu37.eligible===107&&xu37.exact===1&&hai37.eligible===107&&hai37.exact===0,
 originalDates:xu37.exactSequences.some(s=>s.dates.join('|')===exactDates.join('|')),
 duration:xu38.all.original?.days===945&&xu38.all.original?.exact===true&&hai38.all.original?.exact===false,
 engineChart:p40.chartChecks.find(c=>c.index===10)?.solarLunarSame===true&&p40.chartChecks.find(c=>c.index===11)?.solarLunarSame===true,
 stageCount:p36.criteria.exact_order_10_2_7.count===1&&p35.eligibleTriples===107
};
const sources=Object.fromEntries(Object.entries(evidence).map(([n,{path,sha256}])=>['XXX'+n,{path,sha256}]));
const report={schemaVersion:'1.0.0',phase:'XLI',status:Object.values(checks).every(Boolean)?'PASS':'FAIL',canonicalPolicy:{status:'PROJECT_PRIMARY_NOT_UNIVERSAL',birth:{date:'1991-07-16',time:'21:43',zone:'America/New_York',location:'Fayetteville, NC, USA',coordinates:p40.birth.longitude},calendar:{gregorian:'1991-07-16',lunar:'1991-6-5',verifiedWith:['lunar-lite','Intl Chinese calendar','reverse conversion']},conversion:{utc:p40.calculations.utc,standardTime:'20:43',meanSolar:'20:27',apparentSolar:'20:22',equationOfTimeMinutes:p40.calculations.equationOfTimeMinutes,longitudeCorrectionMinutes:p40.calculations.longitudeCorrectionMinutes},engine:{name:'iztro',version:'2.6.5',call:"astro.byLunar('1991-6-5',10,'male',false,true,'zh-CN')",hourIndex:10,branch:'戌',lifePalaceIndex:7},scope:'Apparent solar time chosen by documented project policy; engine does not independently select this convention.'},comparison:{policy:'recorded_civil',clock:'21:43 EDT',engineHourIndex:11,branch:'亥',lifePalaceIndex:6,engineCall:"astro.byLunar('1991-6-5',11,'male',false,true,'zh-CN')"},findings:{originalFiveYear:{eligible:xu37.eligible,primaryExact:xu37.exact,comparisonExact:hai37.exact,dates:exactDates,durationDays:945},longRange:{primaryExact:find(p37,10,2017,2041).primary.exact,comparisonExact:find(p37,11,2017,2041).primary.exact,eligible:find(p37,10,2017,2041).primary.eligible},duration36Months:{primary:xu38.all.bands.find(x=>x.maxMonths===36),comparison:hai38.all.bands.find(x=>x.maxMonths===36)},coactivation:{DMonths:p34.circuitDMonths,coactivated:p34.circuitDWithOtherCircuit,rate:p34.conditionalCoactivationRate},membership:{count:p36.criteria.membership_2_7_10.count,exactOrder:p36.criteria.exact_order_10_2_7.count}},sources,checks,limitations:['These are conditional combinatorial findings, not validated predictions or statistical p-values.','Historical phase outputs remain immutable and refer to their stated assumptions.','Approximate city-center longitude and NOAA equation-of-time approximation used.','Project primary time convention does not settle school-level normative disagreement.','Overlapping triples and nested duration bands are not independent samples.'],changeControl:'Change primary birth-time convention only through a new versioned evidence report, retaining prior scenario outputs.'};
fs.mkdirSync('results',{recursive:true});fs.writeFileSync('results/phase41-canonical.json',JSON.stringify(report,null,2));console.log(JSON.stringify({status:report.status,checks,primary:report.canonicalPolicy.engine,comparison:report.comparison,findings:{originalFiveYear:report.findings.originalFiveYear,longRange:report.findings.longRange}},null,2));if(report.status!=='PASS')process.exitCode=1;

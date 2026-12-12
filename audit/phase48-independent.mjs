// Independent textual-rule derivation, NOT a translation of iztro.
// Sources and limitations: docs/phase48-traditional-rule-derivation.md
import fs from 'node:fs';
const names=['First','Second','Third','Fourth','Fifth','Sixth','Seventh','Eighth','Ninth','Tenth','Eleventh','Twelfth'];
const stems=[...'甲乙丙丁戊己庚辛壬癸'];
const four={
  '甲':['廉贞','破军','武曲','太阳'],'乙':['天机','天梁','紫微','太阴'],
  '丙':['天同','天机','文昌','廉贞'],'丁':['太阴','天同','天机','巨门'],
  '戊':['贪狼','太阴','右弼','天机'],'己':['武曲','贪狼','天梁','文曲'],
  '庚':['太阳','武曲','太阴','天同'],'辛':['巨门','太阳','文曲','文昌'],
  '壬':['天梁','紫微','左辅','武曲'],'癸':['破军','巨门','太阴','贪狼']
};
const mod=(n,k)=>((n%k)+k)%k;
const chinese=new Intl.DateTimeFormat('en-u-ca-chinese',{year:'numeric',month:'long',day:'numeric',timeZone:'UTC'});
function lunar(date){
  const parts=Object.fromEntries(chinese.formatToParts(date).filter(p=>['month','day','relatedYear'].includes(p.type)).map(p=>[p.type,p.value]));
  const month=names.findIndex(n=>parts.month.startsWith(n))+1;
  if(!month)throw Error('Unexpected ICU Chinese month '+parts.month);
  return {year:Number(parts.relatedYear),month,day:Number(parts.day),leap:parts.month.endsWith('bis')};
}
// Five-tiger month stem: Jia/Ji->Bing, Yi/Geng->Wu, Bing/Xin->Geng, Ding/Ren->Ren, Wu/Gui->Jia.
function monthStem(year,month,leap,day){
  const yearStem=mod(year-4,10);
  const first=[2,4,6,8,0][yearStem%5];
  const effectiveMonth=month+(leap&&day>=16?1:0);
  return stems[mod(first+effectiveMonth-1,10)];
}
// Traditional Dou Jun: Tai Sui palace, count birth lunar month backwards,
// then birth hour forwards; flow lunar months forwards. Palace index 0=Yin.
function palace(year,month,hour,leap,day){
  const yearBranch=mod(year-4,12); // 1984=Jia-Zi; 2024=Jia-Chen
  const effectiveMonth=month+(leap&&day>=16?1:0);
  const branch=mod(yearBranch-(6-1)+hour+(effectiveMonth-1),12);
  return mod(branch-2,12);
}
function independent(yearStart=2017,yearEnd=2051,hour=10){
  const out=[];
  const first=new Date(Date.UTC(yearStart-1,11,1)),end=Date.UTC(yearEnd+1,2,1);
  for(let t=first.getTime();t<end;t+=86400000){
    const date=new Date(t),l=lunar(date);
    if(l.year<yearStart||l.year>yearEnd)continue;
    if(l.day!==1&&!(l.leap&&l.day===16))continue;
    const stem=monthStem(l.year,l.month,l.leap,l.day);
    out.push({date:date.toISOString().slice(0,10),year:l.year,month:l.month,leap:l.leap,day:l.day,index:palace(l.year,l.month,hour,l.leap,l.day),stem,ke:four[stem][2]});
  }
  return out;
}
function compare(baseline,rows){
  const expected=new Map(baseline.map(r=>[r.date,r]));
  const actual=new Map(rows.map(r=>[r.date,r]));
  const missing=baseline.filter(r=>!actual.has(r.date));
  const unexpected=rows.filter(r=>!expected.has(r.date));
  const mismatches=rows.filter(r=>expected.has(r.date)).flatMap(r=>{
    const b=expected.get(r.date),fields=['index','stem','ke'];
    return fields.filter(k=>r[k]!==b[k]).map(k=>({date:r.date,field:k,independent:r[k],baseline:b[k]}));
  });
  return {baselineCount:baseline.length,independentCount:rows.length,missingDates:missing,unexpectedDates:unexpected,fieldMismatchCount:mismatches.length,fieldMismatches:mismatches,exact:!missing.length&&!unexpected.length&&!mismatches.length};
}
// HKO authoritative boundary adjudication; keep raw ICU output immutable.
// HKO conversion tables: 2018e.pdf, 2027e.pdf, 2030e.pdf (links in docs).
const hkoBoundaries=[
  {icu:'2018-11-07',official:'2018-11-08',year:2018,month:10},
  {icu:'2027-02-07',official:'2027-02-06',year:2027,month:1},
  {icu:'2030-02-02',official:'2030-02-03',year:2030,month:1}
];
function hkoAdjudicate(rows){
  const map=new Map(hkoBoundaries.map(x=>[x.icu,x]));
  return rows.map(row=>{
    const hko=map.get(row.date);
    if(!hko)return {...row};
    if(row.year!==hko.year||row.month!==hko.month||row.day!==1||row.leap)
      throw Error('HKO override source-identity mismatch: '+JSON.stringify(row));
    return {...row,date:hko.official,calendarAdjudication:'HKO_official_conversion_table'};
  }).sort((a,b)=>a.date.localeCompare(b.date));
}
function main(){
  const baseline=JSON.parse(fs.readFileSync('evidence/phase43-periodicity.json','utf8'));
  const primary=independent(2017,2051,10),comparison=independent(2017,2051,11);
  const hkoPrimary=hkoAdjudicate(primary),hkoComparison=hkoAdjudicate(comparison);
  const report={phase:'XLVIII',status:'HKO_CALENDAR_ADJUDICATED_RULE_COMPARISON',hkoAdjudication:{authority:'Hong Kong Observatory',sourceTables:['https://www.hko.gov.hk/en/gts/time/calendar/pdf/files/2018e.pdf','https://www.hko.gov.hk/en/gts/time/calendar/pdf/files/2027e.pdf','https://www.hko.gov.hk/en/gts/time/calendar/pdf/files/2030e.pdf'],boundaries:hkoBoundaries,primary:compare(baseline.primary.stemSequence.observed,hkoPrimary),comparison:compare(baseline.comparison.stemSequence.observed,hkoComparison)},method:'Traditional Dou Jun + Five Tiger stem + ICU Chinese calendar; separate source citations in docs',primary:compare(baseline.primary.stemSequence.observed,primary),comparison:compare(baseline.comparison.stemSequence.observed,comparison),sources:['evidence/phase43-periodicity.json'],notes:['Baseline observations are only used in comparison, never generation','Traditional leap month half-split is school-dependent','Source genealogy of rule publications is not independently authenticated','Mismatch is evidence, not a failure to hide']};
  fs.mkdirSync('evidence',{recursive:true});fs.writeFileSync('evidence/phase48-independent-traversal.json',JSON.stringify(report,null,2)+'\n');
  console.log(JSON.stringify({status:report.status,primary:{count:primary.length,missing:report.primary.missingDates.length,unexpected:report.primary.unexpectedDates.length,fieldMismatches:report.primary.fieldMismatchCount},comparison:{count:comparison.length,missing:report.comparison.missingDates.length,unexpected:report.comparison.unexpectedDates.length,fieldMismatches:report.comparison.fieldMismatchCount}},null,2));
  if(primary.length!==446||comparison.length!==446||!report.hkoAdjudication.primary.exact||!report.hkoAdjudication.comparison.exact)process.exitCode=1;
}
main();

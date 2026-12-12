import { astro } from 'iztro';
import { lunar2solar } from 'lunar-lite';
import fs from 'node:fs';
fs.mkdirSync('results',{recursive:true});
const chart=astro.byLunar('1991-6-5',10,'male',false,true,'zh-CN');
const stems=['壬','癸','甲','乙','丙','丁','戊','己','庚','辛','壬','癸'];
const indices=[10,11,0,1,2,3,4,5,6,7,8,9];
const mutations=[['天梁','紫微','左辅','武曲'],['破军','巨门','太阴','贪狼'],['廉贞','破军','武曲','太阳'],['天机','天梁','紫微','太阴'],['天同','天机','文昌','廉贞'],['太阴','天同','天机','巨门'],['贪狼','太阴','右弼','天机'],['武曲','贪狼','天梁','文曲'],['太阳','武曲','太阴','天同'],['巨门','太阳','文曲','文昌'],['天梁','紫微','左辅','武曲'],['破军','巨门','太阴','贪狼']];
const starts=['2027-02-06','2027-03-08','2027-04-07','2027-05-06','2027-06-05','2027-07-04','2027-08-02','2027-09-01','2027-09-30','2027-10-29','2027-11-28','2027-12-28'];
const norm=x=>String(x??'').normalize('NFKC').replaceAll('輔','辅').replaceAll('機','机').replaceAll('陰','阴').replaceAll('貞','贞').replaceAll('門','门').replaceAll('軍','军').replaceAll('貪','贪').replaceAll('陽','阳').replaceAll('祿','禄');
const iso=x=>{const a=String(x).split('-').map(Number);return [a[0],String(a[1]).padStart(2,'0'),String(a[2]).padStart(2,'0')].join('-')};
const report={engine:'iztro@2.6.5',birth:{lunar:'1991-6-5',hour:10,gender:'male'},months:[],discrepancies:[],candidates:[],control_pass:false,overall_pass:false};
for(let year=2027;year<=2031;year++){
 const periods=chart.monthlyList(year,true);
 for(const m of periods){
  const start=iso(lunar2solar(year+'-'+m.month+'-'+m.dayRange[0],m.isLeapMonth).toString());
  const end=iso(lunar2solar(year+'-'+m.month+'-'+m.dayRange[1],m.isLeapMonth).toString());
  const r={year,month:m.month,isLeapMonth:m.isLeapMonth,part:m.part,start,end,index:m.index,stem:m.heavenlyStem,mutagen:m.mutagen,lifePalace:m.name};
  report.months.push(r);
  if(year===2027){
   const i=m.month-1;
   const expected={index:indices[i],stem:stems[i],mutagen:mutations[i],start:starts[i]};
   for(const k of ['index','stem','start'])if(r[k]!==expected[k])report.discrepancies.push({year,month:m.month,field:k,expected:expected[k],actual:r[k]});
   for(let j=0;j<4;j++)if(norm(r.mutagen[j])!==norm(expected.mutagen[j]))report.discrepancies.push({year,month:m.month,field:['lu','quan','ke','ji'][j],expected:expected.mutagen[j],actual:r.mutagen[j]});
  }
 }
}
report.control_pass=report.months.filter(x=>x.year===2027).length===12&&!report.discrepancies.some(x=>x.year===2027);
const candidates=[['2027-02-06','2028-04-25','2029-09-08'],['2027-02-06','2028-04-25','2031-01-23'],['2027-02-06','2030-10-27','2031-01-23']];
const ke=['左辅','天机','太阴'];
report.candidates=candidates.map((dates,i)=>{const steps=dates.map((date,j)=>{const r=report.months.find(x=>x.start===date);return {date,found:!!r,engine_month:r?.month??null,engine_stem:r?.stem??null,engine_life_index:r?.index??null,engine_ke:r?.mutagen?.[2]??null,exact:!!r&&norm(r.mutagen[2])===norm(ke[j]),life_centered:!!r&&[2,7,10].includes(r.index),pass:!!r&&norm(r.mutagen[2])===norm(ke[j])&&[2,7,10].includes(r.index)}});return {candidate:i+1,steps,pass:steps.every(x=>x.pass)}});
report.monthCounts=Object.fromEntries([2027,2028,2029,2030,2031].map(y=>[y,report.months.filter(m=>m.year===y).length]));
report.calendarValid=[2027,2028,2029,2030,2031].every(y=>{const rows=report.months.filter(m=>m.year===y);const ordinary=rows.filter(m=>!m.isLeapMonth);const leap=rows.filter(m=>m.isLeapMonth);return rows.length>=12&&rows.length<=14&&new Set(ordinary.map(m=>m.month)).size===12&&ordinary.length===12&&([0,1,2].includes(leap.length))&&new Set(leap.map(m=>m.month)).size<=1&&rows.every(m=>m.month>=1&&m.month<=12);});
report.leapDetails=report.months.filter(m=>m.isLeapMonth).map(m=>({year:m.year,month:m.month,part:m.part,start:m.start,end:m.end}));
report.overall_pass=report.control_pass&&report.calendarValid&&report.candidates.every(x=>x.pass)&&report.discrepancies.length===0;
report.status=report.overall_pass?'PASS':'FAIL';
fs.writeFileSync('results/phase32-engine-results.json',JSON.stringify(report,null,2));
console.log(JSON.stringify({status:report.status,months:report.months.length,monthCounts:report.monthCounts,calendarValid:report.calendarValid,leapDetails:report.leapDetails,control:report.control_pass,discrepancies:report.discrepancies,candidates:report.candidates},null,2));
if(!report.overall_pass)process.exitCode=1;

// Run in directory containing the 2027-2031 CSV and the archived 2027 control JSON.
// npm install iztro@2.6.5 && node ziwei_phase32_verified_runner.mjs
import { astro } from 'iztro';
import fs from 'node:fs';
const csv = fs.readFileSync('ziwei_phase31_dated_lunar_calendar_2027_2031.csv','utf8').trim().split(/\r?\n/);
const fields=csv.shift().split(',');
const calendar=csv.map(s=>Object.fromEntries(s.split(',').map((v,i)=>[fields[i],v])));
const archived=JSON.parse(fs.readFileSync('monthly-2027.json','utf8'));
const natal=['仆役','迁移','疾厄','财帛','子女','夫妻','兄弟','命宫','父母','福德','田宅','官禄'];
const normalize=s=>String(s??'').normalize('NFKC').replace(/輔/g,'辅').replace(/機/g,'机').replace(/陰/g,'阴').replace(/貞/g,'贞').replace(/門/g,'门').replace(/軍/g,'军').replace(/貪/g,'贪').replace(/陽/g,'阳').replace(/祿/g,'禄');
const day=(s,n)=>{const d=new Date(s+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10)};
const report={engine:'iztro@2.6.5',status:'INCOMPLETE',birth:{lunar:'1991-6-5',timeIndex:10,gender:'male',fixLeap:true},control_2027_pass:false,months:[],discrepancies:[],candidates:[],overall_pass:false};
const fail=(r,field,expected,actual)=>report.discrepancies.push({month:r.start,field,expected,actual});
try {
 const chart=astro.byLunar('1991-6-5',10,'male',false,true,'zh-CN');
 for(const r of calendar){
  const queryDate=day(r.start,2);
  const h=chart.horoscope(queryDate,10).toJSON();
  const m=h.monthly;
  const e={...r,query_date:queryDate,engine_index:m?.index??null,engine_life:Number.isInteger(m?.index)?natal[m.index]:null,engine_stem:m?.heavenlyStem??null,engine_lu:m?.mutagen?.[0]??null,engine_quan:m?.mutagen?.[1]??null,engine_ke:m?.mutagen?.[2]??null,engine_ji:m?.mutagen?.[3]??null,engine_lunar_date:h.lunarDate??null};
  report.months.push(e);
  if(e.engine_stem!==r.stem)fail(r,'reconstruction_stem',r.stem,e.engine_stem);
  if(e.engine_index!==Number(r.life_index))fail(r,'reconstruction_life_index',Number(r.life_index),e.engine_index);
  const control=archived.find(x=>x.year===2027&&x.month===Number(r.lunar_month)&&Boolean(x.isLeapMonth)===(r.leap==='True'));
  if(r.year==='2027'){
   if(!control){fail(r,'archived_control','present','missing');continue;}
   for(const [field,expected,actual] of [
     ['index',control.index,m?.index],['heavenlyStem',control.heavenlyStem,m?.heavenlyStem],
     ['startDate',control.startDate,r.start],['endDate',control.endDate,r.end],
     ['isLeapMonth',control.isLeapMonth,r.leap==='True']]){
       if(field.endsWith('Date') ? String(expected).split('-').map(Number).join('-')!==String(actual).split('-').map(Number).join('-') : expected!==actual)fail(r,'archived_'+field,expected,actual);
     }
   for(let i=0;i<4;i++)if(normalize(control.mutagen?.[i])!==normalize(m?.mutagen?.[i]))fail(r,'archived_mutagen_'+['lu','quan','ke','ji'][i],control.mutagen?.[i],m?.mutagen?.[i]);
  }
 }
 report.control_2027_pass=report.months.filter(x=>x.year==='2027').length===12&&!report.discrepancies.some(x=>x.month.startsWith('2027-'));
 const paths=[['2027-02-06','2028-04-25','2029-09-08'],['2027-02-06','2028-04-25','2031-01-23'],['2027-02-06','2030-10-27','2031-01-23']];
 const expectedKe=['左辅','天机','太阴'];
 report.candidates=paths.map((dates,i)=>{
  const steps=dates.map((date,j)=>{
   const r=report.months.find(x=>x.start===date);
   const exact=!!r&&normalize(r.engine_ke)===normalize(expectedKe[j]);
   const centered=!!r&&[2,7,10].includes(r.engine_index);
   return {date,expected_ke:expectedKe[j],engine_ke:r?.engine_ke??null,engine_index:r?.engine_index??null,exact,life_centered:centered,pass:exact&&centered};
  });
  return {candidate:i+1,steps,pass:steps.every(s=>s.pass)};
 });
 report.overall_pass=report.months.length===62&&report.control_2027_pass&&report.candidates.every(c=>c.pass)&&report.discrepancies.length===0;
 report.status=report.overall_pass?'PASS':'FAIL';
}catch(err){report.status='EXECUTION_ERROR';report.execution_error=String(err?.stack||err);}
fs.writeFileSync('ziwei_phase32_engine_results.json',JSON.stringify(report,null,2));
console.log(JSON.stringify({status:report.status,control_2027_pass:report.control_2027_pass,month_count:report.months.length,discrepancy_count:report.discrepancies.length,candidates:report.candidates.map(c=>({candidate:c.candidate,pass:c.pass}))},null,2));
if(!report.overall_pass)process.exitCode=1;

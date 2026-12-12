// Run after: npm install iztro@2.6.5
import { astro } from 'iztro';
import fs from 'node:fs';
const rows = fs.readFileSync('ziwei_phase31_dated_lunar_calendar_2027_2031.csv','utf8').trim().split(/\r?\n/);
const keys=rows.shift().split(',');
const calendar=rows.map(s=>Object.fromEntries(s.split(',').map((v,i)=>[keys[i],v])));
const chart=astro.byLunar('1991-6-5',10,'male',false,true,'zh-CN');
const natal=['仆役','迁移','疾厄','财帛','子女','夫妻','兄弟','命宫','父母','福德','田宅','官禄'];
const stars={ '左辅':'左輔','天机':'天機','太阴':'太陰' };
const normalize=s=>String(s||'').replace(/輔/g,'辅').replace(/機/g,'机').replace(/陰/g,'阴');
const addDays=(s,n)=>{let d=new Date(s+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10)};
const out=[];
for (const r of calendar) {
  const date=addDays(r.start,2);
  const h=chart.horoscope(date,10).toJSON();
  const m=h.monthly;
  const names=m.mutagen||[];
  const item={...r,query_date:date,engine_index:m.index,engine_life:natal[m.index],engine_stem:m.heavenlyStem,engine_lu:names[0],engine_quan:names[1],engine_ke:names[2],engine_ji:names[3],engine_lunar_date:h.lunarDate,stem_match:m.heavenlyStem===r.stem,life_match:Number(r.life_index)===m.index};
  out.push(item);
}
const baseline=out.filter(x=>x.year==='2027');
const control=baseline.length===12 && baseline.every(x=>x.stem_match&&x.life_match);
const candidates=[['2027-02-06','2028-04-25','2029-09-08'],['2027-02-06','2028-04-25','2031-01-23'],['2027-02-06','2030-10-27','2031-01-23']];
const required=[{star:'左辅',life:[2,7,10]},{star:'天机',life:[2,7,10]},{star:'太阴',life:[2,7,10]}];
const verdicts=candidates.map((dates,i)=>{
  const steps=dates.map((d,j)=>{const r=out.find(x=>x.start===d);return {date:d,found:!!r,life_index:r?.engine_index,ke:r?.engine_ke,exact:!!r&&normalize(r.engine_ke)===normalize(required[j].star),life_centered:!!r&&required[j].life.includes(r.engine_index)};});
  return {candidate:i+1,steps,pass:steps.every(x=>x.exact&&x.life_centered)};
});
const report={engine:'iztro',birth:{lunar:'1991-6-5',timeIndex:10,gender:'male',fixLeap:true},control_2027_pass:control,months:out.length,discrepancies:out.filter(x=>!x.stem_match||!x.life_match).map(x=>({date:x.start,stem:x.stem,engine_stem:x.engine_stem,life:x.life,engine_life:x.engine_life})),candidates:verdicts,overall_pass:control&&verdicts.every(x=>x.pass)};
fs.writeFileSync('ziwei_phase32_engine_results.json',JSON.stringify({report,months:out},null,2));
console.log(JSON.stringify(report,null,2));
if(!report.overall_pass)process.exitCode=1;

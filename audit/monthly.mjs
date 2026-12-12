import { astro } from 'iztro';
import fs from 'node:fs';
import { lunar2solar } from 'lunar-lite';
fs.mkdirSync('results', {recursive:true});
const chart = astro.byLunar('1991-6-5',10,'male',false,true,'zh-CN');
for (const year of [2026,2027]) {
  const periods=chart.monthlyList(year,true);
  const records=periods.map(m=>({
    year,month:m.month,isLeapMonth:m.isLeapMonth,part:m.part,dayRange:m.dayRange,
    index:m.index,name:m.name,startDate:lunar2solar(`${year}-${m.month}-${m.dayRange[0]}`,m.isLeapMonth).toString(),endDate:lunar2solar(`${year}-${m.month}-${m.dayRange[1]}`,m.isLeapMonth).toString(),heavenlyStem:m.heavenlyStem,
    earthlyBranch:m.earthlyBranch,palaceNames:m.palaceNames,mutagen:m.mutagen
  }));
  if(records.length<12) throw new Error('Missing lunar months: '+year);
  fs.writeFileSync('results/monthly-'+year+'.json',JSON.stringify(records,null,2));
  console.log(year,records.length,'periods');
}

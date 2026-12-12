import { astro } from 'iztro';
import fs from 'node:fs';
fs.mkdirSync('results', {recursive:true});
for (const [label,hour] of [['xu',10],['hai',11]]) {
 const chart=astro.byLunar('1991-6-5',hour,'male',false,true,'zh-CN');
 fs.writeFileSync('results/iztro-'+label+'.json',JSON.stringify(chart.toJSON(),null,2));
 console.log(label,chart.fiveElementsClass,chart.earthlyBranchOfSoulPalace,chart.earthlyBranchOfBodyPalace);
}

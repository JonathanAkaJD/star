import {astro} from 'iztro';
import fs from 'node:fs';
fs.mkdirSync('results',{recursive:true});
const out={};
for(const [name,hour] of [['xu',10],['hai',11]]){
 const c=astro.byLunar('1991-6-5',hour,'male',false,true,'zh-CN').toJSON();
 out[name]={fiveElementsClass:c.fiveElementsClass,soulBranch:c.earthlyBranchOfSoulPalace,bodyBranch:c.earthlyBranchOfBodyPalace,palaces:c.palaces.map(p=>({name:p.name,earthlyBranch:p.earthlyBranch,heavenlyStem:p.heavenlyStem,majorStars:p.majorStars,minorStars:p.minorStars,adjectiveStars:p.adjectiveStars}))};
}
fs.writeFileSync('results/phase47-iztro-compact.json',JSON.stringify(out,null,2));

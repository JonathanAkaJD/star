import fs from 'node:fs';
import {astro} from 'iztro';
import {solar2lunar,lunar2solar} from 'lunar-lite';
const birth={date:'1991-07-16',clock:'21:43',zone:'America/New_York',city:'Fayetteville, North Carolina, USA',longitude:-78.8784,latitude:35.0527,coordinatePrecision:'approximate city center, not birthplace building'};
const civilMinutes=21*60+43;
const utcInstant=new Date('1991-07-17T01:43:00Z');
const localParts=new Intl.DateTimeFormat('en-US',{timeZone:birth.zone,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(utcInstant);
const get=t=>localParts.find(x=>x.type===t)?.value;
const zoneMatches=get('year')==='1991'&&get('month')==='07'&&get('day')==='16'&&get('hour')==='21'&&get('minute')==='43';
const offsetMinutes=-240; // Confirmed by historical zone roundtrip and explicit UTC instant
const standardMinutes=civilMinutes-60;
const meanSolarMinutes=standardMinutes+4*(birth.longitude+75);
const dayOfYear=197; // 1991-07-16, non-leap year
const gamma=2*Math.PI/365*(dayOfYear-1+(21-12)/24);
const equationOfTimeMinutes=229.18*(0.000075+0.001868*Math.cos(gamma)-0.032077*Math.sin(gamma)-0.014615*Math.cos(2*gamma)-0.040849*Math.sin(2*gamma));
const apparentSolarMinutes=meanSolarMinutes+equationOfTimeMinutes;
const fmt=n=>{const m=((Math.round(n)%1440)+1440)%1440;return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')};
const branch=m=>{const i=Math.floor((((m+60)%1440)/120));return {index:i,name:['子','丑','寅','卯','辰','巳','午','未','申','酉','戌','亥'][i]};};
const conventions=[['recorded_civil',civilMinutes],['standard_clock',standardMinutes],['local_mean_solar',meanSolarMinutes],['local_apparent_solar',apparentSolarMinutes]].map(([id,minutes])=>({id,time:fmt(minutes),minutes,index:branch(minutes).index,branch:branch(minutes).name}));
const intlParts=new Intl.DateTimeFormat('en-u-ca-chinese',{timeZone:'UTC',year:'numeric',month:'numeric',day:'numeric'}).formatToParts(new Date('1991-07-16T12:00:00Z'));
const chinese=Object.fromEntries(intlParts.filter(x=>x.type!=='literal').map(x=>[x.type,x.value]));
const lunarEngine=String(solar2lunar('1991-7-16'));
const roundtrip=String(lunar2solar('1991-6-5',false));
const chartChecks=[10,11].map(index=>{const solar=astro.bySolar('1991-7-16',index,'male',true,'zh-CN');const lunar=astro.byLunar('1991-6-5',index,'male',false,true,'zh-CN');return {index,solarLunarSame:JSON.stringify(solar.toJSON())===JSON.stringify(lunar.toJSON()),solarLife:solar.palaces?.find(p=>p.name==='命宫')?.index??null,lunarLife:lunar.palaces?.find(p=>p.name==='命宫')?.index??null};});
const checks={historicalZoneRoundTrip:zoneMatches,lunarLiteConversion:lunarEngine==='1991-6-5',lunarLiteRoundTrip:roundtrip==='1991-7-16',intlChineseMonthDay:chinese.month==='6'&&chinese.day==='5',civilHai:conventions[0].index===11,standardXu:conventions[1].index===10,meanSolarXu:conventions[2].index===10,apparentSolarXu:conventions[3].index===10,engineSolarLunarAgreement:chartChecks.every(x=>x.solarLunarSame)};
const report={phase:'XL',status:Object.values(checks).every(Boolean)?'PASS':'FAIL',birth,method:{primaryPolicy:'local_apparent_solar',comparisonPolicy:'recorded_civil',reason:'Explicitly declared location-aware solar convention, not selected from traversal outcome',timeZone:'America/New_York historical 1991 DST; civil 21:43 EDT = 01:43 UTC next day',longitude:'City-center approximate longitude; 4 minutes per degree relative to UTC standard meridian -75',equationOfTime:'NOAA fractional-year trigonometric approximation, day-of-year 197 and civil hour 21; not high-precision ephemeris',school:'Existing iztro defaults maintained; do not infer a uniquely authoritative historical school from engine API',boundaries:'No midnight, Zi-hour or leap-month birth ambiguity on 1991-07-16',limitations:'Apparent solar calculation approximate; precise birth coordinates and school preference not independently established'},calculations:{utc:'1991-07-17T01:43:00Z',utcOffsetMinutes:offsetMinutes,dayOfYear,equationOfTimeMinutes,longitudeCorrectionMinutes:4*(birth.longitude+75),conventions},independentLunar:{lunarLite:lunarEngine,lunarLiteRoundtrip:roundtrip,intlChineseCalendar:chinese,expected:'1991-6-5'},chartChecks,checks,conclusion:'Primary policy yields Xu (10) and civil-clock comparison yields Hai (11); previous phase evidence remains conditional, unchanged.'};
fs.mkdirSync('results',{recursive:true});fs.writeFileSync('results/phase40-convention.json',JSON.stringify(report,null,2));console.log(JSON.stringify({status:report.status,checks,conventions,independentLunar:report.independentLunar,chartChecks},null,2));if(report.status!=='PASS')process.exitCode=1;

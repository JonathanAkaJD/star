import json,csv
from pathlib import Path
B=['子 Zi','丑 Chou','寅 Yin','卯 Mao','辰 Chen','巳 Si','午 Wu','未 Wei','申 Shen','酉 You','戌 Xu','亥 Hai']
def calc(h):
    return {'Wen Chang 文昌':(10-h)%12,'Wen Qu 文曲':(4+h)%12,'Di Kong 地空':(11-h)%12,'Di Jie 地劫':(11+h)%12,'Huo Xing 火星':(9+h)%12,'Ling Xing 鈴星':(10+h)%12,'Tai Fu 台輔':(6+h)%12,'Feng Gao 封誥':(2+h)%12,'Zuo Fu 左輔':(4+5)%12,'You Bi 右弼':(10-5)%12,'San Tai 三台':(9+4)%12,'Ba Zuo 八座':(5-4)%12,'En Guang 恩光':((10-h)+4-1)%12,'Tian Gui 天貴':((4+h)+4-1)%12}
xu,hai=calc(10),calc(11)
rows=[{'star':k,'xu_branch':B[v],'hai_branch':B[hai[k]],'changes':v!=hai[k]} for k,v in xu.items()]
base=Path('/mnt/data')
with (base/'ziwei_auxiliary_comparison.csv').open('w',newline='') as f:
 w=csv.DictWriter(f,fieldnames=list(rows[0]));w.writeheader();w.writerows(rows)
(base/'ziwei_auxiliary_comparison.json').write_text(json.dumps({'birth':{'civil':'1991-07-16 21:43 EDT','lunar':'1991-6-5','year':'辛未','xu_hour_index':10,'hai_hour_index':11},'method':'Locally executed Python transcription of selected iztro location.ts formulas, not an iztro engine execution','stars':rows,'engine_status':'iztro and x-iztro unavailable; npm and CDN DNS failed'},ensure_ascii=False,indent=2))
for r in rows:print(r['star'],r['xu_branch'],r['hai_branch'])

import json, os
from x_iztro import Astro
os.makedirs('results', exist_ok=True)
for label, hour in [('xu', 10), ('hai', 11)]:
    chart = Astro().by_lunar('1991-6-5', hour, 'male')
    with open('results/x-iztro-'+label+'.json','w') as f:
        json.dump(chart if isinstance(chart,dict) else chart.__dict__,f,ensure_ascii=False,indent=2,default=str)
    print(label, 'generated')

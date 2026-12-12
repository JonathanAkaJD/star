import json, os
from x_iztro import Astro

os.makedirs('results', exist_ok=True)

def convert(obj, depth=0):
    if obj is None or isinstance(obj, (str, int, float, bool)):
        return obj
    if depth > 12:
        return str(obj)
    if isinstance(obj, (list, tuple)):
        return [convert(v, depth+1) for v in obj]
    if isinstance(obj, dict):
        return {str(k):convert(v, depth+1) for k,v in obj.items()}
    if hasattr(obj, 'to_json') and callable(obj.to_json):
        v=obj.to_json()
        try:
            return json.loads(v) if isinstance(v,str) else convert(v,depth+1)
        except (ValueError,TypeError):
            pass
    output={}
    for name in dir(obj):
        if name.startswith('_'):
            continue
        try:
            value=getattr(obj,name)
            if not callable(value):
                output[name]=convert(value,depth+1)
        except Exception:
            pass
    return output or str(obj)

for label,hour in [('xu',10),('hai',11)]:
    chart=Astro().by_lunar('1991-6-5',hour,'male')
    print('Chart',label,'type',type(chart).__name__,'fields', [x for x in dir(chart) if not x.startswith('_')],flush=True)
    output=convert(chart)
    with open('results/x-iztro-'+label+'.json','w') as f:
        json.dump(output,f,ensure_ascii=False,indent=2)
    assert isinstance(output,dict) and len(output)>3, 'Chart serialization incomplete'
    print(label,'serialized',len(output),'fields',flush=True)

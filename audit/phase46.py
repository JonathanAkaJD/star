"""Phase XLVI: dual-implementation chart structural audit, with explicit scope."""
import json, pathlib, hashlib
root=pathlib.Path(__file__).resolve().parents[1]
def load(path):return json.loads((root/path).read_text())
base=load("evidence/phase41-canonical.json")
assert base["status"]=="PASS"
report={"phase":"XLVI","status":"INDETERMINATE","scope":"Independently generated natal charts from iztro (JavaScript) and x-iztro (Python); structural comparisons only","checks":{},"charts":{},"limitations":["x-iztro may be a port or derivative of iztro; independent runtime/language does not prove algorithmic independence.","Cross-engine matching field names or serialized content is not assumed; differences require explicit schema mapping.","No claims about predictive validity."]}
for label,hour in (("xu",10),("hai",11)):
    a=load(f"results/iztro-{label}.json")
    b=load(f"results/x-iztro-{label}.json")
    assert isinstance(a,dict) and isinstance(b,dict)
    def overview(o):
        return {"topLevelKeys":sorted(o.keys()),"palaceContainers":{k:len(v) for k,v in o.items() if isinstance(v,list) and ("palace" in k.lower() or "palaces" in k.lower())},"sha256":hashlib.sha256(json.dumps(o,sort_keys=True,ensure_ascii=False).encode()).hexdigest()}
    report["charts"][label]={"hour":hour,"iztro":overview(a),"xIztro":overview(b)}
    report["checks"][label+"BothSerialized"]=len(a)>3 and len(b)>3
    # Independently check the chart contains twelve palaces on both engines, without asserting field mapping.
    ap=[(k,v) for k,v in a.items() if isinstance(v,list) and len(v)==12 and "palace" in k.lower()]
    bp=[(k,v) for k,v in b.items() if isinstance(v,list) and len(v)==12 and "palace" in k.lower()]
    report["checks"][label+"TwelvePalaces"]=bool(ap and bp)
    report["charts"][label]["twelvePalaceFields"]={"iztro":[k for k,v in ap],"xIztro":[k for k,v in bp]}
report["checks"]["canonicalHours"]=base["canonicalPolicy"]["engine"]["hourIndex"]==10 and base["comparison"]["engineHourIndex"]==11
report["status"]="PASS" if all(report["checks"].values()) else "FAIL"
report["interpretation"]="PASS establishes two chart engines independently executed and serialized 12-palace natal charts for both hour conventions; it does not yet establish palace-by-palace equivalence or algorithmic independence."
dest=root/"evidence/phase46-engine-comparison.json"
dest.write_text(json.dumps(report,ensure_ascii=False,indent=2)+"\n")
print(json.dumps({"status":report["status"],"checks":report["checks"],"palaceFields":{k:v["twelvePalaceFields"] for k,v in report["charts"].items()}},ensure_ascii=False,indent=2))
if report["status"]!="PASS":raise SystemExit(1)

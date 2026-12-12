"""Phase XLVI deep structural equivalence: recursive shared-schema comparison."""
import json,pathlib,hashlib
root=pathlib.Path(__file__).resolve().parents[1]
def load(p):return json.loads((root/p).read_text())
base=load("evidence/phase41-canonical.json")
report={"phase":"XLVI","status":"INDETERMINATE","scope":"Recursive shared-field comparison of separately executed JS iztro and Rust-backed Python x-iztro natal charts","provenance":{"iztro":"https://github.com/SylarLong/iztro","xIztro":"https://github.com/x-haose/x-iztro","upstreamStatement":"x-iztro README explicitly says chart math is ported from JavaScript iztro and held identical","implementationIndependence":"Separate JavaScript and Rust implementations","algorithmicIndependence":"NOT ESTABLISHED; explicitly shared mathematical lineage"},"checks":{},"charts":{},"limitations":["A shared algorithm is not an independent astronomical or traditional validation.","Fields added by x-iztro are excluded from equality tests but enumerated.","Localization or serialization differences are reported rather than automatically normalized.","This compares natal chart serialization, not all dynamic annual/monthly transformations."]}
def compare(a,b,path="",diffs=None,extra=None):
    if isinstance(a,dict) and isinstance(b,dict):
        for k in sorted(set(a)|set(b)):
            q=path+"/"+k
            if k not in a:extra["xIztroOnly"].append(q)
            elif k not in b:extra["iztroOnly"].append(q)
            else:compare(a[k],b[k],q,diffs,extra)
    elif isinstance(a,list) and isinstance(b,list):
        if len(a)!=len(b):diffs.append({"path":path,"reason":"arrayLength","iztro":len(a),"xIztro":len(b)})
        for i in range(min(len(a),len(b))):compare(a[i],b[i],path+"/"+str(i),diffs,extra)
    elif a!=b:
        diffs.append({"path":path,"iztro":a,"xIztro":b})
for label,hour in (("xu",10),("hai",11)):
    a=load(f"results/iztro-{label}.json");b=load(f"results/x-iztro-{label}.json")
    differences=[];extras={"iztroOnly":[],"xIztroOnly":[]}
    compare(a,b,diffs=differences,extra=extras)
    palace_differences=[d for d in differences if d["path"].startswith("/palaces/")]
    report["charts"][label]={"hour":hour,"iztroPalaces":len(a.get("palaces",[])),"xIztroPalaces":len(b.get("palaces",[])),"differenceCount":len(differences),"palaceDifferenceCount":len(palace_differences),"differences":differences[:100],"unmatchedFieldCounts":{k:len(v) for k,v in extras.items()},"unmatchedFields":{k:v[:150] for k,v in extras.items()},"sha256":{"iztro":hashlib.sha256(json.dumps(a,sort_keys=True,ensure_ascii=False).encode()).hexdigest(),"xIztro":hashlib.sha256(json.dumps(b,sort_keys=True,ensure_ascii=False).encode()).hexdigest()}}
    report["checks"][label+"TwelvePalaces"]=len(a.get("palaces",[]))==len(b.get("palaces",[]))==12
    report["checks"][label+"SharedFieldEquivalence"]=not differences
report["checks"]["canonicalHourPolicy"]=base["canonicalPolicy"]["engine"]["hourIndex"]==10 and base["comparison"]["engineHourIndex"]==11
report["status"]="PASS" if all(report["checks"].values()) else "DIFFERENCES_FOUND"
dest=root/"evidence/phase46-deep-equivalence.json";dest.write_text(json.dumps(report,ensure_ascii=False,indent=2)+"\n")
print(json.dumps({"status":report["status"],"checks":report["checks"],"differences":{k:v["differenceCount"] for k,v in report["charts"].items()}},ensure_ascii=False))
# Differences are an audit finding, not a workflow infrastructure failure.

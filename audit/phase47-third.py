"""Phase XLVII: independent source execution, input normalization and divergence inventory."""
import json,pathlib,subprocess,sys
root=pathlib.Path(__file__).resolve().parents[1]
source=root/"results/third-party-bazi-ziwei/scripts/chart.py"
def execute(label,clock,longitude):
    args=[sys.executable,str(source),"--datetime",clock,"--gender","M","--year","2027","--json"]
    if longitude is not None:args.extend(["--longitude",str(longitude)])
    proc=subprocess.run(args,capture_output=True,text=True,timeout=60)
    if proc.returncode:raise RuntimeError(label+" "+proc.stderr[-2000:])
    return json.loads(proc.stdout)
cases={"xuApparentSolar":{"clock":"1991-07-16 20:22","longitude":None},"haiCivil":{"clock":"1991-07-16 21:43","longitude":None},"civilWithLongitude":{"clock":"1991-07-16 21:43","longitude":-78.8784}}
results={}
for label,inputs in cases.items():
    r=execute(label,inputs["clock"],inputs["longitude"])
    z=r["ziwei"]; lunar=r["lunar"]
    results[label]={"input":inputs,"lunar":lunar,"ming":z.get("ming_gz"),"body":z.get("shen_palace"),"bureau":z.get("bureau"),"birthTransformations":z.get("birth_hua"),"palaces":[{"name":x.get("palace"),"stemBranch":x.get("gz"),"stars":x.get("stars"),"life":x.get("is_ming"),"body":x.get("is_shen")} for x in z["palaces"]]}
    assert len(z["palaces"])==12
base=json.loads((root/"evidence/phase41-canonical.json").read_text())
report={"phase":"XLVII","status":"EXECUTED_REVIEW_REQUIRED","source":{"repository":"https://github.com/TheCrazyAnt/bazi-ziwei","pinnedCommit":"955ca0b028381212495b666284d2fd0ecb39a922","implementation":"Python standard library; source genealogy still requires manual inspection","claimedRules":"Meeus astronomical approximation and traditional Zi Wei placement tables, per upstream source"},"canonical":{"lunar":base["canonicalPolicy"]["calendar"]["lunar"],"primaryHourIndex":10,"comparisonHourIndex":11},"results":results,"checks":{"allThreeHaveTwelvePalaces":True},"limitations":["The upstream chart engine accepts local naive datetime and optionally longitude; timezone and equation-of-time conventions must be reconciled before accepting equivalence.","No assumption of equal star naming or school rules.","No claim of algorithmic independence until source genealogy is inspected.","Natal chart execution does not independently reproduce 2017–2051 monthly traversals."]}
dest=root/"evidence/phase47-third-source.json";dest.write_text(json.dumps(report,ensure_ascii=False,indent=2)+"\n")
print(json.dumps({"status":report["status"],"cases":{k:{"lunar":v["lunar"],"ming":v["ming"],"body":v["body"],"bureau":v["bureau"]} for k,v in results.items()}},ensure_ascii=False,indent=2))

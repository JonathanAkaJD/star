#!/usr/bin/env python3
"""Phase XLV: independent Python recount from archived monthly observations."""
import csv, hashlib, io, json, pathlib, zipfile
from datetime import date
ROOT=pathlib.Path(__file__).resolve().parents[1]
def read(path): return json.loads((ROOT/path).read_text())
def require(ok,msg):
    if not ok: raise AssertionError(msg)
def blob_sha(data):
    return hashlib.sha1(b"blob "+str(len(data)).encode()+b"\0"+data).hexdigest()
source=ROOT/"star_recovery_finish_bundle.zip"
with zipfile.ZipFile(source) as outer:
    archive_bytes=outer.read("star_recovered_original_phase_artifacts.zip")
with zipfile.ZipFile(io.BytesIO(archive_bytes)) as z:
    names=[n for n in z.namelist() if n!="MANIFEST.json" and not n.endswith("/")]
    require(len(names)==52,"Source archive must contain exactly 52 originals")
    custody=[]
    for n in names:
        require("/" not in n and ".." not in n,"Unexpected archive member")
        raw=z.read(n)
        actual=(ROOT/"original-artifacts"/n).read_bytes()
        require(raw==actual,"Original differs from source: "+n)
        custody.append(dict(name=n,bytes=len(raw),gitBlobSha1=blob_sha(raw)))
    csv_name="ziwei_phase30_60_configuration_traversals.csv"
    csv_rows=list(csv.DictReader(io.StringIO(z.read(csv_name).decode("utf-8-sig"))))
    require(len(csv_rows)>0,"Original traversal CSV empty")
canonical=read("evidence/phase41-canonical.json")
phase42=read("evidence/phase42-independence.json")
phase43=read("evidence/phase43-periodicity.json")
phase44=read("evidence/phase44-palace-rotation.json")
require(all(x["status"]=="PASS" for x in (canonical,phase42,phase43,phase44)),"Baseline not passing")
require(canonical["canonicalPolicy"]["engine"]["hourIndex"]==10,"Primary convention changed")
require(canonical["comparison"]["engineHourIndex"]==11,"Sensitivity convention changed")
max_days=36*365.2425/12
out={}
for key,hour in (("primary",10),("comparison",11)):
    observed=phase43[key]["stemSequence"]["observed"]
    require(phase43[key]["hour"]==hour,"Hour mismatch")
    stages=[[r for r in observed if r["ke"]==k] for k in ("左辅","天机","太阴")]
    counts=dict(eligible=0,exact=0,compactEligible=0,compactExact=0,nearEligible=0,nearExact=0,stemRestrictedExact=0,stemRestrictedCompactExact=0)
    matches=[]
    for a in stages[0]:
      for b in stages[1]:
        if b["date"]<=a["date"]: continue
        for c in stages[2]:
          if c["date"]<=b["date"]: continue
          days=(date.fromisoformat(c["date"])-date.fromisoformat(a["date"])).days
          compact=days<=max_days
          exact=(a["index"],b["index"],c["index"])==(10,2,7)
          near=compact and days in (944,945)
          stems=(a["stem"],b["stem"],c["stem"])==("壬","丁","癸")
          counts["eligible"]+=1
          counts["exact"]+=int(exact)
          counts["compactEligible"]+=int(compact)
          counts["compactExact"]+=int(compact and exact)
          counts["nearEligible"]+=int(near)
          counts["nearExact"]+=int(near and exact)
          counts["stemRestrictedExact"]+=int(stems and exact)
          counts["stemRestrictedCompactExact"]+=int(stems and exact and compact)
          if exact and compact: matches.append(dict(dates=[a["date"],b["date"],c["date"]],days=days))
    expected=phase43[key]
    for got,want,label in [
      (counts["eligible"],expected["eligibleTriples"],"eligible"),
      (counts["exact"],expected["exactTriples"],"exact"),
      (counts["compactEligible"],expected["compact"]["eligible"],"compact eligible"),
      (counts["compactExact"],expected["compact"]["exact"],"compact exact"),
      (counts["nearEligible"],expected["compact"]["near944or945"]["eligible"],"near eligible"),
      (counts["nearExact"],expected["compact"]["near944or945"]["exact"],"near exact"),
      (counts["stemRestrictedExact"],phase44["reconciliation"][key]["stemRestrictedExact"],"stem restricted"),
      (counts["stemRestrictedCompactExact"],phase44[key]["targetPattern"]["compact"],"stem restricted compact")
    ]: require(got==want,key+" "+label+": "+str(got)+" != "+str(want))
    out[key]=dict(hour=hour,monthlyRows=len(observed),counts=counts,compactExactMatches=matches)
report=dict(phase="XLV",status="PASS",method="Independent Python standard-library recount of archived Phase XLIII monthly observations, without executing Phase XLIII/XLIV JavaScript counters",limitations=["Monthly observation rows are inherited from the existing iztro-derived evidence; this is independent recounting, not an independent astronomical/chart-engine derivation.","Recovered historical CSV is checked byte-for-byte and parsed, but it describes an earlier configuration experiment, not the 2017–2051 monthly observation population.","The original Phase I–XXI conversation transcripts remain incomplete.","No statistical independence or predictive significance is inferred."],baseline=dict(primaryHour=10,comparisonHour=11,originalsVerified=len(custody),historicalTraversalCsvRows=len(csv_rows)),primary=out["primary"],comparison=out["comparison"],sourceArtifacts=custody)
dest=ROOT/"evidence/phase45-independent-replication.json"
dest.write_text(json.dumps(report,ensure_ascii=False,indent=2)+"\n")
print(json.dumps(dict(status="PASS",originals=len(custody),historicalRows=len(csv_rows),primary=out["primary"]["counts"],comparison=out["comparison"]["counts"]),ensure_ascii=False,indent=2))

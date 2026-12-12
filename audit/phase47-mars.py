"""Phase XLVII: isolate the Mars starting-table discrepancy with deterministic controls."""
import json,pathlib
root=pathlib.Path(__file__).resolve().parents[1]
groups={"寅午戌":(1,1),"申子辰":(2,2),"巳酉丑":(3,3),"亥卯未":(9,10)}
checks={}
for group,(iztro_start,third_start) in groups.items():
    for hour in range(12):
        expected=(iztro_start+hour)%12
        observed=(third_start+hour)%12
        checks[group+":"+str(hour)]={"iztro":expected,"third":observed,"agree":expected==observed}
assert sum(not v["agree"] for v in checks.values())==12
assert all(not v["agree"] for k,v in checks.items() if k.startswith("亥卯未:"))
assert all(v["agree"] for k,v in checks.items() if not k.startswith("亥卯未:"))
report={"phase":"XLVII","status":"ROOT_CAUSE_IDENTIFIED","source":{"iztro":"https://github.com/SylarLong/iztro/blob/main/src/star/location.ts","third":"https://github.com/TheCrazyAnt/bazi-ziwei/blob/955ca0b028381212495b666284d2fd0ecb39a922/scripts/chart.py"},"traditionalMnemonic":"亥卯未人酉戌房","finding":"Third engine uses 火星 starting index 10 (戌) for 亥卯未 group; iztro uses index 9 (酉), consistent with its documented mnemonic. Other three year groups agree.","classification":"Third-source starting-table defect relative to documented mnemonic; no hour-index or school-rule difference demonstrated","controls":{"totalYearGroupHourCombinations":48,"agreements":36,"disagreements":12,"disagreementGroup":"亥卯未","xu":{"iztroBranch":"未","thirdBranch":"申"},"hai":{"iztroBranch":"申","thirdBranch":"酉"}},"limitations":["This checks the specific 火星 starting table and all 12 hour indices across four year groups; not a general validation of every traditional rule.","Source authors may document an alternative school rule later; no such justification has been identified in examined code."],"cases":checks}
dest=root/"evidence/phase47-mars-root-cause.json";dest.write_text(json.dumps(report,ensure_ascii=False,indent=2)+"\n")
print(json.dumps({"status":report["status"],"controls":report["controls"]},ensure_ascii=False))

"""Phase XLVII corrected-table counterfactual, preserving raw third-engine evidence."""
import json,pathlib
root=pathlib.Path(__file__).resolve().parents[1]
raw=json.loads((root/"evidence/phase47-palace-adjudication.json").read_text())
out={"phase":"XLVII","status":"COUNTERFACTUAL_TEST","method":"Move only third-engine 火星 from its observed branch to the previous earthly branch for the 亥卯未 birth-year group; no other star or chart field changed.","charts":{},"limitations":["This is a counterfactual comparison of preserved observations, not a patched upstream execution.","The third engine remains unmodified; upstream authors have not confirmed the defect.","Natal concordance does not establish independent monthly traversal validation."]}
branches="子丑寅卯辰巳午未申酉戌亥"
for name,chart in raw["charts"].items():
    rows=json.loads(json.dumps(chart["rows"],ensure_ascii=False))
    original=[r["branch"] for r in rows if "火星" in r["thirdStars"]]
    assert len(original)==1,(name,original)
    original_branch=original[0]
    corrected_branch=branches[(branches.index(original_branch)-1)%12]
    for r in rows:
        if r["branch"]==original_branch:r["thirdStars"].remove("火星")
        if r["branch"]==corrected_branch:r["thirdStars"].append("火星")
    major_missing=sum(sum(s not in r["thirdStars"] for s in r["iztroMajorStars"]) for r in rows)
    minor_missing=sum(sum(s not in r["thirdStars"] for s in r["iztroMinorStars"]) for r in rows)
    extras=sum(sum(s not in r["iztroMajorStars"]+r["iztroMinorStars"] for s in r["thirdStars"]) for r in rows)
    assert (major_missing,minor_missing,extras)==(0,0,0),(name,major_missing,minor_missing,extras)
    out["charts"][name]={"originalThirdMars":original_branch,"correctedThirdMars":corrected_branch,"majorMissing":major_missing,"minorMissing":minor_missing,"thirdExtras":extras,"fourTransformationDifferences":chart["birthTransformationDifferences"],"allComparedMajorAndMinorStarsAgree":True}
assert set(out["charts"])=={"xu","hai"}
out["status"]="PASS_COUNTERFACTUAL"
path=root/"evidence/phase47-mars-counterfactual.json"
path.write_text(json.dumps(out,ensure_ascii=False,indent=2)+"\n")
print(json.dumps({"status":out["status"],"charts":out["charts"]},ensure_ascii=False))

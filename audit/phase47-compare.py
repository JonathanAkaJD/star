"""Compare independently generated natal placements by earthly branch."""
import json,pathlib
root=pathlib.Path(__file__).resolve().parents[1]
third=json.loads((root/"evidence/phase47-third-source.json").read_text())["results"]
first=json.loads((root/"results/phase47-iztro-compact.json").read_text())
branches="子丑寅卯辰巳午未申酉戌亥"
report={"phase":"XLVII","status":"REVIEW_REQUIRED","scope":"Branch-indexed third-engine natal placements, with explicit school and time-convention differences","charts":{},"checks":{},"limitations":["Star naming may differ across engines; literal differences do not by themselves prove incorrect placements.","Independent code genealogy has not been established by line-level inspection.","The comparison is natal, not dynamic monthly traversal replication."]}
for key,thirdkey in (("xu","xuApparentSolar"),("hai","haiCivil")):
 a=first[key];b=third[thirdkey]
 aa={p["earthlyBranch"]:p for p in a["palaces"]}
 bb={p["stemBranch"][-1]:p for p in b["palaces"]}
 assert set(aa)==set(bb)==set(branches)
 def names(stars):
    return [s.get("name",str(s)) if isinstance(s,dict) else str(s) for s in stars]
 rows=[]
 for branch in branches:
    left=aa[branch];right=bb[branch]
    major=names(left.get("majorStars") or [])
    minor=names(left.get("minorStars") or [])
    rightstars=right["stars"] or []
    rows.append({"branch":branch,"iztroPalace":left["name"],"thirdPalace":right["name"],"palaceNameEqual":left["name"]==right["name"],"iztroStem":left["heavenlyStem"],"thirdStem":right["stemBranch"][0],"stemEqual":left["heavenlyStem"]==right["stemBranch"][0],"iztroMajorStars":major,"iztroMinorStars":minor,"thirdStars":rightstars,"majorStarsMissingFromThird":[s for s in major if s not in rightstars],"minorStarsMissingFromThird":[s for s in minor if s not in rightstars],"thirdStarsAbsentFromIztroMajorMinor":[s for s in rightstars if s not in major+minor]})
 report["charts"][key]={"iztroLifeBranch":a["soulBranch"],"iztroBodyBranch":a["bodyBranch"],"thirdLifeBranch":b["ming"][-1],"thirdBodyBranch":b["body"],"lifeBranchEqual":a["soulBranch"]==b["ming"][-1],"bodyBranchEqual":a["bodyBranch"]==b["body"],"palaceNameMatches":sum(x["palaceNameEqual"] for x in rows),"stemMatches":sum(x["stemEqual"] for x in rows),"majorStarPlacementsMissingFromThird":sum(len(x["majorStarsMissingFromThird"]) for x in rows),"minorStarPlacementsMissingFromThird":sum(len(x["minorStarsMissingFromThird"]) for x in rows),"thirdStarExtras":sum(len(x["thirdStarsAbsentFromIztroMajorMinor"]) for x in rows),"rows":rows}
     # Birth-year transformations: compare stars tagged by natal mutagen (禄权科忌).
    mutations={"禄":"禄","权":"权","科":"科","忌":"忌"}
    left_hua={}
    for row in a["palaces"]:
        for star in (row.get("majorStars") or [])+(row.get("minorStars") or []):
            if not isinstance(star,dict):continue
            for marker in star.get("mutagen",[]) if isinstance(star.get("mutagen"),list) else [star.get("mutagen")]:
                if marker in mutations:left_hua[star["name"]]=marker
    right_hua=b["birthTransformations"]
    report["charts"][key]["iztroBirthTransformations"]=left_hua
    report["charts"][key]["thirdBirthTransformations"]=right_hua
    report["charts"][key]["birthTransformationDifferences"]={star:{"iztro":left_hua.get(star),"third":right_hua.get(star)} for star in set(left_hua)|set(right_hua) if left_hua.get(star)!=right_hua.get(star)}
    report["checks"][key+"TwelveBranches"]=True
report["status"]="PASS_WITH_DIFFERENCES" if all(report["checks"].values()) else "FAIL"
dest=root/"evidence/phase47-palace-adjudication.json";dest.write_text(json.dumps(report,ensure_ascii=False,indent=2)+"\n")
print(json.dumps({"status":report["status"],"summary":{k:{a:v[a] for a in ("lifeBranchEqual","bodyBranchEqual","palaceNameMatches","stemMatches","majorStarPlacementsMissingFromThird","minorStarPlacementsMissingFromThird","thirdStarExtras")} for k,v in report["charts"].items()}},ensure_ascii=False,indent=2))

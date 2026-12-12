"""Phase XLVII provenance and dynamic-capability gate; inspect pinned third-party source."""
import ast,json,pathlib,sys
root=pathlib.Path(__file__).resolve().parents[1]
source=root/"results/third-party-bazi-ziwei/scripts/chart.py"
tree=ast.parse(source.read_text())
functions={n.name for n in tree.body if isinstance(n,(ast.FunctionDef,ast.AsyncFunctionDef))}
imports=[]
for n in tree.body:
 if isinstance(n,ast.Import):imports.extend(a.name for a in n.names)
 if isinstance(n,ast.ImportFrom):imports.append(n.module)
assert not any("iztro" in x.lower() for x in imports)
assert {"ziwei_chart","ziwei_decades","year_month_pillars","build"}.issubset(functions)
raw=source.read_text()
fn=next(n for n in tree.body if isinstance(n,ast.FunctionDef) and n.name=="build")
called={n.func.id for n in ast.walk(fn) if isinstance(n,ast.Call) and isinstance(n.func,ast.Name)}
assert {"ziwei_chart","ziwei_decades","year_month_pillars"}.issubset(called)
# Inspect the actual build() return structure: annual/monthly BaZi pillars are
# distinct from Zi Wei natal palaces and decade boundaries.
build_source=ast.get_source_segment(raw,fn)
assert '"ziwei"' in build_source and '"year"' in build_source
assert "year_month_pillars" in build_source
report={"phase":"XLVII","status":"PROVENANCE_PARTIAL_DYNAMIC_BLOCKED","sourceCommit":"955ca0b028381212495b666284d2fd0ecb39a922","imports":imports,"implementedFunctions":sorted(functions),"buildCalls":sorted(called),"provenance":{"separatePythonImplementation":True,"importsIztro":False,"algorithmicallyIndependentDerivation":"UNPROVEN","reason":"Native code and absence of iztro dependency do not establish origin of placement tables or validation fixtures."},"dynamic":{"yearMonthPillars":"PRESENT_BAZI_SOLAR_TERM_MONTHS","ziweiNatalChart":"PRESENT","ziweiDecades":"PRESENT","ziweiMonthlyPalaceTraversal":"NOT_IMPLEMENTED_IN_BUILD","phase43ExactTripleReplication":"NOT_TESTABLE_WITH_THIS_ENGINE_AS_IS","reason":"The year_month_pillars() function emits solar-term-based stem-branch months, not a Zi Wei monthly palace/flow transformation traversal. Treating these as equivalent would be a category error."},"nextGate":"Find or implement an independently sourced, explicitly specified Zi Wei monthly palace traversal; verify its formulas and lineage before comparing the full 2017-2051 population."}
out=root/"evidence/phase47-provenance-dynamic-gate.json"
out.write_text(json.dumps(report,ensure_ascii=False,indent=2)+"\n")
print(json.dumps({"status":report["status"],"dynamic":report["dynamic"]},ensure_ascii=False))

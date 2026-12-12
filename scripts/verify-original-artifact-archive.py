#!/usr/bin/env python3
"""Verify the five outstanding Star originals against the recovery archive.

Usage: python scripts/verify-original-artifact-archive.py /path/to/star_recovered_original_phase_artifacts.zip
This script is read-only. It does not rewrite original artifacts.
"""
import hashlib
import pathlib
import sys
import zipfile

EXPECTED = {
    "ziwei-dated-results.zip": ("15357", "09a8dd361f51168b787d90871f082f15744ea7d4506eafe6b5993f73be63abbe", "b9d174dcaeffd669f04d8b05e07217c0fe968514"),
    "ziwei-monthly-results.zip": ("15095", "8dcf0e51810bee24f5b037d6026eb642974fbfb541d0953ba7339b0b11c5a7cd", "126d0807ebccbd7af13d4ca8c618106d4c316491"),
    "ziwei-results.zip": ("13339", "98b54ac872ccb79e4ea6e21210589595d427f7b21e6902ad0c20344595bd2ca1", "904746e0210eec47670cd9a7ec1dec43e19e4f63"),
    "ziwei_engine_audit_bundle.zip": ("4787", "cc46a771864ce1e1332d8d9577672e121365c981a5f40928f1aeca7227b7ec39", "ed151416d1fc1457a54ccfe4e85e91ede74881fd"),
    "ziwei_phase30_60_configuration_traversals.csv": ("139331", "8867f3346e12c8cc00f26bad1cff0cc1561818121aa91e24144f994620ad6ef1", "e07810eb7b387c5c55253834ec7624a4f7ccf0cd"),
}

def blob_sha(data):
    return hashlib.sha1(b"blob " + str(len(data)).encode("ascii") + b"\0" + data).hexdigest()

def main():
    if len(sys.argv) != 2:
        raise SystemExit("Usage: verify-original-artifact-archive.py RECOVERY.zip")
    archive = pathlib.Path(sys.argv[1])
    failures = []
    with zipfile.ZipFile(archive) as z:
        for name, (size, sha256, git_blob) in EXPECTED.items():
            try:
                data = z.read(name)
                actual = (str(len(data)), hashlib.sha256(data).hexdigest(), blob_sha(data))
                ok = actual == (size, sha256, git_blob)
            except KeyError:
                ok = False
            print(("PASS" if ok else "FAIL") + " " + name)
            if not ok:
                failures.append(name)
    print(f"{len(EXPECTED)-len(failures)}/{len(EXPECTED)} outstanding source entries verified")
    return int(bool(failures))

if __name__ == "__main__":
    sys.exit(main())

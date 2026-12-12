#!/usr/bin/env python3
"""Restore missing original-artifacts from the recovered ZIP, byte-for-byte.

Requires GITHUB_TOKEN with Contents: read/write access to the private repository.
Usage: GITHUB_TOKEN=... python scripts/restore-original-artifacts.py recovery.zip
Only creates absent paths. Verifies all 52 ZIP entries against remote Git blob hashes.
Never changes repository visibility, creates releases, or overwrites existing files.
"""
import base64
import hashlib
import json
import os
import sys
import urllib.error
import urllib.request
import zipfile

REPO = "JonathanAkaJD/star"
BRANCH = "main"
PREFIX = "original-artifacts/"
API = "https://api.github.com/repos/" + REPO

def git_sha(data):
    return hashlib.sha1(b"blob " + str(len(data)).encode() + b"\0" + data).hexdigest()

def request(method, endpoint, payload=None):
    token = os.environ.get("GITHUB_TOKEN")
    if not token:
        raise RuntimeError("Set GITHUB_TOKEN with private repository Contents read/write permission")
    data = None if payload is None else json.dumps(payload).encode()
    req = urllib.request.Request(API + endpoint, data=data, method=method, headers={
        "Authorization": "Bearer " + token,
        "Accept": "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
        "Content-Type": "application/json",
        "User-Agent": "Star-original-artifact-custody",
    })
    with urllib.request.urlopen(req, timeout=60) as response:
        return json.load(response)

def main():
    if len(sys.argv) != 2:
        raise SystemExit("Usage: restore-original-artifacts.py recovery.zip")
    with zipfile.ZipFile(sys.argv[1]) as z:
        originals = {n: z.read(n) for n in z.namelist() if n != "MANIFEST.json" and not n.endswith("/")}
    if len(originals) != 52:
        raise RuntimeError("Expected 52 original artifacts, got " + str(len(originals)))
    ref = request("GET", "/git/ref/heads/" + BRANCH)
    parent = ref["object"]["sha"]
    commit = request("GET", "/git/commits/" + parent)
    tree = request("GET", "/git/trees/" + commit["tree"]["sha"] + "?recursive=1")
    if tree.get("truncated"):
        raise RuntimeError("GitHub returned a truncated tree")
    existing = {entry["path"]: entry["sha"] for entry in tree["tree"] if entry["type"] == "blob"}
    missing = []
    for name, data in sorted(originals.items()):
        target = PREFIX + name
        sha = git_sha(data)
        if target in existing:
            if existing[target] != sha:
                raise RuntimeError("Existing file differs from recovered original: " + target)
            print("VERIFIED", target, sha)
        else:
            missing.append((target, data, sha))
    if not missing:
        print("All 52 originals already preserved.")
        return
    print("Missing original files:", len(missing))
    entries = []
    for target, data, sha in missing:
        blob = request("POST", "/git/blobs", {
            "content": base64.b64encode(data).decode("ascii"), "encoding": "base64"
        })
        if blob["sha"] != sha:
            raise RuntimeError("Blob mismatch for " + target)
        entries.append({"path": target, "mode": "100644", "type": "blob", "sha": sha})
        print("UPLOADED BLOB", target, sha)
    new_tree = request("POST", "/git/trees", {
        "base_tree": commit["tree"]["sha"], "tree": entries
    })
    new_commit = request("POST", "/git/commits", {
        "message": "Restore remaining original Star research artifacts byte-for-byte",
        "tree": new_tree["sha"], "parents": [parent]
    })
    request("PATCH", "/git/refs/heads/" + BRANCH, {
        "sha": new_commit["sha"], "force": False
    })
    verify_tree = request("GET", "/git/trees/" + new_tree["sha"] + "?recursive=1")
    verified = {x["path"]: x["sha"] for x in verify_tree["tree"] if x["type"] == "blob"}
    for name, data in originals.items():
        target = PREFIX + name
        if verified.get(target) != git_sha(data):
            raise RuntimeError("Post-commit verification failed: " + target)
    print("SUCCESS: 52/52 exact originals preserved. Commit:", new_commit["sha"])

if __name__ == "__main__":
    main()

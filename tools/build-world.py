#!/usr/bin/env python3
"""Download a pinned open release, verify table hashes, export rows for the game's normalizer."""
import argparse, hashlib, io, json, pathlib, tarfile, urllib.request
import pyarrow.parquet as pq

TAG = "data-1.38.2"
REPO = "florentfougeres/OpenFootballBase-Data"
def main():
    p=argparse.ArgumentParser()
    p.add_argument("--archive", type=pathlib.Path)
    p.add_argument("--out", type=pathlib.Path, default=pathlib.Path("world-rows.json"))
    a=p.parse_args()
    if a.archive:
        raw=a.archive.read_bytes()
    else:
        url=f"https://github.com/{REPO}/releases/download/{TAG}/openfootballbase-data.tar.gz"
        with urllib.request.urlopen(urllib.request.Request(url,headers={"User-Agent":"Worldtouch-offline-builder"}),timeout=120) as r:
            raw=r.read(100_000_001)
        if len(raw)>100_000_000: raise ValueError("Archive exceeds limit")
    with tarfile.open(fileobj=io.BytesIO(raw),mode="r:gz") as t:
        files={m.name.lstrip("./"):m for m in t.getmembers() if m.isfile()}
        manifests=[n for n in files if n=="manifest.json" or n.endswith("/manifest.json")]
        if len(manifests)!=1: raise ValueError("Manifest not unique")
        root=manifests[0][:-len("manifest.json")]
        def read(path):
            m=files[root+path]
            if m.size>150_000_000: raise ValueError("Table exceeds limit")
            return t.extractfile(m).read()
        manifest=json.loads(read("manifest.json"))
        manifest["tag"]=TAG
        def table(entry):
            data=read(entry["path"])
            if hashlib.sha256(data).hexdigest()!=entry["sha256"].lower(): raise ValueError("SHA mismatch: "+entry["path"])
            result=pq.read_table(io.BytesIO(data))
            if "rows" in entry and result.num_rows!=entry["rows"]: raise ValueError("Row count mismatch")
            return result.to_pylist()
        season=manifest["seasons"]["2026/27"]["files"]
        rows={"manifest":manifest,"squads":table(season["squad"]),"clubs":table(season["club_season"]),"birth":table(manifest["tables"]["birth"])}
        a.out.write_text(json.dumps(rows,ensure_ascii=False,default=str),encoding="utf-8")
        print("Source rows:", {k:len(v) for k,v in rows.items() if k!="manifest"})
if __name__=="__main__": main()

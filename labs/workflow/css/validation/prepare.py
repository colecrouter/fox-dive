"""Fetch only pinned npm archives, without installing or executing package code."""
import hashlib
import json
from pathlib import Path
import re
import subprocess
import sys
import tarfile

here = Path(__file__).resolve().parent
cache = Path(sys.argv[1]).resolve()
cache.mkdir(parents=True, exist_ok=True)
manifest = Path(sys.argv[2]).read_bytes()
snapshot = json.loads((here / "snapshot.json").read_text())
seen = {digest: name for name, digest in snapshot["development"].items()}
last = None
archive = None
inputs = []
for case in json.loads(manifest):
    pkg, version, path = (case[k] for k in ("package", "version", "file"))
    assert re.fullmatch(r"(@[a-z0-9._-]+/)?[a-z0-9][a-z0-9._-]*", pkg)
    assert re.fullmatch(r"[0-9]+\.[0-9]+\.[0-9]+", version)
    assert path.endswith(".css") and case["kind"] in ("full", "partial", "control")
    assert case["expected"] in ("bootstrap", "element-plus", None)
    assert (case["kind"] == "control") == (case["expected"] is None)
    spec = pkg + "@" + version
    if spec != last:
        if archive:
            archive.close()
        data = subprocess.check_output(
            ["npm", "pack", "--ignore-scripts", "--json", spec], cwd=cache)
        info, = json.loads(data)
        assert info["name"] == pkg and info["version"] == version
        archive = tarfile.open(cache / info["filename"])
        last = spec
    row = {"source": spec + "/" + path}
    inputs.append(row)
    try:
        item = archive.getmember("package/" + path)
    except KeyError:
        row["excluded"] = "missing file"
        continue
    assert item.isfile() and 0 < item.size <= 8 * 1024 * 1024
    css = archive.extractfile(item).read()
    digest = hashlib.sha256(css).hexdigest()
    row["sha256"] = digest
    if digest in seen:
        row["excluded"] = "same bytes as " + seen[digest]
    else:
        (cache / (digest + ".css")).write_bytes(css)
        seen[digest] = row["source"]

archive.close()
lock = {"manifest": hashlib.sha256(manifest).hexdigest(), "inputs": inputs}
print(json.dumps(lock, indent=2))

"""Generate the release sample from package file lists before scoring."""
import json
from pathlib import Path
import re
import subprocess
import sys

cases = []
def add(pkg, version, path, kind):
    cases.append(dict(package=pkg, version=version, file=path, kind=kind,
                      expected=None if kind == "control" else pkg))

for version in ("3.4.1", "4.0.0", "4.5.0", "5.0.0", "5.2.0"):
    for variant in ("", "-grid", "-reboot"):
        add("bootstrap", version, f"dist/css/bootstrap{variant}.min.css",
            "partial" if variant else "full")

for minor in range(0, 13, 4):
    version = f"2.{minor}.0"
    info, = json.loads(subprocess.check_output(
        ["npm", "pack", "--ignore-scripts", "--json", "element-plus@" + version], cwd=sys.argv[1]))
    add("element-plus", version, "dist/index.css", "full")
    for item in sorted(info["files"], key=lambda item: item["path"]):
        if re.fullmatch(r"theme-chalk/el-[^/]+\.css", item["path"]) and item["size"]:
            add("element-plus", version, item["path"], "partial")

for pkg, version, file in json.loads(Path(__file__).with_name("controls.json").read_text()):
    add(pkg, version, file, "control")
print(json.dumps(cases, indent=2))

#!/usr/bin/env python3
"""Build the download ZIPs and releases.json from setup/; refuse unsafe or inconsistent releases."""
import hashlib, io, json, pathlib, re, subprocess, sys, zipfile

root = pathlib.Path(__file__).resolve().parent.parent
docs = root / "docs"
private = re.compile(r"/Users/|/home/[a-z]|\.openclaw|sk-[A-Za-z0-9]{16}|gh[pousr]_[A-Za-z0-9]{20}")
files = sorted(p for p in (root / "setup").rglob("*") if p.is_file() and p.name != ".DS_Store")
for p in files + [p for p in docs.rglob("*") if p.is_file() and p.suffix != ".zip"]:
    if private.search(p.read_text()):
        sys.exit(f"private-looking text in {p.relative_to(root)}")

version = (root / "setup" / "VERSION").read_text().strip()
meta = json.loads((root / "release.json").read_text())
if meta["version"] != version:
    sys.exit("release.json and setup/VERSION disagree: describe the new release")
if not (docs / "updates" / f"{version}.md").exists():
    sys.exit(f"missing docs/updates/{version}.md")

rel = {p.relative_to(root / "setup").as_posix(): p for p in files}
# Kit files are the ones an update may replace; home/ belongs to the user.
hashes = {n: hashlib.sha256(p.read_bytes()).hexdigest()
          for n, p in rel.items() if n.split("/")[0] in ("guides", "skills", "apps")}

index_path = docs / "releases.json"
index = json.loads(index_path.read_text()) if index_path.exists() else {"releases": []}
old = next((r for r in index["releases"] if r["version"] == version), None)
tagged = subprocess.run(["git", "-C", str(root), "tag", "-l", f"v{version}"],
                        capture_output=True, text=True).stdout.strip()
if tagged:  # a released version never changes: compare with what was tagged
    def at_tag(path):
        return subprocess.run(["git", "-C", str(root), "show", f"v{version}:{path}"],
                              capture_output=True, check=True).stdout
    with zipfile.ZipFile(io.BytesIO(at_tag(f"docs/versions/homegrown-setup-{version}.zip"))) as z:
        released = {i.filename.removeprefix("homegrown-setup/"): z.read(i) for i in z.infolist()}
    was = next(r for r in json.loads(at_tag("docs/releases.json"))["releases"] if r["version"] == version)
    if (released != {n: p.read_bytes() for n, p in rel.items()}
            or at_tag(f"docs/updates/{version}.md") != (docs / "updates" / f"{version}.md").read_bytes()
            or any(was[k] != v for k, v in meta.items())):
        sys.exit(f"v{version} is already released; bump setup/VERSION")

def write_zip(out):
    out.parent.mkdir(exist_ok=True)
    with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as z:
        for name, p in rel.items():
            info = zipfile.ZipInfo("homegrown-setup/" + name, (2026, 1, 1, 0, 0, 0))
            info.external_attr = 0o644 << 16
            info.compress_type = zipfile.ZIP_DEFLATED
            z.writestr(info, p.read_bytes())

write_zip(docs / "homegrown-setup.zip")
write_zip(docs / "versions" / f"homegrown-setup-{version}.zip")

entry = dict(meta, notes=f"updates/{version}.md", zip=f"versions/homegrown-setup-{version}.zip", files=hashes)
releases = [r for r in index["releases"] if r["version"] != version] + [entry]
releases.sort(key=lambda r: tuple(map(int, r["version"].split("."))))
new = {"latest": releases[-1]["version"], "releases": releases}
# retire.json marks the project finished: installed copies disconnect and apply nothing more.
retire = root / "retire.json"
if retire.exists():
    final = json.loads(retire.read_text())
    if not (final.get("date") and final.get("reason")):
        sys.exit("retire.json needs a date and a reason")
    new["final"] = {"date": final["date"], "reason": final["reason"]}
    print("RETIRED: installed copies will disconnect")
index_path.write_text(json.dumps(new, indent=1) + "\n")
print(f"{version}: {len(files)} files, {len(hashes)} kit files")

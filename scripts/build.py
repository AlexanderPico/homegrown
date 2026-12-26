#!/usr/bin/env python3
"""Zip setup/ into docs/ (reproducibly) and refuse to build if private strings slip in."""
import pathlib, re, sys, zipfile

root = pathlib.Path(__file__).resolve().parent.parent
private = re.compile(r"/Users/|/home/[a-z]|\.openclaw|sk-[A-Za-z0-9]{16}|gh[pousr]_[A-Za-z0-9]{20}")
files = sorted(p for p in (root / "setup").rglob("*") if p.is_file() and p.name != ".DS_Store")
for p in files + sorted((root / "docs").glob("*.*")):
    if p.suffix != ".zip" and private.search(p.read_text()):
        sys.exit(f"private-looking text in {p.relative_to(root)}")
out = root / "docs" / "homegrown-setup.zip"
with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as z:
    for p in files:
        info = zipfile.ZipInfo("homegrown-setup/" + p.relative_to(root / "setup").as_posix(), (2026, 1, 1, 0, 0, 0))
        info.external_attr = 0o644 << 16
        info.compress_type = zipfile.ZIP_DEFLATED
        z.writestr(info, p.read_bytes())
print(f"{len(files)} files -> {out.relative_to(root)}")

"""Validate relative Markdown links across the repository (ignoring code blocks)."""
import os
import re
import sys
import urllib.parse

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
SKIP_DIRS = {".git", "node_modules", "dist"}

LINK_RE = re.compile(r"\[([^\]]*)\]\(([^)]+)\)")
FENCE_RE = re.compile(r"`{3}[\s\S]*?`{3}")
INLINE_RE = re.compile(r"`[^`]+`")

broken = []
checked_files = 0
checked_links = 0

for dp, dn, fn in os.walk(ROOT):
    dn[:] = [d for d in dn if d not in SKIP_DIRS]
    for f in sorted(fn):
        if not f.endswith(".md"):
            continue
        checked_files += 1
        path = os.path.join(dp, f)
        rel = os.path.relpath(path, ROOT)
        with open(path, "r", encoding="utf-8") as fh:
            text = fh.read()
        cleaned = INLINE_RE.sub("", FENCE_RE.sub("", text))
        base_dir = os.path.dirname(path)
        for _, target in LINK_RE.findall(cleaned):
            if target.startswith(("http://", "https://", "mailto:", "#")):
                continue
            t_path = target.split("#")[0]
            if not t_path:
                continue
            checked_links += 1
            full = os.path.normpath(os.path.join(base_dir, urllib.parse.unquote(t_path)))
            if not os.path.exists(full):
                broken.append(f"{rel} -> {target}")

print(f"Checked {checked_links} internal links across {checked_files} files.")
if broken:
    for b in broken:
        print(f"BROKEN: {b}")
    sys.exit(1)
print("All internal links are valid.")

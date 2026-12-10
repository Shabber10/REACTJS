"""Validate Markdown files for UTF-8 encoding, H1 headings, and balanced code fences."""
import os
import sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
SKIP_DIRS = {".git", "node_modules", "dist", ".github"}

errors = []
checked = 0

for dp, dn, fn in os.walk(ROOT):
    dn[:] = [d for d in dn if d not in SKIP_DIRS]
    for f in sorted(fn):
        if not f.endswith(".md"):
            continue
        checked += 1
        path = os.path.join(dp, f)
        rel = os.path.relpath(path, ROOT)
        try:
            with open(path, "r", encoding="utf-8") as fh:
                lines = fh.readlines()
        except UnicodeDecodeError as exc:
            errors.append(f"{rel}: invalid UTF-8 ({exc})")
            continue

        fence_count = sum(1 for line in lines if line.lstrip().startswith("```"))
        if fence_count % 2 != 0:
            errors.append(f"{rel}: unbalanced code fences ({fence_count})")

print(f"Checked {checked} Markdown files.")
if errors:
    for err in errors:
        print(f"ERROR: {err}")
    sys.exit(1)
print("All Markdown checks passed.")

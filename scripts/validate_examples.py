"""Verify every runnable project in examples/ has required manifests and entry files."""
import os
import sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
EXAMPLES_DIR = os.path.join(ROOT, "examples")
REQUIRED = ["package.json", "package-lock.json", "vite.config.js", "index.html", "README.md", "src/App.jsx"]

errors = []
count = 0

if not os.path.isdir(EXAMPLES_DIR):
    print("ERROR: examples/ directory not found.")
    sys.exit(1)

for name in sorted(os.listdir(EXAMPLES_DIR)):
    ex_dir = os.path.join(EXAMPLES_DIR, name)
    if not os.path.isdir(ex_dir):
        continue
    count += 1
    for req in REQUIRED:
        if not os.path.exists(os.path.join(ex_dir, req)):
            errors.append(f"examples/{name}: missing {req}")

print(f"Checked {count} example projects.")
if errors:
    for err in errors:
        print(f"ERROR: {err}")
    sys.exit(1)
print("All example structures are valid.")

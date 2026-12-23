#!/usr/bin/env python3
"""Check every canvas: structure, code fences, command placeholders and variables. Run from the repo root."""
import glob, json, os, re, sys

FILES = ["INTERACTIVE-MAP.canvas", "ANNEXE.canvas"] + sorted(glob.glob("ATTACKS/*.canvas"))
BUILTIN = {"i", "_", "true", "True"}
errors = []


def defined(path):
    return set(re.findall(r"^\$?(\w+)\s*=", open(path, encoding="utf-8").read(), re.M))


known = {"bash": defined("env.sh.example"), "ps": defined("env.ps1.example")}

for f in FILES:
    data = json.load(open(f, encoding="utf-8"))
    ids = [n["id"] for n in data["nodes"]]
    if len(ids) != len(set(ids)):
        errors.append(f"{f}: duplicate node id")
    for e in data["edges"]:
        if e["fromNode"] not in ids or e["toNode"] not in ids:
            errors.append(f"{f}: edge {e['id']} points to a missing node")
    for n in data["nodes"]:
        if n["type"] == "file" and not os.path.exists(n["file"]):
            errors.append(f"{f}: missing file {n['file']}")
        text = n.get("text", "")
        title = text.strip().split("\n")[0][:50]
        if text.count("```") % 2:
            errors.append(f"{f}: unclosed code block in '{title}'")
        for block in re.findall(r"```\w*\n(.*?)```", text, re.S):
            for line in block.split("\n"):
                s = line.strip()
                shell = "bash" if s.startswith(("⚪", "🟣", "🕷")) else "ps" if s.startswith(("🔵", "⚫")) else None
                # msfconsole, Cypher and payload strings do not expand shell variables
                if not shell or "MATCH " in s or f == "ANNEXE.canvas":
                    continue
                if re.search(r"<[A-Za-z_][^<>]{0,40}>", s):
                    errors.append(f"{f}: use a variable, not <...>: {s}")
                if re.search(r"%[a-z_]+%", s):
                    errors.append(f"{f}: use $var, not %var%: {s}")
                for var in re.findall(r"\$\{?([a-z]\w*)", s):
                    if var not in known[shell] and var not in BUILTIN:
                        errors.append(f"{f}: ${var} is missing from env.{'sh' if shell == 'bash' else 'ps1'}.example")

print("\n".join(errors) or f"OK: {len(FILES)} canvases")
sys.exit(1 if errors else 0)

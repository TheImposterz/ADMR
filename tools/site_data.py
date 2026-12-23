#!/usr/bin/env python3
"""Build the data of the interactive map (website, /live/ page) from the canvases. Run from the repo root."""
import collections, json, re

PRESET = {"1": "#fb464c", "2": "#e9973f", "3": "#e0de71", "4": "#44cf6e", "5": "#53dfdd", "6": "#a882ff"}
ABOUT = {
    "NO CREDENTIALS": "You are on the network and nothing else. Scan, find domain controllers, listen.",
    "NO CREDENTIALS VULNS": "Unauthenticated bugs and weak defaults.",
    "GOT USERNAME": "You know valid account names but no secret.",
    "CRACKING HASH": "Turn a captured hash into a password.",
    "MITM (LISTEN & RELAY)": "Poison, coerce and relay authentication.",
    "GOT LOW ACCESS": "A shell on a machine without administrator rights.",
    "NEED CREDENTIALS VULNS": "Bugs that need any valid account.",
    "GOT CREDENTIALS": "A valid domain account. Enumerate everything.",
    "SCCM ABUSE": "Configuration Manager as an attack path.",
    "GOT LOCAL ADMIN ACCESS": "Administrator on a host. Harvest what it holds.",
    "PERMISSIONS ABUSE": "Misconfigured rights on users, groups, computers and OUs.",
    "ADCS ABUSE": "Certificate Services escalation.",
    "LATERAL MOVE": "Use a password, hash, ticket or certificate on the next host.",
    "GOT DOMAIN ADMIN ACCESS": "The domain is yours. Extract its secrets.",
    "KERBEROS DELEGATION ABUSE": "Delegation that lets you impersonate users.",
    "TRUST ABUSE": "Cross into the next domain or forest.",
    "PERSISTANCE": "Keep the access.",
    "HYBRID ENTRA ID": "Between on-premises AD and Entra ID (work in progress).",
}
MARKS = re.compile(r"[#🔥💥🚨🛠️🔴]")


def load(path):
    return json.load(open(path, encoding="utf-8"))


def techniques(path):
    out = []
    for n in sorted(load(path)["nodes"], key=lambda n: (n["x"], n["y"])):
        text = n.get("text", "").strip()
        if n["type"] == "text" and n["height"] >= 150 and text:
            title = " ".join(MARKS.sub("", text.split("\n")[0]).split())
            if title and title not in out:
                out.append(title)
    return out


def build():
    data = load("INTERACTIVE-MAP.canvas")
    nodes = {n["id"]: n for n in data["nodes"]}
    clean = lambda s: " ".join(s.split())
    groups = {clean(n["label"]): n for n in nodes.values() if n["type"] == "group"}
    dot = lambda i: nodes[i]["type"] == "text" and not nodes[i].get("text", "").strip()
    incoming = collections.defaultdict(list)
    for e in data["edges"]:
        incoming[e["toNode"]].append(e)
    name = lambda i: nodes[i]["file"][8:-7] if "file" in nodes[i] else clean(nodes[i].get("label", ""))

    # follow the routing dots back from every destination
    edges = set()
    for n in nodes.values():
        if n["type"] != "file":
            continue
        todo, seen = list(incoming[n["id"]]), set()
        while todo:
            e = todo.pop()
            a = e["fromNode"]
            if not dot(a):
                edges.add((name(a), name(n["id"])))
            elif a not in seen:
                seen.add(a)
                todo += [x for x in incoming[a] if x.get("color") == e.get("color")]

    out, commands = [], set()
    for label, g in groups.items():
        if label not in ABOUT:
            continue
        path = "INTERACTIVE-MAP.canvas" if label == "NO CREDENTIALS" else f"ATTACKS/{label}.canvas"
        colour = g.get("color", "#9aa4b2")
        out.append({"id": label, "x": g["x"], "y": g["y"], "colour": PRESET.get(colour, colour),
                    "about": ABOUT[label], "items": techniques(path)})
        for n in load(path)["nodes"]:
            for block in re.findall(r"```\w*\n(.*?)```", n.get("text", ""), re.S):
                commands |= {l.strip() for l in block.split("\n") if l.strip()[:1] in set("⚪🟣🕷🔵⚫Ⓜ🔴")}
    left = next(n for n in out if n["id"] == "NO CREDENTIALS")
    cols = sorted({n["x"] for n in out if n is not left})
    left["x"] = cols[0] - (cols[1] - cols[0])
    left["y"] = groups["NO CREDENTIALS"]["y"] + groups["NO CREDENTIALS"]["height"] // 2 - 380
    stats = {"commands": len(commands), "canvases": len(out) - 1, "techniques": sum(len(n["items"]) for n in out)}
    return {"nodes": sorted(out, key=lambda n: (n["x"], n["y"])), "edges": sorted(edges), "stats": stats}


if __name__ == "__main__":
    d = build()
    with open("overrides/partials/admr-data.js", "w", encoding="utf-8") as f:
        f.write("window.ADMR=" + json.dumps(d, ensure_ascii=False, separators=(",", ":")) + ";\n")
    print(f"overrides/partials/admr-data.js: {len(d['nodes'])} nodes, {len(d['edges'])} edges, {d['stats']}")

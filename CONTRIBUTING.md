# Contributing to ADMR

Start from the template in `ANNEXE.canvas`. Each attack node has:

1. A title with its tag (🔥 quick win, 💥 CVE, 🚨 can break things, 🛠️ unfinished).
2. **Theory** links and **Tools** links.
3. A `shell` block. Start each command with the emoji of its tool.
4. A **Detection** line: what a defender can see.
5. Its place in the flow: hub → technique → result label → destination canvas. Arrows in the main map take the colour of their destination.

## Commands
- Write `"$variable"` in double quotes, never `<placeholder>`. Reuse the names in `env.sh.example`.
- Add any new variable to `env.sh.example` (bash) or `env.ps1.example` (PowerShell).
- Do not invent syntax: if you have no working command, mark the node 🛠️ and give theory only.

## Before a pull request
```bash
python3 tools/lint.py
```

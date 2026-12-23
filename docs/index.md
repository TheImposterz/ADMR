---

title: ADMR — Active Directory Mindmap Recipes
description: Documentation officielle ADMR — mindmaps, guides et workflows opérationnels pour le pentest Active Directory.
---

# ADMR — Active Directory Mindmap Recipes

> *Compromise, à la carte.*

[![GitHub Repo](https://img.shields.io/badge/GitHub-TheImposterz%2FADMR-black?logo=github)](https://github.com/TheImposterz/ADMR) [![Made with MkDocs Material](https://img.shields.io/badge/MkDocs-Material-blue)](https://squidfunk.github.io/mkdocs-material/)

---

## 🧭 Overview

**ADMR** is an **interactive, Obsidian-based mindmap** for **Active Directory pentesting**.
It organizes actions by **context** and follows a simple pipeline: **input → action → output**.

Built from the field, inspired by the **OCD mindmap** and **Hacker Recipes**, ADMR focuses on **clarity**, **clickability**, and **practical commands** you can run during engagements.

---

## 🚀 Quick Start

```bash
# Clone
git clone https://github.com/TheImposterz/ADMR.git
cd ADMR

# Set your variables once
cp env.sh.example env.sh   # fill it in
source env.sh
```

1. Clone the repo and **open it as an Obsidian vault**.
2. Navigate by **context** depending on your current foothold.
3. Use **theory**, **commands**, and **tools** sections to act quickly.
4. Extend with your **own recipes** as you learn.

> Need the doc site? This page is the entire documentation (one-page). Deploy with GitHub Pages.

---

## 🔣 Variables

Commands use shell variables such as `$domain`, `$user` and `$dc_ip`, so you fill them in once and paste commands as they are.

| Commands | Setup |
|---|---|
| ⚪ 🟣 🕷️ (bash / zsh) | `cp env.sh.example env.sh`, fill it in, `source env.sh` |
| 🔵 ⚫ (PowerShell) | copy `env.ps1.example` to `env.ps1`, fill it in, `. .\env.ps1` |

Run the ⚫ commands from PowerShell: classic `cmd.exe` does not expand `$variable`. The filled-in files are git-ignored because they hold credentials.

---

## 🧩 Mindmap Preview

<img src="assets/img/cover.png" alt="ADMR mindmap preview" />

---

## 🧱 Structure & Logic

### Organized by context

* 🔒 **NO CREDENTIALS VULNS**
* 👤 **GOT USERNAME**
* 🔑 **GOT CREDENTIALS**
* 🌀 **GOT LOW ACCESS**
* 🖥️ **GOT LOCAL ADMIN**
* 🏰 **GOT DOMAIN ADMIN**
* 📜 **ADCS ABUSE**
* 🔓 **CRACKING HASH**
* 🎫 **KERBEROS DELEGATION ABUSE**
* ↔️ **LATERAL MOVE**
* 📡 **MITM (LISTEN & RELAY)**
* ❓ **NEED CREDENTIALS VULNS**
* 🛡️ **PERMISSIONS ABUSE**
* 📌 **PERSISTENCE**
* 🤝 **TRUST ABUSE**
* 🗄️ **SCCM ABUSE**
* ☁️ **HYBRID ENTRA ID** (work in progress)

A result label and its arrows take the colour of the section they lead to. The legend is in `ANNEXE.canvas`.

Each node contains:

* 📚 **Theory** — links to curated resources
* 🛠 **Tools** — tooling used in practice
* 💻 **Command list** — tested commands ready to paste
* 🔖 **Emoji tags** — priority & risk at a glance

---

## 🏷️ Emoji Code System

### Attack Types

* 🔥 Quick wins — easy, fast, low-noise
* 💥 CVE — public vulnerabilities
* 🚨 Can break things — risky/noisy
* 🛠️ Work-in-progress — still maturing

### Tool Tags

* ⚪ Linux commands · ⚫ CMD (Windows) · 🔵 PowerShell · 🟣 Impacket · 🔴 BloodHound · 🕷️ NetExec · Ⓜ️ Metasploit

---

## 🤝 Contributing

We welcome PRs and issues:

* Add techniques, fix typos, improve structure, or add links
* Propose refactors to keep the mindmap practical
* Follow [CONTRIBUTING.md](https://github.com/TheImposterz/ADMR/blob/main/CONTRIBUTING.md) and run `python3 tools/lint.py` before a PR
* Use feature branches (`feat/...`) and write clear commit messages (conventional commits please)

**Open a PR:** [https://github.com/TheImposterz/ADMR/pulls](https://github.com/TheImposterz/ADMR/pulls)
**Open an issue:** [https://github.com/TheImposterz/ADMR/issues](https://github.com/TheImposterz/ADMR/issues)

---

## 👥 Authors

* **Evariste Gwanulaga** ([@bl4ckarch](https://github.com/bl4ckarch))
* **Amine B.** ([@gr0bot](https://github.com/gr0bot))

### Contributors

* **[@Macbucheron1](https://github.com/Macbucheron1)** — ADCS ESC16

---

## 📄 License

Licensed under **GNU GPLv3**.
Use, modify, and share — please credit the authors.

---

## 🙏 Acknowledgments

* **[Orange Cyberdefense — OCD Mindmaps](https://github.com/Orange-Cyberdefense/ocd-mindmaps)**
* **[Hacker Recipes](https://www.thehacker.recipes/)**
* **[HideAndSec](https://hideandsec.sh/books/cheatsheets-82c/page/active-directory/)** by @BlWasp_ — checklist for the 2026 additions
* **[Ecole 2600](https://www.2600.eu/)**
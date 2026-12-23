# ADMR – Active Directory Mindmap Recipes  
> *Compromise, à la carte.*

---

## 📌 Table of Contents  
1. [Overview](#overview)  
2. [Project Goals](#project-goals)  
3. [Mindmap Preview](#mindmap-preview)  
4. [Structure & Logic](#structure--logic)  
5. [How to Use](#how-to-use)  
6. [Emoji Code System](#emoji-code-system)  
7. [Contributing](#contributing)  
8. [Authors](#authors)  
9. [License](#license)  
10. [Acknowledgments](#acknowledgments)

---

## 🧾 Overview  
**ADMR** is an **interactive mindmap** base on obsidian designed to support **Active Directory pentesting**.  
It organizes attacks based on context and follows a clear logic: **input → action → output**.

Inspired by existing projects like the **OCD mindmap** and **Hacker Recipes**, ADMR is built to be more **readable**, **clickable**, and **practical** for real-world use in everyday pentest assessments.

---

## 🎯 Project Goals  
- Structure AD attack paths in a logical and contextualized way  
- Provide a fast, visual, and interactive reference  
- Enable easy access to theory, tools, and tested commands  
- Be offline-ready, customizable, and open-source  
- Save time during engagements with less searching and more acting

---

## 🧩 Mindmap Preview  
![interactive view](assets/img/image.png)  

---

## 🧱 Structure & Logic  

### 🔹 Organized by context:  
Each main node represents a **specific situation** during an engagement. For example:  
- 🔒 **NO CREDENTIALS VULNS**  
- 👤 **GOT USERNAME**  
- 🔑 **GOT CREDENTIALS**  
- 🌀 **GOT LOW ACCESS**  
- 🖥️ **GOT LOCAL ADMIN**  
- 🏰 **GOT DOMAIN ADMIN**  
- 📜 **ADCS ABUSE**  
- 🔓 **CRACKING HASH**  
- 🎫 **KERBEROS DELEGATION ABUSE**  
- ↔️ **LATERAL MOVE**  
- 📡 **MITM (LISTEN & RELAY)**  
- ❓ **NEED CREDENTIALS VULNS**  
- 🛡️ **PERMISSIONS ABUSE**  
- 📌 **PERSISTENCE**  
- 🤝 **TRUST ABUSE**  
- 🗄️ **SCCM ABUSE**  
- ☁️ **HYBRID ENTRA ID** (work in progress)


### 🔹 Each attack includes:  
- 📚 **Theory** → Useful links to quality resources  
- 🛠 **Tools** → Tools used for exploitation  
- 💻 **Command list** → Tested commands ready for use  
- 🔖 **Emoji tags** to assess priority and risk

---

## 💻 How to Use  
- git clone the repo
- Open the folder as Obsidian vault
- Set your variables once (see [Variables](#variables))
- Explore by context depending on your engagement progress
- Review theory, commands, and tools
- Modify or extend with your own findings

## Variables
Commands use shell variables such as `$domain`, `$user` and `$dc_ip`, so you set them once and paste commands as they are.

| Shell | Setup |
|---|---|
| bash / zsh (⚪ 🟣 🕷️) | `cp env.sh.example env.sh`, fill it in, `source env.sh` |
| PowerShell (🔵 ⚫) | copy `env.ps1.example` to `env.ps1`, fill it in, `. .\env.ps1` |

Run the ⚫ commands from a PowerShell prompt: classic `cmd.exe` does not expand `$variable`.

The filled-in files are git-ignored because they hold credentials. Metasploit, Cypher queries and payload strings keep `<...>` placeholders, since shell variables do not expand there.

When adding a command, write `"$variable"` in double quotes, not `<placeholder>`.

---

## Values inside the map (Obsidian plugin)
Run `./obsidian-plugin/install.sh`, enable **ADMR Variables** in Settings, Community plugins, then click the `(x)` icon and type your values. The cards show the filled commands and the copy button copies them. Canvas files are not modified, and values are stored in the git-ignored `env.sh`.

---

## 🔖 Emoji Code System
### Attack Types
- 🔥 Quick wins – Easy, fast, low-noise attacks
- 💥 CVE – Public vulnerabilities
- 🚨 Can break things – Risky or noisy techniques
- 🛠️ Work in progress – Still being tested or improved

### Tool Tags
- ⚪ Linux commands
- ⚫ CMD (Windows)
- 🔵 PowerShell
- 🟣 Impacket
- 🔴 BloodHound
- 🕷️ NetExec
- Ⓜ️ Metasploit

---

## 🤝 Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) and run `python3 tools/lint.py` before a pull request.

We welcome contributions! You can:

- Add new attack techniques  
- Improve existing sections  
- Suggest changes or refactors  
- Fix typos or dead links  
- Enhance structure or styling  

> 📬 Open a pull request or create an issue 💬

---

## 👥 Authors

- **Amine B.** ([@gr0bot](https://github.com/gr0bot))  
- **Evariste Gwanulaga** ([@bl4ckarch](https://github.com/bl4ckarch))

### Contributors

- **[@Macbucheron1](https://github.com/Macbucheron1)** – ADCS ESC16

---

## 📄 License

This project is licensed under the **GNU GENERAL PUBLIC LICENSE Version 3**.  
Feel free to use, modify, and share — just give credit when you do.

---

## 🙏 Acknowledgments

Big thanks to the following for their inspiration and contributions to the field:

- **[Orange Cyberdefense](https://github.com/Orange-Cyberdefense/ocd-mindmaps)** – for the original AD mindmap  
- **[Hacker Recipes](https://www.thehacker.recipes/)** – for structuring practical attack workflows
- **[HideAndSec](https://hideandsec.sh/books/cheatsheets-82c/page/active-directory/)** by @BlWasp_ – used as a checklist for the 2026 additions
- **[Ecole 2600](https://www.2600.eu/)**
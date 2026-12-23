---
title: Active Directory Mindmap Recipes
description: ADMR is an interactive Obsidian mindmap for Active Directory pentesting, with attack paths, theory, tools and copy-ready commands.
hide:
  - navigation
  - toc
---

<div class="admr-hero" markdown>

# ADMR

<p class="admr-tagline">Compromise, à la carte.</p>

<p class="admr-lead">An interactive Obsidian mindmap for Active Directory pentesting.<br>Start from what you have, follow the arrows, reach what you want.</p>

[Get started](#quick-start){ .md-button .md-button--primary }
[:fontawesome-brands-github: View on GitHub](https://github.com/TheImposterz/ADMR){ .md-button }

<p class="admr-pills"><span>Obsidian native</span><span>Offline ready</span><span>Open source, GPLv3</span></p>

</div>

<div class="admr-shot" markdown>
![The ADMR interactive map](assets/img/cover.png)
</div>

## How it works

<div class="admr-flow" markdown>
<div markdown>**Input**<br>What you hold right now: nothing, a username, a password, a hash, a ticket.</div>
<div markdown>**Action**<br>The techniques that apply, with theory, tools and commands.</div>
<div markdown>**Output**<br>What you get, and the canvas to open next.</div>
</div>

## Pick your starting point

Every section has its own colour. A result label and its arrows take the colour of the section they lead to.

### Before you have an account

<div class="admr-grid" markdown>

<div class="admr-card" style="--c:#53dfdd" markdown>
**No credentials vulnerabilities**

Unauthenticated CVEs, exposed services and weak defaults.
</div>

<div class="admr-card" style="--c:#1450f0" markdown>
**Got username**

Spraying, AS-REP roasting and Kerberos tricks.
</div>

<div class="admr-card" style="--c:#e0de71" markdown>
**MITM: listen and relay**

Poisoning, coercion, NTLM and Kerberos relay.
</div>

<div class="admr-card" style="--c:#e9973f" markdown>
**Cracking hash**

Hash formats and the matching hashcat modes.
</div>

</div>

### With access

<div class="admr-grid" markdown>

<div class="admr-card" style="--c:#44cf6e" markdown>
**Got credentials**

Enumeration, BloodHound, roasting and coercion.
</div>

<div class="admr-card" style="--c:#aa8c46" markdown>
**Need credentials vulnerabilities**

CVEs that require a valid account.
</div>

<div class="admr-card" style="--c:#e3e3e3" markdown>
**Got low access**

Local privilege escalation on a first foothold.
</div>

<div class="admr-card" style="--c:#e178e1" markdown>
**Got local admin**

Credential extraction and impersonation.
</div>

<div class="admr-card" style="--c:#a882ff" markdown>
**Lateral move**

Pass the hash, ticket or certificate, and remote execution.
</div>

</div>

### Escalation and domain dominance

<div class="admr-grid" markdown>

<div class="admr-card" style="--c:#324bff" markdown>
**Permissions abuse**

ACL paths, DCSync, shadow credentials and dMSA.
</div>

<div class="admr-card" style="--c:#7806a0" markdown>
**ADCS abuse**

Certificate Services escalation paths.
</div>

<div class="admr-card" style="--c:#32a5ff" markdown>
**Kerberos delegation abuse**

Unconstrained, constrained and resource-based delegation.
</div>

<div class="admr-card" style="--c:#808000" markdown>
**SCCM abuse**

Discovery, secrets, coercion and site takeover.
</div>

<div class="admr-card" style="--c:#fb464c" markdown>
**Got domain admin**

NTDS, backup keys and domain secrets.
</div>

<div class="admr-card" style="--c:#96826e" markdown>
**Trust abuse**

Child to parent, external and forest trusts.
</div>

<div class="admr-card" style="--c:#a5e178" markdown>
**Persistence**

Forged tickets, certificates and directory backdoors.
</div>

<div class="admr-card" style="--c:#2f4f4f" markdown>
**Hybrid Entra ID**

Paths between on-premises AD and Entra ID. Work in progress.
</div>

</div>

## Quick start

```bash
git clone https://github.com/TheImposterz/ADMR.git
```

Open the folder as an **Obsidian vault**, then open `INTERACTIVE-MAP.canvas`.

Commands use variables such as `$domain`, `$user` and `$dc_ip`. Set them once and paste commands as they are.

=== "bash / zsh"

    For the ⚪ 🟣 🕷️ commands.

    ```bash
    cp env.sh.example env.sh   # fill it in
    source env.sh
    ```

=== "PowerShell"

    For the 🔵 ⚫ commands. Classic `cmd.exe` does not expand `$variable`.

    ```powershell
    Copy-Item env.ps1.example env.ps1   # fill it in
    . .\env.ps1
    ```

The filled-in files are ignored by git because they hold credentials.

## Legend

| Attack tag | Meaning |
|:---:|---|
| 🔥 | Quick win: easy, fast, low noise |
| 💥 | Public vulnerability (CVE) |
| 🚨 | Can break things: risky or noisy |
| 🛠️ | Work in progress |

| Tool tag | Meaning |
|:---:|---|
| ⚪ | Linux commands |
| ⚫ | CMD (Windows) |
| 🔵 | PowerShell |
| 🟣 | Impacket |
| 🔴 | BloodHound |
| 🕷️ | NetExec |
| Ⓜ️ | Metasploit |

## Contributing

Add techniques, fix commands, improve the structure or add references. Read [CONTRIBUTING.md](https://github.com/TheImposterz/ADMR/blob/main/CONTRIBUTING.md), run `python3 tools/lint.py`, then open a pull request.

[Open a pull request](https://github.com/TheImposterz/ADMR/pulls){ .md-button }
[Report an issue](https://github.com/TheImposterz/ADMR/issues){ .md-button }

## People

**Authors:** [Evariste Gwanulaga (@bl4ckarch)](https://github.com/bl4ckarch) and [Amine B. (@gr0bot)](https://github.com/gr0bot)

**Contributors:** [@Macbucheron1](https://github.com/Macbucheron1) (ADCS ESC16)

**Thanks to:** [Orange Cyberdefense OCD mindmaps](https://github.com/Orange-Cyberdefense/ocd-mindmaps), [The Hacker Recipes](https://www.thehacker.recipes/), [HideAndSec](https://hideandsec.sh/books/cheatsheets-82c/page/active-directory/) by @BlWasp_ and [Ecole 2600](https://www.2600.eu/).

!!! warning "Authorized use only"
    ADMR is meant for security testing you have written permission to perform.

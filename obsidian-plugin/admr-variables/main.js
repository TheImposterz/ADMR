"use strict";
/* ADMR Variables: shows $variables with your values in rendered code blocks. Canvas and note files are never modified.
   Values live in env.sh at the vault root (git-ignored), the same file your shell loads with `source env.sh`. */
const obsidian = require("obsidian");

const VIEW = "admr-variables";
const SECRET = /password|hash|_key|hexpass|salt/;

/* ---------- env files ---------- */

/** Value of the right-hand side of a shell assignment: handles '...', "...", \x and trailing comments. */
function parseValue(src) {
  let out = "", q = null;
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (q === "'") { if (c === "'") q = null; else out += c; }
    else if (q === '"') {
      if (c === '"') q = null;
      else if (c === "\\" && '\\"$`'.includes(src[i + 1])) out += src[++i];
      else out += c;
    } else if (c === "'" || c === '"') q = c;
    else if (c === "\\") out += src[++i] || "";
    else if (/\s/.test(c)) break;
    else out += c;
  }
  return out;
}

/** [{name, value, group}] from a bash or PowerShell variable file. */
function parseEnv(text) {
  const vars = [];
  let group = "Other";
  for (const line of text.split(/\r?\n/)) {
    const g = line.match(/^#\s*---\s*(.+?)\s*---/);
    if (g) { group = g[1]; continue; }
    const m = line.match(/^\$?([A-Za-z_]\w*)\s*=\s*(.*)$/);
    if (m) vars.push({ name: m[1], value: parseValue(m[2]), group });
  }
  return vars;
}

const shellQuote = (v) => "'" + v.replace(/'/g, "'\\''") + "'";

/** Rewrite env.sh with new values, keeping its comments and order. */
function writeEnv(text, values) {
  const done = new Set();
  const lines = text.replace(/\n+$/, "").split("\n").map((line) => {
    const m = line.match(/^([A-Za-z_]\w*)=/);
    if (!m || !(m[1] in values)) return line;
    done.add(m[1]);
    const comment = line.match(/^[A-Za-z_]\w*=''(\s+#.*)$/);
    return `${m[1]}=${shellQuote(values[m[1]])}${comment ? comment[1] : ""}`;
  });
  for (const [name, value] of Object.entries(values)) if (value && !done.has(name)) lines.push(`${name}=${shellQuote(value)}`);
  return lines.join("\n") + "\n";
}

/* ---------- substitution ---------- */

/** Make a value safe at a position of a command line, so the filled command does what the variable version did. */
function render(value, quote, shell) {
  if (quote === "comment") return value;
  if (shell === "ps") {
    if (quote === '"') return value.replace(/[`"$]/g, "`$&");
    return /^[\w@%+=:,.\\/-]*$/.test(value) ? value : "'" + value.replace(/'/g, "''") + "'";
  }
  if (quote === '"') {
    // "!" triggers history expansion inside double quotes, so it is moved into single quotes
    return value.split("!").map((part) => part.replace(/[\\"$`]/g, "\\$&")).join("\"'!'\"");
  }
  return /^[\w@%+=:,./-]*$/.test(value) ? value : shellQuote(value);
}

/** [{start, end, text}] for every variable of `source` that has a value. */
function replacements(source, values) {
  const out = [];
  let offset = 0;
  for (const line of source.split("\n")) {
    const shell = /^\s*(🔵|⚫)/u.test(line) ? "ps" : "bash";
    let quote = null;
    for (let i = 0; i < line.length; i++) {
      const c = line[i];
      if (quote !== "comment") {
        if (c === (shell === "ps" ? "`" : "\\") && quote !== "'") { i++; continue; }
        if (quote === null && c === "#" && (i === 0 || /\s/.test(line[i - 1]))) { quote = "comment"; continue; }
        if (quote === null && (c === "'" || c === '"')) { quote = c; continue; }
        if (quote === c) { quote = null; continue; }
      }
      if (c !== "$" || quote === "'") continue;
      const m = line.slice(i).match(/^\$(?:\{([A-Za-z_]\w*)\}|([A-Za-z_]\w*))/);
      if (!m) continue;
      const value = values[m[1] || m[2]];
      if (value) {
        const whole = quote === '"' && shell === "bash" && line[i - 1] === '"' && line[i + m[0].length] === '"';
        // a variable that is a whole quoted word reads better as one single-quoted word
        if (whole && /[!\\"$`]/.test(value)) out.push({ start: offset + i - 1, end: offset + i + m[0].length + 1, text: shellQuote(value) });
        else out.push({ start: offset + i, end: offset + i + m[0].length, text: render(value, quote, shell) });
      }
      i += m[0].length - 1;
    }
    offset += line.length + 1;
  }
  return out;
}

/** Apply replacements to consecutive text chunks (syntax highlighting splits a line into many). */
function fillChunks(chunks, values) {
  const reps = replacements(chunks.join(""), values);
  let pos = 0;
  return chunks.map((chunk) => {
    const from = pos, to = (pos += chunk.length);
    let out = "", at = from;
    for (const r of reps) {
      if (r.end <= from || r.start >= to) continue;
      out += chunk.slice(at - from, Math.max(r.start, from) - from);
      if (r.start >= from) out += r.text;
      at = Math.min(r.end, to);
    }
    return out + chunk.slice(at - from);
  });
}

/* ---------- plugin ---------- */

class AdmrVariables extends obsidian.Plugin {
  async onload() {
    this.data = Object.assign({ show: true }, await this.loadData());
    this.values = {};
    this.vars = [];
    this.originals = new WeakMap(); // text node -> {source, written}
    await this.readEnv();

    this.registerView(VIEW, (leaf) => new VariablesView(leaf, this));
    this.addRibbonIcon("variable", "ADMR variables", () => this.openPanel());
    this.addCommand({ id: "open-panel", name: "Open the variables panel", callback: () => this.openPanel() });
    this.addCommand({ id: "toggle", name: "Show or hide values in the map", callback: () => this.setShow(!this.data.show) });
    this.status = this.addStatusBarItem();
    this.updateStatus();

    this.schedule = obsidian.debounce(() => this.apply(), 120, false);
    const observer = new MutationObserver(() => this.schedule());
    observer.observe(document.body, { childList: true, subtree: true });
    this.register(() => observer.disconnect());

    // The built-in copy button keeps the unfilled source, so copy what is on screen instead
    this.registerDomEvent(window, "click", (event) => {
      const button = event.target.closest && event.target.closest(".copy-code-button");
      const code = button && button.parentElement.querySelector("code");
      if (!code || !this.data.show) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      this.apply();
      // no trailing newline: pasting it would run the command at once
      navigator.clipboard.writeText(code.textContent.replace(/\n+$/, ""));
      new obsidian.Notice("Copied with your values");
    }, { capture: true });

    this.app.workspace.onLayoutReady(() => this.apply());
  }

  onunload() {
    this.data.show = false;
    this.apply();
  }

  async readFile(path) {
    const adapter = this.app.vault.adapter;
    return (await adapter.exists(path)) ? adapter.read(path) : "";
  }

  async readEnv() {
    const list = parseEnv(await this.readFile("env.sh.example"));
    const known = new Set(list.map((v) => v.name));
    for (const v of parseEnv(await this.readFile("env.ps1.example")))
      if (!known.has(v.name)) list.push({ ...v, group: "PowerShell commands" });
    for (const v of parseEnv(await this.readFile("env.sh"))) {
      this.values[v.name] = v.value;
      if (!list.some((x) => x.name === v.name)) list.push(v);
    }
    this.vars = list;
  }

  async saveEnv() {
    const current = (await this.readFile("env.sh")) || (await this.readFile("env.sh.example"));
    await this.app.vault.adapter.write("env.sh", writeEnv(current, this.values));
  }

  async setShow(show) {
    this.data.show = show;
    await this.saveData(this.data);
    this.updateStatus();
    this.apply();
  }

  updateStatus() {
    this.status.setText(this.data.show ? "ADMR values: shown" : "ADMR values: hidden");
  }

  apply() {
    for (const code of document.querySelectorAll(".markdown-rendered code")) {
      const nodes = [];
      const walker = document.createTreeWalker(code, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) nodes.push(walker.currentNode);
      const sources = nodes.map((node) => {
        const seen = this.originals.get(node);
        return seen && seen.written === node.nodeValue ? seen.source : node.nodeValue;
      });
      const filled = this.data.show ? fillChunks(sources, this.values) : sources;
      nodes.forEach((node, i) => {
        this.originals.set(node, { source: sources[i], written: filled[i] });
        if (node.nodeValue !== filled[i]) node.nodeValue = filled[i];
      });
    }
  }

  async openPanel() {
    let leaf = this.app.workspace.getLeavesOfType(VIEW)[0];
    if (!leaf) {
      leaf = this.app.workspace.getRightLeaf(false);
      await leaf.setViewState({ type: VIEW, active: true });
    }
    this.app.workspace.revealLeaf(leaf);
  }
}

class VariablesView extends obsidian.ItemView {
  constructor(leaf, plugin) { super(leaf); this.plugin = plugin; }
  getViewType() { return VIEW; }
  getDisplayText() { return "ADMR variables"; }
  getIcon() { return "variable"; }

  async onOpen() {
    const plugin = this.plugin, root = this.contentEl;
    await plugin.readEnv();
    root.empty();
    root.addClass("admr-variables");
    if (!plugin.vars.length) { root.createEl("p", { text: "env.sh.example was not found: open the ADMR folder as your vault." }); return; }
    const save = obsidian.debounce(() => plugin.saveEnv(), 500, true);
    const filter = root.createEl("input", { type: "search", placeholder: "Filter variables", cls: "admr-filter" });
    const bar = root.createDiv({ cls: "admr-bar" });
    const toggle = bar.createEl("button", { text: "Show / hide in map" });
    toggle.onclick = () => plugin.setShow(!plugin.data.show);
    const reveal = bar.createEl("button", { text: "Reveal secrets" });
    const clear = bar.createEl("button", { text: "Clear all", cls: "mod-warning" });
    const rows = [], secrets = [];
    let group = null, box = null;
    for (const v of plugin.vars) {
      if (v.group !== group) {
        group = v.group;
        box = root.createEl("details", { cls: "admr-group" });
        box.open = /Domain|Credentials|Hosts/.test(group);
        box.createEl("summary", { text: group });
      }
      const row = box.createDiv({ cls: "admr-row" });
      row.createEl("label", { text: "$" + v.name });
      const input = row.createEl("input", { type: SECRET.test(v.name) ? "password" : "text" });
      input.value = plugin.values[v.name] || "";
      input.spellcheck = false;
      input.oninput = () => { plugin.values[v.name] = input.value; plugin.schedule(); save(); };
      if (SECRET.test(v.name)) secrets.push(input);
      rows.push({ name: v.name, row, box, input });
    }
    filter.oninput = () => {
      const q = filter.value.toLowerCase().replace("$", "");
      for (const r of rows) r.row.toggle(r.name.toLowerCase().includes(q));
      for (const b of new Set(rows.map((r) => r.box))) {
        const any = rows.some((r) => r.box === b && r.name.toLowerCase().includes(q));
        b.toggle(any);
        if (q && any) b.open = true;
      }
    };
    reveal.onclick = () => { for (const i of secrets) i.type = i.type === "password" ? "text" : "password"; };
    clear.onclick = () => {
      if (!window.confirm("Empty every variable and save env.sh?")) return;
      for (const r of rows) { r.input.value = ""; plugin.values[r.name] = ""; }
      plugin.schedule();
      save();
    };
  }
}

module.exports = AdmrVariables;
module.exports.internals = { parseEnv, writeEnv, replacements, fillChunks };

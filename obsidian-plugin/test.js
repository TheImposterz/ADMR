// Checks the substitution by running the filled commands in real shells. Run: node obsidian-plugin/test.js
const Module = require("module"), { execFileSync } = require("child_process"), assert = require("assert");
const load = Module._load;
Module._load = (name, ...rest) => (name === "obsidian" ? { Plugin: class {}, ItemView: class {} } : load(name, ...rest));
const { parseEnv, writeEnv, replacements, fillChunks } = require("./admr-variables/main.js").internals;

const nasty = `P@ss w0rd!$x'"\`\\ ;|&(end)`;
const values = { domain: "corp.local", user: "jdoe", password: nasty, dc_ip: "10.0.0.1", computer: "WS01" };
const fill = (s) => fillChunks([s], values)[0];
const argv = (cmd, shell) => execFileSync(shell, ["-c", cmd], { encoding: "utf8" });
const lines = [
  `printf '[%s]' "$dc_ip" "$user" "$password"`,
  `printf '[%s]' "$domain"/"$user":"$password"@"$dc_ip"`,
  `printf '[%s]' "$domain/\${user}:$password"`,
  `printf '[%s]' "$domain\\\\$user" "$password" "\${computer}$"`,
  `printf '[%s]' "$computer\\$@$domain"   # it's a comment with $dc_ip`,
];
const env = Object.entries(values).map(([k, v]) => `${k}='${v.replace(/'/g, "'\\''")}'`).join("; ");
let n = 0;
for (const shell of ["bash", "zsh"]) {
  for (const line of lines) {
    try { execFileSync(shell, ["-c", "true"]); } catch { continue; }
    assert.strictEqual(argv(fill(line), shell), argv(`${env}; ${line}`, shell), `${shell}: ${line}\n -> ${fill(line)}`);
    n++;
  }
}
assert.strictEqual(fill(`echo '$user' $unknown "$_" $True`), `echo '$user' $unknown "$_" $True`, "left alone");
assert.strictEqual(fill(`🔵 x /u:"$user" -d $domain`), `🔵 x /u:"jdoe" -d corp.local`);
assert.strictEqual(fillChunks([`nxc "`, "$dc", `_ip" -u "`, "$user", `"`], values).join(""), `nxc "10.0.0.1" -u "jdoe"`, "split by highlighting");
assert.strictEqual(replacements("$dc_ip", {}).length, 0);
assert.strictEqual(fillChunks(['-p "', "$password", '"'], { password: "Summer2026!" }).join(""), "-p 'Summer2026!'");
const saved = writeEnv("# --- Domain ---\ndomain=''   # e.g. corp.local\nuser=''\n", { domain: "a.b", user: nasty });
assert.deepStrictEqual(parseEnv(saved).map((v) => v.value), ["a.b", nasty], saved);
console.log(`OK: ${n} shell comparisons and unit checks`);

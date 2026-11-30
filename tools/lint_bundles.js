#!/usr/bin/env node
// Lists names that a script uses but never defines (ESLint "no-undef"), for assets/app.js and every bundle in assets/js/.
// A page bundle must report nothing that app.js does not: anything extra is a block that page still needs.
//   NODE_PATH=$(npm root -g) node tools/lint_bundles.js
const { ESLint } = require("eslint"), fs = require("fs"), path = require("path");
const A = path.join(__dirname, "..", "public_html", "assets");
let ALLOW = {}; try { ALLOW = JSON.parse(fs.readFileSync(path.join(__dirname, "lint-allow.json"), "utf8")); } catch (e) {}   // names already reviewed per bundle
let globals = {};
try { globals = require(path.join(require.resolve("eslint").replace(/eslint[\\/].*$/, ""), "globals")).browser; } catch (e) {}
(async () => {
  const eslint = new ESLint({ overrideConfigFile: true, overrideConfig: [{ files: ["**/*.js"], languageOptions: { ecmaVersion: 2022, sourceType: "script", globals: { ...globals, libphonenumber: "readonly", turnstile: "readonly", dataLayer: "writable" } }, rules: { "no-undef": "error" } }] });
  const files = [path.join(A, "app.js"), ...fs.readdirSync(path.join(A, "js")).map(f => path.join(A, "js", f))];
  const res = await eslint.lintFiles(files);
  const base = new Set();
  const out = {};
  for (const r of res) {
    const name = path.relative(A, r.filePath);
    const names = [...new Set(r.messages.filter(m => m.ruleId === "no-undef").map(m => m.message.replace(/^'(.*)' is not defined.*/, "$1")))].sort();
    const fatal = r.messages.filter(m => m.fatal).map(m => m.message);
    if (name === "app.js") names.forEach(n => base.add(n));
    out[name] = { undef: names, fatal };
  }
  let bad = 0;
  for (const [n, v] of Object.entries(out)) {
    const extra = v.undef.filter(x => !base.has(x) && !(ALLOW[path.basename(n, ".js")] || []).includes(x));
    if (v.fatal.length) { console.log(n, "PARSE ERROR", v.fatal[0]); bad++; }
    else if (n !== "app.js") { console.log(n.padEnd(22), extra.length ? "MISSING: " + extra.join(", ") : "ok"); if (extra.length) bad++; }
  }
  console.log("app.js itself reports (not counted):", [...base].join(", ") || "nothing");
  process.exit(bad ? 1 : 0);
})();

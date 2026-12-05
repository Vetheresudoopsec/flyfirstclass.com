#!/usr/bin/env node
// Home switches between its own sections in place (About, Services, Listings, Contact, Terms, Privacy). Screenshots of each of those views, and
// the h1 count in the page at each step, for before/after comparison.
//   NODE_PATH=$(npm root -g) node tools/spashots.js /tmp/spa_before
const { chromium } = require("playwright");
const http = require("http"), fs = require("fs"), path = require("path");
const ROOT = process.env.SITE_ROOT || path.join(__dirname, "..", "public_html");
const OUT = process.argv[2] || "/tmp/spa";
fs.mkdirSync(OUT, { recursive: true });
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".avif": "image/avif", ".svg": "image/svg+xml", ".ico": "image/x-icon" };
const srv = http.createServer((q, r) => {
  let f = path.join(ROOT, decodeURIComponent(q.url.split("?")[0]));
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, "index.html");
  if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" });
  r.end(fs.readFileSync(f));
});
(async () => {
  await new Promise(ok => srv.listen(0, ok));
  const base = "http://localhost:" + srv.address().port;
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: "reduce" });
  const p = await ctx.newPage();
  await p.route(/^https?:\/\/(?!localhost)/, r => r.abort());
  await p.route("**/api/**", r => r.fulfill({ status: 404, contentType: "application/json", body: "{}" }));
  await p.addInitScript(() => { try { localStorage.setItem("ffc-consent", "0"); } catch (e) {} });
  await p.goto(base + "/", { waitUntil: "load" });
  await p.waitForTimeout(1500);
  await p.evaluate(() => { const c = document.getElementById("cnb"); if (c) c.hidden = true; });
  const report = {};
  const snap = async name => {
    await p.addStyleTag({ content: "*,*::before,*::after{animation:none!important;transition:none!important}" });
    await p.waitForTimeout(500);
    await p.evaluate(() => scrollTo(0, 0));
    await p.screenshot({ path: path.join(OUT, name + ".png") });
    report[name] = await p.evaluate(() => ({ path: location.pathname + location.hash, h1: [...document.querySelectorAll("h1")].map(h => h.textContent.trim().slice(0, 40)), visibleH1: [...document.querySelectorAll("h1")].filter(h => h.offsetParent).length, title: document.title }));
  };
  await snap("home");
  for (const n of ["about", "services", "listings", "contact", "home"]) {
    await p.click(n === "contact" ? 'header a[href="/contact/"]' : `a[data-n="${n}"]`);
    await p.waitForTimeout(900);
    await snap("view-" + n);
  }
  for (const href of ["/terms/", "/privacy-policy/"]) {
    const a = await p.$(`footer a[href="${href}"]`);
    if (a) { await a.click(); await p.waitForTimeout(900); await snap("view-" + href.replace(/\//g, "")); }
  }
  fs.writeFileSync(path.join(OUT, "report.json"), JSON.stringify(report, null, 1));
  console.log(JSON.stringify(report));
  await browser.close(); srv.close();
})().catch(e => { console.error(e); process.exit(1); });

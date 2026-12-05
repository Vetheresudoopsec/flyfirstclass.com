#!/usr/bin/env node
// Page weight, request and image counts for the main page types, measured against the built site (public_html) with a local server.
// Local files are counted at their gzip size (what the server sends with mod_deflate). Pictures hosted elsewhere (Unsplash, Pexels) cannot be
// fetched from a build machine, so they are counted but not weighed.
//   NODE_PATH=$(npm root -g) node tools/measure.js > /tmp/measure.json
const { chromium } = require("playwright");
const http = require("http"), fs = require("fs"), path = require("path"), zlib = require("zlib");
const ROOT = process.env.SITE_ROOT || path.join(__dirname, "..", "public_html");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".avif": "image/avif", ".svg": "image/svg+xml", ".ico": "image/x-icon", ".woff2": "font/woff2" };
const srv = http.createServer((q, r) => {
  let f = path.join(ROOT, decodeURIComponent(q.url.split("?")[0]));
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, "index.html");
  if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" });
  r.end(fs.readFileSync(f));
});
const PAGES = ["/", "/services/", "/routes/", "/contact/", "/airlines/emirates/", "/airlines/singapore-airlines/"];
const TEXT = /\.(html|js|css|svg|xml|json)$/;
(async () => {
  await new Promise(ok => srv.listen(0, ok));
  const base = "http://localhost:" + srv.address().port;
  const browser = await chromium.launch();
  const out = {};
  for (const device of ["mobile", "desktop"]) {
    for (const u of PAGES) {
      const ctx = await browser.newContext(device === "mobile" ? { viewport: { width: 390, height: 844 }, isMobile: true, deviceScaleFactor: 2 } : { viewport: { width: 1350, height: 940 } });
      const p = await ctx.newPage();
      const reqs = [], errors = [];
      p.on("pageerror", e => errors.push("pageerror: " + e.message));
      p.on("console", m => { if (m.type() === "error") errors.push("console: " + m.text().slice(0, 200)); });
      await p.route("**/*", async r => {
        const url = r.request().url();
        if (!url.startsWith(base)) { reqs.push({ url, ext: true, type: r.request().resourceType() }); return r.abort(); }
        if (url.includes("/api/")) { reqs.push({ url: url.replace(base, ""), api: true }); return r.fulfill({ status: 404, contentType: "application/json", body: "{}" }); }
        const f = path.join(ROOT, decodeURIComponent(url.replace(base, "").split("?")[0]));
        let size = 0;
        try { const b = fs.readFileSync(fs.existsSync(f) && fs.statSync(f).isDirectory() ? path.join(f, "index.html") : f); size = TEXT.test(f) || f.endsWith("/") ? zlib.gzipSync(b).length : b.length; } catch (e) {}
        reqs.push({ url: url.replace(base, ""), bytes: size, type: r.request().resourceType() });
        return r.continue();
      });
      await p.goto(base + u, { waitUntil: "load" });
      await p.waitForTimeout(2500);
      // scroll to the bottom so lazy pictures are requested too
      await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); } scrollTo(0, 0); });
      await p.waitForTimeout(800);
      const dom = await p.evaluate(() => {
        const imgs = [...document.images];
        const vis = e => !!(e.offsetParent || e.getClientRects().length);
        return {
          imgs: imgs.length,
          imgsInVisibleSections: imgs.filter(vis).length,
          noWH: imgs.filter(i => !(i.getAttribute("width") && i.getAttribute("height"))).length,
          noAlt: imgs.filter(i => !i.hasAttribute("alt")).length,
          emptyAlt: imgs.filter(i => i.getAttribute("alt") === "").length,
          lazy: imgs.filter(i => i.loading === "lazy").length,
          h1Total: document.querySelectorAll("h1").length,
          h1Visible: [...document.querySelectorAll("h1")].filter(vis).length,
        };
      });
      const local = reqs.filter(r => !r.ext && !r.api);
      const sum = f => local.filter(f).reduce((a, r) => a + (r.bytes || 0), 0);
      out[device + " " + u] = {
        requests: reqs.filter(r => !r.api).length, localRequests: local.length, externalRequests: reqs.filter(r => r.ext).length,
        externalImages: reqs.filter(r => r.ext && r.type === "image").length,
        localBytes: sum(() => true), htmlBytes: sum(r => r.type === "document"), cssBytes: sum(r => r.type === "stylesheet"), jsBytes: sum(r => r.type === "script"), imgBytes: sum(r => r.type === "image"),
        ...dom, errors: [...new Set(errors)].filter(e => !/ERR_FAILED|Failed to load resource/.test(e)),
      };
      await ctx.close();
    }
  }
  console.log(JSON.stringify(out, null, 1));
  await browser.close(); srv.close();
})().catch(e => { console.error(e); process.exit(1); });

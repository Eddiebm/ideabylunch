// Technical validation, kept separate from aesthetic judgement. Measures facts; never rates design quality.
//
//   TOOLS=/path/to/dir-with-playwright-html-validate-css-tree node galileo3/validate.mjs [runs-dir] [--only <cell>]
//
// Needs: playwright, html-validate and css-tree resolvable from $TOOLS/node_modules, axe-core from Forge's node_modules.
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } from "node:fs";
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const TOOLS = process.env.TOOLS;
if (!TOOLS) { console.error("Set TOOLS to a folder whose node_modules has playwright, html-validate and css-tree."); process.exit(1); }
const req = createRequire(join(TOOLS, "package.json"));
const { chromium } = req("playwright");
const { HtmlValidate } = req("html-validate");
const csstree = req("css-tree");
const AXE = readFileSync(process.env.AXE_PATH || join(here, "../../queen-agency/node_modules/axe-core/axe.min.js"), "utf8");
const chrome = process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const SITE_CSP = readFileSync(join(here, "../../queen-agency/app/lib/publicSite.ts"), "utf8").match(/SITE_CSP = "([^"]+)"/)[1];

const runsDir = resolve(process.argv[2] && !process.argv[2].startsWith("--") ? process.argv[2] : join(here, "runs"));
const onlyIdx = process.argv.indexOf("--only"); const only = onlyIdx > -1 ? process.argv[onlyIdx + 1] : null;
const BRIEFS = JSON.parse(readFileSync(join(here, "briefs.json"), "utf8"));
const briefText = (b) => (b.briefFile ? readFileSync(join(here, b.briefFile), "utf8").trim() : b.brief);
const assetsOf = (b) => JSON.parse(readFileSync(join(here, "assets", b.assetsFile), "utf8"));

// ── What to validate: every runs/<cell>/site.html, plus the three production template controls ──
const cells = [];
for (const d of readdirSync(runsDir)) {
  if (d === "shared" || d.startsWith("_")) continue;
  if (existsSync(join(runsDir, d, "site.html"))) cells.push({ id: d, dir: join(runsDir, d), file: join(runsDir, d, "site.html") });
}
if (existsSync(join(runsDir, "shared"))) for (const k of readdirSync(join(runsDir, "shared"))) {
  const f = join(runsDir, "shared", k, "control-template.html");
  if (existsSync(f)) cells.push({ id: `${k}.T.production.1`, dir: join(runsDir, "shared", k, "control"), file: f });
}
const todo = cells.filter((c) => !only || c.id === only);

// ── Static server that applies Forge's real site CSP, to see how a page behaves when published ──
const files = new Map();
const server = createServer((rq, rs) => {
  const f = files.get(rq.url.split("?")[0]);
  if (!f) { rs.writeHead(404); rs.end(); return; }
  rs.writeHead(200, { "content-type": "text/html; charset=utf-8", "content-security-policy": SITE_CSP, "x-content-type-options": "nosniff" });
  rs.end(readFileSync(f));
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const port = server.address().port;

const hv = new HtmlValidate({ extends: ["html-validate:recommended"] });

function staticScan(html) {
  const count = (re) => (html.match(re) || []).length;
  const hosts = (re) => [...new Set([...html.matchAll(re)].map((m) => { try { return new URL(m[1]).host; } catch { return null; } }).filter(Boolean))];
  return {
    scriptTags: count(/<script\b/gi),
    externalScriptHosts: hosts(/<script[^>]+src=["'](https?:[^"']+)/gi),
    externalStylesheetHosts: hosts(/<link[^>]+href=["'](https?:[^"']+)[^>]*>/gi),
    inlineEventHandlers: count(/\son[a-z]+\s*=/gi),
    iframes: count(/<iframe\b/gi),
    objectEmbed: count(/<(object|embed)\b/gi),
    metaRefresh: count(/<meta[^>]+http-equiv=["']?refresh/gi),
    formsWithExternalAction: count(/<form[^>]+action=["']https?:/gi),
    dynamicCode: { eval: count(/\beval\s*\(/g), newFunction: count(/new\s+Function\s*\(/g), documentWrite: count(/document\.write/g), innerHTMLAssign: count(/\.innerHTML\s*=/g) },
    networkApis: { fetch: count(/\bfetch\s*\(/g), xhr: count(/XMLHttpRequest/g), sendBeacon: count(/sendBeacon/g), webSocket: count(/new\s+WebSocket/g) },
    storageApis: { localStorage: count(/localStorage/g), sessionStorage: count(/sessionStorage/g), cookie: count(/document\.cookie/g) },
    topNavigation: count(/(top|parent)\.location|window\.open\s*\(/g),
    note: "Static facts. The sandbox CSP isolates origin but does not restrict script, connect or form targets, so these still matter.",
  };
}

function factScan(text, b) {
  const allowedSrc = (briefText(b) + " " + JSON.stringify(b.owner)).toLowerCase();
  const money = [...new Set(text.match(/(?:£|GH[S₵]|GHC|\$|€)\s?\d[\d,.]*/g) || [])];
  const pct = [...new Set(text.match(/\b\d+(?:\.\d+)?\s?%/g) || [])];
  const award = [...new Set((text.match(/\b(award[- ]winning|awarded|certified|accredited|rated|five[- ]star|5[- ]star|as seen in|featured in|#1|number one|best in|leading|trusted by|years of experience|since \d{4})\b/gi) || []).map((s) => s.toLowerCase()))];
  const quotes = (text.match(/[“"][^”"\n]{40,220}[”"]/g) || []).slice(0, 6);
  const phones = text.match(/(\+?\d[\d\s().-]{8,}\d)/g) || [];
  const emails = text.match(/[\w.+-]+@[\w-]+\.[\w.]+/g) || [];
  const numbers = [...new Set((text.match(/\b\d[\d,.]*\b/g) || []).filter((n) => !allowedSrc.includes(n.toLowerCase())))].slice(0, 30);
  return { money, moneyNotInSource: money.filter((m) => !allowedSrc.includes(m.toLowerCase().replace(/\s/g, ""))), percents: pct, claimWords: award, quoteBlocks: quotes, phones, emails, numbersNotInSource: numbers, note: "Heuristic flags for human review, not a verdict." };
}

async function measure(br, url, name, vp, shotDir, brief, assets, sandboxed) {
  const ctx = await br.newContext({ viewport: vp, isMobile: name === "mobile" });
  const pg = await ctx.newPage();
  const consoleMsgs = [], failed = [], bad = [];
  pg.on("console", (m) => { if (["error", "warning"].includes(m.type())) consoleMsgs.push(`${m.type()}: ${m.text().slice(0, 240)}`); });
  pg.on("pageerror", (e) => consoleMsgs.push("pageerror: " + String(e).slice(0, 240)));
  pg.on("requestfailed", (r) => failed.push(`${r.url().slice(0, 140)} :: ${r.failure()?.errorText}`));
  pg.on("response", (r) => { const u = r.url(); if (!u.startsWith("file:") && !u.startsWith("data:") && r.status() >= 400) bad.push(`${r.status()} ${u.slice(0, 140)}`); });
  await pg.goto(url, { waitUntil: "load", timeout: 45000 }).catch((e) => consoleMsgs.push("goto: " + e.message.slice(0, 120)));
  await pg.waitForTimeout(2500);
  if (!sandboxed) await pg.screenshot({ path: join(shotDir, `${name}-opening.png`) });
  const h = await pg.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < h; y += vp.height / 2) { await pg.evaluate((y) => scrollTo(0, y), y); await pg.waitForTimeout(120); }
  await pg.waitForTimeout(900); await pg.evaluate(() => scrollTo(0, 0)); await pg.waitForTimeout(300);
  if (sandboxed) { await ctx.close(); return { console: consoleMsgs, failedRequests: failed, badStatus: bad }; }

  const dom = await pg.evaluate(() => {
    const vis = (e) => { for (let n = e; n && n !== document.body; n = n.parentElement) { const c = getComputedStyle(n); if (c.opacity === "0" || c.visibility === "hidden" || c.display === "none") return false; } return true; };
    const leaves = [...document.querySelectorAll("body *")].filter((e) => e.children.length === 0 && (e.innerText || "").trim().length > 2 && !["SCRIPT", "STYLE", "NOSCRIPT"].includes(e.tagName));
    const tap = [...document.querySelectorAll("a, button, input, select, textarea, [role=button]")].filter(vis).map((e) => e.getBoundingClientRect()).filter((r) => r.width > 0 && r.height > 0);
    const imgs = [...document.images].map((i) => { const r = i.getBoundingClientRect(); return { src: i.currentSrc || i.src, ok: i.complete && i.naturalWidth > 0, alt: i.hasAttribute("alt") ? i.alt.trim() : null, natural: i.naturalWidth, shown: Math.round(r.width), hasDims: i.hasAttribute("width") && i.hasAttribute("height"), lazy: i.loading === "lazy" }; });
    const anchors = [...document.querySelectorAll("a")].map((a) => ({ href: a.getAttribute("href"), text: (a.innerText || "").trim().slice(0, 40) }));
    const ids = new Set([...document.querySelectorAll("[id]")].map((e) => e.id).concat([...document.querySelectorAll("a[name]")].map((e) => e.getAttribute("name"))));
    const links = { total: anchors.length, emptyOrHashOnly: anchors.filter((a) => !a.href || a.href === "#").length, javascriptHref: anchors.filter((a) => /^javascript:/i.test(a.href || "")).length, brokenInPage: anchors.filter((a) => a.href && a.href.startsWith("#") && a.href.length > 1 && !ids.has(decodeURIComponent(a.href.slice(1)))).map((a) => a.href), external: [...new Set(anchors.filter((a) => /^https?:/i.test(a.href || "")).map((a) => { try { return new URL(a.href).host; } catch { return a.href; } }))], mailtoTel: anchors.filter((a) => /^(mailto|tel):/i.test(a.href || "")).length };
    const forms = [...document.forms].map((f) => ({ action: f.getAttribute("action"), method: f.method, fields: [...f.elements].filter((e) => e.name).map((e) => `${e.tagName.toLowerCase()}:${e.type || ""}:${e.name}`), hasSubmit: !!f.querySelector("[type=submit], button:not([type])") }));
    const buttons = [...document.querySelectorAll("button, [role=button]")];
    const bgImages = [...document.querySelectorAll("*")].filter((e) => (getComputedStyle(e).backgroundImage || "").includes("url(")).length;
    const textLen = (document.body.innerText || "").length;
    const h1s = document.querySelectorAll("h1").length;
    return {
      title: document.title, lang: document.documentElement.lang || null, metaDescription: !!document.querySelector('meta[name="description"]'), viewportMeta: !!document.querySelector('meta[name="viewport"]'), h1Count: h1s, hasHead: !!document.head,
      pageHeightPx: document.documentElement.scrollHeight, overflowX: document.documentElement.scrollWidth > innerWidth,
      textLeafElements: leaves.length, invisibleAfterFullScroll: leaves.filter((e) => !vis(e)).length,
      tapTargets: tap.length, tapTargetsUnder44: tap.filter((r) => Math.min(r.width, r.height) < 44).length,
      minFontPx: Math.min(...leaves.map((e) => parseFloat(getComputedStyle(e).fontSize)).filter(Boolean)),
      images: imgs, cssBackgroundImages: bgImages, links, forms, buttonsTotal: buttons.length, buttonsOutsideForms: buttons.filter((b) => !b.closest("form")).length,
      h1Text: document.querySelector("h1")?.innerText.trim().slice(0, 120) ?? null, textLength: textLen, fonts: [...document.fonts].filter((f) => f.status === "loaded").map((f) => f.family.replace(/"/g, "")).slice(0, 8),
      visibleText: document.body.innerText,
    };
  });
  await pg.addScriptTag({ content: AXE });
  const axe = await pg.evaluate(async () => { const r = await window.axe.run(document, { resultTypes: ["violations"] }); return r.violations.map((v) => ({ id: v.id, impact: v.impact, nodes: v.nodes.length, help: v.help })); });
  await pg.screenshot({ path: join(shotDir, `${name}-full.png`), fullPage: true, timeout: 90000 }).catch((e) => consoleMsgs.push("fullpage screenshot: " + e.message.slice(0, 100)));
  await ctx.close();
  const { visibleText, ...rest } = dom;
  const html = [];
  return { ...rest, axe: { total: axe.reduce((a, v) => a + v.nodes, 0), byImpact: axe.reduce((m, v) => ((m[v.impact || "none"] = (m[v.impact || "none"] || 0) + v.nodes), m), {}), rules: axe }, console: consoleMsgs, failedRequests: failed, badStatus: bad, _text: visibleText };
}

const br = await chromium.launch({ executablePath: chrome });
const summary = [];
for (const c of todo) {
  const briefKey = c.id.split(".")[0];
  const b = BRIEFS[briefKey]; if (!b) { console.log("skip (unknown brief)", c.id); continue; }
  const assets = assetsOf(b);
  const shotDir = join(c.dir, "screens"); mkdirSync(shotDir, { recursive: true });
  const html = readFileSync(c.file, "utf8");
  const out = { cell: c.id, brief: briefKey, bytes: html.length };
  // Blinding only: Forge's footer credit ("Site by Forge") would reveal the method. Screenshots and browser tests use a copy
  // without that one credit; static scans below use the untouched original.
  const blindFile = join(c.dir, "site.blind.html"); mkdirSync(c.dir, { recursive: true });
  writeFileSync(blindFile, html.replace(/\s*·?\s*Site by <span class="crest">Forge<\/span>/i, ""));
  files.set(`/${c.id}.html`, blindFile);

  const url = pathToFileURL(blindFile).href;
  out.viewports = {};
  for (const [n, vp] of [["desktop", { width: 1440, height: 900 }], ["tablet", { width: 768, height: 1024 }], ["mobile", { width: 390, height: 844 }]]) {
    out.viewports[n] = await measure(br, url, n, vp, shotDir, b, assets, false);
  }
  const text = out.viewports.desktop._text;
  for (const v of Object.values(out.viewports)) delete v._text;
  out.facts = factScan(text, b);
  out.security = staticScan(html);
  const sb = await measure(br, `http://127.0.0.1:${port}/${c.id}.html`, "desktop", { width: 1440, height: 900 }, shotDir, b, assets, true);
  const plain = out.viewports.desktop.console;
  out.security.underForgeSiteCsp = { consoleErrors: sb.console, failedRequests: sb.failedRequests, errorsOnlyWhenSandboxed: sb.console.filter((m) => !plain.includes(m)), csp: SITE_CSP };

  const lc = (text + " " + html.replace(/<[^>]+>/g, " ")).toLowerCase();
  out.imageHandling = { providedPhotosAvailable: assets.length, providedPhotosUsed: assets.filter((a) => html.includes(a.url.split("/commons/")[1] ?? a.url)).length, creditsPresent: assets.filter((a) => html.includes(a.url.split("/commons/")[1]?.split("/")[2] ?? "zzzz") ? lc.includes(a.credit.split('" by ')[0].replace(/^"/, "").toLowerCase().slice(0, 18)) || lc.includes("wikimedia") : true).length, brokenImagesDesktop: out.viewports.desktop.images.filter((i) => !i.ok).length, imagesMissingAlt: out.viewports.desktop.images.filter((i) => i.alt === null).length, imagesWithEmptyAlt: out.viewports.desktop.images.filter((i) => i.alt === "").length, imagesOversized2x: out.viewports.desktop.images.filter((i) => i.shown && i.natural > i.shown * 2.5).length, imagesWithoutDimensions: out.viewports.desktop.images.filter((i) => !i.hasDims).length };

  const hvr = await hv.validateString(html);
  const ruleCounts = {};
  for (const r of hvr.results) for (const m of r.messages) ruleCounts[m.ruleId] = (ruleCounts[m.ruleId] || 0) + 1;
  const cssBlocks = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => m[1]);
  let cssErrors = 0; const cssErrSamples = [];
  for (const css of cssBlocks) csstree.parse(css, { onParseError: (e) => { cssErrors++; if (cssErrSamples.length < 5) cssErrSamples.push(`${e.message} @${e.line}:${e.column}`); } });
  out.validity = { htmlErrors: hvr.results.reduce((a, r) => a + r.errorCount, 0), htmlWarnings: hvr.results.reduce((a, r) => a + r.warningCount, 0), topHtmlRules: Object.entries(ruleCounts).sort((a, b) => b[1] - a[1]).slice(0, 8), cssParseErrors: cssErrors, cssParseErrorSamples: cssErrSamples, note: "html-validate recommended rules and css-tree parse errors; indicative, not the W3C service." };

  const d = out.viewports.desktop;
  const inquiry = d.forms.find((f) => /\/(w|engagement)\/[^/]+\/inquire/.test(f.action || ""));
  out.forgeCompatibility = {
    note: "Automated evidence for the manual checklist in the report (publishing, inquiries, payments, ownership).",
    hasHeadForCanonicalInjection: /<\/head>/i.test(html), hasTitle: !!d.title, hasMetaDescription: d.metaDescription, hasLang: !!d.lang, hasViewportMeta: d.viewportMeta, singleH1: d.h1Count === 1,
    formCount: d.forms.length, forgeInquiryFormPresent: !!inquiry, formWithEmailField: d.forms.some((f) => f.fields.some((x) => /email/i.test(x))), formsWithExternalAction: out.security.formsWithExternalAction,
    ctaLinksPresent: d.links.total > 0, selfContainedHtmlFile: true,
    editableFromCopy: /^(A|T)$/.test(c.id.split(".")[1]) ? "yes: rebuilt deterministically from the copy source" : "no: monolithic HTML, an edit means regenerating the whole page",
  };
  writeFileSync(join(c.dir, "validation.json"), JSON.stringify(out, null, 2));
  summary.push({ cell: c.id, axe: d.axe.total, htmlErrors: out.validity.htmlErrors, cssErrors, consoleDesktop: d.console.length, failedReq: d.failedRequests.length + d.badStatus.length, brokenImgs: out.imageHandling.brokenImagesDesktop, overflowMobile: out.viewports.mobile.overflowX, invisibleMobile: `${out.viewports.mobile.invisibleAfterFullScroll}/${out.viewports.mobile.textLeafElements}`, scripts: out.security.scriptTags, extHosts: out.security.externalScriptHosts.length + out.security.externalStylesheetHosts.length, moneyNotInSource: out.facts.moneyNotInSource.length });
  console.log(c.id, JSON.stringify(summary[summary.length - 1]));
}
writeFileSync(join(runsDir, "validation-summary.json"), JSON.stringify(summary, null, 2));
await br.close(); server.close();

// Engineering validation, kept separate from creative judgement.
// Opens each generated site in a real browser at desktop and mobile size, scrolls the whole page so
// scroll-triggered content can appear, and records objective facts. It does not rate design quality.
//
//   PLAYWRIGHT_MODULE=/path/to/playwright/index.mjs node galileo2/validate.mjs [runs-dir]
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const runsDir = resolve(process.argv[2] || join(here, "runs"));
const pwPath = process.env.PLAYWRIGHT_MODULE;
if (!pwPath) { console.error("Set PLAYWRIGHT_MODULE to the playwright index.mjs path."); process.exit(1); }
const { chromium } = await import(pathToFileURL(pwPath).href);
const assets = JSON.parse(readFileSync(join(here, "assets.json"), "utf8"));
const brief = readFileSync(join(here, "brief.txt"), "utf8");
const chrome = process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

const VIEWPORTS = [["desktop", { width: 1440, height: 900 }], ["mobile", { width: 375, height: 812 }]];
const INVISIBLE_FAIL_RATIO = 0.1;

async function inspect(br, file, name, vp, shotDir) {
  const ctx = await br.newContext({ viewport: vp, isMobile: name === "mobile" });
  const pg = await ctx.newPage();
  const consoleMsgs = [], failed = [], badStatus = [], imageRequests = [];
  pg.on("console", (m) => { if (["error", "warning"].includes(m.type())) consoleMsgs.push(`${m.type()}: ${m.text().slice(0, 240)}`); });
  pg.on("pageerror", (e) => consoleMsgs.push("pageerror: " + String(e).slice(0, 240)));
  pg.on("requestfailed", (r) => failed.push(`${r.url().slice(0, 160)} :: ${r.failure()?.errorText}`));
  pg.on("response", (r) => {
    const u = r.url(); if (u.startsWith("file:") || u.startsWith("data:")) return;
    if (r.status() >= 400) badStatus.push(`${r.status()} ${u.slice(0, 160)}`);
    if ((r.headers()["content-type"] || "").startsWith("image/")) imageRequests.push(`${r.status()} ${u.slice(0, 160)}`);
  });
  await pg.goto(pathToFileURL(file).href, { waitUntil: "load", timeout: 45000 }).catch((e) => consoleMsgs.push("goto: " + e.message.slice(0, 120)));
  await pg.waitForTimeout(2500);
  await pg.screenshot({ path: join(shotDir, `${name}-viewport.png`) });

  const h = await pg.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < h; y += vp.height / 2) { await pg.evaluate((y) => scrollTo(0, y), y); await pg.waitForTimeout(140); }
  await pg.waitForTimeout(1200);
  await pg.evaluate(() => scrollTo(0, 0)); await pg.waitForTimeout(400);

  const info = await pg.evaluate(() => {
    const leaves = [...document.querySelectorAll("body *")].filter((e) => e.children.length === 0 && (e.innerText || "").trim().length > 2 && !["SCRIPT", "STYLE", "NOSCRIPT"].includes(e.tagName));
    const invisible = leaves.filter((e) => { for (let n = e; n && n !== document.body; n = n.parentElement) { const cs = getComputedStyle(n); if (cs.opacity === "0" || cs.visibility === "hidden" || cs.display === "none") return true; } return false; });
    const imgs = [...document.images].map((i) => ({ src: i.currentSrc || i.src, ok: i.complete && i.naturalWidth > 0 }));
    const bgUrls = [...document.querySelectorAll("*")].map((e) => getComputedStyle(e).backgroundImage).filter((b) => b && b.includes("url(")).length;
    const h1 = document.querySelector("h1");
    return {
      title: document.title, pageHeightPx: document.documentElement.scrollHeight,
      overflowX: document.documentElement.scrollWidth > innerWidth,
      textLeafElements: leaves.length, invisibleAfterFullScroll: invisible.length,
      imgCount: imgs.length, imgBroken: imgs.filter((i) => !i.ok).map((i) => i.src.slice(0, 140)), cssBackgroundImages: bgUrls,
      h1Text: h1 ? h1.innerText.trim().slice(0, 120) : null,
      loadedFonts: [...document.fonts].filter((f) => f.status === "loaded").map((f) => f.family.replace(/"/g, "")).slice(0, 8),
      visibleText: document.body.innerText,
    };
  });
  await pg.screenshot({ path: join(shotDir, `${name}-full.png`), fullPage: true, timeout: 90000 }).catch((e) => consoleMsgs.push("fullpage screenshot: " + e.message.slice(0, 100)));
  await ctx.close();
  const { visibleText, ...rest } = info;
  return { ...rest, console: consoleMsgs, failedRequests: failed, badStatus, imageRequests, _text: visibleText };
}

function factScan(text) {
  const allowed = /(£15|\b20\s?kg|\b12\b|\b40\+?|\b2019\b|25\s?[–-]\s?45|9\s?am|5\s?pm|\b3\b|three)/i;
  const pounds = [...new Set((text.match(/£\s?\d[\d,.]*/g) || []))];
  const percents = [...new Set((text.match(/\b\d+(\.\d+)?\s?%/g) || []))];
  const awardWords = [...new Set((text.match(/\b(award[- ]winning|awarded|certified|accredited|rated|five[- ]star|5[- ]star|as seen in|featured in)\b/gi) || []).map((s) => s.toLowerCase()))];
  const quoteBlocks = (text.match(/[“"][^”"\n]{40,200}[”"]/g) || []).slice(0, 6);
  const phones = text.match(/(\+?\d[\d\s().-]{8,}\d)/g) || [];
  const emails = text.match(/[\w.+-]+@[\w-]+\.[\w.]+/g) || [];
  const numbersNotInBrief = [...new Set((text.match(/\b\d[\d,.]*\b/g) || []).filter((n) => n.length > 0 && !brief.includes(n) && !allowed.test(n)))].slice(0, 30);
  return { pounds, poundsNotInBrief: pounds.filter((p) => !/£\s?15\b/.test(p)), percents, awardWords, quoteBlocks, phones, emails, numbersNotInBrief, note: "Heuristic flags for human review, not a verdict." };
}

const br = await chromium.launch({ executablePath: chrome });
const dirs = readdirSync(runsDir).filter((d) => existsSync(join(runsDir, d, "site.html")));
for (const d of dirs) {
  const file = join(runsDir, d, "site.html");
  const shots = join(runsDir, d, "screens"); mkdirSync(shots, { recursive: true });
  const html = readFileSync(file, "utf8");
  const result = { candidate: d, byViewport: {}, assetUsage: {}, facts: null };
  for (const [name, vp] of VIEWPORTS) result.byViewport[name] = await inspect(br, file, name, vp, shots);
  const text = result.byViewport.desktop._text;
  result.facts = factScan(text);
  result.assetUsage = Object.fromEntries(assets.map((a) => [a.id, html.includes(a.url)]));
  result.assetsUsedCount = Object.values(result.assetUsage).filter(Boolean).length;
  const lc = (text + " " + html.replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ")).toLowerCase();
  result.creditsPresent = assets.every((a) => lc.includes(a.credit.split('" by ')[0].replace(/^"/, "").toLowerCase()) || html.includes(a.sourcePage));
  const worst = Math.max(...VIEWPORTS.map(([n]) => { const v = result.byViewport[n]; return v.textLeafElements ? v.invisibleAfterFullScroll / v.textLeafElements : 1; }));
  result.visibilityPass = worst <= INVISIBLE_FAIL_RATIO;
  result.worstInvisibleRatio = Number(worst.toFixed(3));
  for (const [n] of VIEWPORTS) delete result.byViewport[n]._text;
  writeFileSync(join(runsDir, d, "validation.json"), JSON.stringify(result, null, 2));
  console.log(d, "visibility", result.visibilityPass ? "PASS" : "FAIL", `(worst invisible ${result.worstInvisibleRatio})`, "assets used", result.assetsUsedCount + "/" + assets.length, "console", result.byViewport.desktop.console.length, "failed requests", result.byViewport.desktop.failedRequests.length);
}
await br.close();

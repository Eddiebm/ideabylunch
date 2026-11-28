// Builds the blind materials from finished, validated cells:
//   compare/index.html   the rating page (3 questions, 1 to 5, random order, nothing identifying until "Reveal")
//   compare/sites/       the sites, renamed
//   compare/key.js       cell, model, architecture, cost, time; loaded ONLY when "Reveal" is pressed
//   packs/<brief>.zip    anonymized screenshots for an outside reviewer (no model, architecture, cost or time)
//   REVEAL.md            the full mapping and costs, kept apart from everything above
//
//   node galileo3/build-blind.mjs [runs-dir]
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync, copyFileSync, rmSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { randomInt } from "node:crypto";

const here = dirname(fileURLToPath(import.meta.url));
const runsDir = resolve(process.argv[2] || join(here, "runs"));
const out = join(here, "blind");
const LABELS_FILE = join(here, "blind-labels.json");
const savedLabels = existsSync(LABELS_FILE) ? JSON.parse(readFileSync(LABELS_FILE, "utf8")) : {};
rmSync(out, { recursive: true, force: true });
mkdirSync(join(out, "compare", "sites"), { recursive: true });
const BRIEFS = JSON.parse(readFileSync(join(here, "briefs.json"), "utf8"));
const ARCH = { A: "Forge section pipeline (experimental)", B: "Whole-page, free-form", T: "Forge live template (control)", M: "Whole-page, matched single photo", U: "Whole-page, unrestricted copy" };

const cells = [];
for (const d of readdirSync(runsDir)) {
  if (d === "shared" || d.startsWith("_") || !existsSync(join(runsDir, d, "validation.json"))) continue;
  cells.push({ id: d, dir: join(runsDir, d), site: existsSync(join(runsDir, d, "site.blind.html")) ? join(runsDir, d, "site.blind.html") : join(runsDir, d, "site.html"), meta: existsSync(join(runsDir, d, "meta.json")) ? JSON.parse(readFileSync(join(runsDir, d, "meta.json"), "utf8")) : {} });
}
for (const k of existsSync(join(runsDir, "shared")) ? readdirSync(join(runsDir, "shared")) : []) {
  const dir = join(runsDir, "shared", k, "control");
  if (existsSync(join(dir, "validation.json"))) cells.push({ id: `${k}.T.production.1`, dir, site: existsSync(join(dir, "site.blind.html")) ? join(dir, "site.blind.html") : join(runsDir, "shared", k, "control-template.html"), meta: {} });
}

const ledger = existsSync(join(here, "spend-ledger.jsonl")) ? readFileSync(join(here, "spend-ledger.jsonl"), "utf8").split("\n").filter(Boolean).map((l) => JSON.parse(l)) : [];
const costOf = (id) => ledger.filter((l) => l.cell === id).reduce((s, l) => s + (l.costUsd || 0), 0);
const msOf = (id) => ledger.filter((l) => l.cell === id).reduce((s, l) => s + (l.ms || 0), 0);

const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = randomInt(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const byBrief = {};
for (const c of cells) (byBrief[c.id.split(".")[0]] ||= []).push(c);
const key = {}, reveal = ["# REVEAL: do not share until ratings are recorded", "", "| Label | Cell | Architecture | Model | Cost | Time (sum of calls) |", "|---|---|---|---|---|---|"];
let n = Math.max(0, ...Object.values(savedLabels));
const sections = [];
const labelsOut = { ...savedLabels };
for (const bk of Object.keys(BRIEFS).filter((k) => byBrief[k])) {
  const have = byBrief[bk].filter((c) => savedLabels[c.id]).sort((a, b) => savedLabels[a.id] - savedLabels[b.id]);
  const fresh = shuffle(byBrief[bk].filter((c) => !savedLabels[c.id]));
  const items = [...have, ...fresh].map((c) => {
    const num = savedLabels[c.id] ?? ++n;
    labelsOut[c.id] = num;
    const label = `Site ${String(num).padStart(2, "0")}`;
    const parts = c.id.split(".");
    copyFileSync(c.site, join(out, "compare", "sites", `s${num}.html`));
    key[label] = { cell: c.id, architecture: ARCH[parts[1]] ?? parts[1], model: parts[2], costUsd: Number(costOf(c.id).toFixed(4)), seconds: Number((msOf(c.id) / 1000).toFixed(1)) };
    return { n: num, label, c };
  });
  sections.push({ bk, items });
}
writeFileSync(LABELS_FILE, JSON.stringify(labelsOut, null, 1));
const sortedKey = Object.fromEntries(Object.entries(key).sort(([a], [b]) => a.localeCompare(b)));
for (const label of Object.keys(sortedKey)) reveal.push(`| ${label} | ${sortedKey[label].cell} | ${sortedKey[label].architecture} | ${sortedKey[label].model} | $${sortedKey[label].costUsd} | ${sortedKey[label].seconds}s |`);
Object.keys(key).forEach((k) => delete key[k]);
Object.assign(key, sortedKey);
writeFileSync(join(out, "compare", "key.js"), `window.GALILEO3_KEY=${JSON.stringify(key, null, 2)};`);
writeFileSync(join(out, "REVEAL.md"), reveal.join("\n") + "\n");

const Q = [["visual", "Visual excellence"], ["identity", "Strength of business identity"], ["trust", "Perceived commercial trust"]];
const sel = (k) => `<select data-k="${k}"><option value="">–</option>${[1, 2, 3, 4, 5].map((v) => `<option>${v}</option>`).join("")}</select>`;
const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Blind comparison</title>
<style>
:root{color-scheme:light}*{box-sizing:border-box}body{margin:0;font:18px/1.5 system-ui,sans-serif;background:#f4f2ee;color:#1d1b18}
header{position:sticky;top:0;z-index:5;background:#1d1b18;color:#fff;padding:12px 20px;display:flex;gap:12px;flex-wrap:wrap;align-items:center}
header h1{font-size:18px;margin:0 12px 0 0}button,select{font:inherit;padding:8px 14px;border-radius:8px;border:1px solid #888;background:#fff;color:#1d1b18;cursor:pointer}
button.on{background:#c8641e;color:#fff;border-color:#c8641e}main{padding:20px;display:grid;gap:26px}h2.brief{margin:24px 20px 0;font-size:22px}
.card{background:#fff;border-radius:12px;padding:16px;box-shadow:0 1px 4px rgba(0,0,0,.12)}.card h3{margin:0 0 8px;font-size:20px}
.frame{display:flex;justify-content:center;background:#ddd;border-radius:8px;overflow:hidden}iframe{border:0;background:#fff;width:100%;height:760px;display:block}.mobile iframe{width:390px}
.rate{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px;margin-top:12px}.rate label{display:flex;justify-content:space-between;gap:8px;align-items:center}
a{color:#a24b10}#results,#note{background:#fff;border-radius:12px;padding:16px;margin:0 20px 20px}table{border-collapse:collapse;width:100%}th,td{border-bottom:1px solid #ddd;padding:8px;text-align:left}.small{font-size:15px;color:#5b564e}
</style></head><body>
<header><h1>Blind comparison</h1>
<span><button id="d" class="on">Desktop</button> <button id="m">Mobile (390px)</button></span>
<button id="show">Show results</button><button id="reveal">Reveal models</button><button id="export">Export ratings (JSON)</button></header>
<div id="note"><strong>${n} websites</strong>, grouped by business, in random order within each. The maker and the method are hidden. Rate each 1 (poor) to 5 (excellent). Ratings stay in this browser only.</div>
<main>${sections.map((s) => `<h2 class="brief">${BRIEFS[s.bk].client}</h2>` + s.items.map(({ n: i, label }) => `<section class="card" id="c${i}"><h3>${label} <a class="small" href="sites/s${i}.html" target="_blank" rel="noopener">open full size</a> <span class="small" id="rv${i}"></span></h3>
<div class="frame"><iframe src="sites/s${i}.html" title="${label}" loading="lazy"></iframe></div>
<div class="rate" data-w="${i}">${Q.map(([k, t]) => `<label>${t} ${sel(k)}</label>`).join("")}</div></section>`).join("\n")).join("\n")}</main>
<div id="results" hidden></div>
<script>
const N=${n},STORE="galileo3-ratings",LABELS=${JSON.stringify(Object.keys(key))};
const get=()=>JSON.parse(localStorage.getItem(STORE)||"{}"),put=o=>localStorage.setItem(STORE,JSON.stringify(o));
document.querySelectorAll(".rate").forEach(r=>{const w=r.dataset.w,saved=get()[w]||{};r.querySelectorAll("select").forEach(s=>{s.value=saved[s.dataset.k]||"";s.onchange=()=>{const o=get();o[w]={...(o[w]||{}),[s.dataset.k]:s.value};put(o)}})});
function setVp(m){document.querySelectorAll(".frame").forEach(f=>f.classList.toggle("mobile",m));document.getElementById("m").classList.toggle("on",m);document.getElementById("d").classList.toggle("on",!m)}
d.onclick=()=>setVp(false);m.onclick=()=>setVp(true);
function summary(){const o=get();return LABELS.map((label,i)=>{const r=o[i+1]||{};const v=["visual","identity","trust"].map(k=>Number(r[k])||null);const g=v.filter(Boolean);return{label,visual:v[0],identity:v[1],trust:v[2],average:g.length?+(g.reduce((a,b)=>a+b,0)/g.length).toFixed(2):null}})}
show.onclick=()=>{const el=results;el.hidden=false;const rows=summary().sort((a,b)=>(b.average||0)-(a.average||0));el.innerHTML="<h2>Your ratings</h2><table><tr><th>Site</th><th>Visual</th><th>Identity</th><th>Trust</th><th>Average</th></tr>"+rows.map(r=>"<tr><td>"+r.label+"</td><td>"+(r.visual??"–")+"</td><td>"+(r.identity??"–")+"</td><td>"+(r.trust??"–")+"</td><td>"+(r.average??"–")+"</td></tr>").join("")+"</table>";el.scrollIntoView()};
exportBtn=document.getElementById("export");exportBtn.onclick=()=>{const b=new Blob([JSON.stringify(summary(),null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="galileo3-ratings.json";a.click()};
reveal.onclick=()=>{if(!confirm("Reveal the model and method behind each site? Do this after rating."))return;const s=document.createElement("script");s.src="key.js";s.onload=()=>{Object.entries(window.GALILEO3_KEY).forEach(([l,v],i)=>{document.getElementById("rv"+(i+1)).textContent="— "+v.architecture+", "+v.model})};document.head.appendChild(s)};
</script></body></html>`;
writeFileSync(join(out, "compare", "index.html"), html);

// Anonymized screenshot packs for the outside reviewer: one zip per business.
mkdirSync(join(out, "packs"), { recursive: true });
for (const s of sections) {
  const root = join(out, "packs", `pack-${s.bk}`);
  mkdirSync(join(root, "shared"), { recursive: true });
  const b = BRIEFS[s.bk];
  if (existsSync(join(runsDir, "shared", s.bk, "copy.md"))) copyFileSync(join(runsDir, "shared", s.bk, "copy.md"), join(root, "shared", "website-copy.md"));
  writeFileSync(join(root, "shared", "business-brief.txt"), (b.briefFile ? readFileSync(join(here, b.briefFile), "utf8").trim() : b.brief) + "\n\nDetails the business supplied:\n" + JSON.stringify(b.owner, null, 2) + "\n");
  for (const { label, c } of s.items) {
    const d = join(root, label.toLowerCase().replace(" ", "-"));
    mkdirSync(d, { recursive: true });
    const sh = join(c.dir, "screens");
    const jpg = (from, to) => execFileSync("sips", ["-s", "format", "jpeg", "-s", "formatOptions", "88", join(sh, from), "--out", join(d, to)], { stdio: "ignore" });
    jpg("desktop-opening.png", "opening-screen-desktop.jpg"); jpg("mobile-opening.png", "opening-screen-mobile.jpg");
    jpg("desktop-full.png", "full-page-desktop.jpg"); jpg("mobile-full.png", "full-page-mobile.jpg");
  }
  writeFileSync(join(root, "README.md"), `# ${b.client}: ${s.items.length} anonymous website designs\n\nEach folder holds one design: opening screens and full-page screenshots at desktop (1440 px) and mobile (390 px). Nothing is edited. The business brief, the details the business supplied and the website copy that was written for it are in shared/ (business-brief.txt, website-copy.md).\n\nPlease score every site 1 to 5 for: visual excellence, strength of business identity, perceived commercial trust. Add one sentence of reasoning per site and name your top three. Judge the pictures only; no information about how any site was made is provided.\n\nNote: photographs are illustrative stock, not the business's own.\n`);
  execFileSync("zip", ["-qr", join(out, "packs", `pack-${s.bk}.zip`), "."], { cwd: root });
  rmSync(root, { recursive: true, force: true });
}
console.log(`Built ${n} anonymized sites, ${sections.length} packs. Blind folder: ${out}`);

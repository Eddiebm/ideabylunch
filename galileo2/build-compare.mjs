// Builds the anonymized comparison folder from completed, visible generations.
// The model behind each label is NOT in index.html or in the site files. It is in key.js, which loads only
// when you press "Reveal models".
//
//   node galileo2/build-compare.mjs [runs-dir] [out-dir]
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync, copyFileSync, rmSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { randomInt } from "node:crypto";

const here = dirname(fileURLToPath(import.meta.url));
const runsDir = resolve(process.argv[2] || join(here, "runs"));
const outDir = resolve(process.argv[3] || join(here, "compare"));
rmSync(outDir, { recursive: true, force: true });
mkdirSync(join(outDir, "sites"), { recursive: true });

const eligible = [], excluded = [];
for (const d of readdirSync(runsDir).filter((x) => existsSync(join(runsDir, x, "meta.json"))).sort()) {
  const meta = JSON.parse(readFileSync(join(runsDir, d, "meta.json"), "utf8"));
  const vPath = join(runsDir, d, "validation.json");
  const v = existsSync(vPath) ? JSON.parse(readFileSync(vPath, "utf8")) : null;
  const reasons = [];
  if (!meta.completeness.complete) reasons.push("incomplete: " + meta.completeness.failures.join("; "));
  if (!v) reasons.push("not browser-validated");
  else if (!v.visibilityPass) reasons.push(`content stays invisible after scrolling (${v.worstInvisibleRatio})`);
  (reasons.length ? excluded : eligible).push({ d, meta, reasons });
}

for (let i = eligible.length - 1; i > 0; i--) { const j = randomInt(i + 1); [eligible[i], eligible[j]] = [eligible[j], eligible[i]]; }
const key = {};
eligible.forEach((e, i) => {
  const label = `Website ${i + 1}`;
  copyFileSync(join(runsDir, e.d, "site.html"), join(outDir, "sites", `w${i + 1}.html`));
  key[label] = { candidate: e.d, model: e.meta.modelRequested, costUsd: e.meta.actualCostUsd };
});
writeFileSync(join(outDir, "key.js"), `window.GALILEO_KEY=${JSON.stringify(key, null, 2)};window.GALILEO_EXCLUDED=${JSON.stringify(excluded.map((e) => ({ candidate: e.d, model: e.meta.modelRequested, reasons: e.reasons })), null, 2)};`);

const labels = Object.keys(key);
const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Quarry Roast: blind comparison</title>
<style>
:root{color-scheme:light}
*{box-sizing:border-box}body{margin:0;font:16px/1.5 system-ui,sans-serif;background:#f4f2ee;color:#1d1b18}
header{position:sticky;top:0;z-index:5;background:#1d1b18;color:#fff;padding:12px 20px;display:flex;gap:14px;flex-wrap:wrap;align-items:center}
header h1{font-size:18px;margin:0 12px 0 0}
button,select{font:inherit;padding:8px 14px;border-radius:8px;border:1px solid #888;background:#fff;color:#1d1b18;cursor:pointer}
button.on{background:#c8641e;color:#fff;border-color:#c8641e}
main{padding:20px;display:grid;gap:28px}
.card{background:#fff;border-radius:12px;padding:16px;box-shadow:0 1px 4px rgba(0,0,0,.12)}
.card h2{margin:0 0 8px;font-size:20px}
.frame{display:flex;justify-content:center;background:#ddd;border-radius:8px;overflow:hidden}
iframe{border:0;background:#fff;width:100%;height:760px;display:block}
.mobile iframe{width:375px}
.rate{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin-top:12px}
.rate label{display:flex;justify-content:space-between;gap:8px;align-items:center}
a{color:#a24b10}
#results,#note{background:#fff;border-radius:12px;padding:16px;margin:0 20px 20px}
table{border-collapse:collapse;width:100%}th,td{border-bottom:1px solid #ddd;padding:8px;text-align:left}
.small{font-size:14px;color:#5b564e}
</style></head><body>
<header>
<h1>Quarry Roast: blind comparison</h1>
<span id="vp"><button id="d" class="on">Desktop</button> <button id="m">Mobile (375px)</button></span>
<button id="show">Show results</button>
<button id="reveal">Reveal models</button>
<button id="export">Export ratings (JSON)</button>
</header>
<div id="note"><strong>${labels.length} complete, working websites</strong>, in random order, with the maker hidden. Same brief, same instructions, same photos for all. Each opens full size with its link. Rate 1 (poor) to 5 (excellent). Ratings stay in this browser only.
<p class="small" id="excl"></p></div>
<main>
${labels.map((l, i) => `<section class="card" id="c${i + 1}">
<h2>${l} <a class="small" href="sites/w${i + 1}.html" target="_blank" rel="noopener">open full size</a> <span class="small revealed" id="rv${i + 1}"></span></h2>
<div class="frame"><iframe src="sites/w${i + 1}.html" title="${l}" loading="lazy"></iframe></div>
<div class="rate" data-w="${i + 1}">
<label>Looks professional <select data-k="visual"><option value="">–</option>${[1, 2, 3, 4, 5].map((n) => `<option>${n}</option>`).join("")}</select></label>
<label>Feels like this brand <select data-k="brand"><option value="">–</option>${[1, 2, 3, 4, 5].map((n) => `<option>${n}</option>`).join("")}</select></label>
<label>Would trust it with a payment <select data-k="trust"><option value="">–</option>${[1, 2, 3, 4, 5].map((n) => `<option>${n}</option>`).join("")}</select></label>
</div></section>`).join("\n")}
</main>
<div id="results" hidden></div>
<script>
const N=${labels.length},STORE="galileo2-ratings";
const get=()=>JSON.parse(localStorage.getItem(STORE)||"{}");
const put=o=>localStorage.setItem(STORE,JSON.stringify(o));
document.querySelectorAll(".rate").forEach(r=>{const w=r.dataset.w,saved=get()[w]||{};r.querySelectorAll("select").forEach(s=>{s.value=saved[s.dataset.k]||"";s.onchange=()=>{const o=get();o[w]={...(o[w]||{}),[s.dataset.k]:s.value};put(o)}})});
function setVp(m){document.querySelectorAll(".frame").forEach(f=>f.classList.toggle("mobile",m));document.getElementById("m").classList.toggle("on",m);document.getElementById("d").classList.toggle("on",!m)}
document.getElementById("d").onclick=()=>setVp(false);document.getElementById("m").onclick=()=>setVp(true);
function summary(){const o=get();return Array.from({length:N},(_,i)=>{const r=o[i+1]||{};const v=["visual","brand","trust"].map(k=>Number(r[k])||null);const got=v.filter(Boolean);return{label:"Website "+(i+1),visual:v[0],brand:v[1],trust:v[2],average:got.length?+(got.reduce((a,b)=>a+b,0)/got.length).toFixed(2):null}})}
document.getElementById("show").onclick=()=>{const el=document.getElementById("results");el.hidden=false;const rows=summary().sort((a,b)=>(b.average||0)-(a.average||0));el.innerHTML="<h2>Your ratings</h2><table><tr><th>Website</th><th>Professional</th><th>Brand fit</th><th>Trust</th><th>Average</th></tr>"+rows.map(r=>"<tr><td>"+r.label+"</td><td>"+(r.visual??"–")+"</td><td>"+(r.brand??"–")+"</td><td>"+(r.trust??"–")+"</td><td>"+(r.average??"–")+"</td></tr>").join("")+"</table>";el.scrollIntoView()};
document.getElementById("export").onclick=()=>{const b=new Blob([JSON.stringify(summary(),null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="galileo2-ratings.json";a.click()};
document.getElementById("reveal").onclick=()=>{if(!confirm("Reveal which model made each website? Do this after you have rated them."))return;const s=document.createElement("script");s.src="key.js";s.onload=()=>{Object.entries(window.GALILEO_KEY).forEach(([l,v],i)=>{document.getElementById("rv"+(i+1)).textContent="— "+v.model+" ("+v.candidate+")"});const ex=window.GALILEO_EXCLUDED||[];document.getElementById("excl").textContent=ex.length?"Not shown (failed checks): "+ex.map(e=>e.candidate+" "+e.model+": "+e.reasons.join("; ")).join(" | "):""};document.head.appendChild(s)};
</script></body></html>`;
writeFileSync(join(outDir, "index.html"), html);
console.log(`Built ${eligible.length} anonymized sites; excluded ${excluded.length}:`);
for (const e of excluded) console.log(" -", e.d, e.meta.modelRequested, "|", e.reasons.join("; "));

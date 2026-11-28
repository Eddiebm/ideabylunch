// Founder's finalist rating page: the 11 sites ChatGPT ranked highest, in random order within each business.
// No reveal button, no key, no scores shown. Ratings are stored in the browser under their own name.
//
//   node galileo3/build-finalists.mjs
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { randomInt } from "node:crypto";

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "blind", "compare", "sites");
const out = join(here, "blind", "finalists");
mkdirSync(join(out, "sites"), { recursive: true });
const BRIEFS = JSON.parse(readFileSync(join(here, "briefs.json"), "utf8"));
const FINALISTS = { quarry: [9, 10, 5], afia: [17, 13, 14, 21], law: [29, 25, 34, 35] };
const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = randomInt(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const Q = [["visual", "Visual excellence"], ["identity", "Strength of business identity"], ["trust", "Perceived commercial trust"]];
const sel = (k) => `<select data-k="${k}"><option value="">–</option>${[1, 2, 3, 4, 5].map((v) => `<option>${v}</option>`).join("")}</select>`;

const order = [];
const sections = Object.entries(FINALISTS).map(([bk, nums]) => {
  const list = shuffle([...nums]);
  list.forEach((n) => { copyFileSync(join(src, `s${n}.html`), join(out, "sites", `s${n}.html`)); order.push(n); });
  return `<h2 class="brief">${BRIEFS[bk].client}</h2>` + list.map((n) => `<section class="card" id="c${n}"><h3>Site ${String(n).padStart(2, "0")} <a class="small" href="sites/s${n}.html" target="_blank" rel="noopener">open full size</a></h3>
<div class="frame"><iframe src="sites/s${n}.html" title="Site ${n}" loading="lazy"></iframe></div>
<div class="rate" data-w="${n}">${Q.map(([k, t]) => `<label>${t} ${sel(k)}</label>`).join("")}</div></section>`).join("\n");
});

const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Finalists: your independent ratings</title>
<style>
:root{color-scheme:light}*{box-sizing:border-box}body{margin:0;font:20px/1.5 system-ui,sans-serif;background:#f4f2ee;color:#1d1b18}
header{position:sticky;top:0;z-index:5;background:#1d1b18;color:#fff;padding:12px 20px;display:flex;gap:12px;flex-wrap:wrap;align-items:center}
header h1{font-size:20px;margin:0 12px 0 0}button,select{font:inherit;padding:10px 16px;border-radius:8px;border:1px solid #888;background:#fff;color:#1d1b18;cursor:pointer}
button.on{background:#c8641e;color:#fff;border-color:#c8641e}main{padding:20px;display:grid;gap:26px}h2.brief{margin:24px 0 0;font-size:26px}
.card{background:#fff;border-radius:12px;padding:16px;box-shadow:0 1px 4px rgba(0,0,0,.12)}.card h3{margin:0 0 8px;font-size:22px}
.frame{display:flex;justify-content:center;background:#ddd;border-radius:8px;overflow:hidden}iframe{border:0;background:#fff;width:100%;height:780px;display:block}.mobile iframe{width:390px}
.rate{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:10px;margin-top:12px}.rate label{display:flex;justify-content:space-between;gap:8px;align-items:center}
a{color:#a24b10}#results,#note{background:#fff;border-radius:12px;padding:16px;margin:20px}table{border-collapse:collapse;width:100%}th,td{border-bottom:1px solid #ddd;padding:8px;text-align:left}.small{font-size:16px;color:#5b564e}
</style></head><body>
<header><h1>Finalists: your independent ratings</h1>
<span><button id="d" class="on">Desktop</button> <button id="m">Mobile (390px)</button></span>
<button id="show">Show my results</button><button id="export">Export my ratings (JSON)</button></header>
<div id="note"><strong>11 finalist websites</strong>, three businesses, random order inside each. Nobody's earlier scores are shown here and nothing says who or what made any site. Rate each 1 (poor) to 5 (excellent) for visual excellence, strength of business identity and perceived commercial trust. Your ratings stay in this browser only.</div>
<main>${sections.join("\n")}</main>
<div id="results" hidden></div>
<script>
const ORDER=${JSON.stringify(order)},STORE="finalists-founder-ratings";
const get=()=>JSON.parse(localStorage.getItem(STORE)||"{}"),put=o=>localStorage.setItem(STORE,JSON.stringify(o));
document.querySelectorAll(".rate").forEach(r=>{const w=r.dataset.w,saved=get()[w]||{};r.querySelectorAll("select").forEach(s=>{s.value=saved[s.dataset.k]||"";s.onchange=()=>{const o=get();o[w]={...(o[w]||{}),[s.dataset.k]:s.value};put(o)}})});
function setVp(m){document.querySelectorAll(".frame").forEach(f=>f.classList.toggle("mobile",m));document.getElementById("m").classList.toggle("on",m);document.getElementById("d").classList.toggle("on",!m)}
document.getElementById("d").onclick=()=>setVp(false);document.getElementById("m").onclick=()=>setVp(true);
function summary(){const o=get();return ORDER.slice().sort((a,b)=>a-b).map(n=>{const r=o[n]||{};const v=["visual","identity","trust"].map(k=>Number(r[k])||null);const g=v.filter(Boolean);return{site:"Site "+String(n).padStart(2,"0"),visual:v[0],identity:v[1],trust:v[2],average:g.length?+(g.reduce((a,b)=>a+b,0)/g.length).toFixed(2):null}})}
document.getElementById("show").onclick=()=>{const el=document.getElementById("results");el.hidden=false;el.innerHTML="<h2>Your ratings</h2><table><tr><th>Site</th><th>Visual</th><th>Identity</th><th>Trust</th><th>Average</th></tr>"+summary().map(r=>"<tr><td>"+r.site+"</td><td>"+(r.visual??"–")+"</td><td>"+(r.identity??"–")+"</td><td>"+(r.trust??"–")+"</td><td>"+(r.average??"–")+"</td></tr>").join("")+"</table>";el.scrollIntoView()};
document.getElementById("export").onclick=()=>{const b=new Blob([JSON.stringify(summary(),null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="founder-finalist-ratings.json";a.click()};
</script></body></html>`;
writeFileSync(join(out, "index.html"), html);
console.log(`Finalist page built with ${order.length} sites: ${out}/index.html`);

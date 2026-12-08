// Galileo III harness. Runs Forge's own production code unmodified (imported read-only) and routes its
// model calls through one choke point that enforces a hard spending ceiling.
//
//   node galileo3/dist/main.mjs plan                       dry run: worst-case table, nothing sent
//   node galileo3/dist/main.mjs rehearse                   offline rehearsal with a mock model ($0)
//   node galileo3/dist/main.mjs smoke --execute            three tiny calls to check request shapes
//   node galileo3/dist/main.mjs shared --execute           shared copy and direction, plus the template control
//   node galileo3/dist/main.mjs primary --execute          the 36 primary sites (add --only <cell> or --brief <key>)
//   node galileo3/dist/main.mjs matched --execute          follow-up: whole-page with the same single photo A gets
//   node galileo3/dist/main.mjs unrestricted --execute --model <key>
//
// Nothing here writes to Forge. Spending happens only with --execute.
import { readFileSync, writeFileSync, mkdirSync, appendFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { sectionBriefs, composeSection, assemble, dropFlaggedSections } from "../../../queen-agency/app/lib/composedHome";
import { buildSite } from "../../../queen-agency/app/lib/siteBuilder";
import { produceWebsite, evidenceFor } from "../../../queen-agency/app/lib/services";
import { unsupportedIn } from "../../../queen-agency/app/lib/claimCheck";
import { inventTerritories, generateTerritories } from "../../../queen-agency/app/lib/creative-gen";
import { coerceOwnerFacts, ownerEvidence } from "../../../queen-agency/app/lib/ownerFacts";
import { designedText } from "../../../queen-agency/app/lib/designedHome";
import { checkHtmlCompleteness } from "../../app/lib/htmlCompleteness";
import { buildWholePageSite } from "../../../queen-agency-breaker/app/lib/wholePage";

const here = join(dirname(fileURLToPath(import.meta.url)), "..");
const argv = process.argv.slice(2);
const cmd = argv[0] ?? "plan";
const flag = (n: string) => argv.includes(`--${n}`);
const opt = (n: string) => { const i = argv.indexOf(`--${n}`); return i > -1 ? argv[i + 1] : undefined; };
const EXECUTE = flag("execute");

// ── Authorisation ────────────────────────────────────────────────────────────
const CEILING_USD = 25;
const SAFETY_MARGIN_USD = 0.25; // never reserve into the last 25 cents
const B_MAX_TOKENS = 16000; // includes reasoning
const A_SECTION_MAX_TOKENS = 6000; // Forge's own value in composedHome.ts
const REASONING = { effort: "low" };

const MODELS = {
  sonnet: { id: "anthropic/claude-sonnet-5.5", forgeName: "claude-sonnet-5-5" },
  opus: { id: "anthropic/claude-opus-5.5", forgeName: "claude-opus-5-5" },
  gpt: { id: "openai/gpt-6.2-astra", forgeName: "openai/gpt-6.2-astra" },
} as const;
type ModelKey = keyof typeof MODELS;
const MODEL_KEYS = Object.keys(MODELS) as ModelKey[];
const ROUTE: Record<string, string> = { "claude-sonnet-5-5": MODELS.sonnet.id, "claude-opus-5-5": MODELS.opus.id, "claude-haiku-5-5": "anthropic/claude-haiku-5.5", [MODELS.gpt.id]: MODELS.gpt.id, [MODELS.sonnet.id]: MODELS.sonnet.id, [MODELS.opus.id]: MODELS.opus.id };

// ── Prices (OpenRouter catalogue, verified at start) ─────────────────────────
type Price = { inPerM: number; outPerM: number };
const PRICE: Record<string, Price> = {};
async function loadPrices(): Promise<void> {
  const j = (await (await fetch("https://openrouter.ai/api/v1/models")).json()) as { data: { id: string; pricing: { prompt: string; completion: string } }[] };
  for (const m of j.data) PRICE[m.id] = { inPerM: Number(m.pricing.prompt) * 1e6, outPerM: Number(m.pricing.completion) * 1e6 };
  for (const k of MODEL_KEYS) if (!PRICE[MODELS[k].id]) throw new Error(`Model not available on OpenRouter: ${MODELS[k].id}`);
}
const priceOf = (id: string): Price => PRICE[id] ?? { inPerM: 8, outPerM: 40 };
const worstCase = (id: string, inChars: number, maxOut: number) => (Math.ceil(inChars / 3) * priceOf(id).inPerM + maxOut * priceOf(id).outPerM) / 1e6;

// ── Spend ledger: actual spend plus every outstanding reservation ───────────
const LEDGER = join(here, "spend-ledger.jsonl");
const reserved = new Map<number, number>();
let halted = false;
const spentActual = () => (existsSync(LEDGER) ? readFileSync(LEDGER, "utf8").split("\n").filter(Boolean).reduce((s, l) => s + (JSON.parse(l).costUsd || 0), 0) : 0);
const outstanding = () => [...reserved.values()].reduce((a, b) => a + b, 0);
let stageCapUntil: number | null = null; // absolute spend level a capped stage may not pass
const headroom = () => Math.min(CEILING_USD - SAFETY_MARGIN_USD, stageCapUntil ?? Infinity) - spentActual() - outstanding();

// ── State shared with the interceptor ────────────────────────────────────────
const state = { stage: "setup", cell: "setup", dir: join(here, "runs", "_setup"), seq: 0, mock: false, key: "" };
const callLog: unknown[] = [];

function toText(v: unknown): string {
  if (typeof v === "string") return v;
  if (Array.isArray(v)) return v.map((b: { type?: string; text?: string }) => { if (b.type === "text") return b.text ?? ""; throw new Error(`unsupported content block: ${b.type}`); }).join("\n");
  return "";
}

function mockReply(system: string, user: string): string {
  if (/adapt a professionally designed website section/i.test(system)) {
    const content = user.split("CONTENT FOR THIS SECTION")[1]?.split("REFERENCE SECTION:")[0] ?? "";
    const safe = content.replace(/[<>&]/g, " ").replace(/\{\{IMAGE\}\}/g, "").slice(0, 1500);
    const isHero = /\(hero\)/.test(user);
    return `<<<STYLE\n.wrap{padding:64px 24px;background:var(--paper);color:var(--ink)}.wrap h2,.wrap h1{font-size:2.2rem;margin:0 0 16px;color:var(--ink)}.wrap p{font-size:1.1rem;line-height:1.6;max-width:62ch}.wrap .cta{margin-top:20px}\nSTYLE>>>\n<<<BODY\n<section class="wrap">${isHero ? "<h1>Rehearsal headline</h1>" : "<h2>Rehearsal heading</h2>"}<p>${safe.replace(/\n/g, "</p><p>")}</p>{{IMAGE}}{{CTA}}</section>\nBODY>>>`;
  }
  return '{"unsupported":[]}';
}

function installAdapter(key: string): void {
  const real = globalThis.fetch.bind(globalThis);
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
    if (url.startsWith("https://openrouter.ai/")) return real(input, init);
    if (url !== "https://api.anthropic.com/v1/messages") throw new Error(`galileo3: blocked outbound request to ${url}`);

    const body = JSON.parse(String(init?.body)) as { model: string; max_tokens: number; system?: unknown; messages: { role: string; content: unknown }[]; temperature?: number; tools?: unknown[] };
    const routed = ROUTE[body.model];
    if (!routed) throw new Error(`galileo3: no route for model ${body.model}`);
    const system = toText(body.system);
    const messages = [...(system ? [{ role: "system", content: system }] : []), ...body.messages.map((m) => ({ role: m.role, content: toText(m.content) }))];
    const user = body.messages.map((m) => toText(m.content)).join("\n");
    const inChars = JSON.stringify(messages).length;
    const worst = worstCase(routed, inChars, body.max_tokens);
    const seq = ++state.seq;
    const base = { seq, stage: state.stage, cell: state.cell, forgeModel: body.model, routedModel: routed, maxTokens: body.max_tokens, toolsStripped: body.tools?.length ?? 0, worstCaseUsd: Number(worst.toFixed(5)), at: new Date().toISOString() };
    mkdirSync(join(state.dir, "calls"), { recursive: true });
    const stem = join(state.dir, "calls", String(seq).padStart(3, "0"));

    if (state.mock) {
      const text = mockReply(system, user);
      writeFileSync(`${stem}-request.json`, JSON.stringify({ ...base, mock: true, messages }, null, 2));
      return Response.json({ id: "mock", type: "message", role: "assistant", model: body.model, content: [{ type: "text", text }], stop_reason: "end_turn", usage: { input_tokens: 0, output_tokens: 0 } });
    }
    if (headroom() < worst) {
      halted = true;
      callLog.push({ ...base, refused: true, headroomUsd: Number(headroom().toFixed(4)) });
      return Response.json({ error: { type: "budget", message: `galileo3 ceiling: headroom $${headroom().toFixed(3)} < worst case $${worst.toFixed(3)}` } }, { status: 402 });
    }
    reserved.set(seq, worst);
    const orBody: Record<string, unknown> = { model: routed, max_tokens: body.max_tokens, messages, usage: { include: true } };
    if (body.temperature !== undefined) orBody.temperature = body.temperature;
    if (state.stage.startsWith("A-sections") || state.stage === "wholepage") orBody.reasoning = REASONING;
    writeFileSync(`${stem}-request.json`, JSON.stringify({ ...base, openrouterBody: orBody }, null, 2));
    const t0 = Date.now();
    try {
      const res = await real("https://openrouter.ai/api/v1/chat/completions", { method: "POST", headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" }, body: JSON.stringify(orBody) });
      const raw = await res.text();
      const ms = Date.now() - t0;
      writeFileSync(`${stem}-response.json`, raw);
      let j: { choices?: { message?: { content?: string }; finish_reason?: string }[]; usage?: { prompt_tokens?: number; completion_tokens?: number; cost?: number; completion_tokens_details?: { reasoning_tokens?: number } }; provider?: string; id?: string } = {};
      try { j = JSON.parse(raw); } catch { /* error body */ }
      const u = j.usage ?? {};
      const cost = u.cost ?? (res.ok ? ((u.prompt_tokens ?? 0) * priceOf(routed).inPerM + (u.completion_tokens ?? 0) * priceOf(routed).outPerM) / 1e6 : 0);
      const finish = j.choices?.[0]?.finish_reason ?? null;
      appendFileSync(LEDGER, JSON.stringify({ ...base, status: res.status, costUsd: cost, costSource: u.cost != null ? "usage.cost" : "estimated", inTokens: u.prompt_tokens ?? null, outTokens: u.completion_tokens ?? null, reasoningTokens: u.completion_tokens_details?.reasoning_tokens ?? null, finish, provider: j.provider ?? null, ms, generationId: j.id ?? null }) + "\n");
      if (!res.ok) return new Response(raw, { status: res.status, headers: { "content-type": "application/json" } });
      return Response.json({ id: j.id ?? "or", type: "message", role: "assistant", model: body.model, content: [{ type: "text", text: j.choices?.[0]?.message?.content ?? "" }], stop_reason: finish === "length" ? "max_tokens" : "end_turn", usage: { input_tokens: u.prompt_tokens ?? 0, output_tokens: u.completion_tokens ?? 0 } });
    } catch (e) {
      appendFileSync(LEDGER, JSON.stringify({ ...base, status: 0, costUsd: 0, error: String(e).slice(0, 300), ms: Date.now() - t0 }) + "\n");
      throw e;
    } finally {
      reserved.delete(seq);
    }
  }) as typeof fetch;
}

function loadKey(): string {
  // IdeaByLunch's own key only. A shell-level OPENROUTER_API_KEY may belong to another app and is ignored.
  const m = readFileSync(join(here, "..", ".env.local"), "utf8").match(/^OPENROUTER_API_KEY=["']?([^"'\r\n]+)["']?/m);
  if (!m) throw new Error("OPENROUTER_API_KEY not found in ideabylunch/.env.local");
  return m[1]!.trim();
}

// ── Inputs ───────────────────────────────────────────────────────────────────
type Asset = { id: string; url: string; description: string; credit: string; license: string; sourcePage: string };
type BriefDef = { key: string; client: string; type: string; country: string; brief?: string; briefFile?: string; owner: unknown; heroAsset: string; assetsFile: string };
const BRIEFS = JSON.parse(readFileSync(join(here, "briefs.json"), "utf8")) as Record<string, BriefDef>;
const briefText = (b: BriefDef) => (b.briefFile ? readFileSync(join(here, b.briefFile), "utf8").trim() : b.brief!);
const assetsOf = (b: BriefDef): Asset[] => JSON.parse(readFileSync(join(here, "assets", b.assetsFile), "utf8"));
const heroOf = (b: BriefDef): Asset => assetsOf(b).find((a) => a.id === b.heroAsset)!;

function makeCtx(b: BriefDef, territory: unknown) {
  const h = heroOf(b);
  return { client: b.client, brief: briefText(b), territory, owner: coerceOwnerFacts(b.owner), businessType: b.type, country: b.country, engagementId: "galileo3", image: { url: h.url, provider: "unsplash", rights: h.license, attribution: h.credit, sourceLink: h.sourcePage } } as never;
}

// ── Architecture B: whole-page generation (Galileo II prompt, plus the shared copy) ──
function promptB(b: BriefDef, assets: Asset[], homeCopy: string | null): string {
  const facts = ownerEvidence(coerceOwnerFacts(b.owner)).trim();
  return `Create a website for this business.

BUSINESS BRIEF
${briefText(b)}

${facts}
${homeCopy ? `\nWRITTEN COPY FOR THE HOME PAGE\nUse this copy. You may arrange, shorten and style it, but do not add facts that are not in it, the brief or the details above.\n${homeCopy.trim()}\n` : ""}
IMAGES
${assets.length === 1 ? "This photograph is available." : "These photographs are available."} ${assets.length === 1 ? "It is" : "They are"} illustrative stock photograph${assets.length === 1 ? "" : "s"} from Wikimedia Commons, not photographs of ${b.client}, its people, its premises or its work, so do not present them as such. Use them by their exact URLs. Use as many or as few as the design needs.
${assets.map((a, i) => `${i + 1}. ${a.url}\n   ${a.description}`).join("\n")}

RULES
- Use only facts in the brief, the details and the written copy. Do not invent prices, statistics, awards, testimonials, customer names, addresses, contact details, certifications or history. If something is not given, leave it out.
- Add a short "Image credits" line in the footer listing these credits:
${assets.map((a) => `  ${a.credit}`).join("\n")}
- Return one self-contained HTML file with CSS and JavaScript inline (Google Fonts are allowed). Return only the HTML, starting with <!DOCTYPE html>.`;
}

async function generateB(model: ModelKey, prompt: string, dir: string, maxTokens: number) {
  const id = MODELS[model].id;
  const worst = worstCase(id, prompt.length, maxTokens);
  const seq = ++state.seq;
  mkdirSync(dir, { recursive: true });
  if (headroom() < worst) { halted = true; return { refused: true as const, worst }; }
  reserved.set(seq, worst);
  const body = { model: id, max_tokens: maxTokens, stream: true, usage: { include: true }, reasoning: REASONING, messages: [{ role: "user", content: prompt }] };
  writeFileSync(join(dir, "request.json"), JSON.stringify(body, null, 2));
  const rawPath = join(dir, "raw_stream.sse"); writeFileSync(rawPath, "");
  const t0 = Date.now();
  let first: number | null = null, content = "", reasoning = "", finish: string | null = null, usage: Record<string, any> | null = null, genId: string | null = null, provider: string | null = null, err: string | null = null, status: number | null = null;
  try {
    const res = await fetch("https://openrouter.ai/api/v1/chat/completions", { method: "POST", headers: { Authorization: `Bearer ${state.key}`, "Content-Type": "application/json" }, body: JSON.stringify(body) });
    status = res.status;
    if (!res.ok || !res.body) { const t = await res.text(); appendFileSync(rawPath, t); err = `HTTP ${res.status}: ${t.slice(0, 400)}`; }
    else {
      const dec = new TextDecoder(); let buf = "";
      for await (const chunk of res.body as unknown as AsyncIterable<Uint8Array>) {
        const text = dec.decode(chunk, { stream: true }); appendFileSync(rawPath, text); buf += text;
        let nl: number;
        while ((nl = buf.indexOf("\n")) >= 0) {
          const line = buf.slice(0, nl).trim(); buf = buf.slice(nl + 1);
          if (!line.startsWith("data:")) continue;
          const p = line.slice(5).trim(); if (p === "[DONE]") continue;
          let j: any; try { j = JSON.parse(p); } catch { continue; }
          if (j.error) { err = JSON.stringify(j.error).slice(0, 400); continue; }
          genId = genId || j.id; provider = j.provider || provider;
          const ch = j.choices?.[0];
          if (ch?.delta?.content) { if (first === null) first = Date.now() - t0; content += ch.delta.content; }
          if (ch?.delta?.reasoning) reasoning += ch.delta.reasoning;
          if (ch?.finish_reason) finish = ch.finish_reason;
          if (j.usage) usage = j.usage;
        }
      }
    }
  } catch (e) { err = String(e).slice(0, 400); }
  const ms = Date.now() - t0;
  const cost = usage?.cost ?? 0;
  appendFileSync(LEDGER, JSON.stringify({ seq, stage: state.stage, cell: state.cell, routedModel: id, maxTokens, worstCaseUsd: Number(worst.toFixed(5)), status, costUsd: cost, costSource: usage?.cost != null ? "usage.cost" : "unavailable", inTokens: usage?.prompt_tokens ?? null, outTokens: usage?.completion_tokens ?? null, reasoningTokens: usage?.completion_tokens_details?.reasoning_tokens ?? null, finish, provider, ms, generationId: genId, error: err, at: new Date().toISOString() }) + "\n");
  reserved.delete(seq);
  writeFileSync(join(dir, "content_unmodified.txt"), content);
  writeFileSync(join(dir, "reasoning_text.txt"), reasoning);
  const html = content.replace(/^\s*```(?:html)?\s*/i, "").replace(/```\s*$/i, "").trim();
  writeFileSync(join(dir, "site.html"), html);
  const completeness = checkHtmlCompleteness({ html, finishReason: finish });
  const meta = { cell: state.cell, architecture: "B", modelRequested: id, provider, generationId: genId, httpStatus: status, error: err, finishReason: finish, tokens: { in: usage?.prompt_tokens ?? null, out: usage?.completion_tokens ?? null, reasoning: usage?.completion_tokens_details?.reasoning_tokens ?? null }, costUsd: cost, timing: { totalMs: ms, firstContentMs: first }, outputCapTokens: maxTokens, reasoning: REASONING, completeness };
  writeFileSync(join(dir, "meta.json"), JSON.stringify(meta, null, 2));
  return { refused: false as const, meta, html };
}

// ── Architecture A: Forge's own section pipeline ─────────────────────────────
const LIB = "/Users/eddiebannerman-menson/Documents/queen-agency/_library_src/";
const LIB_KIND: Record<string, string[]> = { hero: ["hero"], story: ["features", "team"], prices: ["pricing"], reviews: ["testimonials"], cta: ["cta"] };
function referenceFor(kind: string, seed: string): { id: string; text: string } | null {
  const cat = JSON.parse(readFileSync(LIB + "catalogue.json", "utf8")) as { sections: { id: string; path: string; kind: string; bytes: number }[] };
  const pool = cat.sections.filter((x) => LIB_KIND[kind]!.includes(x.kind) && x.bytes >= 800 && x.bytes <= 20000);
  if (!pool.length) return null;
  let h = 0; for (const ch of seed + kind) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const pick = pool[h % pool.length]!;
  return { id: pick.id, text: readFileSync(LIB + pick.id.split(":")[0] + "/" + pick.path, "utf8") };
}

async function runA(b: BriefDef, model: ModelKey, ctx: any, source: string, dir: string) {
  process.env.QUEEN_DESIGN_MODEL = MODELS[model].forgeName;
  mkdirSync(dir, { recursive: true });
  const t0 = Date.now();
  const homeCopy = source.split(/^## /m)[1] ?? source;
  const briefs = sectionBriefs(ctx, homeCopy);
  const refs = briefs.map((s) => referenceFor(s.kind, b.client));
  state.stage = "A-sections";
  const made = await Promise.all(briefs.map((s, i) => (refs[i] ? composeSection(ctx, s, refs[i]!.text) : Promise.resolve(null))));
  const sectionMs = Date.now() - t0;
  let d = assemble(made);
  let unsupported: { quote: string; why: string }[] = [];
  state.stage = "A-claims";
  if (d) {
    const issues = (await unsupportedIn(evidenceFor(ctx), designedText(d))) ?? [];
    unsupported = issues;
    if (issues.length) d = dropFlaggedSections(d, issues.map((i) => i.quote));
  }
  const html = d ? buildSite({ ...ctx, designedHome: d }, source) : "";
  if (html) writeFileSync(join(dir, "site.html"), html);
  const meta = { cell: state.cell, architecture: "A", model: MODELS[model].id, built: Boolean(d), sectionsRequested: briefs.map((s) => s.kind), sectionsReturned: made.map((m, i) => ({ kind: briefs[i]!.kind, ok: Boolean(m), reference: refs[i]?.id ?? null })), claimsFlagged: unsupported, timing: { sectionsMs: sectionMs, totalMs: Date.now() - t0 }, note: "Cost and tokens are in the ledger and calls/ for this cell." };
  writeFileSync(join(dir, "meta.json"), JSON.stringify(meta, null, 2));
  if (d) writeFileSync(join(dir, "designed-home.json"), JSON.stringify(d, null, 2));
  return meta;
}

// ── Stages ───────────────────────────────────────────────────────────────────
const sharedDir = (k: string) => join(here, "runs", "shared", k);
function readShared(b: BriefDef) {
  const d = sharedDir(b.key);
  const territory = JSON.parse(readFileSync(join(d, "territory.json"), "utf8"));
  const source = readFileSync(join(d, "copy.md"), "utf8");
  return { territory, source, ctx: makeCtx(b, territory) };
}
const log = (...a: unknown[]) => console.log(...a);
const sectionCount = (b: BriefDef) => sectionBriefs(makeCtx(b, generateTerritories({ objective: briefText(b), brand: b.client, n: 2 }).territories[0]), "x").length;

async function stageShared(only?: string) {
  for (const b of Object.values(BRIEFS).filter((x) => !only || x.key === only)) {
    state.stage = "shared"; state.cell = `shared.${b.key}`; state.dir = sharedDir(b.key); mkdirSync(state.dir, { recursive: true });
    process.env.QUEEN_DESIGN_MODEL = MODELS.opus.forgeName;
    log(`→ shared inputs: ${b.client}`);
    const inv = await inventTerritories({ objective: briefText(b), brand: b.client, n: 3 });
    const territory = inv.territories[0]!;
    writeFileSync(join(state.dir, "territory.json"), JSON.stringify(territory, null, 2));
    writeFileSync(join(state.dir, "territories-all.json"), JSON.stringify({ source: inv.source, all: inv.territories }, null, 2));
    if (halted) { log("  HALTED by ceiling"); return; }
    const ctx = makeCtx(b, territory);
    const out = await produceWebsite(ctx);
    writeFileSync(join(state.dir, "copy.md"), out.source);
    writeFileSync(join(state.dir, "control-template.html"), out.html);
    writeFileSync(join(state.dir, "plan.json"), JSON.stringify(out.plan ?? null, null, 2));
    writeFileSync(join(state.dir, "meta.json"), JSON.stringify({ territorySource: inv.source, claims: out.claims ?? null, qaScore: out.score, copyChars: out.source.length }, null, 2));
    log(`  copy ${out.source.length} chars, territory ${inv.source}, spent so far $${spentActual().toFixed(4)}`);
  }
}

function pageText(html: string): string {
  const body = html.replace(/<head[\s\S]*?<\/head>/i, " ").replace(/<(script|style|noscript)\b[\s\S]*?<\/\1>/gi, " ").replace(/<!--[\s\S]*?-->/g, " ");
  const text = designedText({ style: "", body });
  return text.replace(/&amp;/g, "&").replace(/&#39;|&rsquo;/g, "'").replace(/&quot;/g, '"').split("\n").filter((l) => !/wikimedia|cc by|image credits?/i.test(l)).join("\n");
}

async function stageFactcheck(capUsd: number) {
  stageCapUntil = spentActual() + capUsd;
  process.env.QUEEN_CLAIMS_MODEL = MODELS.opus.forgeName;
  const cells = primaryCells().filter((c) => c.arch === "B");
  for (const c of cells) {
    const dir = join(here, "runs", c.id, "factcheck");
    if (existsSync(join(dir, "factcheck.json"))) { log(`skip ${c.id} (done)`); continue; }
    if (!existsSync(join(here, "runs", c.id, "site.html"))) continue;
    state.stage = "factcheck"; state.cell = `factcheck.${c.id}`; state.dir = dir; mkdirSync(dir, { recursive: true });
    const { ctx } = readShared(c.brief);
    const text = pageText(readFileSync(join(here, "runs", c.id, "site.html"), "utf8"));
    const before = spentActual();
    const issues = await unsupportedIn(evidenceFor(ctx), text);
    writeFileSync(join(dir, "page-text.txt"), text);
    writeFileSync(join(dir, "evidence.txt"), evidenceFor(ctx));
    writeFileSync(join(dir, "factcheck.json"), JSON.stringify({ cell: c.id, checker: "Forge unsupportedIn (production claim checker), model " + MODELS.opus.forgeName, textChars: text.length, issues, costUsd: Number((spentActual() - before).toFixed(5)) }, null, 2));
    log(`${c.id}: ${issues === null ? "CHECK DID NOT RUN" : issues.length + " flagged"} $${(spentActual() - before).toFixed(4)}`);
    if (halted) { log("HALTED by the stage cap or ceiling"); break; }
  }
  stageCapUntil = null;
}

async function stageWholePage(brief: string, capUsd: number) {
  const b = BRIEFS[brief];
  if (!b) throw new Error(`unknown brief ${brief}`);
  stageCapUntil = spentActual() + capUsd;
  const { territory, source } = readShared(b);
  const assets = assetsOf(b);
  const ctx = {
    ...(makeCtx(b, territory) as object),
    pageUrl: "/p/galileo3-test",
    gallery: assets.slice(1, 5).map((a) => ({ url: a.url, caption: a.description })),
  } as never;
  state.stage = "wholepage"; state.cell = `wholepage.${brief}`; state.dir = join(here, "runs", `wholepage-${brief}`); mkdirSync(state.dir, { recursive: true });
  const before = spentActual();
  const t0 = Date.now();
  const r = await buildWholePageSite(ctx, source);
  const cost = spentActual() - before;
  writeFileSync(join(state.dir, "report.json"), JSON.stringify({ ok: r.ok, reason: r.ok ? null : r.reason, report: r.report, costUsd: Number(cost.toFixed(5)), seconds: Number(((Date.now() - t0) / 1000).toFixed(1)), capUsd }, null, 2));
  if (r.ok) writeFileSync(join(state.dir, "site.html"), r.html);
  log(`${brief}: ${r.ok ? "BUILT" : "FELL BACK: " + r.reason} | cost $${cost.toFixed(4)} of cap $${capUsd} | ${((Date.now() - t0) / 1000).toFixed(1)}s | repairs ${JSON.stringify(r.report.repairs)} | claims ${JSON.stringify(r.report.claims)}`);
  stageCapUntil = null;
}

type Cell = { id: string; brief: BriefDef; arch: "A" | "B" | "M"; model: ModelKey; n: number };
function primaryCells(): Cell[] {
  const cells: Cell[] = [];
  for (const b of Object.values(BRIEFS)) for (const m of MODEL_KEYS) for (const a of ["A", "B"] as const) for (const n of [1, 2]) cells.push({ id: `${b.key}.${a}.${m}.${n}`, brief: b, arch: a, model: m, n });
  return cells;
}

async function runCell(c: Cell, opts: { matched?: boolean; unrestricted?: boolean } = {}) {
  const dir = join(here, "runs", c.id);
  if (existsSync(join(dir, "meta.json"))) { log(`skip ${c.id} (already done)`); return; }
  state.stage = c.arch === "A" ? "A-sections" : "B"; state.cell = c.id; state.dir = dir; mkdirSync(dir, { recursive: true });
  const { ctx, source } = readShared(c.brief);
  const before = spentActual();
  if (c.arch === "A") {
    const meta = await runA(c.brief, c.model, ctx, source, dir);
    log(`${c.id}: ${meta.built ? "built" : "NOT BUILT"} sections ${meta.sectionsReturned.filter((s) => s.ok).length}/${meta.sectionsRequested.length} $${(spentActual() - before).toFixed(4)}`);
  } else {
    const assets = opts.matched ? [heroOf(c.brief)] : assetsOf(c.brief);
    const homeCopy = opts.unrestricted ? null : source.split(/^## /m)[1] ?? source;
    const r = await generateB(c.model, promptB(c.brief, assets, homeCopy), dir, B_MAX_TOKENS);
    if (r.refused) { log(`${c.id}: REFUSED by ceiling (worst case $${r.worst.toFixed(3)}, headroom $${headroom().toFixed(3)})`); return; }
    log(`${c.id}: ${r.meta.completeness.complete ? "complete" : "REJECTED " + r.meta.completeness.failures.join("; ")} finish=${r.meta.finishReason} out=${r.meta.tokens.out} $${r.meta.costUsd} ${(r.meta.timing.totalMs / 1000).toFixed(1)}s`);
  }
  if (halted) log("  HALTED by ceiling: stopping.");
}

// ── Plan (dry run) ───────────────────────────────────────────────────────────
function printPlan() {
  const rows: { item: string; n: number; expected: number; worst: number }[] = [];
  const add = (item: string, n: number, expected: number, worst: number) => rows.push({ item, n, expected: expected * n, worst: worst * n });
  const sections = Object.values(BRIEFS).map(sectionCount);
  const avgSections = sections.reduce((a, b) => a + b, 0) / sections.length;
  log(`Sections per A page (from Forge's sectionBriefs): ${Object.values(BRIEFS).map((b, i) => `${b.key}=${sections[i]}`).join(", ")}`);
  const AIN = 15000; // chars: system ~3.6K + reference <=9K + content/brief ~2K
  for (const k of MODEL_KEYS) {
    const id = MODELS[k].id;
    const perCallWorst = worstCase(id, AIN, A_SECTION_MAX_TOKENS);
    const perCallExp = (Math.ceil(AIN / 3) * priceOf(id).inPerM + 3000 * priceOf(id).outPerM) / 1e6;
    add(`A sections, ${k}: ${avgSections.toFixed(2)} sections x 6 sites`, 6 * avgSections, perCallExp, perCallWorst);
  }
  const opus = MODELS.opus.id;
  add("A claim check (Forge's own, Opus), 18 pages", 18, (4000 * priceOf(opus).inPerM + 800 * priceOf(opus).outPerM) / 1e6, worstCase(opus, 9000, 4000));
  for (const k of MODEL_KEYS) {
    const id = MODELS[k].id;
    const sample = promptB(BRIEFS.quarry!, assetsOf(BRIEFS.quarry!), "x".repeat(2500)).length;
    const exp = k === "gpt" ? 0.132 : k === "sonnet" ? 0.046 : 0.11;
    add(`B whole page, ${k} (cap ${B_MAX_TOKENS}), 6 sites`, 6, exp, worstCase(id, sample, B_MAX_TOKENS));
  }
  add("Shared copy + direction + template control (Forge's produceWebsite chain, Sonnet/Opus), 3 briefs", 3, 0.45, 0.8);
  add("Smoke test (3 tiny calls)", 1, 0.02, 0.05);
  const tot = rows.reduce((a, r) => ({ e: a.e + r.expected, w: a.w + r.worst }), { e: 0, w: 0 });
  log("\n| Item | Expected USD | Worst case USD (every call at its cap) |\n|---|---|---|");
  for (const r of rows) log(`| ${r.item} | ${r.expected.toFixed(2)} | ${r.worst.toFixed(2)} |`);
  log(`| **Primary experiment total** | **${tot.e.toFixed(2)}** | **${tot.w.toFixed(2)}** |`);
  const spare = CEILING_USD - tot.w;
  log(`\nCeiling $${CEILING_USD}. Spent so far in Galileo III: $${spentActual().toFixed(4)}. Worst-case primary total leaves $${spare.toFixed(2)} unreserved (reserve for infrastructure-only retries and follow-ups).`);
  const matchedWorst = MODEL_KEYS.reduce((s, k) => s + worstCase(MODELS[k].id, 12000, B_MAX_TOKENS) * 3, 0);
  log(`Follow-ups, only if headroom allows after the primary run: matched-image (9 sites) worst $${matchedWorst.toFixed(2)}, expected about $${(3 * (0.046 + 0.11 + 0.132)).toFixed(2)}; unrestricted winner (3 sites) worst about $${(3 * worstCase(MODELS.gpt.id, 9000, B_MAX_TOKENS)).toFixed(2)}.`);
  log(`The interceptor reserves each call's worst case before sending and refuses it if actual spend + outstanding reservations + that call would pass $${(CEILING_USD - SAFETY_MARGIN_USD).toFixed(2)}.`);
}

async function rehearse() {
  state.mock = true;
  process.env.ANTHROPIC_API_KEY = "mock";
  const out = join(here, "rehearsal");
  for (const b of Object.values(BRIEFS)) {
    const territory = generateTerritories({ objective: briefText(b), brand: b.client, n: 2 }).territories[0]!;
    const ctx = makeCtx(b, territory);
    const source = `## Home\n# ${b.client}\n\nRehearsal copy only. ${b.brief ?? ""}\n\n## Contact\nGet in touch.\n`;
    state.cell = `rehearsal.${b.key}`; state.dir = join(out, b.key);
    const meta = await runA(b, "sonnet", ctx, source, state.dir);
    const html = existsSync(join(state.dir, "site.html")) ? readFileSync(join(state.dir, "site.html"), "utf8") : "";
    log(`${b.key}: A pipeline ${meta.built ? "built" : "NOT BUILT"}, sections ${meta.sectionsReturned.filter((s) => s.ok).length}/${meta.sectionsRequested.length}, html ${html.length} chars, hero photo in page: ${html.includes(heroOf(b).url)}`);
    log(`  B prompt: ${promptB(b, assetsOf(b), source).length} chars; matched-image prompt: ${promptB(b, [heroOf(b)], source).length} chars`);
  }
}

async function smoke() {
  state.stage = "smoke"; state.cell = "smoke"; state.dir = join(here, "runs", "_smoke");
  for (const k of MODEL_KEYS) {
    state.cell = `smoke.${k}`;
    process.env.QUEEN_DESIGN_MODEL = MODELS[k].forgeName;
    const res = await fetch("https://api.anthropic.com/v1/messages", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ model: MODELS[k].forgeName, max_tokens: 200, system: "Reply with exactly: ok", messages: [{ role: "user", content: "ping" }] }) });
    const j = (await res.json()) as { content?: { text?: string }[] };
    log(`${k} via adapter: HTTP ${res.status} text=${JSON.stringify(j.content?.[0]?.text?.slice(0, 40))}`);
    const r = await generateB(k, "Reply with exactly: ok", join(state.dir, `b-${k}`), 200);
    if (!r.refused) log(`${k} streamed: finish=${r.meta.finishReason} out=${r.meta.tokens.out} $${r.meta.costUsd}`);
  }
}

async function main() {
  await loadPrices();
  process.env.QUEEN_EXECUTION_MODE = "live";
  process.env.ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY || "galileo3-intercepted";
  if (cmd === "plan" || (!EXECUTE && cmd !== "rehearse")) { printPlan(); if (cmd !== "plan") log("\nDRY RUN. Nothing was sent. Add --execute to spend."); return; }
  if (cmd === "rehearse") { installAdapter("mock"); await rehearse(); return; }
  state.key = loadKey();
  installAdapter(state.key);
  const creditsBefore = await (await fetch("https://openrouter.ai/api/v1/credits", { headers: { Authorization: `Bearer ${state.key}` } })).json().catch(() => null);
  log("OpenRouter credits before:", JSON.stringify((creditsBefore as { data?: unknown })?.data ?? null), `| Galileo III spent so far $${spentActual().toFixed(4)} of $${CEILING_USD}`);
  if (cmd === "smoke") await smoke();
  else if (cmd === "shared") await stageShared(opt("brief"));
  else if (cmd === "factcheck") await stageFactcheck(Number(opt("cap") ?? "3"));
  else if (cmd === "wholepage") await stageWholePage(opt("brief") ?? "quarry", Number(opt("cap") ?? "1"));
  else if (cmd === "primary" || cmd === "matched" || cmd === "unrestricted") {
    let cells = primaryCells();
    if (cmd === "matched") cells = Object.values(BRIEFS).flatMap((b) => MODEL_KEYS.map((m) => ({ id: `${b.key}.M.${m}.1`, brief: b, arch: "B" as const, model: m, n: 1 })));
    if (cmd === "unrestricted") { const m = (opt("model") ?? "gpt") as ModelKey; cells = Object.values(BRIEFS).map((b) => ({ id: `${b.key}.U.${m}.1`, brief: b, arch: "B" as const, model: m, n: 1 })); }
    const only = opt("only"), brief = opt("brief");
    cells = cells.filter((c) => (!only || c.id === only) && (!brief || c.brief.key === brief));
    for (const c of cells) { await runCell(c, { matched: cmd === "matched", unrestricted: cmd === "unrestricted" }); if (halted) break; }
  } else throw new Error(`unknown command ${cmd}`);
  await new Promise((r) => setTimeout(r, 20000));
  const after = await (await fetch("https://openrouter.ai/api/v1/credits", { headers: { Authorization: `Bearer ${state.key}` } })).json().catch(() => null);
  log("OpenRouter credits after:", JSON.stringify((after as { data?: unknown })?.data ?? null));
  log(`Ledger total (Galileo III): $${spentActual().toFixed(4)} of $${CEILING_USD}. Halted by ceiling: ${halted}.`);
}

main().catch((e) => { console.error(e); process.exit(1); });

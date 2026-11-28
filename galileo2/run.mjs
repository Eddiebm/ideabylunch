// Galileo round 2: reproduce "simple brief in, website out" across three models.
// Dry run by default. Spends money only with --execute. Authorized ceiling: $10 incremental.
//
//   node galileo2/run.mjs                      dry run: prints requests, worst-case cost, nothing sent
//   node galileo2/run.mjs --execute            run all six generations sequentially
//   node galileo2/run.mjs --execute --only F1  run one candidate id (F1,F2 flash; S1,S2 sonnet; G1,G2 gpt)
//   node galileo2/run.mjs --execute --smoke    tiny 300-token calls to check request shapes
//
// No retries. A failed or incomplete generation is recorded and kept as evidence, never re-run automatically.
import { readFileSync, writeFileSync, mkdirSync, appendFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { checkHtmlCompleteness } from "../app/lib/htmlCompleteness.ts";

const here = dirname(fileURLToPath(import.meta.url));
const flag = (n) => process.argv.includes(`--${n}`);
const opt = (n) => { const i = process.argv.indexOf(`--${n}`); return i > -1 ? process.argv[i + 1] : null; };

const BUDGET_USD = 10;
const MAX_OUTPUT_TOKENS = flag("smoke") ? 300 : 32000;
const REASONING = { effort: "low" };

const MODELS = [
  { prefix: "F", id: "google/gemini-2.5-flash", name: "Gemini 2.5 Flash (existing production model)" },
  { prefix: "S", id: "anthropic/claude-sonnet-5.5", name: "Claude Sonnet 5.5" },
  { prefix: "G", id: "openai/gpt-6.2-astra", name: "GPT-6.2 Astra (top GPT tier)" },
];
const CANDIDATES = MODELS.flatMap((m) => [1, 2].map((n) => ({ cid: `${m.prefix}${n}`, model: m })));

const brief = readFileSync(join(here, "brief.txt"), "utf8").trim();
const assets = JSON.parse(readFileSync(join(here, "assets.json"), "utf8"));

const prompt = `Create a website for this business.

BUSINESS BRIEF
${brief}

IMAGES
These photographs are available. They are illustrative stock photographs from Wikimedia Commons, not photographs of Quarry Roast, its people, its premises or its farms, so do not present them as such. Use them by their exact URLs. Use as many or as few as the design needs.
${assets.map((a, i) => `${i + 1}. ${a.url}\n   ${a.description}`).join("\n")}

RULES
- Use only facts in the brief. Do not invent prices, statistics, awards, testimonials, customer names, addresses, contact details, certifications or history. If something is not in the brief, leave it out.
- Add a short "Image credits" line in the footer listing these credits:
${assets.map((a) => `  ${a.credit}`).join("\n")}
- Return one self-contained HTML file with CSS and JavaScript inline (Google Fonts are allowed). Return only the HTML, starting with <!DOCTYPE html>.`;

function loadKey() {
  // IdeaByLunch's own key only. A shell-level OPENROUTER_API_KEY may belong to another app and is deliberately ignored.
  const src = readFileSync(join(here, "..", ".env.local"), "utf8");
  const m = src.match(/^OPENROUTER_API_KEY=["']?([^"'\r\n]+)["']?/m);
  if (!m) throw new Error("OPENROUTER_API_KEY not found");
  return m[1].trim();
}

async function catalog() {
  const j = await (await fetch("https://openrouter.ai/api/v1/models")).json();
  return Object.fromEntries(j.data.map((m) => [m.id, m]));
}

function worstCase(entry, promptChars) {
  const inTok = Math.ceil(promptChars / 3);
  return inTok * Number(entry.pricing.prompt) + MAX_OUTPUT_TOKENS * Number(entry.pricing.completion);
}

async function credits(key) {
  try {
    const r = await fetch("https://openrouter.ai/api/v1/credits", { headers: { Authorization: `Bearer ${key}` } });
    const j = await r.json();
    return j.data ? { total_credits: j.data.total_credits, total_usage: j.data.total_usage } : { error: JSON.stringify(j).slice(0, 200) };
  } catch (e) { return { error: String(e).slice(0, 200) }; }
}

async function generate(key, cand, dir) {
  const body = {
    model: cand.model.id,
    max_tokens: MAX_OUTPUT_TOKENS,
    stream: true,
    usage: { include: true },
    reasoning: REASONING,
    messages: [{ role: "user", content: prompt }],
  };
  writeFileSync(join(dir, "request.json"), JSON.stringify(body, null, 2));
  const rawPath = join(dir, "raw_stream.sse");
  writeFileSync(rawPath, "");

  const t0 = Date.now();
  let firstTokenMs = null, content = "", reasoning = "", finish = null, nativeFinish = null, usage = null, genId = null, modelReturned = null, provider = null, streamError = null, httpStatus = null;
  try {
    const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    httpStatus = res.status;
    if (!res.ok || !res.body) {
      const t = await res.text();
      appendFileSync(rawPath, t);
      streamError = `HTTP ${res.status}: ${t.slice(0, 500)}`;
    } else {
      const dec = new TextDecoder();
      let buf = "";
      for await (const chunk of res.body) {
        const text = dec.decode(chunk, { stream: true });
        appendFileSync(rawPath, text);
        buf += text;
        let nl;
        while ((nl = buf.indexOf("\n")) >= 0) {
          const line = buf.slice(0, nl).trim();
          buf = buf.slice(nl + 1);
          if (!line.startsWith("data:")) continue;
          const payload = line.slice(5).trim();
          if (payload === "[DONE]") continue;
          let j; try { j = JSON.parse(payload); } catch { continue; }
          if (j.error) { streamError = JSON.stringify(j.error).slice(0, 500); continue; }
          genId = genId || j.id; modelReturned = j.model || modelReturned; provider = j.provider || provider;
          const ch = j.choices?.[0];
          if (ch?.delta?.content) { if (firstTokenMs === null) firstTokenMs = Date.now() - t0; content += ch.delta.content; }
          if (ch?.delta?.reasoning) reasoning += ch.delta.reasoning;
          if (ch?.finish_reason) finish = ch.finish_reason;
          if (ch?.native_finish_reason) nativeFinish = ch.native_finish_reason;
          if (j.usage) usage = j.usage;
        }
      }
    }
  } catch (e) { streamError = String(e).slice(0, 500); }
  const elapsedMs = Date.now() - t0;

  let lookup = null;
  if (genId) {
    for (let i = 0; i < 6 && !lookup; i++) {
      await new Promise((r) => setTimeout(r, 2500));
      try {
        const r = await fetch(`https://openrouter.ai/api/v1/generation?id=${encodeURIComponent(genId)}`, { headers: { Authorization: `Bearer ${key}` } });
        const j = await r.json();
        if (j.data) lookup = j.data;
      } catch {}
    }
  }
  return { body, content, reasoning, finish, nativeFinish, usage, genId, modelReturned, provider, streamError, httpStatus, elapsedMs, firstTokenMs, lookup };
}

function stripFence(text) {
  const stripped = text.replace(/^\s*```(?:html)?\s*/i, "").replace(/```\s*$/i, "").trim();
  return { html: stripped, fenceStripped: stripped !== text.trim() };
}

async function main() {
  const execute = flag("execute");
  const only = opt("only");
  const cat = await catalog();
  const plan = CANDIDATES.filter((c) => !only || c.cid === only);

  console.log(`Prompt: ${prompt.length} chars. Output cap per generation: ${MAX_OUTPUT_TOKENS} tokens (reasoning included in the cap). Reasoning effort: ${REASONING.effort}.`);
  let worst = 0;
  for (const c of plan) {
    const e = cat[c.model.id];
    if (!e) { console.error(`MODEL NOT AVAILABLE: ${c.model.id}`); process.exit(1); }
    const w = worstCase(e, prompt.length);
    worst += w;
    console.log(`${c.cid}  ${c.model.id}  in $${(Number(e.pricing.prompt) * 1e6).toFixed(2)}/M  out $${(Number(e.pricing.completion) * 1e6).toFixed(2)}/M  maxOutputSupported ${e.top_provider?.max_completion_tokens}  worst-case $${w.toFixed(3)}`);
  }
  console.log(`Worst-case total for this run: $${worst.toFixed(2)} (ceiling $${BUDGET_USD}).`);
  if (worst > BUDGET_USD) { console.error("Worst case exceeds the ceiling. Aborting."); process.exit(1); }
  if (!execute) { console.log("\nDRY RUN. Nothing sent. Add --execute to spend."); writeFileSync(join(here, "prompt.txt"), prompt); return; }

  const key = loadKey();
  const outRoot = join(here, flag("smoke") ? "smoke" : "runs");
  mkdirSync(outRoot, { recursive: true });
  writeFileSync(join(here, "prompt.txt"), prompt);
  const ledgerPath = join(here, "spend-ledger.jsonl");
  const spentSoFar = () => existsSync(ledgerPath) ? readFileSync(ledgerPath, "utf8").trim().split("\n").filter(Boolean).reduce((s, l) => s + (JSON.parse(l).actualCostUsd || 0), 0) : 0;

  const before = await credits(key);
  console.log("OpenRouter credits before:", JSON.stringify(before));

  for (const c of plan) {
    const e = cat[c.model.id];
    const w = worstCase(e, prompt.length);
    if (spentSoFar() + w > BUDGET_USD) { console.error(`STOP: ${c.cid} could exceed the $${BUDGET_USD} ceiling (spent $${spentSoFar().toFixed(3)}, worst case $${w.toFixed(3)}).`); break; }
    const dir = join(outRoot, c.cid);
    mkdirSync(dir, { recursive: true });
    console.log(`→ ${c.cid} ${c.model.id} ...`);
    const r = await generate(key, c, dir);

    writeFileSync(join(dir, "content_unmodified.txt"), r.content);
    writeFileSync(join(dir, "reasoning_text.txt"), r.reasoning);
    const { html, fenceStripped } = stripFence(r.content);
    writeFileSync(join(dir, "site.html"), html);
    const completeness = checkHtmlCompleteness({ html, finishReason: r.finish });
    const reasoningTokens = r.usage?.completion_tokens_details?.reasoning_tokens ?? r.lookup?.native_tokens_reasoning ?? null;
    const completionTokens = r.usage?.completion_tokens ?? null;
    const actualCostUsd = r.usage?.cost ?? r.lookup?.total_cost ?? null;
    const meta = {
      candidate: c.cid, modelRequested: c.model.id, modelReturned: r.modelReturned, providerReported: r.provider || r.lookup?.provider_name || null,
      generationId: r.genId, httpStatus: r.httpStatus, streamError: r.streamError,
      finishReason: r.finish, nativeFinishReason: r.nativeFinish || r.lookup?.native_finish_reason || null,
      tokens: { prompt: r.usage?.prompt_tokens ?? null, completionTotal: completionTokens, reasoning: reasoningTokens, visibleOutputEstimate: completionTokens !== null && reasoningTokens !== null ? completionTokens - reasoningTokens : null },
      actualCostUsd, costSource: r.usage?.cost != null ? "usage.cost (streamed)" : r.lookup?.total_cost != null ? "generation lookup" : "unavailable",
      timing: { totalMs_streamStartToEnd: r.elapsedMs, firstContentTokenMs: r.firstTokenMs, providerLatencyMs: r.lookup?.latency ?? null, providerGenerationMs: r.lookup?.generation_time ?? null },
      outputCapTokens: MAX_OUTPUT_TOKENS, reasoning: REASONING,
      contentChars: r.content.length, fenceStripped, completeness,
      usageRaw: r.usage, lookupRaw: r.lookup,
    };
    writeFileSync(join(dir, "meta.json"), JSON.stringify(meta, null, 2));
    appendFileSync(ledgerPath, JSON.stringify({ at: new Date().toISOString(), candidate: c.cid, smoke: flag("smoke"), actualCostUsd: actualCostUsd ?? 0, costSource: meta.costSource }) + "\n");
    console.log(`  ${completeness.complete ? "COMPLETE" : "REJECTED: " + completeness.failures.join("; ")} | finish=${r.finish} | out=${completionTokens} (reasoning ${reasoningTokens}) | $${actualCostUsd} | ${(r.elapsedMs / 1000).toFixed(1)}s${r.streamError ? " | ERROR " + r.streamError : ""}`);
  }
  await new Promise((r) => setTimeout(r, 20000));
  const after = await credits(key);
  console.log("OpenRouter credits after:", JSON.stringify(after));
  if (before.total_usage != null && after.total_usage != null) console.log(`Independent spend check (credits delta): $${(after.total_usage - before.total_usage).toFixed(4)}`);
  writeFileSync(join(outRoot, "credits-before-after.json"), JSON.stringify({ before, after }, null, 2));
  console.log(`Ledger total: $${spentSoFar().toFixed(4)}`);
}

main().catch((e) => { console.error(e); process.exit(1); });

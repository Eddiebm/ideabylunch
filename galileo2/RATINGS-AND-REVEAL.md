# Galileo round 2: blind ratings and reveal

Ratings are ChatGPT's independent blind review of the opening screens and full-page desktop and mobile screenshots, recorded as given (professional, brand, trust). Models were hidden until after scoring.

| Website | Run | Model | Provider | Professional | Brand | Trust | Mean |
|---|---|---|---|---|---|---|---|
| 1 | S2 | anthropic/claude-sonnet-5.5 | Claude Platform on AWS | 4 | 4 | 4 | 4.00 |
| 2 | F2 | google/gemini-2.5-flash | Google AI Studio | 3 | 2 | 3 | 2.67 |
| 3 | S1 | anthropic/claude-sonnet-5.5 | Claude Platform on AWS | 4 | 4 | 4 | 4.00 |
| 4 | F1 | google/gemini-2.5-flash | Google AI Studio | 3 | 2 | 3 | 2.67 |
| 5 | G2 | openai/gpt-6.2-astra | OpenAI | 5 | 5 | 5 | 5.00 |
| 6 | G1 | openai/gpt-6.2-astra | OpenAI | 5 | 5 | 4 | 4.67 |

Overall winner: Website 5. Most creatively distinctive: Website 6. Finding recorded from the review: Websites 5 and 6 show stronger art direction using the same stock photographs as the others.

## Run facts (from each run's meta.json; all via OpenRouter, streamed, finish = normal stop)

Every call used `max_tokens` 32,000 (includes reasoning), `reasoning: {effort: "low"}`, `usage: {include: true}`. No temperature or other sampling setting was sent, so provider defaults applied. Model output ceilings: Sonnet 128,000, GPT 128,000, Flash 65,535. No run came near the cap.

| Run | Input tokens | Output tokens (of which reasoning) | Cost | Total time | First content |
|---|---|---|---|---|---|
| S2 | 1,684 | 4,727 (0) | $0.0506 | 26.7s | 0.7s |
| F2 | 1,066 | 11,050 (5,658) | $0.0279 | 51.5s | 46.5s |
| S1 | 1,684 | 3,870 (0) | $0.0421 | 22.5s | 1.2s |
| F1 | 1,066 | 11,849 (6,397) | $0.0299 | 44.7s | 33.7s |
| G2 | 951 | 3,154 (0) | $0.1338 | 41.6s | 1.8s |
| G1 | 951 | 3,075 (0) | $0.1306 | 41.9s | 1.7s |

Prices per million tokens (OpenRouter catalogue, checked 2026-11-28): GPT-6.2 Astra $8 in / $40 out; Sonnet 5.5 $2 / $10; Gemini 2.5 Flash $0.30 / $2.50; Opus 5.5 $4 / $20. Cost for G2 recomputes exactly from these.

## Score per dollar (mean of three ratings, divided by cost per site)

| Model | Mean score | Mean cost | Score per dollar |
|---|---|---|---|
| Gemini 2.5 Flash | 2.67 | $0.0289 | 92 |
| Claude Sonnet 5.5 | 4.00 | $0.0464 | 86 |
| GPT-6.2 Astra | 4.83 | $0.1322 | 37 |

Per site: W1 79, W2 95, W3 95, W4 89, W5 37, W6 36. Caution: this metric rewards cheap output regardless of whether it is usable. Two samples per model, one brief, one rater, one reasoning setting.

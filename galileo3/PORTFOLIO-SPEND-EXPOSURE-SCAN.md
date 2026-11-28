# Portfolio scan: where else could uncapped AI spend exist?

Read-only. 2026-11-28. **Only 6 of about 60 repositories could be scanned**, because most of the folders under Documents are evicted from the Mac by iCloud (their files are "dataless"), and reading them would force a large download. Nothing was changed, and no repository was forced to download. Every repository not listed below is **UNKNOWN**, not safe.

| Repository | Paid services called | Spending control found | Public trigger | Risk |
|---|---|---|---|---|
| ideabylunch | OpenRouter, OpenAI images, fal video, Recraft | Limits on 4 routes (per IP, per email); no cost ledger or spend cap anywhere | Yes. `/api/video/generate` (fal video, no auth, no limit; **spot-checked by me and confirmed**), `/api/logo` (image generation, the tier is chosen by the caller), `/api/build-website` (heaviest text call, no gate) | **HIGH** |
| the-thousand-studio | OpenRouter, OpenAI speech, Groq | Per-user, per-minute limit; a cost page that only displays an estimate | Open sign-up, so anyone can register and use the AI routes | MEDIUM |
| coare-researchos | Anthropic, embeddings | None found | No (session checked on the one route examined) | MEDIUM |
| lessonos | OpenAI and ElevenLabs speech | None found | Unclear | UNKNOWN, probably MEDIUM |
| sellbird | Claude and Codex command-line tools | Reads subscription quota only | No | LOW |
| COAREAILABOS | none found | n/a | n/a | LOW |

**Not scanned (UNKNOWN):** AuntieComfort Claw, BUSOS, BioAxis Claw, GrantFather, LeasingApp, LexOS, ai-assessment, ai50plus, bannerman-content-machine, build-my-first-agent, coare-missionos, command, commerce-operator, distribution-os, dor-agent, dor-web, eddie-app-store, fde30, fde90-claude, fde90-monorepo, formation-wizard, grant-automator, grantval, human-voice-engine, ideabylunch-marketplace, ideabylunch-mcp, ideaforge, klaxon, medos-africa, openclock-v1, passage, paylinehq-app, paylinehq-website, pharma-africa, promptguide, put-visualizer, rental-bot, rental-dashboard, rentscreen, same-game-new-tools, stock-coach, tenant-portal, tradepal, union, vuln-scan, yt-studio. Several names suggest AI use (for example medos-africa, lexos, marketpilot-style apps); none can be rated until their files are downloaded.

**Reusable spend module:** none exists in any readable repository. The nearest pieces are a per-minute throttle and a cost estimate table in the-thousand-studio. The starter in `~/.claude/templates/financial-breaker/` is the only budget module.

**Top five, highest first:** (1) ideabylunch video route, (2) ideabylunch logo route, (3) ideabylunch website-builder route, (4) ideabylunch generate route (per-IP and per-email limits can be bypassed by changing a header or the email), (5) the-thousand-studio open registration.

**Notes:** the scan's findings other than the video route are the scanning agent's reading and have not been individually confirmed by me. Repositories with their own `CLAUDE.md` or `AGENTS.md` will not inherit the global standard automatically; it applies through the global instructions only when a session reads them.

**Recommended next step (needs your say-so):** apply the breaker starter to ideabylunch first, because it is the one repository where I confirmed an anonymous route that spends money, and it is also the repository Galileo's experiments ran against.

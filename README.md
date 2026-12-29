# ApiRufy — MCP, CLI & n8n Starter Kit for 218 Russian Web Services

[![MCP Streamable HTTP](https://img.shields.io/badge/MCP-Streamable%20HTTP%20(~743%20tokens)-16a34a)](https://apirufy.ru/mcp/configurator)
[![Services](https://img.shields.io/badge/Russian%20Services-218%20services%20%2F%20443%20methods-2563eb)](https://apirufy.ru/connectors)
[![MCP Registry](https://img.shields.io/badge/MCP%20Registry-ru.apirufy%2Fmcp%401.1.0-7c3aed)](https://registry.modelcontextprotocol.io)
[![Free Demo](https://img.shields.io/badge/Live%20Demo-5%20calls%2Fday%20no%20signup-0f172a)](https://apirufy.ru/playground)
[![ApiRufy MCP connector](https://glama.ai/mcp/connectors/ru.apirufy/mcp/badges/score.svg)](https://glama.ai/mcp/connectors/ru.apirufy/mcp)

Ready-to-use **Remote Streamable HTTP MCP configs**, **OpenAPI 3.1.0**, **agent `SKILL.md`**, **zero-dependency CLI**, and **production `n8n` JSON templates** for connecting AI agents (Claude Code, Claude Desktop, Cursor, Codex, Windsurf, Antigravity, OpenClaw, n8n, Yandex AI Studio, Cloud.ru GigaAgent, VS Code, Dify) to **218 Russian web services** (+ 5 utility groups, **223 total**, **443 structured JSON methods**: Wildberries cards/reviews/price history, M.Video, Eldorado, VseInstrumenti, VkusVill, Lenta, 2GIS, EGRUL, Fedresurs, Pravo RF, hh.ru, Habr Career, CBR, MOEX, Rutube, VK, Habr, GOST-QR).

- **Context-efficient MCP (`ru.apirufy/mcp@1.1.0`):** 6 fixed discovery/execution tools (`search_connectors`, `get_connector_schema`, `call_connector`, `commerce_search`, `jobs_search`, `places_search`) in `~743 tokens` instead of dumping `~132,900` tokens of flat schemas.
- **Pay-as-you-go in RUB:** from `0.05 RUB` cached / `0.08–0.25 RUB` direct, `0 RUB` on upstream 4xx/5xx/timeouts, `100 RUB` free trial credit for 30 days (no card required), top-ups from `200 RUB` via SBP (+`100 RUB` bonus on first top-up), and `5 live calls/day` with no registration.
- **152-FZ compliant by default:** hosted in Moscow, automated two-way PII redaction on public methods; self-employed receipts (`422-FZ`, "Moi Nalog").

---

## Quick Start (60 Seconds)

### 1. Test Live Without Registration (Zero Dependencies)
```bash
node bin/apirufy-demo.mjs egrul.company '{"query":"7736207543"}'
node bin/apirufy-demo.mjs cbr.rates '{"currencies":["USD","EUR","CNY"]}'
node bin/apirufy-demo.mjs wb.product '{"external_id":"219065979"}'
node bin/apirufy-demo.mjs hh.vacancies '{"query":"Python FastAPI","geo":"Москва","limit":5}'
```

### 2. Connect Remote MCP in Claude Code
```bash
claude mcp add --transport http apirufy 'https://api.apirufy.ru/mcp' \
  --header "Authorization: Bearer ${APIRUFY_API_KEY}"
```

### 3. Connect in Cursor (`.cursor/mcp.json`)
```json
{
  "mcpServers": {
    "apirufy": {
      "url": "https://api.apirufy.ru/mcp",
      "headers": {
        "Authorization": "Bearer ${env:APIRUFY_API_KEY}"
      }
    }
  }
}
```

### 4. Scoped MCP Packs (`~743 tokens`)
- E-commerce (Wildberries, M.Video, Eldorado, VseInstrumenti, VkusVill, Lenta): `https://api.apirufy.ru/mcp?pack=ecommerce`
- B2B Compliance (EGRUL, Fedresurs, Pravo RF, GOST-QR): `https://api.apirufy.ru/mcp?pack=b2b-compliance`
- Finance (CBR, MOEX): `https://api.apirufy.ru/mcp?pack=finance`
- Media & Content (Rutube, VK, Habr): `https://api.apirufy.ru/mcp?pack=content`
- Jobs (`hh.ru`, Habr Career): `https://api.apirufy.ru/mcp?pack=jobs`

Generate configs for 12 MCP clients and all 12 scoped packs in the [MCP Configurator](https://apirufy.ru/mcp/configurator) or [MCP Config Builder](https://apirufy.ru/tools/mcp-config-builder).

---

## Included `n8n` Workflow Templates (`./n8n/`)

| File | What It Automates | Est. Monthly Cost |
|---|---|---|
| `n8n/wb-price-monitor-sheets-tg.json` | Daily 50-SKU Wildberries price monitor (`external_id`) → Google Sheets + Telegram drop alerts | ~150–375 ₽/mo |
| `n8n/inn-dossier-gost-qr-crm.json` | Company check by INN (`ru.company_dossier`: EGRUL + Fedresurs + bankruptcy) + GOST-QR invoice in CRM | ~150–200 ₽/mo (~60 checks) |
| `n8n/reviews-radar-llm-tg.json` | Daily review radar (Wildberries, M.Video, 2GIS) → LLM summary → Telegram | ~225–450 ₽/mo |
| `n8n/morning-digest-hh-habr-tg.json` | Morning AI digest of `hh.ru` + Habr Career vacancies + Habr/VK posts | ~15–60 ₽/mo |
| `n8n/apirufy-workflow-example.json` | Multi-store commerce search with `X-Apirufy-Max-Cost-Rub` & `Idempotency-Key` | Pay-as-you-go |

Browse all 14 production recipes at [apirufy.ru/recipes](https://apirufy.ru/recipes).

## Free Browser-Only Utilities (No Login)
- [INN / KPP / OGRN / BIK Validator](https://apirufy.ru/tools/inn-validator) — instant client-side checksum verification.
- [MCP Config Builder](https://apirufy.ru/tools/mcp-config-builder) — 1-click JSON/CLI configs for 12 MCP clients and 12 scoped packs.
- [Marketplace Parser ROI Calculator](https://apirufy.ru/tools/marketplace-parser-roi) — estimate monthly RUB spend vs analytics subscriptions.
- [cURL / Python / Node.js / n8n Snippet Builder](https://apirufy.ru/tools/curl-to-apirufy) — generate ready-to-run API calls.
- [API & Scraping Cost Calculator (RUB)](https://apirufy.ru/tools/api-cost-calculator) — compare pay-per-request vs subscriptions, Apify, and self-hosted Playwright.
- [MCP Token Overhead Calculator](https://apirufy.ru/tools/mcp-token-calculator) — measure how many tokens flat MCP tool schemas burn per turn.
- [GOST R 56042-2014 Payment QR Generator](https://apirufy.ru/tools/gost-qr) — 100% client-side, 0 bytes sent to server.

## Agent Skill (`SKILL.md`) & Machine-Readable Docs
Copy `SKILL.md` into `.claude/skills/apirufy/SKILL.md` or `.agents/skills/apirufy/SKILL.md` so Claude Code, Codex, Antigravity, or OpenClaw know how to invoke ApiRufy with minimal token usage.

- OpenAPI 3.1.0 (all 443 methods): `https://apirufy.ru/openapi.json`
- Agent index: `https://apirufy.ru/llms.txt` & `https://apirufy.ru/llms-full.txt`
- Live health telemetry: `https://apirufy.ru/status`
- Glama MCP Connector: `https://glama.ai/mcp/connectors/ru.apirufy/mcp`

## License
MIT (templates, CLI wrapper, and documentation).

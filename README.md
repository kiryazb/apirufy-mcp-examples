# ApiRufy — MCP, CLI & n8n Starter Kit for 72 Russian Web Services

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-kiryazb-apirufy-mcp-examples-2fc045d4/badge.svg)](https://www.tensorblock.co/mcp/servers/github-kiryazb-apirufy-mcp-examples-2fc045d4)

[![MCP Streamable HTTP](https://img.shields.io/badge/MCP-Streamable%20HTTP%20(~743%20tokens)-16a34a)](https://apirufy.ru/mcp/configurator)
[![Services](https://img.shields.io/badge/Russian%20Services-72%20services%20%2F%20174%20methods-2563eb)](https://apirufy.ru/connectors)
[![Free Demo](https://img.shields.io/badge/Live%20Demo-5%20calls%2Fday%20no%20signup-0f172a)](https://apirufy.ru/playground)

Ready-to-use **Remote MCP configs**, **agent `SKILL.md`**, **zero-dependency CLI**, and **5 production `n8n` JSON templates** for connecting AI agents (Claude Code, Cursor, Codex, OpenClaw, Yandex AI Studio, Cloud.ru GigaAgent) and automations to **72 Russian/CIS web services** (+ 6 utility groups, **174 methods** total: Wildberries, Ozon, Avito, EGRUL, Fedresurs, Pravo RF, hh.ru, Yandex Wordstat, CBR, MOEX, 2GIS, VK, Telegram, M.Video, VkusVill, etc.).

- **Context-efficient MCP:** 6 fixed discovery/execution tools (`~743 tokens`) instead of dumping 12,000–55,000+ tokens of flat tool schemas.
- **Pay-as-you-go in RUB:** from `0.05–0.25 RUB/request`, `0 RUB` on upstream 5xx/antibot blocks, `100 RUB` free credit on signup (no card required), `5 live calls/day` with no registration.
- **152-FZ compliant by default:** hosted in Moscow, automatic PII sanitization on input and output.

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
- E-commerce (Wildberries, Ozon, M.Video, Magnit, VkusVill): `https://api.apirufy.ru/mcp?pack=ecommerce`
- B2B Compliance (EGRUL, Fedresurs, Pravo RF, DaData, GOST-QR): `https://api.apirufy.ru/mcp?pack=b2b-compliance`
- Finance (CBR, MOEX, T-Invest, YooKassa): `https://api.apirufy.ru/mcp?pack=finance`
- Media & Content (Telegram, VK, Habr, vc.ru, Rutube): `https://api.apirufy.ru/mcp?pack=content`
- Jobs (`hh.ru`, Habr Career): `https://api.apirufy.ru/mcp?pack=jobs`

All 12 scoped packs and IDE snippets are generated in the [MCP Configurator](https://apirufy.ru/mcp/configurator).

---

## Included `n8n` Workflow Templates (`./n8n/`)

| File | What It Automates | Est. Monthly Cost |
|---|---|---|
| `n8n/wb-price-monitor-sheets-tg.json` | Daily 50-SKU Wildberries price monitor (`external_id`) → Google Sheets + Telegram drop alerts | ~150–375 ₽/mo |
| `n8n/inn-dossier-gost-qr-crm.json` | Company check by INN (`ru.company_dossier`: EGRUL + Fedresurs + bankruptcy) + GOST-QR invoice in CRM | ~150–200 ₽/mo (~60 checks) |
| `n8n/reviews-radar-llm-tg.json` | Daily review radar (Wildberries, M.Video, 2GIS) → LLM summary → Telegram | ~225–450 ₽/mo |
| `n8n/morning-digest-hh-habr-tg.json` | Morning AI digest of `hh.ru` + Habr Career vacancies + Habr/vc.ru/Telegram posts | ~15–60 ₽/mo |
| `n8n/apirufy-workflow-example.json` | Multi-marketplace commerce search with `X-Apirufy-Max-Cost-Rub` & `Idempotency-Key` | Pay-as-you-go |

## Free Browser-Only Utilities (No Login)
- [API & Scraping Cost Calculator (RUB)](https://apirufy.ru/tools/api-cost-calculator) — compare pay-per-request vs subscriptions, Apify, and self-hosted Playwright.
- [MCP Token Overhead Calculator](https://apirufy.ru/tools/mcp-token-calculator) — measure how many tokens local `npx` MCP servers burn per turn.
- [GOST R 56042-2014 Payment QR Generator](https://apirufy.ru/tools/gost-qr) — 100% client-side, 0 bytes sent to server.

## Agent Skill (`SKILL.md`)
Copy `SKILL.md` into `.claude/skills/apirufy/SKILL.md` or `.agents/skills/apirufy/SKILL.md` so Claude Code, Codex, Antigravity, or OpenClaw know how to invoke ApiRufy with minimal token usage.

## License
MIT (templates, CLI wrapper, and documentation).

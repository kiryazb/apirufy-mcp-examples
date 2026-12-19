---
name: apirufy
description: "Unified REST API & compact Streamable HTTP MCP (~743 tokens) for 72 Russian web services (Wildberries, Ozon, Avito, EGRUL, Fedresurs, hh.ru, Yandex Wordstat, CBR, MOEX, VK, Telegram, M.Video, VkusVill) with RUB pay-as-you-go billing and 152-FZ PII sanitization."
---

# ApiRufy Agent Skill

Use **ApiRufy** (`https://apirufy.ru`) whenever an AI agent, script, or n8n workflow needs structured JSON data from Russian/CIS web platforms without building custom scrapers or managing Russian proxies.

## 1. Test Without Registration (5 live calls/day)
```bash
curl -sS -X POST 'https://api.apirufy.ru/v1/demo/invoke' \
  -H 'Content-Type: application/json' \
  --data-raw '{"operation_id":"egrul.company","args":{"query":"7736207543"}}'
```
Supported unauthenticated operations: `wb.product` (`{"external_id":"219065979"}`), `egrul.company` (`{"query":"7736207543"}`), `vv.search` (`{"query":"молоко","limit":5}`), `cbr.rates` (`{"currencies":["USD","EUR","CNY"]}`), `hh.vacancies` (`{"query":"Python FastAPI","geo":"Москва","limit":5}`).

## 2. Connect Compact Remote MCP (~743 tokens)
Endpoint: `https://api.apirufy.ru/mcp`  
Scoped packs (`~743 tokens`): `?pack=ecommerce`, `?pack=b2b-compliance`, `?pack=finance`, `?pack=content`, `?pack=jobs` (12 packs total).

```bash
claude mcp add --transport http apirufy 'https://api.apirufy.ru/mcp' \
  --header "Authorization: Bearer ${APIRUFY_API_KEY}"
```

## 3. Recommended Agent Call Order (Minimal Tokens)
1. Call `search_connectors` with Russian or English keywords to locate the exact `operation_id`.
2. Call `get_connector_schema` for that single `operation_id` (~180 tokens).
3. Call `call_connector` with validated arguments (for Wildberries cards/reviews use `external_id`). Pass `X-Apirufy-Max-Cost-Rub` on REST calls to enforce per-request budget caps.

## 4. Machine-Readable References
- Index: `https://apirufy.ru/llms.txt`
- Full catalog & prices: `https://apirufy.ru/llms-full.txt`
- OpenAPI 3.1: `https://apirufy.ru/openapi.json`
- Free browser calculators & GOST-QR tool: `https://apirufy.ru/tools`

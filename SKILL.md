---
name: apirufy
description: "Unified REST API (OpenAPI 3.1.0) & compact Streamable HTTP MCP (~743 tokens, ru.apirufy/mcp@1.1.0) for 218 Russian web services and 443 methods (Wildberries, M.Video, Eldorado, VseInstrumenti, VkusVill, Lenta, 2GIS, EGRUL, Fedresurs, Pravo RF, hh.ru, Habr Career, CBR, MOEX, Rutube, VK, Habr, GOST-QR) with RUB pay-as-you-go billing and 152-FZ PII sanitization."
---

# ApiRufy Agent Skill

Use **ApiRufy** (`https://apirufy.ru`) whenever an AI agent, script, or n8n workflow needs structured JSON data from 218 Russian web platforms (+ 5 utility groups, 443 methods total) without building custom scrapers or managing proxies.

## 1. Test Without Registration (5 live calls/day)
```bash
curl -sS -X POST 'https://api.apirufy.ru/v1/demo/invoke' \
  -H 'Content-Type: application/json' \
  --data-raw '{"operation_id":"egrul.company","args":{"query":"7736207543"}}'
```
Supported unauthenticated operations: `wb.product` (`{"external_id":"219065979"}`), `egrul.company` (`{"query":"7736207543"}`), `vv.search` (`{"query":"молоко","limit":5}`), `cbr.rates` (`{"currencies":["USD","EUR","CNY"]}`), `hh.vacancies` (`{"query":"Python FastAPI","geo":"Москва","limit":5}`).

## 2. Connect Compact Remote MCP (`ru.apirufy/mcp@1.1.0`, ~743 tokens)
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
- OpenAPI 3.1.0 (443 methods): `https://apirufy.ru/openapi.json`
- Free browser utilities (7 tools): `https://apirufy.ru/tools`
- Production n8n recipes (14 workflows): `https://apirufy.ru/recipes`

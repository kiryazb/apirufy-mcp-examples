#!/usr/bin/env node
/**
 * Zero-dependency CLI wrapper for ApiRufy live demo (5 calls/day, no signup) and authenticated REST calls.
 * Usage:
 *   node bin/apirufy-demo.mjs egrul.company '{"query":"7736207543"}'
 *   node bin/apirufy-demo.mjs wb.product '{"external_id":"219065979"}'
 *   APIRUFY_API_KEY=ar_live_... node bin/apirufy-demo.mjs wb.reviews '{"external_id":"219065979","limit":5}'
 */

const [, , operationId, rawPayload = "{}"] = process.argv;

if (!operationId || operationId === "--help" || operationId === "-h") {
  console.log(`ApiRufy CLI
Usage:
  node bin/apirufy-demo.mjs <operation_id> '<json_payload>'

Free demo operations (no key required, 5 calls/day):
  wb.product       '{"external_id":"219065979"}'
  egrul.company    '{"query":"7736207543"}'
  vv.search        '{"query":"молоко","limit":5}'
  cbr.rates        '{"currencies":["USD","EUR","CNY"]}'
  hh.vacancies     '{"query":"Python FastAPI","geo":"Москва","limit":5}'

Set APIRUFY_API_KEY=ar_live_... to call all 443 methods across 218 Russian services (+ 5 utility groups).
Optional: APIRUFY_MAX_COST_RUB=0.50 sends X-Apirufy-Max-Cost-Rub header.
Docs: https://apirufy.ru/docs | MCP: https://api.apirufy.ru/mcp`);
  process.exit(0);
}

let payload;
try {
  payload = JSON.parse(rawPayload);
} catch (err) {
  console.error(`Invalid JSON payload: ${err.message}`);
  process.exit(1);
}

const apiKey = process.env.APIRUFY_API_KEY;
const maxCostRub = process.env.APIRUFY_MAX_COST_RUB;
const origin = process.env.APIRUFY_API_ORIGIN || "https://api.apirufy.ru";

async function main() {
  if (!apiKey) {
    const res = await fetch(`${origin}/v1/demo/invoke`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ operation_id: operationId, args: payload }),
    });
    const text = await res.text();
    if (!res.ok) {
      console.error(`HTTP ${res.status}: ${text}`);
      process.exit(1);
    }
    console.log(text);
    return;
  }

  const [service, method] = operationId.split(".");
  if (!service || !method) {
    console.error("operation_id must be in <service>.<method> format, e.g. wb.product");
    process.exit(1);
  }
  const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${apiKey}`,
  };
  if (maxCostRub) {
    headers["X-Apirufy-Max-Cost-Rub"] = maxCostRub;
  }
  const res = await fetch(`${origin}/v1/providers/${service}/${method}`, {
    method: "POST",
    headers,
    body: JSON.stringify(payload),
  });
  const text = await res.text();
  if (!res.ok) {
    console.error(`HTTP ${res.status}: ${text}`);
    process.exit(1);
  }
  console.log(text);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

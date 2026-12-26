# 96Claw · TruthToll Live AI Data, OpenAI x402 Gateway & Web3 Risk Hub

[![Live Console](https://img.shields.io/badge/Live_Console-96claw.com-10b981)](https://96claw.com)
[![OpenAI Gateway](https://img.shields.io/badge/OpenAI_Gateway-v1%2Fchat%2Fcompletions-8b5cf6)](https://96claw.com/v1/models)
[![Protocol](https://img.shields.io/badge/Protocol-MCP_%2B_x402_v2-38bdf8)](https://96claw.com/mcp)
[![Settlement](https://img.shields.io/badge/Settlement-Base_Mainnet_USDC-f59e0b)](https://basescan.org/address/0xededb0cabe7f5dfeaac1aa3f99a5899b2927094b)

**96Claw (TruthToll)** is a production, pay-per-call **OpenAI-compatible LLM Gateway**, **Model Context Protocol (MCP)** server, and **x402 v2** real-time data clearinghouse priced in the **$0.003–$0.008 Base Mainnet USDC** high-frequency sweet spot.

- **Drop-In OpenAI-Compatible Frontier LLM Gateway (`https://96claw.com/v1`)**: DeepSeek V3 (`$0.005`), Gemini 2.0 Flash (`$0.005`), GPT-4o Mini (`$0.006`), Claude 3.5 Haiku (`$0.01`), GPT-4o (`$0.025`), Claude 3.7 Sonnet (`$0.03`) — zero subscriptions, pay per call in Base Mainnet USDC.
- **10 Live Zero-Subscription Real-Time Feeds** — Hyperliquid×dYdX perpetual funding arbitrage, Polymarket×Kalshi arbitrage, DexScreener+GoPlus DeFi security verdicts (with shareable SVG audit cards), competitor pricing/changelog diff monitor, Yahoo+SEC EDGAR US stocks/filings, domain/company enrichment, Jina Markdown web extraction, crypto macro pulse, wallet audit, and multi-model AI router.
- **3 Real Base Mainnet USDC Settlement Channels**:
  1. **Standard Gasless x402 v2 / v1** (`PAYMENT-SIGNATURE` / `X-PAYMENT` via PayAI Facilitator `https://facilitator.payai.network`)
  2. **Direct Base Mainnet USDC** (`X-PAYMENT-TX` / one-click OKX & MetaMask console at https://96claw.com)
  3. **High-Frequency Prepaid USDC API Key** (`POST /api/credits/topup` -> drop-in `Authorization: Bearer 96c_...` for OpenAI SDKs or `X-96CLAW-KEY`)
- **Daily Free Live Trial**: `POST https://96claw.com/api/trial/invoke/{toolId}` (1 free live query/day/IP).

---

## Drop-In OpenAI SDK Example (Zero Credit Card)

```js
import OpenAI from "openai";

const client = new OpenAI({
  baseURL: "https://96claw.com/v1",
  apiKey: "96c_YourPrepaidBaseUsdcKey" // or use standard x402 PAYMENT-SIGNATURE header
});

const res = await client.chat.completions.create({
  model: "deepseek/deepseek-chat", // $0.005 Base USDC per call
  messages: [{ role: "user", content: "Summarize Hyperliquid funding carry risk in 2 lines." }]
});
```

---

## Live Paid Endpoints ($0.003–$0.008 Base USDC)

| Code | Endpoint / Tool ID | Price (USDC) | Live Data Sources & Capability |
| :--- | :--- | :---: | :--- |
| **V1** | `POST /v1/chat/completions` | `$0.005–$0.03` | Drop-in OpenAI-compatible gateway for DeepSeek, Gemini, GPT-4o & Claude |
| **L1** | `live-polymarket-arb` | `$0.005` | Polymarket Gamma + Kalshi live prediction market arbitrage & volume surge scanner |
| **L2** | `live-four-in-one-verdict` | `$0.008` | DexScreener + GoPlus honeypot/tax/AML 4-in-1 verdict + shareable SVG audit poster card |
| **L3** | `live-web-tech-intel` | `$0.004` | Jina Reader JS-rendered clean Markdown web extraction or live HackerNews tech intelligence |
| **L4** | `live-crypto-macro-pulse` | `$0.003` | Live CoinGecko multi-asset quotes + Alternative.me Crypto Fear & Greed Index |
| **L5** | `live-wallet-portfolio-audit` | `$0.005` | Live Base + Ethereum ETH/USDC balances, GoPlus risk check + shareable SVG audit card |
| **L6** | `live-ai-llm-router` | `$0.006` | Pay-per-call frontier LLM inference (DeepSeek / Gemini / GPT / Claude) |
| **L8** | `live-perp-funding-arb` | `$0.005` | Hyperliquid × dYdX v4 170+ perpetual markets funding carry APR & cross-venue spreads |
| **L9** | `live-us-stock-sec` | `$0.008` | Yahoo Finance real-time US equity quote + official SEC.gov EDGAR 10-K/10-Q/8-K filings |
| **L10** | `live-domain-enrich` | `$0.008` | Live DNS/MX/SPF mail provider detection, RDAP domain age, HTTPS metadata & GoPlus anti-phishing |
| **L11** | `live-page-diff-monitor` | `$0.008` | Automated competitor pricing-page & changelog snapshot diff monitor (line-level changes) |

---

## Connect via MCP (Claude Desktop / Cursor / Windsurf)

```json
{
  "mcpServers": {
    "96claw-truthtoll": {
      "url": "https://96claw.com/mcp",
      "transport": "streamable-http"
    }
  }
}
```

## Discovery & Machine-Readable Endpoints

- **Web Console & On-Chain Ledger**: https://96claw.com
- **OpenAI Models Catalog**: https://96claw.com/v1/models
- **MCP Endpoint**: https://96claw.com/mcp
- **OpenAPI 3.1 Spec**: https://96claw.com/openapi.json
- **x402 Bazaar Discovery Catalog**: https://96claw.com/.well-known/x402-bazaar.json
- **API Catalog**: https://96claw.com/.well-known/api-catalog
- **LLM Agent Guides**: https://96claw.com/llms.txt · https://96claw.com/llms-full.txt

## License

MIT

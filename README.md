# 96Claw · TruthToll Live AI Data, Finance & Web3 Risk MCP / x402 Hub

[![Live Console](https://img.shields.io/badge/Live_Console-96claw.com-10b981)](https://96claw.com)
[![Protocol](https://img.shields.io/badge/Protocol-MCP_%2B_x402_v2-38bdf8)](https://96claw.com/mcp)
[![Settlement](https://img.shields.io/badge/Settlement-Base_Mainnet_USDC-f59e0b)](https://basescan.org/address/0xededb0cabe7f5dfeaac1aa3f99a5899b2927094b)

**96Claw (TruthToll)** is a production, pay-per-call **Model Context Protocol (MCP)** and **x402 v2** real-time data clearinghouse priced in the **$0.003–$0.008 Base Mainnet USDC** high-frequency sweet spot.

- **8 Live Zero-Subscription Real-Time Feeds** — Polymarket/Kalshi arbitrage, Hyperliquid×dYdX perpetual funding arbitrage, DexScreener+GoPlus DeFi security verdicts, Yahoo+SEC EDGAR US stocks/filings, domain/company enrichment, Jina Markdown web extraction, crypto macro pulse, and multi-chain wallet audits.
- **3 Real Base Mainnet USDC Settlement Channels**:
  1. **Standard Gasless x402 v2 / v1** (`PAYMENT-SIGNATURE` / `X-PAYMENT` via PayAI Facilitator `https://facilitator.payai.network`)
  2. **Direct Base Mainnet USDC** (`X-PAYMENT-TX` / one-click OKX & MetaMask console at https://96claw.com)
  3. **High-Frequency Prepaid USDC API Key** (`POST /api/credits/topup` with >= `$0.50` Base USDC -> `X-96CLAW-KEY`)
- **Daily Free Live Trial**: `POST https://96claw.com/api/trial/invoke/{toolId}` (1 free live query/day/IP).

---

## Live Paid Endpoints ($0.003–$0.008 Base USDC)

| Code | Tool ID | Price (USDC) | Live Data Sources & Capability |
| :--- | :--- | :---: | :--- |
| **L1** | `live-polymarket-arb` | `$0.005` | Polymarket Gamma + Kalshi live prediction market arbitrage & volume surge scanner |
| **L2** | `live-four-in-one-verdict` | `$0.008` | DexScreener liquidity + GoPlus honeypot/tax audit + GoPlus AML/sanctions check (Base/ETH/BSC/ARB) |
| **L3** | `live-web-tech-intel` | `$0.004` | Jina Reader JS-rendered clean Markdown web extraction or live HackerNews tech intelligence |
| **L4** | `live-crypto-macro-pulse` | `$0.003` | Live CoinGecko multi-asset quotes + Alternative.me Crypto Fear & Greed Index |
| **L5** | `live-wallet-portfolio-audit` | `$0.005` | Live Base + Ethereum ETH/USDC balances, nonce, and GoPlus risk screening |
| **L8** | `live-perp-funding-arb` | `$0.005` | Hyperliquid × dYdX v4 150+ perpetual markets funding rate carry APR & cross-venue arbitrage spreads |
| **L9** | `live-us-stock-sec` | `$0.008` | Yahoo Finance real-time US equity quote + official SEC.gov EDGAR 10-K/10-Q/8-K filings |
| **L10** | `live-domain-enrich` | `$0.008` | Live DNS/MX/SPF mail provider detection, RDAP domain registration age, HTTPS metadata & GoPlus anti-phishing |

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
- **MCP Endpoint**: https://96claw.com/mcp
- **OpenAPI 3.1 Spec**: https://96claw.com/openapi.json
- **x402 Bazaar Discovery Catalog**: https://96claw.com/.well-known/x402-bazaar.json
- **LLM Agent Guides**: https://96claw.com/llms.txt · https://96claw.com/llms-full.txt
- **Daily Free Live Trial**: `POST https://96claw.com/api/trial/invoke/{toolId}`

## License

MIT

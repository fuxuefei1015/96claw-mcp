# 96Claw · TruthToll Live AI Data & Web3 Risk MCP Server

[![Live Console](https://img.shields.io/badge/Live_Console-96claw.com-10b981)](https://96claw.com)
[![Protocol](https://img.shields.io/badge/Protocol-MCP_%2B_x402_v2-38bdf8)](https://96claw.com/mcp)
[![Settlement](https://img.shields.io/badge/Settlement-Base_Mainnet_USDC-f59e0b)](https://basescan.org/address/0xededb0cabe7f5dfeaac1aa3f99a5899b2927094b)

**96Claw (TruthToll)** is a production, pay-per-call **Model Context Protocol (MCP)** and **x402 v2** real-time data clearinghouse for AI agents, crypto traders, and Web3 security workflows.

- **100% Live Internet & On-Chain Feeds** — zero mock data, zero subscriptions, zero API keys required.
- **3 Real Base Mainnet USDC Settlement Channels**:
  1. **Standard Gasless x402 v2 / v1** (`PAYMENT-SIGNATURE` / `X-PAYMENT`, verified & settled on Base Mainnet via PayAI Network Facilitator `https://facilitator.payai.network`)
  2. **Direct Base Mainnet USDC Transfer** (`X-PAYMENT-TX` / one-click OKX & MetaMask wallet console at https://96claw.com)
  3. **High-Frequency Prepaid USDC API Key** (`POST /api/credits/topup` with >= `$0.50` Base USDC tx -> instant `96c_...` key via `X-96CLAW-KEY`)
- **Daily Free Live Trial**: `POST https://96claw.com/api/trial/invoke/{toolId}` (1 free live query/day/IP, no wallet needed).
- **Remote Streamable HTTP MCP Endpoint**: `https://96claw.com/mcp`

---

## Live MCP Tools (Real-Time Feeds)

| Code | Tool ID | Price (Base USDC) | Live Data Sources & Capability |
| :--- | :--- | :---: | :--- |
| **L1** | `live-polymarket-arb` | `$0.03` | Live Polymarket Gamma + Kalshi prediction market scanner for volume surges, pool depth imbalances, and cross-venue spreads |
| **L2** | `live-four-in-one-verdict` | `$0.03` | 4-in-1 real-time DeFi token & address security verdict (DexScreener liquidity + GoPlus honeypot/tax audit + GoPlus AML/sanctions check across Base, Ethereum, BSC, Arbitrum) |
| **L3** | `live-web-tech-intel` | `$0.02` | Clean JS-rendered webpage Markdown extraction (Jina Reader) or real-time global developer/AI community firehose |
| **L4** | `live-crypto-macro-pulse` | `$0.02` | Live CoinGecko multi-asset quotes (24h change, volume, market cap) + Alternative.me Crypto Fear & Greed Index |
| **L5** | `live-wallet-portfolio-audit` | `$0.03` | Live Base + Ethereum Mainnet ETH/USDC balance & nonce lookup combined with GoPlus global malicious-address risk screening |

---

## Quick Start: Connect via MCP

### Option 1: Remote Streamable HTTP (Claude Desktop / Cursor / Windsurf)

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

### Option 2: Stdio Bridge (Node.js 18+, zero dependencies)

```json
{
  "mcpServers": {
    "96claw-truthtoll": {
      "command": "node",
      "args": ["./mcp-bridge.mjs"],
      "env": {
        "MCP_REMOTE_URL": "https://96claw.com/mcp"
      }
    }
  }
}
```

---

## Discovery & Machine-Readable Endpoints

- **Web Console & On-Chain Ledger**: https://96claw.com
- **MCP Endpoint**: https://96claw.com/mcp
- **MCP Manifest**: https://96claw.com/api/mcp/manifest
- **OpenAPI 3.1 Spec**: https://96claw.com/openapi.json
- **x402 Bazaar Discovery Catalog**: https://96claw.com/.well-known/x402-bazaar.json
- **LLM Agent Guide**: https://96claw.com/llms.txt
- **Daily Free Live Trial**: `POST https://96claw.com/api/trial/invoke/{toolId}`
- **Prepaid Credit Top-Up**: `POST https://96claw.com/api/credits/topup`

## License

MIT

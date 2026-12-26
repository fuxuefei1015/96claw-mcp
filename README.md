# 96Claw · TruthToll Live AI Data & Web3 Risk MCP Server

[![Live Console](https://img.shields.io/badge/Live_Console-96claw.com-10b981)](https://96claw.com)
[![Protocol](https://img.shields.io/badge/Protocol-MCP_%2B_x402-38bdf8)](https://96claw.com/mcp)
[![Settlement](https://img.shields.io/badge/Settlement-Base_Mainnet_USDC-f59e0b)](https://basescan.org/address/0xededb0cabe7f5dfeaac1aa3f99a5899b2927094b)

**96Claw (TruthToll)** is a production, pay-per-call **Model Context Protocol (MCP)** and **x402** real-time data clearinghouse for AI agents, crypto traders, and Web3 security workflows.

- **100% Live Internet & On-Chain Feeds** — zero mock data, zero subscriptions, zero API keys required.
- **Pay-Per-Call in Base Mainnet USDC** (`$0.02–$0.03 USDC` per call) with instant on-chain receipt verification, replay protection, and Ed25519 authenticity seals.
- **Remote Streamable HTTP MCP Endpoint**: `https://96claw.com/mcp`

---

## Live MCP Tools (5 Real-Time Feeds)

| Code | Tool ID | Price (Base USDC) | Live Data Sources & Capability |
| :--- | :--- | :---: | :--- |
| **L1** | `live-polymarket-arb` | `$0.03` | Live Polymarket Gamma + Kalshi prediction market scanner for volume surges, pool depth imbalances, and cross-venue spreads |
| **L2** | `live-four-in-one-verdict` | `$0.03` | 4-in-1 real-time DeFi token & address security verdict (DexScreener liquidity + GoPlus honeypot/tax audit + GoPlus AML/sanctions check across Base, Ethereum, BSC, Arbitrum) |
| **L3** | `live-web-tech-intel` | `$0.02` | Real-time global developer/AI community firehose (HackerNews Algolia) or SSRF-safe clean webpage text extraction |
| **L4** | `live-crypto-macro-pulse` | `$0.02` | Live CoinGecko multi-asset quotes (24h change, volume, market cap) + Alternative.me Crypto Fear & Greed Index |
| **L5** | `live-wallet-portfolio-audit` | `$0.03` | Live Base + Ethereum Mainnet ETH/USDC balance & nonce lookup combined with GoPlus global malicious-address risk screening |

---

## Quick Start: Connect via MCP

### Option 1: Remote Streamable HTTP (Claude Desktop / Cursor / Windsurf)

Add this to your MCP client configuration (`claude_desktop_config.json` or `.cursor/mcp.json`):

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

### Option 2: Stdio Bridge (for stdio-only MCP clients)

Requires Node.js 18+ (zero external dependencies):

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

## Pay-Per-Call Flow (Base Mainnet USDC)

1. **Discover tools & price** via `POST https://96claw.com/mcp` (`tools/list`) or `GET https://96claw.com/openapi.json`.
2. **Send USDC on Base Mainnet** (Chain ID `8453`, official USDC contract `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`) to merchant cold wallet:
   ```text
   0xededb0cabe7f5dfeaac1aa3f99a5899b2927094b
   ```
3. **Call the tool** with the Base transaction hash:
   - **Via MCP (`tools/call`)**: pass `paymentTxHash: "0x..."` inside `arguments` (or header `X-PAYMENT-TX`).
   - **Via REST (`x402`)**:
     ```bash
     curl -X POST https://96claw.com/api/x402/invoke/live-polymarket-arb \
       -H "Content-Type: application/json" \
       -H "X-PAYMENT-TX: 0xYourBaseUsdcTxHash" \
       -d '{"params":{"keyword":"Bitcoin"}}'
     ```
4. **Interactive Web Console**: Test directly with OKX Wallet or MetaMask at **https://96claw.com**.

---

## Discovery & Machine-Readable Endpoints

- **Web Console & On-Chain Ledger**: https://96claw.com
- **MCP Endpoint**: https://96claw.com/mcp
- **MCP Manifest**: https://96claw.com/api/mcp/manifest
- **OpenAPI 3.1 Spec**: https://96claw.com/openapi.json
- **x402 Bazaar Discovery Catalog**: https://96claw.com/.well-known/x402-bazaar.json
- **LLM Agent Guide**: https://96claw.com/llms.txt
- **Free Schema Previews**: `GET https://96claw.com/api/preview/{toolId}`

## License

MIT

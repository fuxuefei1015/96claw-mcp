<!-- Auto-synced from https://96claw.com/pulse/hyperliquid-dydx-okx-funding-rates.md at 2026-12-30 11:30 UTC · License: CC BY 4.0 -->
> **Live Interactive Leaderboard**: https://96claw.com/pulse/hyperliquid-dydx-okx-funding-rates  
> **Programmatic API & Free Daily Trial**: https://96claw.com · **Remote MCP**: `https://96claw.com/mcp`  
> **Last Synced**: `2026-12-30 11:30 UTC` · **Data License**: CC BY 4.0 (attribution to [96Claw.com](https://96claw.com))

# Live Perpetual Funding Rate & Cross-Venue Arbitrage Leaderboard (Hyperliquid × dYdX × OKX)

> Real-time perpetual futures funding rate spreads across 170+ Hyperliquid, dYdX v4, and OKX Swap markets with annualized carry APR and fee break-even hours. Query programmatically via 96Claw x402 & MCP ($0.005/call).

- **Snapshot Timestamp**: `2026-12-30T10:48:58.931Z`
- **Live Programmatic API**: `POST https://96claw.com/api/x402/invoke/live-perp-funding-arb` ($0.005 USDC Base USDC)
- **3-in-1 Quant Bundle [W1]**: `POST https://96claw.com/api/x402/invoke/live-quant-alpha-bundle` ($0.012 Base USDC)
- **Remote MCP Server**: `POST https://96claw.com/mcp` (first 2 calls/day FREE)

### Top Cross-Venue Perpetual Funding Spreads (Fetched 2026-12-30T10:48:58.931Z)
| Ticker | Strategy | Hyperliquid APR | dYdX v4 APR | Net Spread APR | Break-Even |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **BTC** | Long Hyperliquid / Short dYdX-v4 | 10.95% | 31.67% | **+20.72%** | 42.3h |
| **ETH** | Long dYdX-v4 / Short Hyperliquid | 8.78% | -0.01% | **+8.79%** | 99.7h |
| **SOL** | Long dYdX-v4 / Short Hyperliquid | 10.95% | 5.77% | **+5.18%** | 169.1h |

## Automate This Feed in Your AI Agent
```bash
curl -X POST https://96claw.com/api/trial/invoke/live-perp-funding-arb -H "Content-Type: application/json" -d '{"params":{"symbol":"","limit":8}}'
```

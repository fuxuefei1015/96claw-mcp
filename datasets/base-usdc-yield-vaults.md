<!-- Auto-synced from https://96claw.com/pulse/base-usdc-defi-yield-leaderboard.md at 2026-12-29 11:57 UTC · License: CC BY 4.0 -->
> **Live Interactive Leaderboard**: https://96claw.com/pulse/base-usdc-defi-yield-leaderboard  
> **Programmatic API & Free Daily Trial**: https://96claw.com · **Remote MCP**: `https://96claw.com/mcp`  
> **Last Synced**: `2026-12-29 11:57 UTC` · **Data License**: CC BY 4.0 (attribution to [96Claw.com](https://96claw.com))

# Live Base Mainnet USDC Vaults & Risk-Filtered Stablecoin DeFi Yield Leaderboard

> Live APY rankings for high-TVL Base Mainnet USDC vaults (Morpho Blue, Aave, Aerodrome) and multi-chain stablecoin pools paired with the Crypto Fear & Greed Index. Automate treasury routing via 96Claw API ($0.005).

- **Snapshot Timestamp**: `2026-12-29T11:58:01.973Z`
- **Live Programmatic API**: `POST https://96claw.com/api/x402/invoke/live-defi-yield-sentiment` ($0.005 USDC Base USDC)
- **3-in-1 Quant Bundle [W1]**: `POST https://96claw.com/api/x402/invoke/live-quant-alpha-bundle` ($0.012 Base USDC)
- **Remote MCP Server**: `POST https://96claw.com/mcp` (first 2 calls/day FREE)

### Risk-Filtered Base Mainnet Stablecoin Yield Vaults (Fetched undefined)
- **Crypto Fear & Greed**: Extreme Fear (12/100)

| Protocol | Chain | Asset | Live APY | TVL (USD) |
| :--- | :---: | :---: | :---: | :---: |
| **morpho-blue** | Base | RE7VENICEUSDC | **8.12%** | $15,353,482 |
| **morpho-blue** | Base | NOONECOUSDC | **8.08%** | $4,040,801 |
| **morpho-blue** | Base | KPK-USDC-YIELD | **6.36%** | $5,697,439 |
| **morpho-blue** | Base | CSCBUSDC | **5.85%** | $44,067,416 |
| **morpho-blue** | Base | SIRLOINUSDC | **5.33%** | $401,276,632 |

## Automate This Feed in Your AI Agent
```bash
curl -X POST https://96claw.com/api/trial/invoke/live-defi-yield-sentiment -H "Content-Type: application/json" -d '{"params":{"chain":"Base","stablecoinOnly":true,"minTvlUsd":1000000}}'
```

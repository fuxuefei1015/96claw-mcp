<!-- Auto-synced from https://96claw.com/pulse/base-usdc-defi-yield-leaderboard.md at 2027-01-01 12:06 UTC · License: CC BY 4.0 -->
> **Live Interactive Leaderboard**: https://96claw.com/pulse/base-usdc-defi-yield-leaderboard  
> **Programmatic API & Free Daily Trial**: https://96claw.com · **Remote MCP**: `https://96claw.com/mcp`  
> **Last Synced**: `2027-01-01 12:06 UTC` · **Data License**: CC BY 4.0 (attribution to [96Claw.com](https://96claw.com))

# Live Base Mainnet USDC Vaults & Risk-Filtered Stablecoin DeFi Yield Leaderboard

> Live APY rankings for high-TVL Base Mainnet USDC vaults (Morpho Blue, Aave, Aerodrome) and multi-chain stablecoin pools paired with the Crypto Fear & Greed Index. Automate treasury routing via 96Claw API ($0.005).

- **Snapshot Timestamp**: `2027-01-01T12:06:52.240Z`
- **Live Programmatic API**: `POST https://96claw.com/api/x402/invoke/live-defi-yield-sentiment` ($0.005 USDC Base USDC)
- **3-in-1 Quant Bundle [W1]**: `POST https://96claw.com/api/x402/invoke/live-quant-alpha-bundle` ($0.012 Base USDC)
- **Remote MCP Server**: `POST https://96claw.com/mcp` (first 2 calls/day FREE)

### Risk-Filtered Base Mainnet Stablecoin Yield Vaults (Fetched undefined)
- **Crypto Fear & Greed**: Extreme Fear (19/100)

| Protocol | Chain | Asset | Live APY | TVL (USD) |
| :--- | :---: | :---: | :---: | :---: |
| **morpho-blue** | Base | NOONECOUSDC | **12.25%** | $3,787,324 |
| **morpho-blue** | Base | RE7VENICEUSDC | **8.83%** | $23,199,003 |
| **morpho-blue** | Base | KPK-USDC-YIELD | **6.69%** | $5,642,277 |
| **morpho-blue** | Base | CSCBUSDC | **6.1%** | $44,503,900 |
| **morpho-blue** | Base | SIRLOINUSDC | **5.68%** | $406,420,078 |

## Automate This Feed in Your AI Agent
```bash
curl -X POST https://96claw.com/api/trial/invoke/live-defi-yield-sentiment -H "Content-Type: application/json" -d '{"params":{"chain":"Base","stablecoinOnly":true,"minTvlUsd":1000000}}'
```

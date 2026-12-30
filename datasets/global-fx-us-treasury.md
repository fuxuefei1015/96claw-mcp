<!-- Auto-synced from https://96claw.com/pulse/global-fx-us-treasury-rates.md at 2026-12-30 11:30 UTC · License: CC BY 4.0 -->
> **Live Interactive Leaderboard**: https://96claw.com/pulse/global-fx-us-treasury-rates  
> **Programmatic API & Free Daily Trial**: https://96claw.com · **Remote MCP**: `https://96claw.com/mcp`  
> **Last Synced**: `2026-12-30 11:30 UTC` · **Data License**: CC BY 4.0 (attribution to [96Claw.com](https://96claw.com))

# Live European Central Bank FX Reference Rates & Official US Treasury Interest Rates

> Real-time USD conversion rates across EUR, GBP, JPY, CNY, CHF, CAD, AUD and 25+ global currencies alongside official US Treasury FiscalData average interest rates. Pay-per-call API at $0.003 Base USDC.

- **Snapshot Timestamp**: `2026-12-30T11:30:32.358Z`
- **Live Programmatic API**: `POST https://96claw.com/api/x402/invoke/live-fx-treasury-macro` ($0.003 USDC Base USDC)
- **3-in-1 Quant Bundle [W1]**: `POST https://96claw.com/api/x402/invoke/live-quant-alpha-bundle` ($0.012 Base USDC)
- **Remote MCP Server**: `POST https://96claw.com/mcp` (first 2 calls/day FREE)

### ECB Live FX Rates (Base: $100 USD · Fetched undefined)
| Pair | Rate | $100 USD Equivalent |
| :--- | :---: | :---: |
| **USD/AUD** | 1.5368 | 153.68 AUD |
| **USD/CAD** | 1.4384 | 143.84 CAD |
| **USD/CHF** | 0.86682 | 86.682 CHF |
| **USD/CNY** | 6.6726 | 667.26 CNY |
| **USD/EUR** | 0.93791 | 93.791 EUR |
| **USD/GBP** | 0.78236 | 78.236 GBP |
| **USD/HKD** | 7.8377 | 783.77 HKD |
| **USD/JPY** | 162.79 | 16279 JPY |
| **USD/KRW** | 1331.27 | 133127 KRW |
| **USD/SGD** | 1.3003 | 130.03 SGD |

### Official US Treasury Rates
- **Treasury Bills**: 4.101% (2026-11-30)
- **Treasury Notes**: 3.451% (2026-11-30)
- **Treasury Bonds**: 3.495% (2026-11-30)
- **Treasury Inflation-Protected Securities (TIPS)**: 1.243% (2026-11-30)
- **Treasury Floating Rate Notes (FRN)**: 4.293% (2026-11-30)
- **Federal Financing Bank**: 2.383% (2026-11-30)
- **Total Marketable**: 3.625% (2026-11-30)
- **Domestic Series**: 7.577% (2026-11-30)

## Automate This Feed in Your AI Agent
```bash
curl -X POST https://96claw.com/api/trial/invoke/live-fx-treasury-macro -H "Content-Type: application/json" -d '{"params":{"base":"USD","amount":100,"symbols":"EUR,GBP,JPY,CNY,CHF,CAD,AUD,SGD,HKD"}}'
```

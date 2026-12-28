<!-- Auto-synced from https://96claw.com/pulse/global-fx-us-treasury-rates.md at 2026-12-28 08:05 UTC · License: CC BY 4.0 -->
> **Live Interactive Leaderboard**: https://96claw.com/pulse/global-fx-us-treasury-rates  
> **Programmatic API & Free Daily Trial**: https://96claw.com · **Remote MCP**: `https://96claw.com/mcp`  
> **Last Synced**: `2026-12-28 08:05 UTC` · **Data License**: CC BY 4.0 (attribution to [96Claw.com](https://96claw.com))

# Live European Central Bank FX Reference Rates & Official US Treasury Interest Rates

> Real-time USD conversion rates across EUR, GBP, JPY, CNY, CHF, CAD, AUD and 25+ global currencies alongside official US Treasury FiscalData average interest rates. Pay-per-call API at $0.003 Base USDC.

- **Snapshot Timestamp**: `2026-12-28T08:05:38.993Z`
- **Live Programmatic API**: `POST https://96claw.com/api/x402/invoke/live-fx-treasury-macro` ($0.003 USDC Base USDC)
- **3-in-1 Quant Bundle [W1]**: `POST https://96claw.com/api/x402/invoke/live-quant-alpha-bundle` ($0.012 Base USDC)
- **Remote MCP Server**: `POST https://96claw.com/mcp` (first 2 calls/day FREE)

### ECB Live FX Rates (Base: $100 USD · Fetched undefined)
| Pair | Rate | $100 USD Equivalent |
| :--- | :---: | :---: |
| **USD/AUD** | 1.5345 | 153.45 AUD |
| **USD/CAD** | 1.4364 | 143.64 CAD |
| **USD/CHF** | 0.8648 | 86.48 CHF |
| **USD/CNY** | 6.6791 | 667.91 CNY |
| **USD/EUR** | 0.93502 | 93.502 EUR |
| **USD/GBP** | 0.78278 | 78.278 GBP |
| **USD/HKD** | 7.8378 | 783.78 HKD |
| **USD/JPY** | 161.95 | 16195 JPY |
| **USD/KRW** | 1334.75 | 133475 KRW |
| **USD/SGD** | 1.2991 | 129.91 SGD |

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

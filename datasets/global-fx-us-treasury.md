<!-- Auto-synced from https://96claw.com/pulse/global-fx-us-treasury-rates.md at 2027-01-02 09:54 UTC · License: CC BY 4.0 -->
> **Live Interactive Leaderboard**: https://96claw.com/pulse/global-fx-us-treasury-rates  
> **Programmatic API & Free Daily Trial**: https://96claw.com · **Remote MCP**: `https://96claw.com/mcp`  
> **Last Synced**: `2027-01-02 09:54 UTC` · **Data License**: CC BY 4.0 (attribution to [96Claw.com](https://96claw.com))

# Live European Central Bank FX Reference Rates & Official US Treasury Interest Rates

> Real-time USD conversion rates across EUR, GBP, JPY, CNY, CHF, CAD, AUD and 25+ global currencies alongside official US Treasury FiscalData average interest rates. Pay-per-call API at $0.003 Base USDC.

- **Snapshot Timestamp**: `2027-01-02T09:54:59.613Z`
- **Live Programmatic API**: `POST https://96claw.com/api/x402/invoke/live-fx-treasury-macro` ($0.003 USDC Base USDC)
- **3-in-1 Quant Bundle [W1]**: `POST https://96claw.com/api/x402/invoke/live-quant-alpha-bundle` ($0.012 Base USDC)
- **Remote MCP Server**: `POST https://96claw.com/mcp` (first 2 calls/day FREE)

### ECB Live FX Rates (Base: $100 USD · Fetched undefined)
| Pair | Rate | $100 USD Equivalent |
| :--- | :---: | :---: |
| **USD/AUD** | 1.5427 | 154.27 AUD |
| **USD/CAD** | 1.4434 | 144.34 CAD |
| **USD/CHF** | 0.87 | 87 CHF |
| **USD/CNY** | 6.6665 | 666.65 CNY |
| **USD/EUR** | 0.94473 | 94.473 EUR |
| **USD/GBP** | 0.78696 | 78.696 GBP |
| **USD/HKD** | 7.8432 | 784.32 HKD |
| **USD/JPY** | 162.6 | 16260 JPY |
| **USD/KRW** | 1328.35 | 132835 KRW |
| **USD/SGD** | 1.3032 | 130.32 SGD |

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

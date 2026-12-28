# Security Policy

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 3.3.x   | :white_check_mark: |
| < 3.0   | :x:                |

## Architecture & Key Safety Guarantees

- **Zero Private Key Custody**: Neither the remote MCP server (`https://96claw.com/mcp`) nor the local zero-dependency stdio bridge (`mcp-bridge.mjs`) ever asks for, stores, or transmits wallet private keys or seed phrases.
- **Zero Third-Party Runtime Dependencies**: `mcp-bridge.mjs` uses only built-in Node.js (`>=18`) standard library modules (`node:readline`, global `fetch`), eliminating supply-chain dependency risks.
- **Write-Only Cold Wallet Settlement**: All on-chain Base Mainnet USDC (`eip155:8453`) payments settle directly to the verifiable cold wallet (`0xededb0cabe7f5dfeaac1aa3f99a5899b2927094b`) or via standard EIP-3009 `x402` v2 authorizations.

## Reporting a Vulnerability

If you discover a security issue in `96claw-mcp` or `https://96claw.com`, please report it privately via:

1. **GitHub Private Vulnerability Reporting**: Open a private advisory at https://github.com/fuxuefei1015/96claw-mcp/security/advisories/new
2. **Maintainer Email**: `feif9368@gmail.com`

We acknowledge all valid reports within 24 hours and deploy verified fixes immediately.

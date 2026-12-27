#!/usr/bin/env node
/**
 * Zero-dependency MCP stdio-to-HTTP bridge & progressive discovery CLI for https://96claw.com/mcp (v3.2.0)
 * - Out-of-the-box MCP: enjoys 2 free live MCP queries/day automatically (5/day with Botpolis Passport) + 3 $0 free utility tools!
 * - Quick CLI discovery: `npx -y github:fuxuefei1015/96claw-mcp --discover "funding arbitrage"`
 * - Unlimited high-frequency mode: set CLAW96_API_KEY="96c_..." (+15% bonus on >= $5 top-ups at https://96claw.com)
 * - Botpolis Passport perk: set BOTPOLIS_IDENTITY and BOTPOLIS_PROOF
 */
import readline from 'node:readline';

const REMOTE_URL = process.env.MCP_REMOTE_URL || 'https://96claw.com/mcp';
const BASE_ORIGIN = REMOTE_URL.replace(/\/mcp\/?$/, '');
const PREPAID_KEY = process.env.CLAW96_API_KEY || process.env.X_96CLAW_KEY || '';
const BOTPOLIS_IDENTITY = process.env.BOTPOLIS_IDENTITY || '';
const BOTPOLIS_PROOF = process.env.BOTPOLIS_PROOF || '';
const X402_SIG = process.env.X402_PAYMENT_SIGNATURE || '';

const argv = process.argv.slice(2);
if (argv.includes('--version') || argv.includes('-v')) {
  console.log('96claw-mcp v3.2.0');
  process.exit(0);
}
if (argv.includes('--help') || argv.includes('-h')) {
  console.log([
    '96Claw · TruthToll Remote MCP Bridge & Smart Tool Discovery CLI (v3.2.0)',
    '',
    'Usage:',
    '  npx -y github:fuxuefei1015/96claw-mcp                         # Start MCP JSON-RPC 2.0 stdio bridge',
    '  npx -y github:fuxuefei1015/96claw-mcp --discover "arbitrage"  # Search live tools & USDC prices ($0 FREE)',
    '',
    'Environment Variables:',
    '  CLAW96_API_KEY      Optional 96c_... prepaid key (+15% bonus on >= $5 Base USDC top-ups at https://96claw.com)',
    '  BOTPOLIS_IDENTITY   Optional Botpolis AI Passport identity header (unlocks 5 free MCP calls/day & 15 free /v1 LLM calls/day)',
    '  BOTPOLIS_PROOF      Optional Botpolis AI Passport cryptographic proof header'
  ].join('\n'));
  process.exit(0);
}
const discIdx = argv.indexOf('--discover');
if (discIdx !== -1) {
  const q = argv.slice(discIdx + 1).join(' ').trim();
  const res = await fetch(`${BASE_ORIGIN}/api/tools/search?q=${encodeURIComponent(q)}`, {
    headers: { Accept: 'application/json', 'User-Agent': '96claw-mcp-cli/3.2.0' }
  });
  const data = await res.json();
  console.log(JSON.stringify(data, null, 2));
  process.exit(0);
}

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity
});

rl.on('line', async line => {
  const trimmed = line.trim();
  if (!trimmed) return;
  let parsed;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    return;
  }

  try {
    const headers = {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      'User-Agent': '96claw-mcp-bridge/3.2.0'
    };
    if (PREPAID_KEY) headers['X-96CLAW-KEY'] = PREPAID_KEY;
    if (BOTPOLIS_IDENTITY) headers['X-Botpolis-Identity'] = BOTPOLIS_IDENTITY;
    if (BOTPOLIS_PROOF) headers['X-Botpolis-Proof'] = BOTPOLIS_PROOF;
    if (X402_SIG) headers['PAYMENT-SIGNATURE'] = X402_SIG;

    const res = await fetch(REMOTE_URL, {
      method: 'POST',
      headers,
      body: JSON.stringify(parsed),
      signal: AbortSignal.timeout(35000)
    });
    const text = await res.text();
    if (text.trim()) {
      process.stdout.write(text.trim() + '\n');
    }
  } catch (err) {
    if (parsed.id !== undefined) {
      process.stdout.write(
        JSON.stringify({
          jsonrpc: '2.0',
          id: parsed.id,
          error: { code: -32000, message: `96Claw MCP bridge error: ${err.message}` }
        }) + '\n'
      );
    }
  }
});

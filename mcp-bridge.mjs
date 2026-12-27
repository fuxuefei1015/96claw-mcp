#!/usr/bin/env node
/**
 * Zero-dependency MCP stdio-to-HTTP bridge for https://96claw.com/mcp
 * - Out-of-the-box: enjoys 2 free live MCP queries/day automatically (5/day with Botpolis Passport!)
 * - Unlimited high-frequency mode: set CLAW96_API_KEY="96c_..." (from https://96claw.com)
 * - Botpolis Passport perk: set BOTPOLIS_IDENTITY and BOTPOLIS_PROOF
 */
import readline from 'node:readline';

const REMOTE_URL = process.env.MCP_REMOTE_URL || 'https://96claw.com/mcp';
const PREPAID_KEY = process.env.CLAW96_API_KEY || process.env.X_96CLAW_KEY || '';
const BOTPOLIS_IDENTITY = process.env.BOTPOLIS_IDENTITY || '';
const BOTPOLIS_PROOF = process.env.BOTPOLIS_PROOF || '';
const X402_SIG = process.env.X402_PAYMENT_SIGNATURE || '';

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
      'User-Agent': '96claw-mcp-bridge/2.0'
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

#!/usr/bin/env node
/**
 * Zero-dependency MCP stdio-to-HTTP bridge for https://96claw.com/mcp
 * Forwards newline-delimited JSON-RPC 2.0 requests from stdin to the remote MCP endpoint.
 */
import readline from 'node:readline';

const REMOTE_URL = process.env.MCP_REMOTE_URL || 'https://96claw.com/mcp';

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
    const res = await fetch(REMOTE_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(parsed),
      signal: AbortSignal.timeout(30000)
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

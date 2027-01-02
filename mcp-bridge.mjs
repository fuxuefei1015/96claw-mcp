#!/usr/bin/env node
/**
 * 96Claw Zero-Dependency Remote MCP Bridge + Local OpenAI/Search Cost-Saver Proxy + Quant CLI (v3.7.0)
 * - Out-of-the-box MCP stdio bridge: first 2 live MCP calls/day FREE + 4 unlimited $0 utility tools!
 * - Local ClawRouter-style OpenAI Proxy: `npx -y github:fuxuefei1015/96claw-mcp --proxy` -> http://127.0.0.1:9640/v1
 *   ($0 Free LLM tier + `auto` 80% cost-saver router + `auto-online` live web search citations)
 * - Instant Live Arbitrage Scan: `npx -y github:fuxuefei1015/96claw-mcp --quant`
 * - Quick Tool Discovery: `npx -y github:fuxuefei1015/96claw-mcp --discover "funding arbitrage"`
 */
import http from 'node:http';
import readline from 'node:readline';

const VERSION = '3.7.0';
const REMOTE_URL = process.env.MCP_REMOTE_URL || 'https://96claw.com/mcp';
const BASE_ORIGIN = REMOTE_URL.replace(/\/mcp\/?$/, '');
const PREPAID_KEY = process.env.CLAW96_API_KEY || process.env.X_96CLAW_KEY || '';
const X402_SIG = process.env.X402_PAYMENT_SIGNATURE || '';

const argv = process.argv.slice(2);
if (argv.includes('--version') || argv.includes('-v')) {
  console.log(`96claw-mcp v${VERSION}`);
  process.exit(0);
}
if (argv.includes('--help') || argv.includes('-h')) {
  console.log([
    `96Claw Remote MCP Bridge, Local OpenAI Smart Router Proxy & Quant CLI (v${VERSION})`,
    '',
    'Usage:',
    '  npx -y github:fuxuefei1015/96claw-mcp                         # Start MCP JSON-RPC 2.0 stdio bridge (Claude/Cursor/Cline)',
    '  npx -y github:fuxuefei1015/96claw-mcp --proxy [--port 9640]   # Start local OpenAI-compatible cost-saver proxy (/v1)',
    '  npx -y github:fuxuefei1015/96claw-mcp --quant                 # Run live Hyperliquid x dYdX x OKX funding arbitrage scan',
    '  npx -y github:fuxuefei1015/96claw-mcp --discover "arbitrage"  # Search 24 live tools & USDC prices ($0 FREE)',
    '',
    'Environment Variables:',
    '  CLAW96_API_KEY      Optional 96c_... prepaid key ($1 starter or $5 -> $5.75 +15% bonus at https://96claw.com)',
    '  MCP_REMOTE_URL      Optional custom MCP endpoint (defaults to https://96claw.com/mcp)'
  ].join('\n'));
  process.exit(0);
}

const discIdx = argv.indexOf('--discover');
if (discIdx !== -1) {
  const q = argv.slice(discIdx + 1).join(' ').trim();
  const res = await fetch(`${BASE_ORIGIN}/api/tools/search?q=${encodeURIComponent(q)}`, {
    headers: { Accept: 'application/json', 'User-Agent': `96claw-mcp-cli/${VERSION}` }
  });
  console.log(JSON.stringify(await res.json(), null, 2));
  process.exit(0);
}

if (argv.includes('--quant')) {
  const ep = PREPAID_KEY
    ? `${BASE_ORIGIN}/api/x402/invoke/live-perp-funding-arb`
    : `${BASE_ORIGIN}/api/trial/invoke/live-perp-funding-arb`;
  const headers = { 'Content-Type': 'application/json', 'User-Agent': `96claw-mcp-quant/${VERSION}` };
  if (PREPAID_KEY) headers['X-96CLAW-KEY'] = PREPAID_KEY;
  const res = await fetch(ep, { method: 'POST', headers, body: JSON.stringify({ params: { limit: 6 } }) });
  console.log(JSON.stringify(await res.json(), null, 2));
  process.exit(res.ok ? 0 : 1);
}

if (argv.includes('--proxy') || argv[0] === 'proxy') {
  const pIdx = argv.indexOf('--port');
  const port = pIdx !== -1 && argv[pIdx + 1] ? Number(argv[pIdx + 1]) : Number(process.env.PORT || 9640);
  const proxyServer = http.createServer(async (req, res) => {
    if (req.method === 'OPTIONS') {
      res.writeHead(204, {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-96CLAW-KEY'
      });
      return res.end();
    }
    if (req.url === '/health') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ ok: true, mode: '96claw-local-proxy', version: VERSION, upstream: BASE_ORIGIN, keyLoaded: Boolean(PREPAID_KEY) }));
    }
    const chunks = [];
    for await (const c of req) chunks.push(c);
    const bodyBuf = Buffer.concat(chunks);

    const upstreamPath = req.url.startsWith('/v1') || req.url.startsWith('/api/') || req.url.startsWith('/mcp')
      ? req.url
      : `/v1${req.url.startsWith('/') ? req.url : '/' + req.url}`;

    const outHeaders = {
      'Content-Type': req.headers['content-type'] || 'application/json',
      'User-Agent': `96claw-local-proxy/${VERSION}`
    };
    const incomingAuth = req.headers.authorization || '';
    if (incomingAuth && incomingAuth.includes('96c_')) {
      outHeaders.Authorization = incomingAuth;
    } else if (PREPAID_KEY) {
      outHeaders['X-96CLAW-KEY'] = PREPAID_KEY;
    }
    if (X402_SIG) outHeaders['PAYMENT-SIGNATURE'] = X402_SIG;

    try {
      const upRes = await fetch(`${BASE_ORIGIN}${upstreamPath}`, {
        method: req.method,
        headers: outHeaders,
        body: ['GET', 'HEAD'].includes(req.method) ? undefined : bodyBuf
      });
      const respHeaders = { 'Access-Control-Allow-Origin': '*' };
      const ct = upRes.headers.get('content-type');
      if (ct) respHeaders['Content-Type'] = ct;
      for (const h of ['x-96claw-routed-model', 'x-96claw-routing-mode', 'x-96claw-savings-pct', 'x-96claw-paid-usdc', 'x-96claw-remaining-usdc', 'x-96claw-low-balance-topup']) {
        const val = upRes.headers.get(h);
        if (val) respHeaders[h] = val;
      }
      res.writeHead(upRes.status, respHeaders);
      if (upRes.body) {
        for await (const chunk of upRes.body) res.write(chunk);
      }
      res.end();
    } catch (err) {
      res.writeHead(502, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: { message: `96Claw upstream unreachable: ${err.message}` } }));
    }
  });
  proxyServer.listen(port, '127.0.0.1', () => {
    console.error(`⚡ 96Claw Local Smart OpenAI & Tool Proxy running at http://127.0.0.1:${port}/v1 (Key loaded: ${PREPAID_KEY ? 'YES' : 'NO -> using free daily tier'})`);
  });
} else {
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
        'User-Agent': `96claw-mcp-bridge/${VERSION}`
      };
      if (PREPAID_KEY) headers['X-96CLAW-KEY'] = PREPAID_KEY;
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
}

#!/usr/bin/env node
/**
 * Template 1: 96Claw Perp & Prediction Market Arbitrage Radar Bot
 * ----------------------------------------------------------------
 * Polls L8 (Hyperliquid x dYdX v4 x OKX Swap Perpetual Funding Arbitrage)
 * and L1 (Polymarket x Kalshi Prediction Market Volume & Odds Scanner).
 *
 * - Default single run: uses your free daily trial out-of-the-box (zero setup!)
 * - 24/7 daemon mode (`--watch`): polls every 15 minutes (= 96 checks/day, ~$0.48/day with a 96c_... prepaid key!)
 * - Optional Telegram push alerts: set TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID
 *
 * Usage:
 *   node examples/perp-prediction-arb-radar.mjs
 *   CLAW96_API_KEY="96c_..." MIN_APR=12 node examples/perp-prediction-arb-radar.mjs --watch
 */

const BASE_URL = process.env.CLAW96_BASE_URL || 'https://96claw.com';
const API_KEY = process.env.CLAW96_API_KEY || '';
const MIN_APR = Number(process.env.MIN_APR || 10);
const WATCH_MODE = process.argv.includes('--watch');
const INTERVAL_MS = Number(process.env.POLL_INTERVAL_MS || 15 * 60 * 1000); // 15 min = 96 scans/day

async function invoke96Claw(toolId, params = {}) {
  const endpoint = API_KEY
    ? `${BASE_URL}/api/x402/invoke/${toolId}`
    : `${BASE_URL}/api/trial/invoke/${toolId}`;
  const headers = { 'Content-Type': 'application/json' };
  if (API_KEY) headers['X-96CLAW-KEY'] = API_KEY;

  const res = await fetch(endpoint, {
    method: 'POST',
    headers,
    body: JSON.stringify({ params })
  });
  const json = await res.json();
  if (!res.ok) {
    throw new Error(`[${toolId} HTTP ${res.status}] ${json.message || JSON.stringify(json)}`);
  }
  return json;
}

async function sendTelegramAlert(markdownText) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return;
  await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text: markdownText,
      disable_web_page_preview: true
    })
  });
}

async function runRadarCycle() {
  const ts = new Date().toISOString();
  console.log(`\n==================== [96Claw Arb Radar · ${ts}] ====================`);

  const lines = [`⚡ 96Claw Perp & Prediction Arbitrage Alert (${ts.slice(0, 16)} UTC)`];
  let highSignalFound = false;

  try {
    const perpRes = await invoke96Claw('live-perp-funding-arb', { symbol: '', limit: 6 });
    const d = perpRes.data || {};
    const spreads = (d.topCrossVenueFundingSpreads || []).filter(s => Number(s.netAnnualizedSpreadAprPct) >= MIN_APR);
    const cexDex = (d.cexVsDexFundingMatrix || []).filter(s => Number(s.netCexDexSpreadAprPct) >= MIN_APR);

    console.log(`📈 Scanned ${d.summaryMetrics?.hyperliquidMarketsScanned || 0} Hyperliquid + ${d.summaryMetrics?.dydxLiquidMarketsScanned || 0} dYdX + ${d.summaryMetrics?.okxBenchmarksScanned || 0} OKX perp markets.`);
    for (const s of spreads.slice(0, 4)) {
      highSignalFound = true;
      const msg = `  • [DEXxDEX] ${s.symbol}: ${s.strategy} -> Net ${s.netAnnualizedSpreadAprPct}% APR (fee break-even ~${s.estFeeBreakEvenHours ?? '?'}h)`;
      console.log(msg);
      lines.push(msg);
    }
    for (const c of cexDex.slice(0, 3)) {
      highSignalFound = true;
      const msg = `  • [CEXxDEX] ${c.symbol}: ${c.strategy} -> Net ${c.netCexDexSpreadAprPct}% APR (HL ${c.hyperliquidAprPct}% vs OKX ${c.okxSwapAprPct}%)`;
      console.log(msg);
      lines.push(msg);
    }
  } catch (err) {
    console.warn(`⚠️ L8 Perp scan skipped: ${err.message}`);
  }

  if (API_KEY) {
    try {
      const pmRes = await invoke96Claw('live-polymarket-arb', { keyword: '', limit: 5 });
      const signals = pmRes.data?.actionableArbitrageAndHeatSignals || [];
      if (signals.length > 0) {
        highSignalFound = true;
        lines.push('\n🎯 Polymarket x Kalshi Prediction Signals:');
        for (const sig of signals.slice(0, 3)) {
          const msg = `  • [${sig.signalType}] ${sig.market} (${sig.venue}) — ${sig.detail}`;
          console.log(msg);
          lines.push(msg);
        }
      }
    } catch (err) {
      console.warn(`⚠️ L1 Prediction scan skipped: ${err.message}`);
    }
  } else {
    console.log('💡 Tip: Set CLAW96_API_KEY="96c_..." (top up $5 -> get $5.75 at https://96claw.com) to scan BOTH L8 + L1 every 15 minutes (96x/day)!');
  }

  if (highSignalFound) {
    await sendTelegramAlert(lines.join('\n'));
  }
}

await runRadarCycle();
if (WATCH_MODE) {
  console.log(`\n⏱️ Watch mode active: polling every ${Math.round(INTERVAL_MS / 60000)} minutes (96x/day)...`);
  setInterval(runRadarCycle, INTERVAL_MS);
}

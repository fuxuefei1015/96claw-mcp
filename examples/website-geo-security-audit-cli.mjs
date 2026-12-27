#!/usr/bin/env node
/**
 * Template 3: 1-Click Website GEO (AI Search Readiness), Security & Brand Audit CLI
 * ---------------------------------------------------------------------------------
 * Generates a complete executive Markdown report for any domain by chaining up to 4 live 96Claw feeds:
 *   - L18 (`live-seo-ai-readiness-audit`): On-Page SEO + llms.txt / GPTBot / ClaudeBot GEO score ($0.005)
 *   - L12 (`live-web-security-audit`): TLS expiry, HSTS/CSP/CORS headers & SPF/DMARC grade ($0.005)
 *   - L13 (`live-brand-kit-extractor`): Logos, hex color palette, social handles & tech stack ($0.005)
 *   - L10 (`live-domain-enrich`): RDAP domain age, mail provider & GoPlus anti-phishing ($0.008)
 *
 * Total cost for a full 4-dimension report with a 96c_... key: just $0.023 Base USDC!
 * Without a key, runs L18 automatically using your 1 free daily trial.
 *
 * Usage:
 *   node examples/website-geo-security-audit-cli.mjs https://96claw.com
 *   CLAW96_API_KEY="96c_..." node examples/website-geo-security-audit-cli.mjs https://stripe.com > audit-report.md
 */

const BASE_URL = process.env.CLAW96_BASE_URL || 'https://96claw.com';
const API_KEY = process.env.CLAW96_API_KEY || '';
const targetInput = process.argv[2] || 'https://96claw.com';
const fullUrl = /^https?:\/\//i.test(targetInput) ? targetInput : `https://${targetInput}`;
const bareDomain = fullUrl.replace(/^https?:\/\//i, '').split('/')[0].replace(/^www\./i, '');

async function invokeTool(toolId, params) {
  const url = API_KEY ? `${BASE_URL}/api/x402/invoke/${toolId}` : `${BASE_URL}/api/trial/invoke/${toolId}`;
  const headers = { 'Content-Type': 'application/json' };
  if (API_KEY) headers['X-96CLAW-KEY'] = API_KEY;
  const res = await fetch(url, { method: 'POST', headers, body: JSON.stringify({ params }) });
  const json = await res.json();
  if (!res.ok) throw new Error(`${toolId}: ${json.message || res.status}`);
  return json.data;
}

const seo = await invokeTool('live-seo-ai-readiness-audit', { url: fullUrl });
let sec = null, brand = null, dom = null;

if (API_KEY) {
  [sec, brand, dom] = await Promise.all([
    invokeTool('live-web-security-audit', { url: fullUrl }),
    invokeTool('live-brand-kit-extractor', { url: fullUrl }),
    invokeTool('live-domain-enrich', { domain: bareDomain })
  ]);
}

const md = [
  `# 🌐 Website GEO, SEO & Security Executive Audit: \`${bareDomain}\``,
  `> Generated via [96Claw TruthToll](https://96claw.com) at ${new Date().toISOString()}`,
  '',
  '## 1. AI Search Readiness (GEO) & On-Page SEO (`L18`)',
  `- **On-Page SEO Score**: **${seo.scores?.seoScore ?? '-'} / 100** (Grade: **${seo.scores?.seoGrade ?? '-'}**)`,
  `- **AI Agent / GEO Readiness Score**: **${seo.scores?.aiAgentReadinessScore ?? '-'} / 100**`,
  `- **\`/llms.txt\` Present**: ${seo.aiCrawlerReadiness?.hasLlmsTxt ? '✅ Yes' : '❌ Missing (add /llms.txt to boost ChatGPT/Claude citations)'}`,
  `- **\`/sitemap.xml\` Present**: ${seo.aiCrawlerReadiness?.hasSitemapXml ? '✅ Yes' : '❌ Missing'}`,
  `- **GPTBot Blocked in \`robots.txt\`**: ${seo.aiCrawlerReadiness?.gptBotBlocked ? '⚠️ Blocked' : '✅ Allowed'}`,
  `- **JSON-LD Structured Schemas**: ${(seo.structuredData?.jsonLdTypes || []).join(', ') || 'None detected'}`,
  ...(Array.isArray(seo.recommendations) && seo.recommendations.length
    ? ['- **Action Items**:', ...seo.recommendations.map(r => `  - ${r}`)]
    : [])
];

if (sec) {
  md.push(
    '',
    '## 2. TLS, Security Headers & Email Auth (`L12`)',
    `- **Security Grade**: **${sec.securityGrade}** (${sec.securityScore}/100)`,
    `- **TLS Certificate**: ${sec.tls?.protocol || 'N/A'} · Days Remaining: **${sec.tls?.daysRemaining ?? '-'}**`,
    `- **DNS Auth**: SPF=${sec.dnsAuth?.hasSpf ? '✅' : '❌'} · DMARC=${sec.dnsAuth?.hasDmarc ? '✅' : '❌'} · CAA=${sec.dnsAuth?.hasCaa ? '✅' : '❌'}`
  );
}

if (brand) {
  md.push(
    '',
    '## 3. Brand Assets & Detected Tech Stack (`L13`)',
    `- **Site Name**: ${brand.brandIdentity?.siteName || bareDomain}`,
    `- **Brand Hex Palette**: ${(brand.brandIdentity?.brandColorPaletteHex || []).join(', ') || 'N/A'}`,
    `- **Detected Tech Stack**: ${(brand.detectedTechStack || []).join(', ') || 'N/A'}`
  );
}

if (dom) {
  md.push(
    '',
    '## 4. Domain KYB & Anti-Phishing (`L10`)',
    `- **Trust Verdict**: **${dom.trustVerdict}** (Phishing Flagged: ${dom.phishingFlagged ? '🚨 YES' : 'Clean'})`,
    `- **Domain Age**: ${dom.registration?.domainAgeDays ?? 'Unknown'} days (Registrar: ${dom.registration?.registrar || 'N/A'})`,
    `- **Corporate Mail Provider**: ${dom.infrastructure?.emailProvider || 'N/A'}`
  );
} else {
  md.push(
    '',
    '> 💡 *Run with `CLAW96_API_KEY="96c_..."` (top up $5 -> get $5.75 at https://96claw.com) to unlock the full 4-section GEO + TLS Security + Brand Kit + KYB report for $0.023 USDC!*'
  );
}

console.log(md.join('\n'));

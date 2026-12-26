/**
 * Drop-in OpenAI-compatible example calling https://96claw.com/v1/chat/completions
 * Zero credit card, zero monthly subscription — pay per call in Base Mainnet USDC.
 *
 * Usage:
 *   CLAW_KEY=96c_your_prepaid_key node examples/openai-sdk-example.mjs
 */
const apiKey = process.env.CLAW_KEY || '';
const res = await fetch('https://96claw.com/v1/chat/completions', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {})
  },
  body: JSON.stringify({
    model: 'deepseek/deepseek-chat', // $0.005 Base USDC per call
    messages: [{ role: 'user', content: 'List 3 key checks before buying a new Base token.' }],
    max_tokens: 200
  })
});

console.log('HTTP Status:', res.status);
if (res.status === 402) {
  console.log('x402 PAYMENT-REQUIRED header present:', Boolean(res.headers.get('payment-required')));
}
console.log(JSON.stringify(await res.json(), null, 2));

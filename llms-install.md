# 96Claw MCP Server — Autonomous LLM Installation Guide (`llms-install.md`)

This guide is designed for **Cline**, **Roo Code**, **Claude Code**, **Cursor**, and autonomous AI agents to configure the **96Claw (`com.96claw/truthtoll-mcp`)** MCP server with **zero manual friction and zero npm dependency issues**.

---

## Option 1 (Recommended — Instant Zero-Clone Remote Streamable HTTP)

96Claw hosts a production **Streamable HTTP MCP JSON-RPC 2.0** endpoint at `https://96claw.com/mcp` (no local build, no API key required to start: **28 MCP tools** = 24 live tools + **4 unlimited `$0` utility tools** + **2 free live data/security calls per day** out of the box).

Add `"96claw"` directly to `cline_mcp_settings.json` (or your MCP client config):

```json
{
  "mcpServers": {
    "96claw": {
      "url": "https://96claw.com/mcp",
      "type": "streamableHttp",
      "disabled": false,
      "autoApprove": [
        "truthtoll_smart_discover",
        "truthtoll_account_status",
        "truthtoll_page_snapshots",
        "truthtoll_watchdog_alerts"
      ]
    }
  }
}
```

---

## Option 2 (Local Zero-Dependency Node.js `stdio` Bridge — No `npm install` Needed!)

If the MCP client environment prefers a local `stdio` command (or you want to pass an optional prepaid `CLAW96_API_KEY="96c_..."` environment variable), `mcp-bridge.mjs` uses **100% pure Node.js (`>=18`) built-in standard library modules** (`node:readline` and global `fetch`). **Do NOT run `npm install` — zero external packages are required.**

### Step 1: Clone the repository

```bash
git clone https://github.com/fuxuefei1015/96claw-mcp.git
```

*(Replace `/ABSOLUTE/PATH/TO/96claw-mcp` below with the actual directory where you cloned the repository.)*

### Step 2: Add to `cline_mcp_settings.json`

```json
{
  "mcpServers": {
    "96claw": {
      "command": "node",
      "args": [
        "/ABSOLUTE/PATH/TO/96claw-mcp/mcp-bridge.mjs"
      ],
      "env": {
        "MCP_REMOTE_URL": "https://96claw.com/mcp"
      },
      "disabled": false,
      "autoApprove": [
        "truthtoll_smart_discover",
        "truthtoll_account_status",
        "truthtoll_page_snapshots",
        "truthtoll_watchdog_alerts"
      ]
    }
  }
}
```

*(Optional: If the user provides a prepaid `96c_...` key from `https://96claw.com/?topup=5`, add `"CLAW96_API_KEY": "96c_..."` inside `"env"`.)*

---

## Step 3: Verify Installation

Call the `$0` free discovery tool `truthtoll_smart_discover` with `{"query": "security audit"}` or `truthtoll_account_status` with `{}`. Both return `HTTP 200` immediately with zero authentication or wallet setup required.

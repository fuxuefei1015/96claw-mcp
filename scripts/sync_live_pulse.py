#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Zero-dependency daily sync of 96Claw's 5 live CC BY 4.0 market, yield, macro & open-source velocity datasets
from https://96claw.com/pulse/*.md into datasets/ and README.md.
"""
import json
import os
import re
import urllib.request
from datetime import datetime, timezone

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATASETS_DIR = os.path.join(ROOT, "datasets")
README_PATH = os.path.join(ROOT, "README.md")
BASE_URL = "https://96claw.com"

BOARDS = [
    ("perp-funding-arbitrage.md", "hyperliquid-dydx-okx-funding-rates", "Hyperliquid × dYdX v4 × OKX Perpetual Funding Arbitrage (L8)"),
    ("polymarket-kalshi-radar.md", "polymarket-kalshi-live-odds", "Polymarket × Kalshi Live Prediction Odds & Volume Surges (L1)"),
    ("base-usdc-yield-vaults.md", "base-usdc-defi-yield-leaderboard", "Base Mainnet Safe USDC DeFi Yield Vaults (L14)"),
    ("global-fx-us-treasury.md", "global-fx-us-treasury-rates", "ECB Global FX & Official US Treasury Rates (L16)"),
    ("open-source-ai-velocity-radar.md", "open-source-ai-velocity-radar", "Open-Source AI Velocity & Fake-Star Detector Radar (L20)"),
]


def fetch_text(url: str) -> str:
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": "96Claw-GitHub-Dataset-Sync/1.0 (+https://96claw.com)",
            "Accept": "text/markdown, application/json, */*",
        },
    )
    with urllib.request.urlopen(req, timeout=20) as resp:
        return resp.read().decode("utf-8", errors="replace")


def main():
    os.makedirs(DATASETS_DIR, exist_ok=True)
    now_utc = datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M UTC")

    try:
        overview = json.loads(fetch_text(f"{BASE_URL}/api/public/overview"))
    except Exception:
        overview = {}

    tool_count = len(overview.get("products", [])) or 24
    summary_rows = []

    for filename, slug, label in BOARDS:
        src_md_url = f"{BASE_URL}/pulse/{slug}.md"
        src_html_url = f"{BASE_URL}/pulse/{slug}"
        try:
            body = fetch_text(src_md_url).strip()
        except Exception as exc:
            print(f"[warn] failed to fetch {src_md_url}: {exc}")
            continue

        header = (
            f"<!-- Auto-synced from {src_md_url} at {now_utc} · License: CC BY 4.0 -->\n"
            f"> **Live Interactive Leaderboard**: {src_html_url}  \n"
            f"> **Programmatic API & Free Daily Trial**: https://96claw.com · **Remote MCP**: `https://96claw.com/mcp`  \n"
            f"> **Last Synced**: `{now_utc}` · **Data License**: CC BY 4.0 (attribution to [96Claw.com](https://96claw.com))\n\n"
        )
        out_path = os.path.join(DATASETS_DIR, filename)
        with open(out_path, "w", encoding="utf-8") as fh:
            fh.write(header + body + "\n")

        first_bullet = next(
            (ln.strip() for ln in body.splitlines() if ln.strip().startswith(("| ", "- **")) and "---" not in ln),
            f"Live verified snapshot ({now_utc})",
        )
        if len(first_bullet) > 120:
            first_bullet = first_bullet[:117] + "..."
        summary_rows.append((label, filename, src_html_url, first_bullet))
        print(f"[ok] synced {filename} ({len(body)} bytes)")

    index_lines = [
        "# 96Claw Daily Open Market, Yield & Macro Datasets (CC BY 4.0)",
        "",
        f"> Automatically synced daily from **[96Claw Live Pulse](https://96claw.com/pulse)** (`{tool_count}` live x402 / Remote MCP APIs on Base Mainnet USDC) · Last synced: **`{now_utc}`**.",
        "",
        "| Open Dataset (CC BY 4.0) | GitHub Snapshot | Live Interactive Board |",
        "| :--- | :--- | :--- |",
    ]
    for label, filename, src_html_url, _ in summary_rows:
        index_lines.append(f"| **{label}** | [`datasets/{filename}`](./{filename}) | {src_html_url} |")

    index_lines.extend([
        "",
        "## Query Live Uncached Data Programmatically (Free Daily Tier + x402 Base USDC)",
        "",
        "- **Interactive Web Workbench (3 free live queries/day)**: https://96claw.com",
        "- **Remote MCP Endpoint (`com.96claw/truthtoll-mcp`)**: `https://96claw.com/mcp`",
        "- **OpenAI-Compatible Smart LLM Router (`$0` free tier + `auto` 88% saver)**: `https://96claw.com/v1`",
        "- **Chinese Native Hub**: https://96claw.com/zh",
    ])
    with open(os.path.join(DATASETS_DIR, "README.md"), "w", encoding="utf-8") as fh:
        fh.write("\n".join(index_lines) + "\n")

    if os.path.exists(README_PATH) and summary_rows:
        with open(README_PATH, "r", encoding="utf-8") as fh:
            readme = fh.read()

        block_lines = [
            "<!-- LIVE_PULSE_START -->",
            f"### 📊 Daily Auto-Synced Open Datasets (CC BY 4.0 · Updated `{now_utc}`)",
            "",
            "| Live Benchmark Dataset | GitHub Snapshot | Interactive Web Board |",
            "| :--- | :--- | :--- |",
        ]
        for label, filename, src_html_url, _ in summary_rows:
            block_lines.append(f"| {label} | [`datasets/{filename}`](./datasets/{filename}) | [Live Pulse ↗]({src_html_url}) |")
        block_lines.append("<!-- LIVE_PULSE_END -->")
        new_block = "\n".join(block_lines)

        if "<!-- LIVE_PULSE_START -->" in readme and "<!-- LIVE_PULSE_END -->" in readme:
            readme = re.sub(
                r"<!-- LIVE_PULSE_START -->[\s\S]*?<!-- LIVE_PULSE_END -->",
                new_block,
                readme,
                count=1,
            )
        else:
            anchor = "## Glama MCP Server Listing & Online Inspector"
            if anchor in readme:
                readme = readme.replace(anchor, new_block + "\n\n" + anchor, 1)
            else:
                readme = readme.rstrip() + "\n\n" + new_block + "\n"

        with open(README_PATH, "w", encoding="utf-8") as fh:
            fh.write(readme)
        print("[ok] updated README.md live pulse block")


if __name__ == "__main__":
    main()

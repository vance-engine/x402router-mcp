# x402Router MCP Server (`com.x402router/mcp` · v1.2.0)

[![vance-engine/x402router-mcp MCP server](https://glama.ai/mcp/servers/vance-engine/x402router-mcp/badges/score.svg)](https://glama.ai/mcp/servers/vance-engine/x402router-mcp)
[![x402Router MCP connector](https://glama.ai/mcp/connectors/com.x402router/mcp/badges/score.svg)](https://glama.ai/mcp/connectors/com.x402router/mcp)

Zero-dependency Model Context Protocol (**MCP `2025-03-26` & `2025-06-18`**) bridge and Streamable HTTP suite for **[x402Router.com](https://x402router.com)** — combining **0%-custody 8-DEX Safe-Swap & Cross-Chain Bridge routing (10–15 bps M2M)** with **34 real-time `x402 v2` APIs (39 MCP tools total)** across **6 specialized Remote MCP suites**.

## Try Online on Glama

Before installing locally, you can explore the **[x402router-mcp listing on Glama](https://glama.ai/mcp/servers/vance-engine/x402router-mcp)** (or the hosted **[x402Router Remote MCP Connector](https://glama.ai/mcp/connectors/com.x402router/mcp)**) to:

- browse all **39 server tools**, input schemas, and quality scores
- test the server online directly in your browser using **[MCP Inspector](https://glama.ai/mcp/inspector)**

---

## 1-Line Quickstart (Zero Install Required)

### Option A — Remote Streamable HTTP (Claude Code, Cursor, Windsurf, OpenAI/LangGraph)
```json
{
  "mcpServers": {
    "x402router": {
      "type": "http",
      "url": "https://x402router.com/mcp",
      "headers": {
        "Authorization": "Bearer x402p_OPTIONAL_PREPAID_AGENT_PASS"
      }
    }
  }
}
```

### Option B — Local Stdio Bridge (`uvx` or `npx`) with Vertical `--suite` Selection
```bash
# Python / uvx
X402ROUTER_PREVIEW=true uvx x402router-mcp
X402ROUTER_API_PASS=x402p_... uvx x402router-mcp --suite agent-ops

# Node.js / npx (directly from GitHub, zero npm account needed)
npx -y github:vance-engine/x402router-mcp --suite web-intel
```

## 6 Specialized Remote MCP Suites

| Registry Namespace | Streamable HTTP URL | Dedicated Focus |
|---|---|---|
| `com.x402router/mcp` | `https://x402router.com/mcp` | Master Hub (All 39 Tools: 5 Free + 34 Paid `x402_*`) |
| `com.x402router/web-intel` | `https://x402router.com/mcp/web-intel` | Single ($0.001) & Batch Site-Map ($0.004) Markdown, 2026 SEO/GEO/EAA ($0.003), EU AI Act, RDAP WHOIS ($0.002) & DoH Email/DMARC ($0.001) |
| `com.x402router/defi-shield` | `https://x402router.com/mcp/defi-shield` | 8-DEX Safe-Swap (10–15 bps), Bridges, EVM TX Pre-Flight Firewall ($0.003), GoPlus Anti-Rug, Wallet Risk & 11-Chain Gas ($0.001) |
| `com.x402router/eu-opendata` | `https://x402router.com/mcp/eu-opendata` | Official EC VIES VAT, ECB Euribor & FX, Spain REE PVPC, MITECO Fuel & BOE Grants |
| `com.x402router/quant-alpha` | `https://x402router.com/mcp/quant-alpha` | GS-Quant Regime, Stoikov L2 OFI, Hyperliquid Carry & Squeezes, Polymarket Macro Odds & Yield |
| `com.x402router/agent-ops` | `https://x402router.com/mcp/agent-ops` | AI Prompt Injection & MCP Poisoning Firewall ($0.001), npm/PyPI OSV CVE & Slopsquatting Auditor ($0.002), 16-Point x402/Bazaar Validator & FinOps |

## Authentication & Post-Success Settlement Guarantee
1. **Free Trial (`preview: true` / `X402ROUTER_PREVIEW=true`):** Rate-limited live trial without wallet or card.
2. **Prepaid Agent Pass (`X402ROUTER_API_PASS=x402p_...`):** Sub-5ms zero-handshake deduction with zero monthly expiry. Mint via Card/Apple Pay (**$4 -> $4.50**, **$9 -> $10**, **$29 -> $36**, **$99 -> $135**) or Base/Solana USDC (`>= $1.00`) at **[x402router.com/pricing](https://x402router.com/pricing)**.
3. **Per-Call `x402 v2` USDC ($0.001–$0.012):** Base, Arbitrum, Polygon, or Solana USDC. Settled **only after** upstream data succeeds (`$0` charged on timeouts).

## Links
- **Portal & Live Playground:** https://x402router.com
- **Non-Custodial Swap Terminal:** https://x402router.com/swap
- **Glama Verified MCP Connector:** https://glama.ai/mcp/connectors/com.x402router/mcp
- **PyPI Package (`uvx`):** https://pypi.org/project/x402router-mcp/
- **Developer Docs & OpenAPI 3.1:** https://x402router.com/docs · https://x402router.com/openapi.json
- **Verified Agentic Directory:** https://x402router.com/directory

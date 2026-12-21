# x402Router MCP Server (`com.x402router/mcp` · v1.1.0)

Zero-dependency Model Context Protocol (**MCP `2025-03-26` & `2025-06-18`**) bridge and Streamable HTTP suite for **[x402Router.com](https://x402router.com)** — combining **0%-custody 8-DEX Safe-Swap & Cross-Chain Bridge routing (10–15 bps M2M)** with **30 real-time `x402 v2` APIs** across **6 specialized Remote MCP suites**.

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
X402ROUTER_API_PASS=x402p_... uvx x402router-mcp --suite defi-shield

# Node.js / npx (directly from GitHub, zero npm account needed)
npx -y github:vance-engine/x402router-mcp --suite web-intel
```

## 6 Specialized Remote MCP Suites

| Registry Namespace | Streamable HTTP URL | Dedicated Focus |
|---|---|---|
| `com.x402router/mcp` | `https://x402router.com/mcp` | Master Hub (All 35 Tools) |
| `com.x402router/web-intel` | `https://x402router.com/mcp/web-intel` | Web-to-Markdown, 2026 SEO/GEO/EAA, EU AI Act, RDAP WHOIS & DoH Email/DMARC |
| `com.x402router/defi-shield` | `https://x402router.com/mcp/defi-shield` | 8-DEX Safe-Swap, Bridges, EVM TX Pre-Flight Firewall, GoPlus Anti-Rug, Wallet Risk & 11-Chain Gas |
| `com.x402router/eu-opendata` | `https://x402router.com/mcp/eu-opendata` | Official EC VIES VAT, ECB Euribor & FX, Spain REE PVPC, MITECO Fuel & BOE Grants |
| `com.x402router/quant-alpha` | `https://x402router.com/mcp/quant-alpha` | GS-Quant Regime, Stoikov L2 OFI, Hyperliquid Carry & Squeezes, Polymarket Macro Odds & Yield |
| `com.x402router/agent-ops` | `https://x402router.com/mcp/agent-ops` | 16-Point x402/Bazaar/MCP Conformance Validator, Domain Readiness, LLM/GPU FinOps & Ecosystem Intel |

## Authentication & Post-Success Settlement Guarantee
1. **Free Trial (`preview: true` / `X402ROUTER_PREVIEW=true`):** Rate-limited live trial without wallet or card.
2. **Prepaid Agent Pass (`X402ROUTER_API_PASS=x402p_...`):** Sub-5ms zero-handshake deduction. Mint via Card/Apple Pay ($9 -> $10, $29 -> $35, $99 -> $130) or Base/Solana USDC at **[x402router.com/pricing](https://x402router.com/pricing)**.
3. **Per-Call `x402 v2` USDC ($0.001–$0.012):** Base, Arbitrum, Polygon, or Solana USDC. Settled **only after** upstream data succeeds (`$0` charged on timeouts).

## Links
- **Portal & Live Playground:** https://x402router.com
- **Non-Custodial Swap Terminal:** https://x402router.com/swap
- **Developer Docs & OpenAPI 3.1:** https://x402router.com/docs · https://x402router.com/openapi.json
- **Verified Agentic Directory:** https://x402router.com/directory

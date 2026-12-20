# x402router-mcp (`com.x402router/mcp`)

[![vance-engine/x402router-mcp MCP server](https://glama.ai/mcp/servers/vance-engine/x402router-mcp/badges/score.svg)](https://glama.ai/mcp/servers/vance-engine/x402router-mcp)
[![x402Router MCP connector](https://glama.ai/mcp/connectors/com.x402router/mcp/badges/score.svg)](https://glama.ai/mcp/connectors/com.x402router/mcp)

Official Model Context Protocol (MCP) server for **[x402Router.com](https://x402router.com)** — the non-custodial **8-DEX & Cross-Chain Safe-Swap Execution Router** (`10–15 bps` M2M fee, `0%` custody, GoPlus anti-honeypot shield, audited router allowlist) and **Base USDC (`eip155:8453`) `x402 v2` Real-Time Intelligence & Public-Data Oracles**.

- **Remote MCP (Streamable HTTP `2025-03-26`)**: `https://x402router.com/mcp`
- **Web Safe-Swap & Bridge Terminal**: `https://x402router.com/swap`
- **PyPI Package (`uvx`)**: https://pypi.org/project/x402router-mcp/
- **x402 v2 & Bazaar Catalog**: `https://x402router.com/.well-known/x402`
- **OpenAPI 3.1 Spec**: `https://x402router.com/openapi.json`

## Try Online on Glama

Before installing locally, you can explore the **[x402router-mcp listing on Glama](https://glama.ai/mcp/servers/vance-engine/x402router-mcp)** (or the hosted **[x402Router Remote MCP Connector](https://glama.ai/mcp/connectors/com.x402router/mcp)**) to:

- browse all 12 server tools, input schemas, and its quality score
- test the server online directly in your browser using [MCP Inspector](https://glama.ai/mcp/inspector)

---

## 1-Command Quickstart (Claude Desktop, Cursor, Windsurf, VS Code, OpenClaw)

### Option A — Remote Streamable HTTP (Zero Install)
```json
{
  "mcpServers": {
    "x402router": {
      "url": "https://x402router.com/mcp"
    }
  }
}
```

### Option B — Local `npx` (Node.js >= 18, Zero Dependencies)
Works immediately via npm or directly from GitHub:
```json
{
  "mcpServers": {
    "x402router": {
      "command": "npx",
      "args": ["-y", "x402router-mcp"],
      "env": {
        "X402ROUTER_PREVIEW": "true"
      }
    }
  }
}
```
*(Before npm syncs, you can also run `npx -y github:vance-engine/x402router-mcp`.)*

### Option C — Local `uvx` (Python >= 3.10, Zero Dependencies)
```bash
uvx x402router-mcp
# or directly from GitHub:
uvx --from git+https://github.com/vance-engine/x402router-mcp x402router-mcp
```

---

## Included MCP Tools (12 Tools)

### Free Safe-Swap & Discovery Tools (`0` API key required)
| Tool | Description |
| --- | --- |
| `safe_swap_quote` | Compare live quotes across **0x v2, 1inch v6.1, KyberSwap, LI.FI (`matt-vans`), Relay, OpenOcean, Odos & Jupiter Pro** across Base, Arbitrum, Solana, Ethereum, Polygon, Optimism, HyperEVM, Unichain, Ink, Linea & Soneium with inline GoPlus anti-honeypot checks (`10 bps` same-chain / `15 bps` cross-chain M2M). |
| `safe_swap_build` | Assemble ready-to-sign non-custodial EVM `transactionRequest` calldata or Solana Base64 `VersionedTransaction` (blocks `setApprovalForAll` & `permit`). |
| `get_free_crypto_live_signal` | Live BTC, ETH, SOL & HYPE mid prices from Hyperliquid L1. |
| `get_x402_oracle_catalog` | Machine-readable catalog of all `x402 v2` endpoints, pricing, and Bazaar schemas. |

### Paid `x402 v2` Base USDC Oracles (All support free `preview: true` trial & post-success settlement)
| Tool | Price | Live Data Source |
| --- | --- | --- |
| `x402_safe_swap_audit` | `$0.005` USDC | GoPlus + DexScreener + Etherscan V2 anti-rug bytecode audit + best verified swap route |
| `x402_crypto_regime_alpha` | `$0.005` USDC | 64-bar Z-Score, EWMA volatility, Avellaneda-Stoikov L2 5-level OFI & Hyperliquid 1.0x funding carry |
| `x402_spain_energy_pvpc` | `$0.003` USDC | Official Red Eléctrica de España (REE ESIOS) 24-hour PVPC 2.0TD electricity curve (`€/kWh`) |
| `x402_eu_euribor_rates` | `$0.003` USDC | Official European Central Bank (ECB) Euribor 12M/6M/3M + French mortgage amortization calculator |
| `x402_spain_fuel_nearest` | `$0.004` USDC | Geospatial Haversine `lat/lon` & province search across 11,573+ official Spanish MITECO fuel stations |
| `x402_spain_boe_grants` | `$0.004` USDC | Structured daily Spanish Official Gazette (BOE Open Data) grants, subsidies & public tenders |
| `x402_llm_cloud_pricing` | `$0.003` USDC | FinOps TCO matrix across 10+ flagship LLM APIs (`$/1M` tokens) and H100/H200/A100/L40S GPUs |
| `x402_mcp_agent_readiness` | `$0.004` USDC | Audits any HTTPS domain (`0–100`) on `llms.txt`, `/.well-known/mcp.json`, `/.well-known/x402`, OpenAPI & bot WAF |

---

## Paying with `x402 v2` (`@x402/fetch` or Multi-Chain USDC)

- **Primary x402 v2 Facilitator Settlement**: Base Mainnet (`eip155:8453`, USDC `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`) via `PAYMENT-SIGNATURE` header or MCP `params._meta["x402/payment"]`. Payments are settled **only after** upstream data execution succeeds.
- **Direct On-Chain Tx-Hash Proofs**: Pass `paymentTxHash` (or `X-PAYMENT-TX-HASH` / `X-BASE-TX-HASH`) for confirmed USDC transfers on Base, Arbitrum, Polygon (`0xa7F34B441F9db53111B6A421D97EB7695A8a1a38`), or Solana (`5AFFMf7sSsZjPLH9f1PoEw7xwiQ6Kzkxh8BMKx2bC9g6`).

## License

MIT

#!/usr/bin/env node
/**
 * x402router-mcp v1.2.0 — Zero-dependency MCP stdio <-> Streamable HTTP bridge for https://x402router.com
 * Supports all 6 vertical MCP suites (--suite all|web-intel|defi-shield|eu-opendata|quant-alpha|agent-ops)
 * and Zero-Handshake Prepaid Bearer Passes (X402ROUTER_API_PASS=x402p_...).
 */
import readline from "node:readline";

const VALID_SUITES = new Set(["all", "web-intel", "defi-shield", "eu-opendata", "quant-alpha", "agent-ops"]);

function resolveSuiteFromArgv() {
  const idx = process.argv.indexOf("--suite");
  if (idx !== -1 && process.argv[idx + 1]) return String(process.argv[idx + 1]).trim().toLowerCase();
  const eqArg = process.argv.find((a) => a.startsWith("--suite="));
  if (eqArg) return eqArg.split("=", 2)[1].trim().toLowerCase();
  return String(process.env.X402ROUTER_SUITE || "all").trim().toLowerCase();
}

const SUITE = VALID_SUITES.has(resolveSuiteFromArgv()) ? resolveSuiteFromArgv() : "all";
const DEFAULT_SUITE_URL = SUITE === "all" ? "https://x402router.com/mcp" : `https://x402router.com/mcp/${SUITE}`;
const ENDPOINT = (process.env.X402ROUTER_URL || DEFAULT_SUITE_URL).trim();

const DEFAULT_API_PASS = (process.env.X402ROUTER_API_PASS || process.env.X402_API_KEY || "").trim();
const DEFAULT_PREVIEW = ["1", "true", "yes"].includes(String(process.env.X402ROUTER_PREVIEW || "").toLowerCase());
const DEFAULT_PAY_SIG = (process.env.X402ROUTER_PAYMENT_SIGNATURE || "").trim();
const DEFAULT_PAY_TX = (process.env.X402ROUTER_PAYMENT_TX_HASH || "").trim();
const DEFAULT_PAY_CHAIN = (process.env.X402ROUTER_PAYMENT_CHAIN || "").trim();
const DEFAULT_REF_WALLET = (process.env.X402ROUTER_REFERRER_WALLET || "").trim();

if (process.argv.includes("--version") || process.argv.includes("-v")) {
  process.stdout.write("x402router-mcp 1.2.0\n");
  process.exit(0);
}

if (process.argv.includes("--help") || process.argv.includes("-h")) {
  process.stdout.write(
    [
      "x402router-mcp v1.2.0 — Model Context Protocol server for https://x402router.com",
      "",
      "Usage (stdio MCP server for Claude Desktop, Claude Code, Cursor, Windsurf, LangGraph):",
      "  npx -y github:vance-engine/x402router-mcp",
      "  npx -y github:vance-engine/x402router-mcp --suite agent-ops",
      "  uvx x402router-mcp --suite web-intel",
      "",
      "Available --suite options:",
      "  all          Master Hub (39 tools: 8-DEX Safe-Swap + all 34 x402 APIs)",
      "  web-intel    Single & Batch Web-to-Markdown, 2026 SEO/GEO/EAA, EU AI Act, RDAP WHOIS & Email/DMARC",
      "  defi-shield  8-DEX Safe-Swap, Bridges, EVM Pre-Flight Firewall, Anti-Rug, Wallet Risk & 11-Chain Gas",
      "  eu-opendata  Official EC VIES VAT, ECB Euribor/FX, Spain PVPC Energy, MITECO Fuel & BOE",
      "  quant-alpha  GS-Quant Regime, Stoikov L2 OFI, Hyperliquid Carry/Squeezes, Polymarket Macro Odds & Yield",
      "  agent-ops    AI Prompt & MCP Poisoning Firewall, Package OSV CVE Auditor, 16-Point x402 Validator & FinOps",
      "",
      "Optional environment variables:",
      "  X402ROUTER_API_PASS=x402p_...        Zero-handshake Prepaid Bearer Pass (mint at https://x402router.com/pricing)",
      "  X402ROUTER_PREVIEW=true              Auto-enable free rate-limited live previews on x402_* tools",
      "  X402ROUTER_PAYMENT_SIGNATURE=...     Base64 x402 v2 EIP-3009 payment payload",
      "  X402ROUTER_PAYMENT_TX_HASH=0x...     Confirmed USDC transfer tx hash (Base/Arb/Polygon/Solana)",
      "  X402ROUTER_REFERRER_WALLET=0x...     Partner wallet for 20% affiliate rebate attribution",
      "  X402ROUTER_URL=https://x402router.com/mcp",
      "",
    ].join("\n")
  );
  process.exit(0);
}

function enrichRpcMessage(msg) {
  if (!msg || typeof msg !== "object" || msg.method !== "tools/call") return msg;
  const params = { ...(msg.params || {}) };
  const toolName = String(params.name || "");
  const args = { ...(params.arguments || {}) };
  if (toolName.startsWith("x402_") || toolName.startsWith("preview_")) {
    if (DEFAULT_API_PASS && !args.apiPass) args.apiPass = DEFAULT_API_PASS;
    if (DEFAULT_PAY_SIG && !args.paymentSignature) args.paymentSignature = DEFAULT_PAY_SIG;
    if (DEFAULT_PAY_TX && !args.paymentTxHash) args.paymentTxHash = DEFAULT_PAY_TX;
    if (DEFAULT_PAY_CHAIN && !args.paymentChain) args.paymentChain = DEFAULT_PAY_CHAIN;
    if (DEFAULT_PREVIEW && args.preview === undefined && !args.apiPass && !args.paymentSignature && !args.paymentTxHash) {
      args.preview = true;
    }
  }
  params.arguments = args;
  return { ...msg, params };
}

async function handleLine(line) {
  const trimmed = line.trim();
  if (!trimmed) return;
  let parsed;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    process.stdout.write(JSON.stringify({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }) + "\n");
    return;
  }

  const isBatch = Array.isArray(parsed);
  const payload = isBatch ? parsed.map(enrichRpcMessage) : enrichRpcMessage(parsed);
  const hasId = isBatch
    ? payload.some((m) => m && Object.prototype.hasOwnProperty.call(m, "id"))
    : payload && Object.prototype.hasOwnProperty.call(payload, "id");

  const headers = {
    "Content-Type": "application/json",
    Accept: "application/json",
    "User-Agent": `x402router-mcp-stdio/1.2.0 (${SUITE})`,
  };
  if (DEFAULT_API_PASS) headers.Authorization = `Bearer ${DEFAULT_API_PASS}`;
  if (DEFAULT_PAY_SIG) headers["PAYMENT-SIGNATURE"] = DEFAULT_PAY_SIG;
  if (DEFAULT_PAY_TX) headers["X-PAYMENT-TX-HASH"] = DEFAULT_PAY_TX;
  if (DEFAULT_PAY_CHAIN) headers["X-PAYMENT-CHAIN"] = DEFAULT_PAY_CHAIN;
  if (DEFAULT_REF_WALLET) headers["X-Referrer-Wallet"] = DEFAULT_REF_WALLET;

  try {
    const resp = await fetch(ENDPOINT, {
      method: "POST",
      headers,
      body: JSON.stringify(payload),
    });
    if (resp.status === 202 || !hasId) return;
    const text = await resp.text();
    if (text && text.trim()) {
      const compact = JSON.stringify(JSON.parse(text));
      process.stdout.write(compact + "\n");
    }
  } catch (err) {
    if (!hasId) return;
    const id = !isBatch && payload ? payload.id ?? null : null;
    process.stdout.write(
      JSON.stringify({
        jsonrpc: "2.0",
        id,
        error: { code: -32603, message: `x402Router upstream unreachable: ${err?.message || "network_error"}` },
      }) + "\n"
    );
  }
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on("line", (line) => {
  void handleLine(line);
});

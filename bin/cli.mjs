#!/usr/bin/env node
/**
 * x402router-mcp — Zero-dependency MCP stdio <-> Streamable HTTP bridge for https://x402router.com/mcp
 */
import readline from "node:readline";

const ENDPOINT = (process.env.X402ROUTER_URL || "https://x402router.com/mcp").trim();
const DEFAULT_PREVIEW = ["1", "true", "yes"].includes(String(process.env.X402ROUTER_PREVIEW || "").toLowerCase());
const DEFAULT_PAY_SIG = (process.env.X402ROUTER_PAYMENT_SIGNATURE || "").trim();
const DEFAULT_PAY_TX = (process.env.X402ROUTER_PAYMENT_TX_HASH || "").trim();
const DEFAULT_PAY_CHAIN = (process.env.X402ROUTER_PAYMENT_CHAIN || "").trim();

if (process.argv.includes("--version") || process.argv.includes("-v")) {
  process.stdout.write("x402router-mcp 1.0.0\n");
  process.exit(0);
}

if (process.argv.includes("--help") || process.argv.includes("-h")) {
  process.stdout.write(
    [
      "x402router-mcp v1.0.0 — Model Context Protocol server for https://x402router.com",
      "",
      "Usage (stdio MCP server for Claude Desktop, Cursor, Windsurf, OpenClaw):",
      "  npx -y x402router-mcp",
      "  npx -y github:vance-engine/x402router-mcp",
      "",
      "Optional environment variables:",
      "  X402ROUTER_PREVIEW=true              Auto-enable free rate-limited live previews on x402_* tools",
      "  X402ROUTER_PAYMENT_SIGNATURE=...     Base64 x402 v2 EIP-3009 payment payload",
      "  X402ROUTER_PAYMENT_TX_HASH=0x...     Confirmed USDC transfer tx hash (Base/Arb/Polygon/Solana)",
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
    if (DEFAULT_PAY_SIG && !args.paymentSignature) args.paymentSignature = DEFAULT_PAY_SIG;
    if (DEFAULT_PAY_TX && !args.paymentTxHash) args.paymentTxHash = DEFAULT_PAY_TX;
    if (DEFAULT_PAY_CHAIN && !args.paymentChain) args.paymentChain = DEFAULT_PAY_CHAIN;
    if (DEFAULT_PREVIEW && args.preview === undefined && !args.paymentSignature && !args.paymentTxHash) {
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
    "User-Agent": "x402router-mcp-stdio/1.0.0",
  };
  if (DEFAULT_PAY_SIG) headers["PAYMENT-SIGNATURE"] = DEFAULT_PAY_SIG;
  if (DEFAULT_PAY_TX) headers["X-PAYMENT-TX-HASH"] = DEFAULT_PAY_TX;
  if (DEFAULT_PAY_CHAIN) headers["X-PAYMENT-CHAIN"] = DEFAULT_PAY_CHAIN;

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

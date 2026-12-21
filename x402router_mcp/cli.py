"""Zero-dependency Python stdio <-> Streamable HTTP MCP bridge for https://x402router.com (v1.1.0)."""
from __future__ import annotations

import json
import os
import sys
import urllib.request
from typing import Any

VALID_SUITES = {"all", "web-intel", "defi-shield", "eu-opendata", "quant-alpha", "agent-ops"}


def _resolve_suite() -> str:
    for idx, arg in enumerate(sys.argv):
        if arg == "--suite" and idx + 1 < len(sys.argv):
            val = sys.argv[idx + 1].strip().lower()
            return val if val in VALID_SUITES else "all"
        if arg.startswith("--suite="):
            val = arg.split("=", 1)[1].strip().lower()
            return val if val in VALID_SUITES else "all"
    env_val = os.environ.get("X402ROUTER_SUITE", "all").strip().lower()
    return env_val if env_val in VALID_SUITES else "all"


SUITE = _resolve_suite()
DEFAULT_SUITE_URL = "https://x402router.com/mcp" if SUITE == "all" else f"https://x402router.com/mcp/{SUITE}"
ENDPOINT = os.environ.get("X402ROUTER_URL", DEFAULT_SUITE_URL).strip()

DEFAULT_API_PASS = (os.environ.get("X402ROUTER_API_PASS") or os.environ.get("X402_API_KEY") or "").strip()
DEFAULT_PREVIEW = os.environ.get("X402ROUTER_PREVIEW", "").strip().lower() in ("1", "true", "yes")
DEFAULT_PAY_SIG = os.environ.get("X402ROUTER_PAYMENT_SIGNATURE", "").strip()
DEFAULT_PAY_TX = os.environ.get("X402ROUTER_PAYMENT_TX_HASH", "").strip()
DEFAULT_PAY_CHAIN = os.environ.get("X402ROUTER_PAYMENT_CHAIN", "").strip()
DEFAULT_REF_WALLET = os.environ.get("X402ROUTER_REFERRER_WALLET", "").strip()


def _enrich(msg: Any) -> Any:
    if not isinstance(msg, dict) or msg.get("method") != "tools/call":
        return msg
    params = dict(msg.get("params") or {})
    tool = str(params.get("name") or "")
    args = dict(params.get("arguments") or {})
    if tool.startswith("x402_") or tool.startswith("preview_"):
        if DEFAULT_API_PASS and "apiPass" not in args:
            args["apiPass"] = DEFAULT_API_PASS
        if DEFAULT_PAY_SIG and "paymentSignature" not in args:
            args["paymentSignature"] = DEFAULT_PAY_SIG
        if DEFAULT_PAY_TX and "paymentTxHash" not in args:
            args["paymentTxHash"] = DEFAULT_PAY_TX
        if DEFAULT_PAY_CHAIN and "paymentChain" not in args:
            args["paymentChain"] = DEFAULT_PAY_CHAIN
        if DEFAULT_PREVIEW and "preview" not in args and not args.get("apiPass") and not args.get("paymentSignature") and not args.get("paymentTxHash"):
            args["preview"] = True
    params["arguments"] = args
    out = dict(msg)
    out["params"] = params
    return out


def main() -> None:
    if "--version" in sys.argv or "-v" in sys.argv:
        sys.stdout.write("x402router-mcp 1.1.0\n")
        return
    if "--help" in sys.argv or "-h" in sys.argv:
        sys.stdout.write(
            "Usage: uvx x402router-mcp [--suite all|web-intel|defi-shield|eu-opendata|quant-alpha|agent-ops]\n"
            "Env: X402ROUTER_API_PASS=x402p_... (Prepaid Pass) or X402ROUTER_PREVIEW=true\n"
        )
        return

    for raw_line in sys.stdin:
        line = raw_line.strip()
        if not line:
            continue
        try:
            parsed = json.loads(line)
        except Exception:
            sys.stdout.write(json.dumps({"jsonrpc": "2.0", "id": None, "error": {"code": -32700, "message": "Parse error"}}) + "\n")
            sys.stdout.flush()
            continue

        is_batch = isinstance(parsed, list)
        payload = [_enrich(x) for x in parsed] if is_batch else _enrich(parsed)
        has_id = any(isinstance(x, dict) and "id" in x for x in payload) if is_batch else (isinstance(payload, dict) and "id" in payload)

        headers = {
            "Content-Type": "application/json",
            "Accept": "application/json",
            "User-Agent": f"x402router-mcp-uvx/1.1.0 ({SUITE})",
        }
        if DEFAULT_API_PASS:
            headers["Authorization"] = f"Bearer {DEFAULT_API_PASS}"
        if DEFAULT_PAY_SIG:
            headers["PAYMENT-SIGNATURE"] = DEFAULT_PAY_SIG
        if DEFAULT_PAY_TX:
            headers["X-PAYMENT-TX-HASH"] = DEFAULT_PAY_TX
        if DEFAULT_PAY_CHAIN:
            headers["X-PAYMENT-CHAIN"] = DEFAULT_PAY_CHAIN
        if DEFAULT_REF_WALLET:
            headers["X-Referrer-Wallet"] = DEFAULT_REF_WALLET

        req = urllib.request.Request(ENDPOINT, data=json.dumps(payload).encode("utf-8"), headers=headers, method="POST")
        try:
            with urllib.request.urlopen(req, timeout=20) as resp:
                if resp.status == 202 or not has_id:
                    continue
                body = resp.read().decode("utf-8", errors="replace").strip()
                if body:
                    sys.stdout.write(json.dumps(json.loads(body)) + "\n")
                    sys.stdout.flush()
        except Exception as exc:
            if not has_id:
                continue
            rpc_id = payload.get("id") if isinstance(payload, dict) else None
            sys.stdout.write(
                json.dumps({"jsonrpc": "2.0", "id": rpc_id, "error": {"code": -32603, "message": f"x402Router error: {exc}"}}) + "\n"
            )
            sys.stdout.flush()


if __name__ == "__main__":
    main()

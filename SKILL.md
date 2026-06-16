---
name: xxtrade-agent
description: Use to read xXTrade (Hyperliquid perps) market and account data from the terminal — top markets by open interest, a coin's mark price, and the open positions / account value for a wallet address. READ-ONLY (no trading). Use when an agent needs live perp prices, funding, OI, or to check a wallet's positions on xXTrade.
---

# xXTrade Agent (read-only)

Read live market + account data from xXTrade via its Agent API. **No trading or
destructive actions** — those stay the user's.

## Setup
```bash
export XXTRADE_API_KEY="xxt_..."                 # required (owner-issued)
export XXTRADE_BASE_URL="https://xxtrade.xyz"     # optional (default)
```

## Run
```bash
npx github:Madwr1d/xxtrade-agent ping
```

## Commands
- `xxtrade ping` — verify auth.
- `xxtrade markets [--limit 25]` — top perp markets (mark price, open interest, funding, 24h volume).
- `xxtrade price --coin BTC` — mark price for one coin.
- `xxtrade positions --address 0x...` — open positions + account value + withdrawable for a wallet (public Hyperliquid data).

All commands print JSON. Data is sourced from Hyperliquid's public info API; the
key only gates access to the endpoint (no wallet keys involved).

## MCP (Claude Desktop/CLI)
```bash
git clone https://github.com/Madwr1d/xxtrade-agent && cd xxtrade-agent && npm i
export XXTRADE_API_KEY="xxt_..."
claude mcp add xxtrade -- node mcp/index.mjs
```
Tools: `xxtrade_ping`, `xxtrade_markets`, `xxtrade_price`, `xxtrade_positions`.

# xxtrade-cli / xxtrade-agent

**Read-only** CLI + MCP server + agent skill for **xXTrade** (Hyperliquid perps).
Lets AI agents read live markets, prices, and a wallet's positions — **no trading,
no wallet keys, nothing destructive.**

## Use
```bash
export XXTRADE_API_KEY="xxt_..."             # owner-issued key
npx github:Madwr1d/xxtrade-agent ping
# Claude agent skill:  npx skills add Madwr1d/xxtrade-agent
```

## Commands
`ping` · `markets [--limit]` · `price --coin BTC` · `positions --address 0x...`

See `SKILL.md`. Data comes from Hyperliquid's public info API; the key only gates
the endpoint. Built with the API→CLI→skill→MCP agent-ready ladder.

## License
MIT

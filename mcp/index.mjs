#!/usr/bin/env node
// xXTrade MCP server — READ-ONLY market + account data as MCP tools.
// Auth: XXTRADE_API_KEY (env). Optional XXTRADE_BASE_URL (default https://xxtrade.xyz).
//   claude mcp add xxtrade -- node mcp/index.mjs
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const BASE = process.env.XXTRADE_BASE_URL || "https://xxtrade.xyz";
const KEY = process.env.XXTRADE_API_KEY || "";

async function call(action, args = {}) {
  if (!KEY) return { error: "XXTRADE_API_KEY not set" };
  try {
    const res = await fetch(`${BASE}/api/agent`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${KEY}` },
      body: JSON.stringify({ action, ...args }),
    });
    const data = await res.json().catch(() => ({}));
    return res.ok ? data : { error: data.error || `HTTP ${res.status}` };
  } catch (e) { return { error: String(e?.message || e) }; }
}
const text = (o) => ({ content: [{ type: "text", text: JSON.stringify(o, null, 2) }] });

const server = new McpServer({ name: "xxtrade", version: "0.1.0" });
server.tool("xxtrade_ping", "Check auth + connectivity", {}, async () => text(await call("ping")));
server.tool("xxtrade_markets", "Top perp markets by open interest", { limit: z.number().optional() }, async (a) => text(await call("markets", a)));
server.tool("xxtrade_price", "Mark price for a coin", { coin: z.string() }, async (a) => text(await call("price", a)));
server.tool("xxtrade_positions", "Open positions + account value for a wallet address", { address: z.string() }, async (a) => text(await call("positions", a)));

await server.connect(new StdioServerTransport());

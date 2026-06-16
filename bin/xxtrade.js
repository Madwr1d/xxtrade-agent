#!/usr/bin/env node
/* xxtrade-cli — read xXTrade market + account data from the terminal / an agent.
   READ-ONLY. No trading. Auth: set XXTRADE_API_KEY (+ optional XXTRADE_BASE_URL). */
const { Command } = require("commander");

const BASE = process.env.XXTRADE_BASE_URL || "https://xxtrade.xyz";
const KEY = process.env.XXTRADE_API_KEY || "";

async function call(action, args = {}) {
  if (!KEY) { console.error("Missing XXTRADE_API_KEY."); process.exit(1); }
  let res;
  try {
    res = await fetch(`${BASE}/api/agent`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${KEY}` },
      body: JSON.stringify({ action, ...args }),
    });
  } catch (e) { console.error("Network error:", e.message); process.exit(1); }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) { console.error(`Error ${res.status}:`, data.error || "failed"); process.exit(1); }
  console.log(JSON.stringify(data, null, 2));
}

const program = new Command();
program.name("xxtrade").description("Read xXTrade markets + positions (read-only)").version("0.1.0");
program.command("ping").description("Check auth").action(() => call("ping"));
program.command("markets").description("Top markets by open interest")
  .option("--limit <n>", "how many", "25").action((o) => call("markets", { limit: Number(o.limit) }));
program.command("price").description("Mark price for a coin")
  .requiredOption("--coin <coin>", "e.g. BTC").action((o) => call("price", { coin: o.coin }));
program.command("positions").description("Open positions + account value for a wallet")
  .requiredOption("--address <0x>", "wallet address").action((o) => call("positions", { address: o.address }));
program.parseAsync(process.argv);

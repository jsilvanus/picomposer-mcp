import { realpathSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { buildMcpApp } from "./app.js";

export * from "./pseudonymize.js";
export * from "./redact.js";
export * from "./client.js";
export * from "./mcp.js";
export * from "./app.js";

async function main(): Promise<void> {
  const host = process.env["PICOMPOSER_MCP_HOST"] ?? "127.0.0.1";
  const port = Number.parseInt(process.env["PICOMPOSER_MCP_PORT"] ?? "3601", 10);
  const { app } = buildMcpApp();
  await app.listen({ host, port });
  console.log(`picomposer-mcp listening on http://${host}:${port}/mcp`);
}

/**
 * True when this file is the script that was run. Compares real paths, so a symlink
 * such as ~/.local/bin/<name> -> this file still starts the CLI.
 */
function isMainModule(): boolean {
  const arg = process.argv[1];
  if (!arg) return false;
  try {
    return realpathSync(arg) === realpathSync(fileURLToPath(import.meta.url));
  } catch {
    return false;
  }
}

if (isMainModule()) {
  main().catch((err) => {
    console.error("Fatal error starting picomposer-mcp:", err);
    process.exit(1);
  });
}

// The page is already built. This only puts it where Cloudflare looks for it (out/, see wrangler.jsonc).
import { cpSync, rmSync } from "node:fs";

rmSync("out", { recursive: true, force: true });
cpSync("site", "out", { recursive: true });

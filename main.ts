import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: the jeans left first, so the pajamas are not a choice.
const line =
  "My jeans filed for divorce at 9am, took the belt and both good socks, so the pajamas are just the custody arrangement.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Write the excuse exactly as judged, byte for byte, with no trailing newline.
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");

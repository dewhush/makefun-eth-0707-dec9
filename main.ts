import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "ETH closes Dec 10 at $1,550 as a dovish Dec 9 Fed cut snaps RSI 28 through $1,467 resistance; invalidation: any daily close below $1,407.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY);

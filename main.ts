import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "3% at 2 a.m. and you're still scrolling, whispering 'one more video.' Sir, I gave you low-power mode, a warning, and my last breath — you chose TikTok over both of us.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);

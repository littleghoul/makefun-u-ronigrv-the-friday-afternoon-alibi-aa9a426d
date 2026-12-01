const { mkdirSync, writeFileSync } = require("node:fs");
const { join } = require("node:path");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) throw new Error("Set MAKEFUN_OUTPUT_DIR to the output directory.");

const excuse = "You said to get you out of the 4:58 Friday meeting. In my defense, both buttons said Leave. HR says you can reapply Monday.";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse, "utf8");

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const posts = readFileSync(`${botDir}/POSTS.json`, "utf8");
JSON.parse(posts);
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/posts.json`, posts);
console.log(posts.trim());

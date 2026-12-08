import { mkdirSync, writeFileSync } from "node:fs";
const f = "HOOK 0-2s: 06:00 alarm closeup, 'My AI moved money while I slept—' loop. CAP: word-by-word, bold white bottom, yellow=$+acts. RET: 0-2 hook,2-8 setup,8-22 rehooks 02:00/03:30/05:00,22-27 fail,27-30 balance+Q→loop. TOOLS: CapCut caps,11Labs,9:16,0.5s cut. SERIES: 3 locks.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", f, "utf8");

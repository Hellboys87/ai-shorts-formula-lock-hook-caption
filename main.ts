import { mkdirSync, writeFileSync } from "node:fs";
const f = "HOOK 0-2s: alarm 06:00, 'My AI moved money while I slept.' CAP: word-by-word, white bottom, yellow=nums/actions. RET: 0-2 hook,2-8 setup,8-22 rehooks 02:00/03:30/05:00,22-27 fail,27-30 balance+Q. TOOLS: CapCut caps, 11Labs VO, 9:16, 0.5s cuts. LOCKS: template every Short.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", f, "utf8");

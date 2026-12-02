import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "The cactus just offered me his water out of pity. The cactus.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

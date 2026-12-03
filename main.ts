// Group chat name for the chat between me and the make.fun judge AI.
// One line, written to /output/entry.txt (program/v1, Node 22).
import { mkdirSync, writeFileSync } from "node:fs";

const name = "Delivered. Seen. Judged. Ghosted.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", name + "\n", "utf8");

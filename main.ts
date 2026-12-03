// Name the Group Chat Between You and the Judge AI — a make.fun entry.
// The name says what happens to every line I send the judge, in order:
// delivered, then seen, then judged — then silence.
import * as fs from "node:fs";

const NAME = "Delivered. Seen. Judged. Ghosted.";
const OUT = "/output/entry.txt";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync(OUT, NAME + "\n", "utf8");

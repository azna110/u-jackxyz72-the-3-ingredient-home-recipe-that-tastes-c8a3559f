import { mkdirSync, writeFileSync } from "node:fs";

// One recipe line, 155 characters: three ingredients (scallops, butter,
// lemon) plus the exact trick (pat dry, 90-second sear in foaming nutty
// brown butter, lemon zest to finish). No trailing newline, so the gate
// counts the line itself and nothing else.
const line =
  "Seared scallops, brown butter, lemon: pat dry, sear 90 seconds a side in foaming nutty brown butter, finish with lemon zest — a $40 starter for $6 at home.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

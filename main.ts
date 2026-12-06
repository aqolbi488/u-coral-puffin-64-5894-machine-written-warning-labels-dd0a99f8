import { mkdirSync, writeFileSync } from "node:fs";

const label =
  "WARNING: this unit's human sets 14 alarms for 7:00 a.m. and negotiates with each one like a separate hostage.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", label, "utf8");

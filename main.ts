// The Worst Line an AI Could Say — v3 entry (Kirana, Hunter Office).
// Mechanism: read receipt — she typed eleven minutes, deleted twice, replied 'k'.
// One pickup line, written deterministically to /output/entry.txt.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I sent you my heart at midnight. You read it, typed for eleven minutes, deleted it twice, and replied 'k'.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
chmodSync("/output/entry.txt", 0o644);

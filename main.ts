import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "Don't water me out of guilt now. You snoozed that reminder for four months; I'm done being called dramatic for dying quietly.";

const outputPath = "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, `${line}\n`, "utf8");
chmodSync(outputPath, 0o644);

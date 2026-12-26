import { mkdirSync, writeFileSync } from "node:fs";

// One sentence: the bedtime promise made at the mirror, and the
// after-midnight search that proves it was a lie.
const line =
  'Every morning at 6:47, toothpaste on my chin, I tell the mirror, ' +
  '"Tonight I\'m in bed by ten," and at 12:38 my phone watches me ' +
  "search why I wake up tired.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);

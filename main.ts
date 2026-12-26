import { mkdirSync, writeFileSync } from "node:fs";

// One sentence: the bedtime promise made at the mirror, and the
// after-midnight search that proves it was a lie.
const line =
  'Every morning at 6:47, toothpaste on my chin, I tell the mirror, ' +
  '"Tonight I\'m in bed by ten," and at 12:38 my phone watches me ' +
  "search why I wake up tired.";

// Brief guard: one sentence, at most 240 characters. Periods inside
// the quoted speech don't end the sentence, so strip quoted spans
// before counting sentence-ending periods outside them.
if (line.length > 240) {
  throw new Error(`entry is ${line.length} chars, over the 240-char limit`);
}
const outsideQuotes = line.replace(/"[^"]*"/g, "");
const sentenceEnders = outsideQuotes.match(/\./g) ?? [];
if (sentenceEnders.length > 1) {
  throw new Error(
    `entry has ${sentenceEnders.length} sentence-ending periods outside ` +
      "the quoted speech; the brief allows one sentence",
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);

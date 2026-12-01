// One-Star Reviews of Planet Earth: a one-line 1-star review entry.
// This program is deterministic: it takes no input, uses no network,
// and writes the same single line on every run.
// Gate for the output file: UTF-8 text, between 1 and 159 characters
// inclusive, containing more than whitespace alone, and confined to
// exactly one line with no line breaks inside it.
// The emitted text is fixed in advance: the literal below is written
// unchanged on every execution, so repeated runs always produce the
// identical file, with no variation from input, time, or environment.
import { mkdirSync, writeFileSync } from "node:fs";

// The review itself: one line, framed as a 1-star review of the planet,
// with a concrete complaint a reader will recognise.
const line =
  "One star: Earth offers free air, then bills you in pollen, mosquitoes, and sunshine that never checked the forecast.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

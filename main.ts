import { mkdirSync, writeFileSync } from "node:fs";

// One Line, One Laugh — a single funny line, <= 140 characters.
// Draft 2 (revised): spelled-out "eleven" reads more like a person
// talking; "messaged" is plainer than "texted". The punch stays on the
// last two words — the fridge confessing it shares the habit.
const ENTRY =
  "My smart fridge messaged me: 'You opened me eleven times today and ate nothing. I'm worried about you, and honestly, same.'";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${[...ENTRY].length} chars to /output/entry.txt`);

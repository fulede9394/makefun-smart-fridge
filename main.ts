// The fridge has kept count all night and finally speaks up in the group chat.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Beat = { speaker: string; aside: string };

const beats: Beat[] = [
  { speaker: "the cake", aside: "is scared" },
  { speaker: "the pickles", aside: "are gossiping" },
  { speaker: "the water jug", aside: "would like a word" },
];

function fridgePost(openings: number, hourLabel: string): string {
  const roster = beats
    .map((beat, index) => {
      const lead = index === beats.length - 1 ? "and " : "";
      return `${lead}${beat.speaker} ${beat.aside}`;
    })
    .join(", ");
  const ordinal = openings === 4 ? "fourth" : `${openings}th`;
  const signOff = " Please hydrate and sleep.";
  return `Family update from your fridge at ${hourLabel}: ${ordinal} opening tonight. ${roster[0].toUpperCase()}${roster.slice(1)}.${signOff}`;
}

const message = fridgePost(4, "2 a.m.");
if (message.length > 180) {
  throw new Error(`message too long: ${message.length}`);
}
const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), message + "\n", "utf8");
console.log(message);
console.log(`characters: ${message.length}`);

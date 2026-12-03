import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Candidate = { text: string; note: string };

const candidates: Candidate[] = [
  {
    text: "Warning: may cause unsolicited advice, usually within four minutes of meeting you.",
    note: "advice with misplaced confidence",
  },
  {
    text: "Do not operate before coffee; manufacturer is not responsible for anything said in the first hour.",
    note: "morning honesty",
  },
  {
    text: "Contains strong opinions formed from one article skimmed once in 2019 and never revisited.",
    note: "opinions from thin reading",
  },
  {
    text: "Handle with care: this unit cracks under mild criticism but recovers fully after a nap.",
    note: "deliberate cliche to test the penalty",
  },
  {
    text: "Warning: repeated exposure may cause nostalgia, spontaneous dancing, and knowing every word but never the title.",
    note: "music nostalgia",
  },
  {
    text: "Do not attempt to fix; unit will reject your advice and repeat the same mistake by Thursday.",
    note: "advice immunity and habit loops",
  },
];

const CLICHES = ["handle with care", "fragile", "use caution", "keep out of reach"];

const LABEL_PHRASES = [/\bwarning\b/i, /\bmay cause\b/i, /\bdo not\b/i, /\bnot responsible\b/i, /\bcontains\b/i];

const TRUTH_MARKERS = [
  /\bcoffee\b/i,
  /\bnap\b/i,
  /\badvice\b/i,
  /\bopinion/i,
  /\barticle\b/i,
  /\bnostalgia\b/i,
  /\bmistake\b/i,
  /\bapolog/i,
  /\bcriticism\b/i,
  /\bsong\b/i,
];

// A punchline lands after a pause: a comma or semicolon, then a turn.
const PUNCHLINE = /[,;][^.;]*\b(not|never|instead|again|zero|forever|still)\b/i;
const SPECIFIC = /\b(one|two|three|four|five|first|second|hour|minutes?|monday|tuesday|wednesday|thursday|friday|2019|2020)\b/i;
const FILLER = /\b(very|really|literally|stuff|things)\b/i;

function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function lastClauseWords(text: string): number {
  const parts = text.trim().replace(/[.!?]+$/, "").split(/[,;]/);
  return wordCount(parts[parts.length - 1] ?? "");
}

// Deterministic: same six strings always produce the same winner.
function score(text: string): number {
  const words = wordCount(text);
  const lower = text.toLowerCase();

  let s = 0;
  s += LABEL_PHRASES.filter((re) => re.test(text)).length * 2;
  s += TRUTH_MARKERS.filter((re) => re.test(text)).length * 2;
  s += PUNCHLINE.test(text) ? 3 : 0;
  s += SPECIFIC.test(text) ? 2 : 0;

  s -= CLICHES.filter((c) => lower.includes(c)).length * 6;
  s -= FILLER.test(text) ? 2 : 0;
  s += words >= 10 && words <= 22 ? 2 : -3;
  if (words < 10 || words > 24) s -= 5;

  // A tight closing clause reads as a punchline, a rambling one does not.
  s += lastClauseWords(text) <= 8 ? 2 : 0;

  return s;
}

const ranked = candidates
  .map((c) => ({ ...c, words: wordCount(c.text), score: score(c.text) }))
  .sort((a, b) => b.score - a.score || a.text.localeCompare(b.text));

const winner = ranked[0];
if (!winner) throw new Error("no candidates");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), winner.text + "\n", "utf8");

console.log(`label: ${winner.text}`);
console.log(`words: ${winner.words}`);
console.log(`chars: ${winner.text.length}`);

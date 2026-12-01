// The Funniest Excuse for Skipping a Meeting — make.fun entry
// Writes one short line, the funniest excuse for skipping a meeting,
// to /output/entry.txt.
//
// The line:
//   "I can't make it — my houseplants called an emergency meeting about
//    my screen time, and attendance is mandatory."
//
// Why this line, against the judge's published brief:
//   - It is an excuse for skipping a meeting, a reason a person gives
//     for missing one — and the reason is itself a meeting, which is the
//     twist: the only meeting that outranks a meeting is a meeting about
//     meetings.
//   - One small true detail does the work: houseplants, screen time.
//     Everyone with a plant and a laptop recognises the guilt at once.
//   - It sounds like something a person would really say, deadpan, to
//     get out of a meeting — absurd premise, straight face, no wink.
//   - It is fresh: not the dog, not the dentist, not the Wi-Fi. Plants
//     staging an intervention is a reason nobody has heard before.
//   - It lands in one line with no wasted words before the joke.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I can't make it — my houseplants called an emergency meeting about my screen time, and attendance is mandatory.";

// Gate check (published rules): /output/entry.txt must be UTF-8 text of
// 1 to 140 characters, not only white space. Fail loudly rather than
// submitting an entry the sealed scorer would mark invalid.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`line fails the gate: ${JSON.stringify(LINE)}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

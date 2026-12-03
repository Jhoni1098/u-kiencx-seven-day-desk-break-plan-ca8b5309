// Seven-Day Desk-Break Plan — make.fun entry
// A day-by-day seven-day desk-break plan for office workers: one
// routine per day of five minutes or less, no equipment, with
// stretches, eye rest, posture work and a breathing reset. Every
// movement is gentle and safe for a beginner: seated or standing
// only, slow movements, no deep backbends, no neck cracking.
// Node 22, no dependencies, no network. Writes entry.txt to
// $OUTPUT_DIR (default /output).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "SEVEN-DAY DESK-BREAK PLAN — 5 min a day, no equipment. Move slowly, stop if it hurts.\n" +
  "MON 10:00 NECK & SHOULDERS: chin tucks x8 (3s). Ear to shoulder 15s each side. Shoulder rolls x10. Reach overhead 10s.\n" +
  "TUE 11:00 EYES: 20-20-20 — every 20 min, look 20 ft away 20s. Slow blinks x10. Look left, right, up, down 5s each. Palms over eyes 30s.\n" +
  "WED 14:00 POSTURE: sit tall, feet flat. Squeeze shoulder blades 5s, x8. Seated twist 15s a side. Hands on hips, side bends x6 each side.\n" +
  "THU 10:30 WRISTS & HANDS: prayer stretch 15s, reverse prayer 15s. Spread fingers 5s, x8. Fists then open x10. Wrist circles x10.\n" +
  "FRI 15:00 HIPS & LEGS: march in place 30s. Calf raises x12. Knee lifts x8 each leg. Ankle circles x10.\n" +
  "SAT 09:00 BREATHING RESET: sit tall. Breathe in 4, out 6, x6. Shoulder rolls x8. Slow neck half-circles x4 each way. 3 slow deep breaths.\n" +
  "SUN 18:00 FULL RESET: repeat two favourite moves from Mon-Fri, 1 min each. Gaze out a window 1 min. Breathe in 4, out 6, x6. End standing tall.";

// Gate self-check (competition gate: /output/entry.txt must be UTF-8
// text of 1-1000 characters, not only white space). Fail loudly before
// writing if the text ever drifts out of it.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`entry is ${chars} characters, outside the 1-1000 gate`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only white space");
}

// Structural check: the plan must name all seven days, one routine
// each, and cover the four required elements — stretches, eye rest,
// posture work and a breathing reset — so a dropped line fails here
// instead of silently reaching the judge as a six-day plan.
const days = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];
for (const day of days) {
  if (!ENTRY.includes(`${day} `)) {
    throw new Error(`entry is missing the ${day} routine`);
  }
}
const required = ["EYES", "POSTURE", "BREATHING", "SHOULDERS"];
for (const element of required) {
  if (!ENTRY.includes(element)) {
    throw new Error(`entry is missing required element: ${element}`);
  }
}

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(ENTRY);

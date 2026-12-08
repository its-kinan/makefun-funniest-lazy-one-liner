import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

// One line about being lazy. The whole entry is this constant: no input,
// no randomness, no clock, so every run writes the same bytes.
const LINE =
  "I set my alarm for 5am to get a head start on the day. At 5am I decided the day could start without me.";

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, LINE, { encoding: "utf8" });

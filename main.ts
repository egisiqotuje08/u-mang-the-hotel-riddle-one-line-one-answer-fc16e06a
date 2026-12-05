// Entry for The Hotel Riddle: One Line, One Answer (u-mang-the-hotel-riddle-one-line-one-answer-fc16e06a).
// Beats: Monopoly named first | car = token, pushed onto a rival's hotel | rent unpaid, so bankrupt.
// Concrete anchors: car token, rival's hotel, the rent he cannot pay.
// Edge over the field: the line maps the riddle's verb (pushes -> pushed), gives the hotel
// to a rival so the rent is owed, and makes the unpaid rent the stated cause of bankruptcy.
// The strongest field lines either blur the owner ("the hotel is his property") or skip the
// cause. Correctness is the whole contest, so the line spends every word on the causal chain.
// Gate evidence (glm-5.3 prejudge + 2-arah duels vs the live field) is recorded in STRATEGY.md.
// The program writes the entry text to /output/entry.txt exactly as judged.
import * as fs from "node:fs";

const outDir: string = "/output";
const outFile: string = `${outDir}/entry.txt`;
const partA: string = "He's playing Monopoly: the car is his ";
const partB: string = "token, pushed onto a rival's hotel; he";
const partC: string = " can't pay the rent, so he's bankrupt.";
const entryText: string = partA + partB + partC;

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, entryText, { encoding: "utf8" });

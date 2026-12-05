// Entry for The Hotel Riddle: One Line, One Answer (u-mang-the-hotel-riddle-one-line-one-answer-fc16e06a).
// Beats: Monopoly | car = token, pushed onto a rival's hotel | rent unpaid, so bankrupt
// Concrete anchors: token, rival's hotel, rent
// Edge over the field: Gives the car = token mapping directly and covers the push. The hotel belongs to a rival and 'so' makes the rent the cause, which beats entries that say only 'hotel is a property' and blur why he is bankrupt.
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

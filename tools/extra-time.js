// Makes shared/extra-time.txt, the scrambled weekly codes for extra time. Run: node tools/extra-time.js path/to/codes.txt
// The codes file has a line for each week, its Monday and then the code: 2027-01-04 example
// This repository is public, so keep that file somewhere else.
const fs = require("fs"),
  path = require("path"),
  ExtraTime = require("../shared/extra-time.js");
(async () => {
  const out = [
    "Codes for extra time, scrambled, one for each week from its Monday. Made by tools/extra-time.js. Changes made here by hand won't work.",
  ];
  for (const line of fs.readFileSync(process.argv[2], "utf8").split(/\r?\n/)) {
    const [, week, code] = /^(\d{4}-\d\d-\d\d) +(.*\S)/.exec(line) || [];
    if (!week) continue;
    if (ExtraTime.monday(week) !== week) throw new Error(week + " is not a Monday");
    out.push(week + " " + (await ExtraTime.scramble(code, week)));
  }
  fs.writeFileSync(path.join(__dirname, "..", "shared", "extra-time.txt"), out.join("\n") + "\n");
  console.log(out.length - 1 + " weeks");
})();

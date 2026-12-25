// Checks the question bank. Run: node tools/check.js
// It stops with an error when something is broken. Tips are only advice. The rules are in shared/bank.js and shared/bank-check.js.
const fs = require("fs"),
  path = require("path"),
  Bank = require("../shared/bank.js"),
  BankCheck = require("../shared/bank-check.js");
const content = path.join(__dirname, "..", "content"),
  read = file => fs.readFileSync(path.join(content, file), "utf8"),
  COURSES = new Function(read("courses.js") + ";return COURSES")();
let bad = 0,
  tips = 0;
const problem = text => {
  bad++;
  console.log("FIX  " + text);
};

const now = Bank.currentUnits(read("current-units.txt"), COURSES);
for (const c of COURSES) if (!now[c.id]) problem(`current-units.txt: ${c.name} needs a unit number`);

const lastWeek = /.*(\d{4}-\d\d-\d\d) \w+\s*$/.exec(
  fs.readFileSync(path.join(__dirname, "../shared/extra-time.txt"), "utf8"),
)?.[1];
if (!lastWeek) problem("shared/extra-time.txt has no codes");
else if (Date.parse(lastWeek) - Date.now() < 60 * 864e5) {
  tips++;
  console.log(
    `tip  shared/extra-time.txt: the last week with a code is ${lastWeek}. Make more with tools/extra-time.js`,
  );
}

const used = { sources: new Set(["README.md"]), portraits: new Set(["README.md"]) },
  counts = [["file", ...Bank.LISTS]];
for (const c of COURSES) {
  const files = new Set(fs.existsSync(path.join(content, c.id)) ? fs.readdirSync(path.join(content, c.id)) : []);
  for (const u of c.units) {
    const name = `unit-${u.id}.txt`,
      file = `${c.id}/${name}`;
    if (!files.delete(name)) {
      problem(`${file}: courses.js has this unit, but it has no file`);
      continue;
    }
    const bank = Bank.parse(read(file), Object.keys(u.topics)),
      found = BankCheck(bank);
    for (const m of found.mistakes) problem(`${file}, line ${m.line}: ${m.text}`);
    for (const t of found.tips) {
      tips++;
      console.log(`tip  ${file}, line ${t.line}: ${t.text}`);
    }
    for (const [folder, list] of [
      ["sources", found.pictures],
      ["portraits", found.portraits],
    ])
      for (const p of list) {
        used[folder].add(p.file);
        if (!fs.existsSync(path.join(content, folder, p.file)))
          problem(`${file}, line ${p.line}: ${p.file} is not in content/${folder}`);
      }
    counts.push([file, ...Bank.LISTS.map(k => bank[k].length)]);
  }
  for (const f of files) problem(`${c.id}/${f}: courses.js has no unit for this file`);
}
for (const folder of Object.keys(used))
  for (const f of fs.readdirSync(path.join(content, folder)))
    if (!used[folder].has(f)) {
      tips++;
      console.log(`tip  content/${folder}/${f}: nothing uses it`);
    }

if (process.argv.includes("--counts"))
  for (const r of counts) console.log(r.map((x, i) => String(x).padEnd(i ? 10 : 28)).join(""));
console.log(`${bad ? bad + " to fix" : "Nothing to fix"}, ${tips} tip${tips === 1 ? "" : "s"}`);
process.exit(bad ? 1 : 0);

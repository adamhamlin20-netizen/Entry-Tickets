// The question bank and the list of classes, for the tests
const fs = require("fs"),
  path = require("path"),
  ROOT = process.env.SITE || path.join(__dirname, ".."),
  Bank = require(path.join(ROOT, "shared/bank.js"));
const read = file => fs.readFileSync(path.join(ROOT, file), "utf8"),
  { SITE, COURSES } = new Function(read("content/courses.js") + ";return { SITE, COURSES }")(),
  GAMES = new Function("window", "COURSES", read("games.js") + ";return GAMES")({}, COURSES);

// Every unit as { key: "us-history-6", course, unit, bank }
const units = COURSES.flatMap(course =>
  course.units.map(unit => ({
    key: `${course.id}-${unit.id}`,
    course,
    unit,
    bank: Bank.parse(read(`content/${course.id}/unit-${unit.id}.txt`), Object.keys(unit.topics)),
  })),
);

// What the robot needs to know to get things right, by the words on the screen
function answers() {
  const know = { questions: {}, terms: {}, years: {}, bins: {}, reasons: {}, groups: [], people: [] },
    add = (to, key, value) => (to[key] ||= []).push(value);
  for (const { bank } of units) {
    for (const q of [...bank.questions, ...bank.sets.flatMap(s => s.questions), ...bank.figures.map(f => f.ask)])
      add(know.questions, q.prompt, q.options[0]);
    for (const t of bank.terms) add(know.terms, t.meaning, t.term);
    for (const e of bank.events) know.years[e.event] = e.year;
    for (const s of bank.sorts)
      for (const i of s.items) {
        know.bins[s.prompt + "|" + i.text] = s.groups[i.group];
        know.reasons[i.text] = i.why;
      }
    know.groups.push(...bank.puzzles.flatMap(p => p.groups));
    know.people.push(...bank.people.map(p => ({ name: p.name, clues: p.clues })));
  }
  return know;
}
module.exports = { read, units, answers, Bank, SITE, COURSES, GAMES };

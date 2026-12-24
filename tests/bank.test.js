// Checks how the question bank is read. Run: node --test tests/bank.test.js
const { test } = require("node:test"),
  assert = require("node:assert"),
  { read, units, Bank, COURSES, GAMES } = require("./bank.js"),
  BankCheck = require("../shared/bank-check.js");

const question = `topic: 6.1
question: Which is right?
right: This one
wrong: Not this
wrong: Or this
wrong: Or that
why: Because it is.`;
const problems = text => Bank.parse(text, ["6.1", "6.2"]).problems.map(p => `${p.line}: ${p.text}`);

test("a question", () => {
  assert.deepEqual(Bank.parse(question).questions, [
    {
      topic: "6.1",
      prompt: "Which is right?",
      options: ["This one", "Not this", "Or this", "Or that"],
      why: "Because it is.",
    },
  ]);
});
test("typing habits that are fine", () => {
  const same = Bank.parse(question).questions;
  for (const text of [
    question.replaceAll("\n", "\r\n"),
    question.replaceAll(": ", ":   "),
    question.replace("topic", "Topic").replace("right:", "Right answer:"),
    question.replace("6.1", "6.1 Contextualizing Period 6"),
    question.replace("topic", "\n\n# a note\n\ntopic"),
    question.replace("question:", "# a note\nquestion:"),
    question.replace("Which is right?", "Which\n  is right?"),
  ])
    assert.deepEqual(Bank.parse(text).questions, same, text);
});
test("a colon in the text", () => {
  const [q] = Bank.parse(question.replace("Because it is.", "Two reasons: size and cost.")).questions;
  assert.equal(q.why, "Two reasons: size and cost.");
});
test("a mistake leaves out only its own entry", () => {
  const bank = Bank.parse(question.replace("wrong: Or that\n", "") + "\n\n" + question);
  assert.equal(bank.questions.length, 1);
  assert.equal(bank.problems.length, 1);
});
test("mistakes are found, with their lines", () => {
  const found = [
    [question.replace("wrong: Or that\n", ""), /^1: .*3 lines .*has 2/],
    [question.replace("wrong: Or that", "wrng: Or that"), /^6: .*"wrng:"/],
    [question.replace("Or that", "Not this"), /^1: Two of the answers are the same/],
    [question.replace("6.1", "9.9"), /^1: Topic 9\.9/],
    [question.replace("why:", "\nwhy:"), /blank line/],
    [question + "\n" + question.replace("topic: 6.1\n", ""), /twice/],
    ["topic: 6.1\nterm: Trust\nmeaning: A trust is a company", /gives away/],
    ["topic: 6.1\nyear: 18x9\nevent: Something\nwhy: x", /number/],
    ["hello there", /^1: .*label/],
  ];
  for (const [text, expected] of found) assert.match(problems(text).join("\n"), expected, text);
});
test("every unit reads without a mistake", () => {
  for (const { key, bank } of units) assert.deepEqual(BankCheck(bank).mistakes, [], key);
});
test("every example in the editing guide works", () => {
  const examples = [...read("content/README.md").matchAll(/```\n([\s\S]*?)```/g)].map(m => m[1]);
  assert.ok(examples.length >= 5);
  for (const text of examples)
    if (!text.includes("…\n") && !/^topics:/.test(text)) assert.deepEqual(Bank.parse(text).problems, [], text); // the rest are shortened
});
test("each class is on a unit", () => {
  const now = Bank.currentUnits(read("content/current-units.txt"), COURSES);
  for (const c of COURSES) assert.ok(now[c.id], c.name);
});
test("the unit list doesn't mix up classes with similar names", () => {
  const unit = [{ id: 1 }, { id: 2 }],
    courses = [
      { id: "world", name: "World History", units: unit },
      { id: "ap", name: "AP World History", units: unit },
    ];
  const now = Bank.currentUnits("AP World History: 2\n world history = Unit 1\n", courses);
  assert.equal(now.world.id, 1);
  assert.equal(now.ap.id, 2);
});
test("the list of games", () => {
  for (const g of GAMES) {
    assert.ok(read(g.page), g.title);
    assert.ok(g.title && g.about && g.minutes <= 6, g.title);
    for (const k of Object.keys(g.needs || {})) assert.ok(Bank.LISTS.includes(k), `${g.title} needs ${k}`);
  }
});

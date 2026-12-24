/* The rules for good entries in the question bank, beyond what shared/bank.js needs to read them.
   Used by check.html and tools/check.js. Needs bank.js.

   BankCheck(bank) takes what Bank.parse gave and returns { mistakes, tips, pictures, portraits }.
   mistakes: entries that students won't get until they are fixed. tips: entries that work but could be better.
   Both are lists of { line, text }. pictures and portraits: the files the unit uses, as { file, line }. */
function BankCheck(bank) {
  const reader = typeof Bank === "undefined" ? require("./bank.js") : Bank,
    mistakes = [...bank.problems],
    tips = [],
    pictures = [],
    portraits = [];
  let line; // where the entry being checked starts
  const tip = text => tips.push({ line, text });

  // The most characters that fit on a phone
  function fits(label, value, most) {
    if (value === undefined) return;
    if (value.length > most) tip(`"${label}:" is ${value.length} characters long. Keep it under ${most}.`);
    if (/<\/?[a-z]/i.test(value)) tip(`"${label}:" has HTML code in it, and students would see the code.`);
  }
  function choices(q, prompt = 220) {
    fits("question", q.prompt, prompt);
    fits("right", q.options[0], 120);
    for (const o of q.options.slice(1)) fits("wrong", o, 120);
    fits("why", q.why, 320);
  }
  function source(s, quote, describe) {
    if (!s) return;
    fits("credit", s.credit, 200);
    fits("quote", s.quote, quote);
    fits("text", s.text, 650);
    fits("describe", s.alt, describe);
    if (s.image) pictures.push({ file: s.image, line });
  }
  const RULES = {
    questions(q) {
      choices(q);
      source(q.source, 420, 500);
    },
    terms(t) {
      fits("meaning", t.meaning, 180);
    },
    sorts(s) {
      fits("sort", s.prompt, 160);
      if (s.items.length > 10) tip(`This sort has ${s.items.length} items. Use 10 or fewer.`);
      for (const g of s.groups) fits("group", g, 40);
      for (const i of s.items) (fits("item", i.text, 120), fits("why", i.why, 240));
    },
    events(e) {
      fits("event", e.event, 140);
      fits("why", e.why, 320);
      if (/\b1[4-9]\d\d\b|\b20\d\d\b/.test(e.event)) tip("The event has a year in it, which gives away the answer.");
    },
    puzzles(p) {
      for (const g of p.groups) {
        fits("group", g.name, 60);
        fits("why", g.why, 240);
        for (const w of g.words) fits("words", w, 24);
      }
    },
    sets(s) {
      source(s.source, 650, 700);
      for (const q of s.questions) choices(q);
      fits("write", s.write.prompt, 260);
      fits("example", s.write.example, 420);
      for (const e of s.write.earns) fits("earns", e, 150);
    },
    figures(f) {
      fits("chart", f.name, 70);
      fits("unit", f.unit, 40);
      fits("credit", f.credit, 200);
      fits("think", f.think, 260);
      choices(f.ask, 200);
      for (const i of f.items) {
        fits("bar", i.name, 60);
        if ((i.short || i.name).length > 26)
          tip(`"${i.name}" is too long to go under a building. Add a "short:" name.`);
        fits("why", i.why, 160);
      }
    },
    people(p) {
      portraits.push({ file: p.picture, line });
      fits("person", p.name, 30);
      fits("lived", p.lived, 30);
      fits("why", p.why, 220);
      const names = p.name.split(/[\s.]+/).filter(n => n.length > 3 && !/^(Queen|Chief|Mother)$/.test(n));
      for (const c of p.clues) {
        fits("clue", c, 120);
        if (/\b(he|she|his|her|him|hers)\b/i.test(c))
          tip(`The clue "${c}" has "he" or "she" in it, which narrows it down.`);
        const given = names.find(n => c.includes(n));
        if (given) tip(`The clue "${c}" gives away the name.`);
      }
    },
  };
  // What makes two entries the same
  const same = {
    questions: q => q.prompt,
    terms: t => t.term,
    sorts: s => s.prompt,
    events: e => e.event,
    puzzles: p => p.groups.map(g => g.words).join(),
    sets: s => s.questions.map(q => q.prompt).join(),
    figures: f => f.name + f.when,
    people: p => p.name,
  };
  for (const list of reader.LISTS) {
    const seen = new Map();
    for (const item of bank[list]) {
      line = reader.lineOf(item);
      RULES[list](item);
      const key = same[list](item).toLowerCase();
      if (seen.has(key)) tip(`This is the same as the one on line ${seen.get(key)}.`);
      else seen.set(key, line);
    }
  }
  const order = (a, b) => a.line - b.line;
  return { mistakes: mistakes.sort(order), tips: tips.sort(order), pictures, portraits };
}
if (typeof module !== "undefined") module.exports = BankCheck;

/* Reads the question bank's text files. The format, with examples: content/README.md
   The website, check.html and tools/check.js all read the files with this, so they always agree.

   Bank.parse(text) gives { questions, terms, sorts, events, puzzles, sets, figures, people, problems }.
   An entry with a mistake in it is left out and listed in problems as { line, text }. The rest of the file still works. */
const Bank = (() => {
  // Each label, with other words for it that are easy to type by habit
  const LABELS = {
    topic: "topics",
    question: "prompt",
    right: "right answer, correct, correct answer, answer",
    wrong: "wrong answer, incorrect",
    why: "reason, because",
    quote: "",
    text: "",
    picture: "image",
    describe: "description",
    credit: "source",
    term: "",
    meaning: "definition",
    sort: "",
    group: "",
    item: "",
    words: "",
    year: "date",
    event: "",
    write: "",
    earns: "",
    example: "",
    chart: "",
    unit: "",
    number: "",
    when: "",
    think: "",
    bar: "",
    short: "",
    amount: "",
    person: "",
    lived: "",
    clue: "",
  };
  const NAMES = new Map(
    Object.entries(LABELS).flatMap(([name, more]) => [name, ...more.split(", ").filter(Boolean)].map(x => [x, name])),
  );
  const LISTS = ["questions", "terms", "sorts", "events", "puzzles", "sets", "figures", "people"];

  const mistake = (text, line) => Object.assign(new Error(text), { line });
  const lines = new WeakMap(); // the line each entry starts on

  /* ---- One entry, as a list of { label, value, line } ---- */
  class Entry {
    constructor(parts) {
      this.parts = parts;
      this.line = parts[0].line;
    }
    has(label) {
      return this.parts.some(p => p.label === label);
    }
    all(label) {
      return this.parts.filter(p => p.label === label).map(p => p.value);
    }
    // The value of a label that must be there once
    one(label) {
      const found = this.parts.filter(p => p.label === label);
      if (found.length > 1)
        throw mistake(`"${label}:" is here twice. Is a blank line missing before it?`, found[1].line);
      if (!found.length || !found[0].value) throw mistake(`"${label}:" is missing.`, this.line);
      return found[0].value;
    }
    maybe(label) {
      return this.has(label) ? this.one(label) : undefined;
    }
    // Splits the entry into the parts that each start with this label. What comes before the first one is left out.
    each(label) {
      const out = [];
      for (const p of this.parts) {
        if (p.label === label) out.push([]);
        out.at(-1)?.push(p);
      }
      return out.map(parts => new Entry(parts));
    }
    before(label) {
      const at = this.parts.findIndex(p => p.label === label);
      return new Entry(at < 0 ? this.parts : this.parts.slice(0, at));
    }
    only(labels) {
      const odd = this.parts.find(p => !labels.split(" ").includes(p.label));
      if (odd) throw mistake(`"${odd.label}:" doesn’t belong here. Is a blank line missing before it?`, odd.line);
    }
  }

  /* ---- The kinds of entries ---- */
  const number = (value, label, line) => {
    const n = Number(value.replace(/,/g, ""));
    if (!Number.isFinite(n)) throw mistake(`"${label}:" must be a number, such as 1869 or 6.5.`, line);
    return n;
  };
  const clean = o => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined)); // leaves out what isn't there

  // The right answer comes first in options. Games mix them.
  function choices(e) {
    const right = e.one("right"),
      wrong = e.all("wrong");
    if (wrong.length !== 3)
      throw mistake(`It needs 3 lines that start with "wrong:", and it has ${wrong.length}.`, e.line);
    const options = [right, ...wrong];
    if (options.some(o => !o)) throw mistake("One of the answers is empty.", e.line);
    if (new Set(options.map(o => o.toLowerCase())).size < 4) throw mistake("Two of the answers are the same.", e.line);
    return { prompt: e.one("question"), options, why: e.one("why") };
  }
  function source(e) {
    const kinds = ["quote", "picture", "text"].filter(k => e.has(k));
    if (!kinds.length) {
      if (e.has("credit") || e.has("describe")) throw mistake('A source needs a "quote:" or a "picture:".', e.line);
      return undefined;
    }
    if (kinds.length > 1) throw mistake("Use a quote or a picture, not both.", e.line);
    const about =
      kinds[0] === "picture" ? { image: e.one("picture"), alt: e.one("describe") } : { [kinds[0]]: e.one(kinds[0]) };
    return { ...about, credit: e.one("credit") };
  }

  // How to tell each kind apart, and how to read it. The first one that fits is used, so sets and charts come before questions.
  const KINDS = [
    {
      list: "sets",
      is: e => e.has("write"),
      read(e) {
        e.only("topic quote text picture describe credit question right wrong why write earns example");
        const questions = e.before("write").each("question").map(choices);
        if (questions.length !== 3)
          throw mistake(`An AP set needs 3 questions, and this one has ${questions.length}.`, e.line);
        const earns = e.all("earns"),
          from = source(e);
        if (earns.length !== 2) throw mistake('It needs 2 lines that start with "earns:".', e.line);
        if (!from) throw mistake('An AP set needs a "quote:", a "text:" or a "picture:".', e.line);
        return { source: from, questions, write: { prompt: e.one("write"), earns, example: e.one("example") } };
      },
    },
    {
      list: "figures",
      is: e => e.has("chart"),
      read(e) {
        e.only("topic chart unit number when credit think bar short amount why question right wrong");
        const top = e.before("bar"),
          bars = e.before("question").each("bar"),
          asked = e.each("question");
        if (bars.length < 5) throw mistake('A chart needs 5 or more parts that start with "bar:".', e.line);
        if (asked.length !== 1) throw mistake("A chart needs one question at the end.", e.line);
        const names = bars.map(b => b.one("bar")),
          twice = names.find((n, i) => names.indexOf(n) !== i);
        if (twice) throw mistake(`The chart has "${twice}" twice.`, e.line);
        // The game needs five amounts that are each at least 3% of the largest one apart
        const amounts = bars.map(b => number(b.one("amount"), "amount", b.line)).sort((a, b) => a - b);
        let apart = 0,
          last = -Infinity;
        for (const n of amounts) if (n - last >= amounts.at(-1) * 0.03) (apart++, (last = n));
        if (amounts[0] < 0) throw mistake("An amount can’t be less than zero.", e.line);
        if (apart < 5) throw mistake(`Only ${apart} amounts are far enough apart to play, and it needs 5.`, e.line);
        const value = top.maybe("number");
        if (value && !value.includes("#"))
          throw mistake('"number:" needs a # where the number goes, such as $#.', e.line);
        return clean({
          name: top.one("chart"),
          value,
          unit: top.one("unit"),
          when: top.maybe("when") || "",
          credit: top.one("credit"),
          think: top.one("think"),
          items: bars.map((b, i) =>
            clean({
              name: names[i],
              short: b.maybe("short"),
              value: number(b.one("amount"), "amount", b.line),
              why: b.one("why"),
            }),
          ),
          ask: choices(asked[0]),
        });
      },
    },
    {
      list: "people",
      is: e => e.has("person") || e.has("clue"),
      read(e) {
        e.only("topic person lived picture clue why");
        const clues = e.all("clue").map(c => c.replace(/\.$/, "")); // the game adds the period
        if (clues.length !== 5) throw mistake(`A person needs 5 clues, and this one has ${clues.length}.`, e.line);
        return { name: e.one("person"), lived: e.one("lived"), picture: e.one("picture"), clues, why: e.one("why") };
      },
    },
    {
      list: "sorts",
      is: e => e.has("sort") || e.has("item"),
      read(e) {
        e.only("topic sort group item why");
        const groups = e.each("group");
        if (groups.length < 2 || groups.length > 3) throw mistake("A sort needs 2 or 3 groups.", e.line);
        const items = groups.flatMap((g, group) => {
          const own = g.each("item");
          if (!own.length) throw mistake(`Nothing goes in "${g.parts[0].value}".`, g.line);
          return own.map(i => ({ text: i.one("item"), group, why: i.one("why") }));
        });
        if (items.length < 6) throw mistake(`A sort needs 6 or more items, and this one has ${items.length}.`, e.line);
        return { prompt: e.one("sort"), groups: groups.map(g => g.one("group")), items };
      },
    },
    {
      list: "puzzles",
      topics: true,
      is: e => e.has("words"),
      read(e) {
        e.only("topic group words why");
        const groups = e.each("group").map(g => {
          const list = g.one("words"),
            words = list.split(list.includes(";") ? ";" : ",").map(w => w.trim());
          if (words.length !== 4 || words.some(w => !w))
            throw mistake(
              `"${g.one("group")}" needs 4 words with commas between them, and it has ${words.length}.`,
              g.line,
            );
          return { name: g.one("group"), words, why: g.one("why") };
        });
        if (groups.length !== 4) throw mistake(`A puzzle needs 4 groups, and this one has ${groups.length}.`, e.line);
        const words = groups.flatMap(g => g.words.map(w => w.toLowerCase())),
          twice = words.find((w, i) => words.indexOf(w) !== i);
        if (twice) throw mistake(`The puzzle uses "${twice}" twice.`, e.line);
        return { groups };
      },
    },
    {
      list: "events",
      is: e => e.has("event"),
      read(e) {
        e.only("topic year event why");
        const year = number(e.one("year"), "year", e.line);
        if (!Number.isInteger(year)) throw mistake('"year:" must be a whole number.', e.line);
        return { year, event: e.one("event"), why: e.one("why") };
      },
    },
    {
      list: "terms",
      is: e => e.has("term"),
      read(e) {
        e.only("topic term meaning");
        const term = e.one("term"),
          meaning = e.one("meaning");
        if (!/^[A-Za-z][A-Za-z '’-]{3,23}$/.test(term))
          throw mistake(
            "A term must be 4 to 24 letters. It can have spaces, hyphens and apostrophes, but no numbers.",
            e.line,
          );
        if (meaning.toLowerCase().includes(term.toLowerCase()))
          throw mistake("The meaning gives away the term.", e.line);
        return { term, meaning };
      },
    },
    {
      list: "questions",
      is: e => e.has("question"),
      read(e) {
        e.only("topic question quote picture describe credit right wrong why");
        return clean({ ...choices(e), source: source(e) });
      },
    },
  ];

  /* ---- A whole file ---- */
  // topics: the topic numbers this unit has, to catch a wrong one. Leave it out to accept any.
  function parse(text, topics) {
    const out = { problems: [] },
      entries = [];
    for (const k of LISTS) out[k] = [];
    const problem = (message, line) => out.problems.push({ line, text: message });

    let entry = null; // the entry being read. A blank line or a new "topic:" ends it
    text.split(/\r?\n/).forEach((raw, i) => {
      const line = i + 1,
        s = raw.replace(/[\u00a0\u200b\ufeff]/g, " ").trim();
      if (!s) return void (entry = null);
      if (/^(#|===)/.test(s)) return; // a note or a heading
      const m = /^([a-z][a-z ]{0,14}?)\s*:\s*(.*)$/i.exec(s),
        label = m && NAMES.get(m[1].toLowerCase());
      if (label) {
        if (!entry || (label === "topic" && entry.parts.length)) entries.push((entry = { parts: [], odd: [] }));
        entry.parts.push({ label, value: m[2], line });
      } else if (entry?.parts.length && !(m && !m[1].includes(" "))) {
        // A long value that runs on to the next line. A quote keeps its lines, for poems
        const last = entry.parts.at(-1);
        last.value += (last.label === "quote" ? "\n" : " ") + s;
      } else {
        const message = m
          ? `I don’t know the label "${m[1]}:". Check its spelling.`
          : `This line needs a label in front, such as "question:" or "right:".`;
        entry ? entry.odd.push([message, line]) : problem(message, line);
      }
    });

    for (const { parts, odd } of entries) {
      try {
        if (odd.length) throw mistake(...odd[0]);
        const e = new Entry(parts),
          kind = KINDS.find(k => k.is(e));
        if (!e.has("topic"))
          throw mistake(
            'This part has no "topic:". Did a blank line split it from the part above? Take the blank line out, or add a topic.',
            e.line,
          );
        if (!kind) throw mistake('It needs a "question:", a "term:", an "event:", a "sort:" or "words:".', e.line);
        const own = e
            .one("topic")
            .split(/[,;]/)
            .map(t => /^\d+\.\d+/.exec(t.trim())?.[0] ?? t.trim()),
          wrong = topics && own.find(t => !topics.includes(t));
        if (wrong !== undefined && wrong !== false && topics)
          throw mistake(`Topic ${wrong} isn’t in this unit.`, e.line);
        if (own.length > 1 && !kind.topics) throw mistake("Only a puzzle can have more than one topic.", e.line);
        const item = { ...(kind.topics ? { topics: own } : { topic: own[0] }), ...kind.read(e) };
        lines.set(item, e.line);
        out[kind.list].push(item);
      } catch (err) {
        if (!("line" in err)) throw err;
        problem(err.message, err.line);
      }
    }
    return out;
  }
  // The unit each class is on now, from current-units.txt, such as { "us-history": the unit }. A line that can't be read gives undefined.
  const currentUnits = (text, courses) =>
    Object.fromEntries(
      courses.map(c => {
        const name = c.name.replace(/[^\w ]/g, "\\$&"),
          m = new RegExp(`^[ \\t]*${name}[^\\d\\n]*(\\d+)`, "im").exec(text);
        return [c.id, m ? c.units.find(u => u.id === +m[1]) : undefined];
      }),
    );
  return { parse, currentUnits, LISTS, lineOf: item => lines.get(item) };
})();
if (typeof module !== "undefined") module.exports = Bank;

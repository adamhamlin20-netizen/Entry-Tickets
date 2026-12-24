// Checks the question bank. Run: node tools/check.js
const fs = require("fs"),
  path = require("path"),
  vm = require("vm"),
  dir = path.join(__dirname, "..", "content");
const box = {};
vm.createContext(box);
vm.runInContext(fs.readFileSync(path.join(dir, "courses.js"), "utf8") + ";this.COURSES=COURSES", box);
let bad = 0;
const LISTS = ["questions", "terms", "sorts", "events", "puzzles"];
const rows = [],
  apRows = [],
  used = new Set(),
  pics = path.join(dir, "sources");
const now = fs.readFileSync(path.join(dir, "current-units.txt"), "utf8");
for (const c of box.COURSES) {
  const m = new RegExp(c.name + "[^\\d\\n]*(\\d+)", "i").exec(now);
  if (!m || !c.units.some(u => u.id === +m[1])) {
    bad++;
    console.log(`current-units.txt: ${c.name} needs a unit number`);
  }
}
for (const f of fs
  .readdirSync(dir)
  .filter(f => f.endsWith(".js") && f !== "courses.js")
  .sort()) {
  const say = (where, m) => {
    bad++;
    console.log(`${f}: ${where}: ${m}`);
  };
  let calls = [];
  box.addUnit = (...a) => calls.push(a);
  try {
    vm.runInContext(fs.readFileSync(path.join(dir, f), "utf8"), box, { filename: f });
  } catch (e) {
    say("file", e.message);
    continue;
  }
  if (calls.length !== 1) {
    say("file", "must call addUnit exactly once");
    continue;
  }
  const [c, u, d] = calls[0],
    unit = box.COURSES.find(x => x.id === c)?.units.find(x => x.id === u);
  if (!unit || f !== `${c}-${u}.js`) {
    say("file", `name or addUnit("${c}", ${u}) does not match a unit`);
    continue;
  }
  for (const k of Object.keys(d)) if (!LISTS.includes(k)) say(k, "is not a known list");
  const text = (w, o, k, max) => {
    const v = o[k];
    if (typeof v !== "string" || !v.trim()) return say(w, `${k} is missing`);
    if (v.length > max) say(w, `${k} is ${v.length} characters, the limit is ${max}`);
    if (/<\/?[a-z]/i.test(v)) say(w, `${k} has HTML in it`);
  };
  const seen = {};
  for (const k of LISTS)
    (d[k] || []).forEach((o, i) => {
      const w = `${k} ${i + 1}`;
      for (const t of k === "puzzles" ? (o.topics?.length ? o.topics : [undefined]) : [o.topic])
        if (!unit.topics[t]) say(w, `topic "${t}" is not in this unit`);
      const key = k + "|" + String(o.event ?? o.term ?? o.prompt ?? JSON.stringify(o.groups)).toLowerCase();
      if (seen[key]) say(w, "repeats " + seen[key]);
      seen[key] = w;
      if (k === "questions") {
        text(w, o, "prompt", 220);
        if (o.source) {
          const s = o.source,
            v = w + " source";
          text(v, s, "credit", 200);
          if (!!s.quote === !!s.image) say(v, "needs either a quote or an image");
          if (s.quote) text(v, s, "quote", 420);
          if (s.image) {
            text(v, s, "alt", 500);
            used.add(s.image);
            if (!fs.existsSync(path.join(pics, s.image))) say(v, `${s.image} is not in content/sources`);
          }
        }
        text(w, o, "why", 320);
        if (
          !Array.isArray(o.options) ||
          o.options.length !== 4 ||
          new Set(o.options.map(x => String(x).trim().toLowerCase())).size !== 4
        )
          say(w, "needs four different options");
        else o.options.forEach((_, j) => text(w + " options", o.options, j, 120));
      }
      if (k === "terms") {
        text(w, o, "term", 24);
        text(w, o, "meaning", 180);
        if (!/^[A-Za-z][A-Za-z '’-]{3,23}$/.test(o.term || ""))
          say(w, "term must be 4 to 24 letters, spaces, hyphens and apostrophes");
        else if (String(o.meaning).toLowerCase().includes(o.term.toLowerCase()))
          say(w, "the meaning contains the term");
      }
      if (k === "sorts") {
        text(w, o, "prompt", 160);
        const g = o.groups || [],
          it = o.items || [];
        if (g.length < 2 || g.length > 3) say(w, "needs 2 or 3 groups");
        if (it.length < 6 || it.length > 10) say(w, "needs 6 to 10 items");
        g.forEach((_, j) => text(w + " groups", g, j, 40));
        it.forEach((x, j) => {
          text(`${w} item ${j + 1}`, x, "text", 120);
          text(`${w} item ${j + 1}`, x, "why", 240);
          if (!g[x.group]) say(`${w} item ${j + 1}`, "group is not a position in groups");
        });
        g.forEach((n, j) => {
          if (!it.some(x => x.group === j)) say(w, `nothing goes in "${n}"`);
        });
      }
      if (k === "puzzles") {
        const g = o.groups || [],
          all = g.flatMap(x => x.words || []).map(x => String(x).trim().toLowerCase());
        if (g.length !== 4 || g.some(x => x.words?.length !== 4)) say(w, "needs four groups of four words");
        if (new Set(all).size !== all.length) say(w, "uses a word twice");
        g.forEach((x, j) => {
          const v = `${w} group ${j + 1}`;
          text(v, x, "name", 60);
          text(v, x, "why", 240);
          (x.words || []).forEach((_, i) => text(v + " words", x.words, i, 24));
        });
      }
      if (k === "events") {
        text(w, o, "event", 140);
        text(w, o, "why", 320);
        if (!Number.isInteger(o.year)) say(w, "year must be a whole number");
        if (/\b1[4-9]\d\d\b|\b20\d\d\b/.test(o.event)) say(w, "event gives away a date");
      }
    });
  rows.push([f, ...LISTS.map(k => (d[k] || []).length), (d.questions || []).filter(q => q.source).length]);
}
console.log(["unit file", ...LISTS, "(questions with a source)"].join("  "));
rows.forEach(r => console.log(r.join("  ")));
// AP practice sets, in content/ap
const apDir = path.join(dir, "ap");
for (const c of box.COURSES)
  for (const u of c.sets || [])
    if (!fs.existsSync(path.join(apDir, `${c.id}-${u}.js`))) {
      bad++;
      console.log(`courses.js: ${c.id} lists sets for unit ${u}, but content/ap has no file for it`);
    }
for (const f of fs.readdirSync(apDir).sort()) {
  const say = (w, m) => {
    bad++;
    console.log(`ap/${f}: ${w}: ${m}`);
  };
  let calls = [];
  box.addSets = (...a) => calls.push(a);
  try {
    vm.runInContext(fs.readFileSync(path.join(apDir, f), "utf8"), box, { filename: f });
  } catch (e) {
    say("file", e.message);
    continue;
  }
  const [c, u, list] = calls[0] || [],
    course = box.COURSES.find(x => x.id === c),
    unit = course?.units.find(x => x.id === u);
  if (calls.length !== 1 || !unit || f !== `${c}-${u}.js`) {
    say("file", "must call addSets once, for the unit in its name");
    continue;
  }
  if (!course.sets?.includes(u)) say("file", `courses.js does not list unit ${u} in sets, so students never get these`);
  const text = (w, v, k, max) => {
    if (typeof v !== "string" || !v.trim()) return say(w, `${k} is missing`);
    if (v.length > max) say(w, `${k} is ${v.length} characters, the limit is ${max}`);
    if (/<\/?[a-z]/i.test(v)) say(w, `${k} has HTML in it`);
  };
  let longest = 0,
    qs = 0;
  const seen = new Set();
  list.forEach((s, i) => {
    const w = `set ${i + 1}`,
      src = s.source || {};
    if (!unit.topics[s.topic]) say(w, `topic "${s.topic}" is not in this unit`);
    text(w, src.credit, "credit", 200);
    if ([src.quote, src.text, src.image].filter(Boolean).length !== 1)
      say(w, "needs one of a quote, a text or an image");
    if (src.text) text(w, src.text, "text", 650);
    if (src.quote) text(w, src.quote, "quote", 650);
    if (src.image) {
      text(w, src.alt, "alt", 700);
      used.add(src.image);
      if (!fs.existsSync(path.join(pics, src.image))) say(w, `${src.image} is not in content/sources`);
    }
    if (s.questions?.length !== 3) say(w, "needs three questions");
    (s.questions || []).forEach((q, j) => {
      const v = `${w} question ${j + 1}`,
        o = q.options || [];
      text(v, q.prompt, "prompt", 220);
      text(v, q.why, "why", 320);
      if (seen.has(q.prompt)) say(v, "repeats a prompt in this file");
      seen.add(q.prompt);
      if (o.length !== 4 || new Set(o.map(x => String(x).trim().toLowerCase())).size !== 4)
        say(v, "needs four different options");
      o.forEach(x => text(v, x, "option", 120));
      qs++;
      if (o.slice(1).every(x => x.length < o[0].length)) longest++;
    });
    text(w, s.write?.prompt, "write prompt", 260);
    text(w, s.write?.example, "write example", 420);
    if (s.write?.earns?.length !== 2) say(w, "write needs two things that earn the point");
    (s.write?.earns || []).forEach(e => text(w, e, "earns", 150));
  });
  apRows.push(`ap/${f}  ${list.length} sets  right answer is the longest: ${Math.round((longest / qs) * 100)}%`);
}
// Figures for Skyline, in content/figures
const figDir = path.join(dir, "figures");
for (const c of box.COURSES)
  for (const u of c.figures || [])
    if (!fs.existsSync(path.join(figDir, `${c.id}-${u}.js`))) {
      bad++;
      console.log(`courses.js: ${c.id} lists figures for unit ${u}, but content/figures has no file for it`);
    }
for (const f of fs.readdirSync(figDir).sort()) {
  const say = (w, m) => {
    bad++;
    console.log(`figures/${f}: ${w}: ${m}`);
  };
  let calls = [];
  box.addFigures = (...a) => calls.push(a);
  try {
    vm.runInContext(fs.readFileSync(path.join(figDir, f), "utf8"), box, { filename: f });
  } catch (e) {
    say("file", e.message);
    continue;
  }
  const [c, u, list] = calls[0] || [],
    course = box.COURSES.find(x => x.id === c),
    unit = course?.units.find(x => x.id === u);
  if (calls.length !== 1 || !unit || f !== `${c}-${u}.js`) {
    say("file", "must call addFigures once, for the unit in its name");
    continue;
  }
  if (!course.figures?.includes(u))
    say("file", `courses.js does not list unit ${u} in figures, so students never get these`);
  const text = (w, v, k, max) => {
    if (typeof v !== "string" || !v.trim()) return say(w, `${k} is missing`);
    if (v.length > max) say(w, `${k} is ${v.length} characters, the limit is ${max}`);
    if (/<\/?[a-z]/i.test(v)) say(w, `${k} has HTML in it`);
  };
  list.forEach((s, i) => {
    const w = `chart ${i + 1}`,
      it = s.items || [],
      q = s.ask || {},
      o = q.options || [];
    if (!unit.topics[s.topic]) say(w, `topic "${s.topic}" is not in this unit`);
    text(w, s.name, "name", 70);
    text(w, s.unit, "unit", 40);
    text(w, s.credit, "credit", 200);
    text(w, s.think, "think", 260);
    if (typeof s.when !== "string") say(w, 'when is missing. Use "" for figures that don\'t belong to a year');
    if (s.value && !s.value.includes("#")) say(w, "value needs a # where the number goes");
    // The game needs five values that are each at least 3% of the largest one apart
    const v = it.map(x => x.value).sort((a, b) => a - b),
      gap = v.at(-1) * 0.03;
    let n = 0,
      prev = -Infinity;
    for (const x of v)
      if (x - prev >= gap) {
        n++;
        prev = x;
      }
    if (n < 5) say(w, `only ${n} values are far enough apart, and it needs 5`);
    if (new Set(it.map(x => x.name)).size !== it.length) say(w, "uses a name twice");
    it.forEach(x => {
      const k = `${w}, ${x.name}`;
      text(k, x.name, "name", 60);
      text(k, x.short || x.name, "short name", 26);
      text(k, x.why, "why", 160);
      if (!Number.isFinite(x.value) || x.value < 0) say(k, "value must be a number, zero or more");
    });
    text(w, q.prompt, "ask prompt", 200);
    text(w, q.why, "ask why", 320);
    if (o.length !== 4 || new Set(o.map(x => String(x).trim().toLowerCase())).size !== 4)
      say(w, "ask needs four different options");
    o.forEach(x => text(w, x, "option", 120));
  });
  apRows.push(`figures/${f}  ${list.length} charts`);
}
// People for Mystery Portrait, in content/people, and their pictures in content/people/portraits
const whoDir = path.join(dir, "people"),
  faces = path.join(whoDir, "portraits"),
  shown = new Set();
for (const c of box.COURSES)
  for (const u of c.people || [])
    if (!fs.existsSync(path.join(whoDir, `${c.id}-${u}.js`))) {
      bad++;
      console.log(`courses.js: ${c.id} lists people for unit ${u}, but content/people has no file for it`);
    }
for (const f of fs
  .readdirSync(whoDir)
  .filter(f => f.endsWith(".js"))
  .sort()) {
  const say = (w, m) => {
    bad++;
    console.log(`people/${f}: ${w}: ${m}`);
  };
  let calls = [];
  box.addPeople = (...a) => calls.push(a);
  try {
    vm.runInContext(fs.readFileSync(path.join(whoDir, f), "utf8"), box, { filename: f });
  } catch (e) {
    say("file", e.message);
    continue;
  }
  const [c, u, list] = calls[0] || [],
    course = box.COURSES.find(x => x.id === c),
    unit = course?.units.find(x => x.id === u);
  if (calls.length !== 1 || !unit || f !== `${c}-${u}.js`) {
    say("file", "must call addPeople once, for the unit in its name");
    continue;
  }
  if (!course.people?.includes(u))
    say("file", `courses.js does not list unit ${u} in people, so students never get these`);
  const text = (w, v, k, max) => {
    if (typeof v !== "string" || !v.trim()) return say(w, `${k} is missing`);
    if (v.length > max) say(w, `${k} is ${v.length} characters, the limit is ${max}`);
    if (/<\/?[a-z]/i.test(v)) say(w, `${k} has HTML in it`);
  };
  if (new Set(list.map(p => p.name)).size !== list.length) say("file", "has a person twice");
  list.forEach(p => {
    const w = p.name || "someone";
    text(w, p.name, "name", 30);
    text(w, p.lived, "lived", 30);
    text(w, p.why, "why", 220);
    shown.add(p.picture);
    if (!unit.topics[p.topic]) say(w, `topic "${p.topic}" is not in this unit`);
    if (p.clues?.length !== 5) say(w, "needs five clues");
    if (!fs.existsSync(path.join(faces, p.picture || "?"))) say(w, `${p.picture} is not in content/people/portraits`);
    (p.clues || []).forEach((x, i) => {
      text(w, x, `clue ${i + 1}`, 120);
      if (/\.$/.test(x)) say(w, `clue ${i + 1} ends with a period, and the game adds one`);
      if (/\b(he|she|his|her|him|hers)\b/i.test(x)) say(w, `clue ${i + 1} gives away he or she`);
      for (const part of p.name.split(/[\s.]+/))
        if (part.length > 3 && !/^(Queen|Chief|Mother)$/.test(part) && x.includes(part))
          say(w, `clue ${i + 1} has "${part}" in it`);
    });
  });
  apRows.push(`people/${f}  ${list.length} people`);
}
for (const f of fs.readdirSync(faces))
  if (/\.webp$/.test(f) && !shown.has(f)) {
    bad++;
    console.log(`content/people/portraits/${f}: nobody uses it`);
  }
for (const f of fs.readdirSync(pics))
  if (!used.has(f)) {
    bad++;
    console.log(`content/sources/${f}: no question uses it`);
  }
apRows.forEach(r => console.log(r));
console.log(bad ? `${bad} problem(s) found` : "No problems found");
process.exit(bad ? 1 : 0);

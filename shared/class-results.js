// Reads the results pictures students turned in, for class-results.html. The files stay in this browser: nothing is sent or stored.
// A picture made by results.js holds its results as text. One without that text comes back with data: null, for the teacher to read.
{
  const BIG = 40 * 2 ** 20,
    utf = new TextDecoder(),
    fail = text => {
      throw Object.assign(new Error(text), { plain: true });
    };
  const view = async (blob, from, to) => new DataView(await blob.slice(from, to).arrayBuffer());
  const text = (v, from, n) => utf.decode(new Uint8Array(v.buffer, v.byteOffset + from, n));

  // The files in a ZIP, as [{name, get()}]. A file is unpacked when get() is called.
  async function unzip(file) {
    if (!window.DecompressionStream)
      fail("This browser is too old to open a ZIP file. Update it, or unpack the file and choose the pictures.");
    const at = Math.max(0, file.size - 65557),
      tail = await view(file, at);
    let e = tail.byteLength - 22;
    while (e >= 0 && tail.getUint32(e, true) !== 0x06054b50) e--;
    if (e < 0) fail("This ZIP file is damaged or didn’t finish downloading. Download it from Canvas again.");
    let count = tail.getUint16(e + 10, true),
      size = tail.getUint32(e + 12, true),
      start = tail.getUint32(e + 16, true);
    const big = e - 20; // very large ZIP files keep these numbers in another place
    if (big >= 0 && tail.getUint32(big, true) === 0x07064b50) {
      const v = await view(file, Number(tail.getBigUint64(big + 8, true)), at + big);
      count = Number(v.getBigUint64(32, true));
      size = Number(v.getBigUint64(40, true));
      start = Number(v.getBigUint64(48, true));
    }
    const dir = await view(file, start, start + size),
      out = [];
    for (let p = 0, i = 0; i < count && p + 46 <= dir.byteLength && dir.getUint32(p, true) === 0x02014b50; i++) {
      const locked = dir.getUint16(p + 8, true) & 1,
        method = dir.getUint16(p + 10, true),
        n = dir.getUint16(p + 28, true),
        x = dir.getUint16(p + 30, true),
        c = dir.getUint16(p + 32, true),
        name = text(dir, p + 46, n);
      let packed = dir.getUint32(p + 20, true),
        full = dir.getUint32(p + 24, true),
        from = dir.getUint32(p + 42, true);
      for (let k = p + 46 + n, end = k + x; k + 4 <= end; k += 4 + dir.getUint16(k + 2, true))
        if (dir.getUint16(k, true) === 1) {
          let m = k + 4;
          const next = v => (v === 0xffffffff ? ((m += 8), Number(dir.getBigUint64(m - 8, true))) : v);
          full = next(full);
          packed = next(packed);
          from = next(from);
        }
      p += 46 + n + x + c;
      if (name.endsWith("/")) continue;
      out.push({
        name,
        async get() {
          if (locked || full > BIG || ![0, 8].includes(method)) return null;
          const h = await view(file, from, from + 30),
            body = from + 30 + h.getUint16(26, true) + h.getUint16(28, true),
            part = file.slice(body, body + packed);
          return method ? new Response(part.stream().pipeThrough(new DecompressionStream("deflate-raw"))).blob() : part;
        },
      });
    }
    return out;
  }

  // The results inside a picture, or null
  async function inside(blob) {
    const v = await view(blob, 0);
    if (v.byteLength < 20 || v.getUint32(0) !== 0x89504e47) return null;
    for (let p = 8; p + 12 <= v.byteLength;) {
      const n = v.getUint32(p);
      if (p + 12 + n > v.byteLength) return null;
      if (text(v, p + 4, 4) === "iTXt" && text(v, p + 8, Math.min(n, 13)) === "entry-ticket\0")
        try {
          return tidy(JSON.parse(text(v, p + 25, n - 17)));
        } catch {
          return null;
        }
      p += 12 + n;
    }
    return null;
  }
  // Students can change a file, so every value is checked before use
  function tidy(d) {
    const s = x => (typeof x === "string" ? x.slice(0, 3000) : ""),
      n = x => (Number.isFinite(x) && x >= 0 ? x : 0),
      possible = n(d.possible),
      earned = Math.min(n(d.earned), possible),
      late = " (time ran out)",
      topic = s(d.topic);
    return {
      name: s(d.name).trim(),
      word: s(d.word),
      ticket: s(d.ticket),
      game: s(d.game) || "Entry ticket",
      subject: s(d.subject),
      topic: topic.replace(late, ""),
      cut: topic.endsWith(late),
      left: Number.isFinite(d.unreached) ? Math.min(n(d.unreached), possible) : null, // null in results from before December 25, 2026
      unit: s(d.unit),
      day: /^\d{4}-\d\d-\d\d$/.test(d.day) && !isNaN(Date.parse(d.day)) ? d.day : "",
      at: isNaN(Date.parse(d.at)) ? null : new Date(d.at),
      secs: n(d.secs),
      attempt: n(d.attempt),
      earned,
      possible,
      after: Number.isFinite(d.after) ? Math.max(earned, Math.min(d.after, possible)) : earned,
      tried: Number.isFinite(d.after),
      questions: (Array.isArray(d.questions) ? d.questions : [])
        .filter(q => q && s(q.prompt))
        .map(q => ({
          prompt: s(q.prompt),
          answer: s(q.answer),
          right: s(q.right),
          ok: q.ok === true,
          topic: s(q.topic),
          review: s(q.review),
          fixed: q.fixed === true,
        })),
      written:
        d.written && s(d.written.answer).trim()
          ? { prompt: s(d.written.prompt), answer: s(d.written.answer).trim(), auto: d.written.auto === true }
          : null,
    };
  }

  // Canvas names a file lastfirst_LATE_12345_67890_Original-name.png
  function fromCanvas(path) {
    const name = path.replace(/^.*\//, ""),
      m = /^(.+?)(_late)?_(\d+)_(\d+)_(.+)$/i.exec(name),
      own = m ? m[5] : name;
    const typed = /^[^_]+_([^_]+)_\d{4}-\d\d-\d\d/.exec(own); // the name this site gives a results picture
    return {
      file: name,
      canvas: m && !/^anon/i.test(m[1]) ? m[1] : "",
      late: !!m?.[2],
      who: m ? m[3] : "",
      typed: typed ? typed[1].replace(/-/g, " ") : "",
    };
  }

  // Everything in the files a teacher chose: ZIP files, pictures, or both. Returns {items, problems}
  async function read(files, progress = () => {}) {
    const list = [],
      problems = [];
    for (const f of files) {
      if (/\.zip$/i.test(f.name) || /zip/.test(f.type))
        try {
          const inner = await unzip(f);
          if (!inner.length) problems.push(f.name + ": This ZIP file is empty.");
          list.push(...inner);
        } catch (e) {
          if (!e.plain) console.error(e);
          problems.push(f.name + ": " + (e.plain ? e.message : "This ZIP file couldn’t be opened."));
        }
      else list.push({ name: f.name, get: async () => f });
    }
    const wanted = list.filter(f => !/(^|\/)(__MACOSX\/|\.)|(^|\/)(desktop\.ini|thumbs\.db)$/i.test(f.name)),
      items = [];
    for (const f of wanted) {
      let blob = null,
        data = null;
      try {
        blob = await f.get();
        if (blob && blob.size <= BIG) data = await inside(blob);
      } catch (e) {
        console.error(e);
      }
      const type = {
        png: "image/png",
        jpg: "image/jpeg",
        jpeg: "image/jpeg",
        gif: "image/gif",
        webp: "image/webp",
        heic: "image/heic",
      }[f.name.split(".").pop().toLowerCase()];
      items.push({ ...fromCanvas(f.name), data, picture: blob && type ? new Blob([blob], { type }) : null });
      progress(items.length, wanted.length);
    }
    return { items, problems };
  }

  // Gives a function that says which topic a question in someone's results is about, such as "6.1 Contextualizing Period 6".
  // Results from before December 25, 2026 don't say the topic, so those questions are looked up in the question bank by their words.
  async function topicFinder(rows) {
    const { find, content } = EntryTicket.site,
      courseOf = d => find(d.unit)?.course || COURSES.find(c => c.id === d.unit), // AP Review and skills games name only the class
      keys = new Set(),
      map = new Map(),
      namesIn = course => Object.assign({}, ...course.units.map(u => u.topics));
    for (const { data: d } of rows) {
      const at = find(d.unit),
        course = courseOf(d);
      if (!course || d.questions.every(q => q.topic)) continue;
      if (at) keys.add(course.id + "-" + at.unit.id);
      for (const q of d.questions) {
        const u = q.review && course.units.find(u => u.name === q.review);
        if (u) keys.add(course.id + "-" + u.id);
      }
    }
    await Promise.all(
      [...keys].map(async k => {
        const { course } = find(k),
          c = await content(k),
          names = namesIn(course);
        const add = (prompt, t) => {
          if (t && names[t] && !map.has(prompt)) map.set(prompt, t + " " + names[t]);
        };
        for (const q of [...c.questions, ...c.sources]) add(q.prompt, q.topic);
        for (const s of c.sets || []) for (const q of s.questions) add(q.prompt, q.topic || s.topic);
        for (const t of c.terms) {
          add("Which term means: " + t.meaning, t.topic);
          add("What does “" + t.term + "” mean?", t.topic);
        }
        for (const e of c.events) add(e.event, e.topic);
        for (const f of c.figures || []) {
          add(f.ask.prompt, f.topic);
          for (const i of f.items) add(f.name + (f.when ? ` (${f.when})` : "") + ". " + i.name, f.topic);
        }
        for (const p of c.people || []) add("Who is this? " + p.clues.at(-1) + ".", p.topic);
        for (const s of c.sorts) for (const i of s.items) add(s.prompt + " “" + i.text + "”", i.topic || s.topic);
      }),
    );
    return ({ prompt, topic }, d) =>
      (topic && courseOf(d) && namesIn(courseOf(d))[topic] && topic + " " + namesIn(courseOf(d))[topic]) ||
      map.get(prompt) ||
      map.get(prompt.replace(/ \(Source: .*\)$/s, "")) ||
      map.get(prompt.replace(/: higher or lower than .*$/s, ""));
  }
  window.ClassResults = { read, topicFinder };
}

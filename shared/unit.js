// Finds the unit in the page address and loads its questions. How to use it: games/README.md
{
  const root = new URL("..", document.currentScript.src).href,
    cache = {};
  function script(file) {
    const s = document.createElement("script");
    s.src = root + "shared/" + file;
    return new Promise((done, fail) => {
      s.onload = () => done();
      s.onerror = () => fail(new Error(file + " did not load"));
      document.head.append(s);
    });
  }
  const optional = file => script(file).catch(() => {}); // the page works without it
  optional("easy-font.js"); // the dyslexia friendly font and its button
  const bank = script("bank.js"); // reads the question files
  bank.catch(() => {}); // whoever needs it handles this
  // Text made safe to put in HTML
  const esc = t => String(t).replace(/[&<>"']/g, c => "&#" + c.charCodeAt() + ";");
  // A copy of a list in random order. Pass unit.random for an order that is the same for everyone on a daily ticket
  const mix = (a, random = Math.random) => {
    a = [...a];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  // A double tap must not press a button on the next screen, such as an answer to the next question. The second tap is dropped
  // when it lands in the same spot but the first one's button is gone, or has moved away so that another button is there.
  // Class "fast" is for places where quick taps are normal.
  let tap = { at: -1e4 };
  const control = e => e.closest?.("button,a,label") || e;
  addEventListener(
    "click",
    e => {
      if (!e.detail) return; // from a keyboard
      const now = performance.now(),
        b = tap.on,
        r = b?.isConnected && b.getClientRects()[0];
      const away =
        !r || (control(e.target) !== b && (tap.x < r.left || tap.x > r.right || tap.y < r.top || tap.y > r.bottom));
      if (
        now - tap.at < 350 &&
        Math.hypot(e.clientX - tap.x, e.clientY - tap.y) < 30 &&
        away &&
        !e.target.closest?.(".fast")
      ) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      tap = { at: now, x: e.clientX, y: e.clientY, on: control(e.target) };
    },
    true,
  );
  // Holding Enter repeats it. The repeats must not press the button that gets the focus next.
  addEventListener(
    "keydown",
    e => {
      if (e.repeat && e.key === "Enter" && e.target.closest?.("button,a") && !e.target.closest(".fast"))
        e.preventDefault();
    },
    true,
  );

  // "us-history-6" to {course, unit}, or null
  function find(key) {
    const m = /^([a-z-]+)-(\d+)$/.exec(key || ""),
      course = m && COURSES.find(c => c.id === m[1]),
      unit = course && course.units.find(u => u.id === +m[2]);
    return unit ? { course, unit } : null;
  }
  function choice() {
    const q = new URLSearchParams(location.search),
      at = find(q.get("unit"));
    if (!at) return null;
    const topics = (q.get("topics") || "").split(",").filter(t => at.unit.topics[t]);
    return { ...at, key: at.course.id + "-" + at.unit.id, topics, review: q.get("review") !== "off" };
  }
  const query = (key, topics, review = true) =>
    "?unit=" + key + (topics && topics.length ? "&topics=" + topics.join(",") : "") + (review ? "" : "&review=off");
  // A unit's file from the question bank: all its lists, or { failed: true } when it did not download
  function data(key) {
    return (cache[key] ||= (async () => {
      try {
        const { course, unit } = find(key),
          file = `content/${course.id}/unit-${unit.id}.txt`,
          [r] = await Promise.all([fetch(root + file, { cache: "no-cache" }), bank]);
        if (!r.ok) throw new Error(file + ": " + r.status);
        const d = Bank.parse(await r.text(), Object.keys(unit.topics));
        for (const p of d.problems) console.warn(`${file}, line ${p.line}: ${p.text}`);
        return d;
      } catch (e) {
        console.error(e);
        delete cache[key];
        return { failed: true };
      }
    })());
  }
  async function content(key, topics) {
    const d = await data(key),
      out = { failed: !!d.failed };
    for (const k of KINDS)
      out[k] = (d[k] || []).filter(x => !topics?.length || (x.topics || [x.topic]).every(t => topics.includes(t)));
    // Questions built on a quote or picture are kept apart, so a game that can't show the source never gets one
    out.sources = out.questions.filter(q => q.source);
    out.questions = out.questions.filter(q => !q.source);
    return out;
  }
  // The unit each class is on now, from content/current-units.txt. A line that can't be read gives undefined.
  async function currentUnits() {
    const [r] = await Promise.all([fetch(root + "content/current-units.txt", { cache: "no-cache" }), bank]);
    if (!r.ok) throw new Error("current-units.txt: " + r.status);
    return Bank.currentUnits(await r.text(), COURSES);
  }

  // The daily ticket's numbered sets. The list is put in one fixed mixed order, spread across topics, and each set takes
  // the next stretch of it, starting over at the end. A set holds a little more than a game uses, so neighbors' games differ.
  const SET = { questions: 14, sources: 3, terms: 11, sorts: 2, events: 7, puzzles: 1, sets: 1, figures: 2, people: 6 },
    KINDS = Object.keys(SET).filter(k => k !== "sources"); // the lists in a unit's file
  function slice(list, kind, set, seed, size = SET[kind]) {
    if (list.length <= size) return list;
    const rnd = randomFrom(seed + kind);
    const by = {};
    for (const x of list) (by[x.topic || x.topics[0]] ||= []).push([rnd(), x]);
    const order = Object.values(by)
      .flatMap(p => p.sort((a, b) => a[0] - b[0]).map(([, x], i) => [(i + rnd()) / p.length, x]))
      .sort((a, b) => a[0] - b[0])
      .map(p => p[1]);
    return Array.from({ length: size }, (_, i) => order[(set * size + i) % order.length]);
  }
  // The set number in the address, or null when this is not a daily ticket
  function setNumber() {
    const s = new URLSearchParams(location.search).get("set");
    return /^\d{1,6}$/.test(s || "") ? +s : null;
  }

  // Spiral review: questions and terms from units the class has finished, meaning those numbered before this one.
  // Loads the unit just before and two others, at random or by the daily ticket's set number. Each item says which unit it
  // came from in "review". A daily ticket keeps two questions and two terms from each of those units.
  async function past(at, now, set, from) {
    const all = await Promise.all(from.map(u => data(at.course.id + "-" + u.id))),
      out = { questions: [], terms: [] },
      same = s => s.trim().toLowerCase();
    for (const [k, f] of [
      ["questions", "prompt"],
      ["terms", "term"],
    ]) {
      const have = new Set(now[k].map(x => same(x[f])));
      all.forEach((d, i) =>
        (d[k] || []).forEach(x => {
          if (!x.source && !have.has(same(x[f]))) {
            have.add(same(x[f]));
            out[k].push({ ...x, review: from[i].name });
          }
        }),
      );
      if (set !== null)
        out[k] = from.flatMap(u =>
          slice(
            out[k].filter(x => x.review === u.name),
            k,
            set,
            at.course.id + "-" + u.id + "-review",
            2,
          ),
        );
    }
    return out;
  }
  // The past units are picked, and start to download, before the unit itself has arrived
  function pastUnits(at, set) {
    const done = at.review ? at.course.units.filter(u => u.id < at.unit.id) : [],
      older = done.slice(0, -1);
    const from = [
      ...done.slice(-1),
      ...(set === null ? mix(older) : older.map((_, i) => older[(2 * set + i) % older.length])).slice(0, 2),
    ];
    from.forEach(u => data(at.course.id + "-" + u.id));
    return from;
  }
  // How many of n should be review: about a quarter
  const share = (n, list) => Math.min(n > 1 ? Math.max(1, Math.floor(n / 4)) : 0, list.length);
  // Up to 2 source questions in a ticket, because they take longer to read. Ones already seen wait until the rest have had a turn.
  const seen = new Set();
  function pickSources(list, n) {
    n = Math.min(2, Math.floor(n / 3), list.length);
    if (list.filter(q => !seen.has(q)).length < n) list.forEach(q => seen.delete(q));
    // No two about the same quote or picture
    const of = q => q.source.quote || q.source.image,
      out = [];
    for (const q of pick(
      list.filter(q => !seen.has(q)),
      list.length,
    ))
      if (out.length < n && !out.some(o => of(o) === of(q))) out.push(q);
    out.forEach(q => {
      seen.add(q);
      if (q.source.image) new Image().src = root + "content/sources/" + q.source.image;
    });
    return out; // the picture starts to download now
  }
  const enough = (c, needs) => Object.entries(needs || {}).every(([k, n]) => (c[k] || []).length >= n);
  // The games for a unit's content, and the skills games for a class. A game with a courses list in games.js is a skills game.
  const unitGames = c => GAMES.filter(g => !g.courses && enough(c, g.needs)),
    skillGames = course => GAMES.filter(g => g.courses?.includes(course.id));

  // Up to n items in random order, taking turns between topics (or past units) so none is left out
  function pick(list, n) {
    const by = {};
    for (const x of mix(list)) (by[x.review || x.topic || x.topics[0]] ||= []).push(x);
    const piles = mix(Object.values(by)),
      out = [];
    while (out.length < n && piles.some(p => p.length))
      for (const p of piles) if (p.length && out.length < n) out.push(p.pop());
    return mix(out);
  }
  function screen(title, text, links) {
    const box = document.createElement("div");
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-label", title);
    box.style.cssText =
      "position:fixed;inset:0;z-index:1000;overflow:auto;background:#ffc72e;color:#1d1408;font:18px/1.5 var(--et-font,system-ui,sans-serif);display:grid;place-items:center;padding:24px 16px";
    const card = document.createElement("div");
    card.style.cssText = "width:min(480px,100%);display:grid;gap:12px";
    const h = document.createElement("h1");
    h.textContent = title;
    h.tabIndex = -1;
    h.style.cssText = "margin:0;font-size:34px;line-height:1.1;color:inherit;outline:0";
    card.append(h);
    if (text) {
      const p = document.createElement("p");
      p.style.margin = 0;
      p.textContent = text;
      card.append(p);
    }
    for (const l of links) {
      const a = document.createElement("a");
      a.href = l.href;
      a.style.cssText =
        "display:block;background:#1d1408;color:#fff;border-radius:10px;padding:14px 18px;text-decoration:none;font-weight:700";
      a.textContent = l.name;
      if (l.small) {
        const s = document.createElement("span");
        s.textContent = l.small;
        s.style.cssText = "display:block;font-weight:400;font-size:16px";
        a.append(s);
      }
      card.append(a);
    }
    box.append(card);
    document.body.append(box);
    h.focus();
  }
  const retry = () =>
    screen("The game didn’t load", "Check your internet and try again. If it still won’t open, let me know.", [
      { name: "Try again", href: location.href },
    ]);
  // A file the page itself asks for didn't arrive, so nothing on it would work. Files added later (async) have their own checks.
  addEventListener(
    "error",
    e => {
      if (e.target.tagName === "SCRIPT" && !e.target.async) retry();
    },
    true,
  );
  if (typeof COURSES === "undefined") retry();
  // The random numbers a game should use: the same for everyone on a daily ticket, new each time otherwise
  function randomFrom(seed) {
    if (seed === null) return Math.random;
    let h = 2166136261;
    for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(), 16777619);
    return () => {
      h = (h + 0x6d2b79f5) | 0;
      let t = Math.imul(h ^ (h >>> 15), 1 | h);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  // The read aloud and sound buttons, and the box for an extra time code
  const buttons = () => {
    optional("read-aloud.js");
    optional("extra-time.js");
    optional("sound.js");
  };
  // Skills games don't follow the unit, so they load no questions. The address says class=us-history, or a unit as usual.
  async function loadSkill(courses) {
    const mine = COURSES.filter(c => courses.includes(c.id)),
      q = new URLSearchParams(location.search),
      at = choice();
    const course = at ? at.course : COURSES.find(c => c.id === q.get("class")) || (mine.length === 1 ? mine[0] : null);
    if (!course) {
      screen(
        "Which class are you in?",
        "",
        mine.map(c => ({ name: c.name, href: location.pathname + "?class=" + c.id })),
      );
      return null;
    }
    const unit = at ? at.unit : (await currentUnits().catch(() => ({})))[course.id],
      home = root + "index.html" + (unit ? query(course.id + "-" + unit.id, at?.topics, at?.review) : "");
    if (!mine.includes(course)) {
      screen("This game is for another class", `I made this one for ${mine.map(c => c.name).join(" and ")}.`, [
        { name: "Pick another game", href: home },
      ]);
      return null;
    }
    const set = setNumber();
    document.querySelectorAll("a[data-home]").forEach(a => {
      a.href = home;
      a.hidden = set !== null;
    });
    buttons();
    paint(course);
    return {
      course: course.id,
      courseName: course.name,
      unit: unit?.id,
      homeLink: home,
      set,
      random: randomFrom(set === null ? null : course.id + set),
    };
  }
  // For styles that use the color of the class
  const paint = course => document.documentElement.style.setProperty("--course", course.color);
  function loadUnit({ needs = {}, sources = false, courses } = {}) {
    return new Promise(async done => {
      if (courses) {
        const pack = await loadSkill(courses);
        if (pack) done(pack);
        return;
      }
      const at = choice();
      if (!at) {
        const now = await currentUnits().catch(() => null);
        if (!now) return retry();
        screen(
          "Which class are you in?",
          "",
          COURSES.filter(c => now[c.id]).map(c => ({
            name: c.name,
            small: now[c.id].name,
            href: location.pathname + query(c.id + "-" + now[c.id].id),
          })),
        );
        return;
      }
      const home = root + "index.html" + query(at.key, at.topics, at.review);
      document.querySelectorAll("a[data-home]").forEach(a => {
        a.href = home;
      });
      const set = setNumber(),
        from = pastUnits(at, set),
        c = await content(at.key, at.topics);
      if (c.failed) return retry();
      if (!enough(c, needs)) {
        screen(
          "This game isn’t ready for your unit yet",
          "I don’t have enough questions for it in " + at.course.name + ", " + at.unit.name + ".",
          [{ name: "Pick another game", href: home }],
        );
        return;
      }
      if (!sources) c.sources = [];
      const review = await past(at, c, set, from),
        names = Object.assign({}, ...at.course.units.map(u => u.topics));
      if (set !== null) {
        for (const k in SET) c[k] = slice(c[k], k, set, at.key);
        document.querySelectorAll("a[data-home]").forEach(a => {
          a.hidden = true;
        });
      }
      buttons();
      paint(at.course);
      done({
        ...c,
        review,
        course: at.course.id,
        courseName: at.course.name,
        unit: at.unit.id,
        label: at.unit.name,
        set,
        random: randomFrom(set === null ? null : at.key + set),
        topics: at.topics.length ? at.topics : Object.keys(at.unit.topics),
        topicName: t => names[t] || "",
        homeLink: home,
        pick(kind, n) {
          const old = review[kind] || [],
            r = share(Math.min(n, c[kind].length + 1), old),
            s = kind === "questions" ? pickSources(c.sources, n) : [];
          return mix([...s, ...pick(c[kind], n - r - s.length), ...pick(old, r)]);
        },
        pickSources: n => pickSources(c.sources, n),
        reviewShare: share,
      });
    });
  }
  // Play time in milliseconds since start. The clock stands still while read aloud is speaking, for up to MOST_PAUSED in a game.
  const MOST_PAUSED = 2 * 60000,
    readings = []; // readings: [began, ended] of each read aloud, filled in by read-aloud.js
  function played(start) {
    start = +start;
    const now = Date.now();
    return (
      now -
      start -
      Math.min(
        MOST_PAUSED,
        readings.reduce((sum, [a, b]) => sum + Math.max(0, (b || now) - Math.max(a, start)), 0),
      )
    );
  }

  // Today as "2026-12-22", whatever the device's own time zone is
  const today = () =>
    new Intl.DateTimeFormat("en-CA", {
      timeZone: SITE.timeZone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date());

  // Keeps a game's place, so a page that reloads carries on where it was. It is saved only in this browser tab, and never the student's name.
  // Nothing stays longer than a student needs to download the results and turn them in. "until" says when it is erased.
  // It also counts how many times this device has started the same game today. How a game uses it: games/README.md, "Keeping a student's place"
  const nav = performance.getEntriesByType?.("navigation")[0]?.type,
    reloaded = nav === "reload" || nav === "back_forward" || !!document.wasDiscarded;
  const PLACE = "entry ticket " + location.pathname + location.search,
    PLAYS = "entry ticket plays",
    MINUTE = 60000,
    LEFT_ALONE = 30 * MINUTE, // a game nobody is playing, or results nobody downloaded
    DOWNLOADED = 10 * MINUTE; // time to find the file, or to download it again
  const stored = (where, key, value) => {
    try {
      const s = window[where];
      return value === undefined ? JSON.parse(s.getItem(key)) : (s.setItem(key, JSON.stringify(value)), value);
    } catch {
      return null;
    }
  }; // some browsers block storage
  // Extra time. moreTime() says whether it is on, and moreTime(true) turns it on. It lasts until the tab closes, or half an hour
  // after the last game started, so the next student on a shared computer doesn't get it. The codes are in extra-time.js.
  const LONGER = "entry ticket time";
  let since = stored("sessionStorage", LONGER) || 0;
  function moreTime(on) {
    if (on) stored("sessionStorage", LONGER, (since = Date.now()));
    return Date.now() - since < LEFT_ALONE;
  }
  // A time limit, in seconds or milliseconds, made longer for a student with extra time. Every limit in a game goes through this
  const limit = time => (moreTime() ? Math.round(time * SITE.extraTime) : time);
  // 270 to "4:30"
  const clock = seconds => Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");

  const over = s => Date.now() >= (s.until || s.at + LEFT_ALONE);
  let mine = null; // what this page saved last
  // Runs when a page opens and every minute after that
  function eraseOld() {
    try {
      if (!moreTime()) sessionStorage.removeItem(LONGER);
      for (const key of Object.keys(sessionStorage)) {
        const s = key.startsWith("entry ticket /") && stored("sessionStorage", key);
        if (s && over(s)) sessionStorage.removeItem(key);
      }
      const plays = stored("localStorage", PLAYS);
      if (plays && plays.day !== new Date().toDateString()) localStorage.removeItem(PLAYS);
    } catch {}
    // Results still on the screen go too, name included, once they have been downloaded
    if (mine?.results?.saved && over(mine)) {
      mine = null;
      location.reload();
    }
  }
  eraseOld();
  setInterval(eraseOld, MINUTE);
  addEventListener("pageshow", e => e.persisted && eraseOld()); // the Back button can bring a page back as it was
  const keep = {
    attempt: 0,
    // Call when a game starts. Returns the start time
    begin() {
      const q = new URLSearchParams(location.search);
      q.delete("day");
      const day = new Date().toDateString(),
        game = location.pathname + "?" + q,
        old = stored("localStorage", PLAYS),
        n = (old?.day === day && old.n) || {};
      this.attempt = n[game] = Math.max(this.attempt, +n[game] || 0) + 1;
      stored("localStorage", PLAYS, { day, n });
      if (moreTime()) moreTime(true);
      return new Date();
    },
    save(state) {
      const at = Date.now(),
        { saved, finishedAt } = state.results || {},
        until = saved ? saved + DOWNLOADED : (finishedAt ? +new Date(finishedAt) : at) + LEFT_ALONE;
      mine = { ...state, t0: +state.t0, at, until, attempt: this.attempt, readings };
      stored("sessionStorage", PLACE, mine);
    },
    // What was saved, or null when there is nothing to go back to. Finished results come back only when the page reloads, not when someone opens the game again
    load() {
      const s = stored("sessionStorage", PLACE),
        now = Date.now();
      if (!s || over(s) || (!reloaded && (s.results || now - s.t0 > limit(6 * MINUTE)))) return null;
      this.attempt = s.attempt || 1;
      readings.push(...(s.readings || []).map(([a, b]) => [a, b || s.at]));
      return s;
    },
    clear() {
      try {
        sessionStorage.removeItem(PLACE);
      } catch {}
    },
  };
  window.EntryTicket = Object.assign(window.EntryTicket || {}, {
    loadUnit,
    esc,
    mix,
    played,
    limit,
    clock,
    moreTime,
    readings,
    keep,
    site: {
      bank, // done when Bank is ready to use
      find,
      choice,
      query,
      content,
      enough,
      unitGames,
      skillGames,
      currentUnits,
      today,
      slice,
      setNumber,
      screen,
      randomFrom,
    },
  });
}

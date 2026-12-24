/* The robot's hands. It runs inside a game's page: ROBOT.move(know, accuracy) makes one move and returns what it did.
   know is from answers() in bank.js. accuracy is the chance of getting something right.

   A game made of questions, with answers in ".opts button" and a "#next" button, needs nothing here.
   A game with its own kind of move gets a function in GAMES, named after its page. */
window.ROBOT = (() => {
  const seen = e => e && e.checkVisibility() && !e.disabled,
    one = s => document.querySelector(s),
    all = s => [...document.querySelectorAll(s)].filter(seen),
    any = list => list[Math.floor(Math.random() * list.length)],
    text = s => one(s)?.textContent ?? "",
    letters = w =>
      w
        .normalize("NFD")
        .replace(/[^A-Za-z]/g, "")
        .toUpperCase();

  function answerQuestion(know, good) {
    const box = one(".again-card") ? ".again-card h2" : "dialog[open] h2,#game h2",
      asked = text(box),
      right = [
        ...(know.questions[asked] || []),
        ...(know.terms[asked.replace(/^Which term means: /, "")] || []),
        know.reasons[/“(.*)” belongs/.exec(asked)?.[1]],
      ],
      buttons = all(".opts button"),
      says = b => b.querySelector("span")?.textContent ?? b.textContent;
    ((good && buttons.find(b => right.includes(says(b)))) || any(buttons)).click();
    return "answered";
  }

  const GAMES = {
    "mystery-portrait"(know, good) {
      const more = all("#more")[0];
      if (more && Math.random() < 0.6) return (more.click(), "took a clue");
      const clues = [...document.querySelectorAll(".clue-list li")].map(x => x.textContent),
        who = know.people.find(p => clues.every((c, i) => c === p.clues[i] + "."))?.name,
        names = all(".names button");
      ((good && names.find(b => b.textContent === who)) || names.find(b => b.textContent !== who)).click();
      return "named someone";
    },

    "make-it-to-payday"(know, good) {
      const NEEDS = /^(Rent|Power|Phone plan|Car insurance|Bus pass|Non-slip|Dentist|Inhaler)/,
        money = s => +s.replace(/[$,]/g, ""),
        bills = all(".bills button.slip"),
        pays = all(".pays button");
      if (good) {
        bills.filter(b => NEEDS.test(b.querySelector("b").textContent)).forEach(b => b.click());
        pays.at(-1).click();
        if (pays.at(-1).getAttribute("aria-pressed") !== "true") pays[1].click();
        for (const b of all(".bills button.slip"))
          if (
            b.getAttribute("aria-pressed") !== "true" &&
            money(text(".jar .left")) - money(b.querySelector(".cost").textContent) >= 300
          )
            b.click();
      } else for (let i = 0; i < 5; i++) any(all(".bills button")).click();
      one("#check").click();
      return "paid bills";
    },

    "picnic-patrol"(know, good) {
      const spots = all(".spot"),
        skip = all("#skip")[0];
      if (spots.length) return ((good ? one("#auto") : any(spots)).click(), "placed a helper");
      if (skip) return (skip.click(), "skipped ahead");
      return "wait";
    },

    "corner-store"(know, good) {
      const VALUES = {
          quarter: 25,
          dime: 10,
          nickel: 5,
          penn: 1,
          one: 100,
          five: 500,
          ten: 1000,
          twenty: 2000,
          fifty: 5000,
          hundred: 10000,
        },
        worth = name => VALUES[Object.keys(VALUES).find(k => name.includes(k))] ?? 100,
        cents = s => {
          const m = /\$([\d,]+)\.(\d\d)/.exec(s);
          return m ? +m[1].replace(",", "") * 100 + +m[2] : 0;
        },
        label = e => e.getAttribute("aria-label"),
        total = cents(text("#game h2")),
        amount = one("#amount");
      if (amount) {
        const sum = label(one(".counter .money"))
          .split(/, | and /)
          .reduce((n, part) => {
            const [, count, name] = /^(\d+) (.*)/.exec(part);
            return n + count * worth(name);
          }, 0);
        amount.value = good ? (sum / 100).toFixed(2) : "1.23";
      } else if (one(".wallet")) {
        const pieces = all(".wallet .piece"),
          // The pieces that add up to exactly this much, starting from the i-th
          exact = (i, left) => {
            if (!left) return [];
            if (i === pieces.length || left < 0) return null;
            const rest = exact(i + 1, left - worth(label(pieces[i])));
            return rest ? [pieces[i], ...rest] : exact(i + 1, left);
          };
        pieces.filter(p => p.getAttribute("aria-pressed") === "true").forEach(p => p.click());
        ((good && exact(0, total)) || [pieces[0]]).forEach(p => p.click());
      } else {
        const clear = all("#clear")[0];
        clear?.click();
        let left = good ? total - cents(text(".slip .tot")) : 100;
        for (const piece of all(".drawer .piece"))
          for (; left >= worth(label(piece)); left -= worth(label(piece))) piece.click();
      }
      one("#check").click();
      return "handed over money";
    },

    "sorting-office"(know, good) {
      const bins = all(".slots button"),
        right = know.bins[text("#game h2") + "|" + text(".parcel")];
      if (!bins.length) return "wait"; // the package is still moving
      ((good && bins.find(b => b.firstChild.textContent === right)) || any(bins)).click();
      return "sorted";
    },

    "crack-the-term"(know, good) {
      const term = (know.terms[text("#game h2")]?.[0] || "").toUpperCase(),
        keys = all(".keys button");
      ((good && keys.find(b => term.includes(b.textContent))) || any(keys)).click();
      return "pressed a key";
    },

    "word-trail"(know, good) {
      const right = (know.terms[text("#game h2")] || []).map(letters),
        others = [...new Set(Object.values(know.terms).flat())]
          .map(letters)
          .filter(w => !right.includes(w))
          .sort(() => Math.random() - 0.5),
        cells = {};
      for (const b of document.querySelectorAll(".cells button"))
        cells[+b.style.gridColumnStart + "," + +b.style.gridRowStart] = b;
      // The cells that spell a word, each one beside the last
      const spell = (word, at, path = []) => {
        const cell = cells[at];
        if (!cell || path.includes(at) || cell.textContent !== word[path.length]) return null;
        if (/found/.test(cell.getAttribute("aria-label"))) return null;
        path = [...path, at];
        if (path.length === word.length) return path;
        const [x, y] = at.split(",").map(Number);
        for (const dx of [-1, 0, 1])
          for (const dy of [-1, 0, 1]) {
            const rest = (dx || dy) && spell(word, x + dx + "," + (y + dy), path);
            if (rest) return rest;
          }
        return null;
      };
      const find = words => {
        for (const w of words)
          for (const at in cells) {
            const path = spell(w, at);
            if (path) return path;
          }
      };
      if (!good && Math.random() < 0.3 && all("#hint")[0]) return (one("#hint").click(), "took a hint");
      const path = good ? find(right) || find(others) : find(others) || find(right);
      all("#clear")[0]?.click();
      path.forEach(at => cells[at].click());
      return "traced a word";
    },

    switchboard(know, good) {
      const term = all(".terms button:not(.set)")[0],
        meanings = all(".means button:not(.set)");
      term.click();
      ((good && meanings.find(b => know.terms[b.textContent]?.includes(term.textContent))) || any(meanings)).click();
      return "connected";
    },

    "timeline-express"(know, good) {
      const gaps = all(".gap button"),
        year = know.years[text("#thead")],
        before = [...document.querySelectorAll(".stop b")].filter(b => parseInt(b.textContent) <= year).length;
      if (!gaps.length) return "wait";
      (good ? gaps[before] : any(gaps)).click();
      return "placed a car";
    },

    "four-corners"(know, good) {
      const board = [...document.querySelectorAll(".board button")],
        words = board.map(b => b.dataset.w),
        open = know.groups.filter(g => g.words.every(w => words.includes(w))),
        wanted = /for: (.*)$/.exec(text(".say"))?.[1],
        group = wanted ? open.find(g => g.name === wanted) : open[0],
        four = good && group ? group.words : words.sort(() => Math.random() - 0.5).slice(0, 4);
      all("#clear")[0]?.click();
      four.forEach(w => document.querySelector(`.board button[data-w="${CSS.escape(w)}"]`).click());
      one("#check").click();
      return "picked four";
    },

    // Runs along the roofs and jumps at each edge
    "jump-start"() {
      if (JUMP.state !== "run" || window.runner) return "wait";
      let to;
      window.runner = setInterval(() => {
        const { bot, roofs, stations, next, goal, keys, press } = JUMP;
        if (JUMP.state !== "run" || one("dialog[open]")) return;
        if (!one("#bonus").hidden) return one("#bonus").click();
        const jump = () => {
          keys.jump = false;
          press("jump");
        };
        keys.right = true;
        if (bot.on) {
          const i = roofs.indexOf(bot.on),
            after = roofs[i + 1];
          if (after && bot.on.x + bot.on.w - bot.x < 14 && i < (stations[next] || goal).roof) {
            to = after;
            jump();
          }
        } else if (bot.air && to && Math.abs(bot.vy - 80) < 120 && bot.x + 15 < to.x && bot.y > to.y - 60) jump(); // the second jump
      }, 8);
      return "wait";
    },

    "map-builder"(know, good) {
      const cards = all(".tray button"),
        places = [...document.querySelectorAll(".geo [tabindex]")];
      if (!cards.length) return "wait";
      const card = any(cards),
        id = good ? card.id_ : any(places).dataset.id,
        dot = one(`.geo circle[data-id="${id}"]`),
        shape = one(`.geo [data-id="${id}"]`);
      card.scrollIntoView({ block: "nearest" });
      const from = card.getBoundingClientRect();
      let to;
      if (dot) {
        const r = dot.getBoundingClientRect();
        to = [r.x + r.width / 2, r.y + r.height / 2];
      } else {
        const m = one(".geo").getScreenCTM(),
          place = Object.values(MAPS)
            .flatMap(map => Object.values(map.views))
            .map(v => v.places[id])
            .find(p => p && p.d === shape.getAttribute("d"));
        to = [place.c[0] * m.a + m.e, place.c[1] * m.d + m.f];
      }
      return { from: [from.x + from.width / 2, from.y + from.height / 2], to }; // robot.js does the dragging
    },
  };

  function move(know, accuracy) {
    if ([...document.querySelectorAll("*")].some(e => e.shadowRoot?.querySelector("button.main"))) return "done"; // the results
    const game = location.pathname.replace(/^.*\/|\.html$/g, ""),
      good = Math.random() < accuracy,
      next = all("#next,#done,#on,#begin,#go,.go").find(b => b.id !== "check"),
      writing = all("#answer")[0];
    if (writing && !writing.value) {
      writing.value = "The railroad helped cities & farms grow <b>fast</b>.";
      writing.dispatchEvent(new Event("input", { bubbles: true }));
    }
    if (writing && all("#check")[0]) return (one("#check").click(), "wrote an answer");
    if (next) return (next.click(), "pressed " + next.textContent);
    if (all(".again-card .opts button").length) return answerQuestion(know, good);
    if (game !== "make-it-to-payday" && all(".opts button").length) return answerQuestion(know, good);
    return GAMES[game] ? GAMES[game](know, good) : "wait";
  }
  return { move };
})();

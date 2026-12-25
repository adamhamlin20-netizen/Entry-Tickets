/* Helpers shared by the picture games. A game page loads this after ../shared/results.js. */
const Kit = {
  $: (s, r = document) => r.querySelector(s),
  mix: a => EntryTicket.mix(a),
  /* Takes n in random order, taking turns between topics. Items used last time wait until the rest have had a turn. */
  used: new Set(),
  deal(list, n) {
    const spread = items => {
      const by = {};
      for (const x of Kit.mix(items)) (by[x.review || x.topic] ||= []).push(x);
      const piles = Kit.mix(Object.values(by)),
        out = [];
      while (piles.some(p => p.length)) for (const p of piles) if (p.length) out.push(p.pop());
      return out;
    };
    const fresh = spread(list.filter(x => !Kit.used.has(x)));
    if (fresh.length < n) {
      fresh.push(...spread(list.filter(x => Kit.used.has(x))));
      list.forEach(x => Kit.used.delete(x));
    }
    const out = fresh.slice(0, n);
    out.forEach(x => Kit.used.add(x));
    return out;
  },
  /* The same, with about a quarter of the n taken from finished units (pack.review.questions or pack.review.terms). */
  dealWithReview(list, n, past, pack) {
    const r = pack.reviewShare(n, past);
    return Kit.mix([...Kit.deal(list, n - r), ...Kit.deal(past, r)]);
  },
  from: x => (x.review ? " Review from " + x.review + "." : ""),
  /* Makes an element. Text always goes in as text, never as markup. */
  el(tag, props = {}, ...kids) {
    const e = Object.assign(document.createElement(tag), props);
    e.append(...kids.filter(k => k != null));
    return e;
  },
  say(box, head, why) {
    box.replaceChildren(Kit.el("b", { textContent: head }), why || "");
  },
  /* Play ends within LIMIT seconds, or longer with extra time, and any second try soon after. When time runs out, stop() is called and should show the results.
     The questions they never got to count as missed, and the ticket says how many there were. */
  LIMIT: 270,
  clock: {
    start(stop, t0) {
      this.stop();
      const began = +t0,
        face = Kit.$("#clock");
      const tick = () => {
        const s = Math.max(0, Math.ceil(EntryTicket.limit(Kit.LIMIT) - EntryTicket.played(began) / 1000));
        face.textContent = EntryTicket.clock(s) + " left";
        face.classList.toggle("low", s <= 60);
        if (!s) {
          this.stop();
          stop();
        }
      };
      this.timer = setInterval(tick, 250);
      tick();
    },
    stop() {
      clearInterval(this.timer);
      Kit.$("#clock").textContent = "";
    },
  },
  /* Moves to a new question: brings it into view when the last one left the page scrolled, or the picture above it fills a short screen. */
  toQuestion(h) {
    h.focus({ preventScroll: true });
    const top = h.closest(".pad")?.querySelector(".count") || h,
      bar = Kit.$("header")?.getBoundingClientRect().bottom || 0;
    if (top.getBoundingClientRect().top < Math.max(0, bar) || h.getBoundingClientRect().bottom > innerHeight * 0.6) {
      top.style.scrollMarginTop = "8px";
      top.scrollIntoView({ block: "start" });
    }
  },
  /* Opening screen: picture, title, how to play, start button. */
  intro(box, { title, steps, scene, onStart }) {
    box.className = "board";
    box.innerHTML = scene;
    const go = Kit.el("button", { className: "main", id: "begin", textContent: "Start the game", onclick: onStart });
    box.append(
      Kit.el(
        "div",
        { className: "pad" },
        Kit.el("h1", { textContent: title }),
        Kit.el("ol", {}, ...steps.map(s => Kit.el("li", { textContent: s }))),
        Kit.el("more-time"),
        go,
      ),
    );
  },
  /* One line of the results for a multiple choice question from the bank, with a second try if it was missed. */
  answer: (q, said) => ({
    prompt: q.prompt,
    studentAnswer: said,
    correctAnswer: q.options[0],
    correct: said === q.options[0],
    note: q.why,
    topic: q.topic,
    review: q.review,
    source: q.source,
    retry: { options: q.options, tried: said },
  }),
  /* Closes an enlarged source picture that is still open when time runs out. */
  closePicture() {
    document.querySelectorAll("dialog.source-big[open]").forEach(d => d.close());
  },
  /* Offers a second try at missed questions that carry a retry (see ../shared/second-try.js), then shows the results.
     ranOut is how many questions the student never got to because time ran out, or true if only the writing was cut short.
     written is optional: { prompt, answer }, shown under the questions. Add auto: true if the game wrote it and not the student. */
  async finish(box, title, pack, questions, startedAt, again, ranOut, written) {
    Kit.clock.stop();
    Kit.closePicture();
    box.className = "done";
    const save = () =>
      EntryTicket.keep.save({
        t0: startedAt,
        end: { title, pack: { courseName: pack.courseName, label: pack.label }, questions, ranOut, written },
      });
    save();
    questions = await EntryTicket.secondTry({ container: box, questions, startedAt, onAnswer: save });
    EntryTicket.showResults({
      container: box,
      gameTitle: title,
      subject: pack.courseName,
      topic: pack.label + (ranOut ? " (time ran out)" : ""),
      questions,
      unreached: ranOut === true ? 0 : ranOut,
      startedAt,
      written,
      onPlayAgain: again,
    });
    scrollTo(0, 0);
  },
  /* Opens a game: back to where it was if the page has reloaded, otherwise the opening screen.
     resume(state, t0) gets what the game last passed to Kit.save. begin starts a new game. */
  open(box, { intro, begin, resume }) {
    const s = EntryTicket.keep.load();
    if (s)
      try {
        if (s.results) {
          box.className = "done";
          EntryTicket.showResults({ ...s.results, container: box, onPlayAgain: begin });
          return;
        }
        if (s.end) {
          Kit.finish(box, s.end.title, s.end.pack, s.end.questions, new Date(s.t0), begin, s.end.ranOut, s.end.written);
          return;
        }
        if (s.game) {
          resume(s.game, new Date(s.t0));
          return;
        }
      } catch (e) {
        console.error(e);
        Kit.clock.stop();
      }
    EntryTicket.keep.clear();
    intro();
  },
  /* Saves a game's place. state is plain data: no functions, Maps or page elements. */
  save(state, t0) {
    EntryTicket.keep.save({ game: state, t0 });
  },
};

/* The second try on missed questions. Load it on a game page before calling:

   EntryTicket.secondTry({ container, questions, startedAt }).then(questions => EntryTicket.showResults(...))

   questions is the list a game gives showResults. A missed question can carry a retry:
     retry: { options: [right, wrong, ...],   // the RIGHT ANSWER IS FIRST, as in the question bank
              tried: 'their first answer',    // optional: shown crossed out, so they can't pick it again
              prompt: 'another wording' }     // optional: asked in place of the question's prompt
   Those are asked once more. The list comes back with secondAnswer and secondCorrect added to each one answered.
   onAnswer, if given, is called after each answer. A question that already has a secondAnswer is not asked again.
   It goes straight through when nothing can be retried or there is too little time. */
{
  const TICKET_LIMIT = 315; // seconds from the start of the game. The second try stops here, which leaves time to download.
  const LEAST = 20; // seconds. With less than this left, the second try is not offered.

  const el = (tag, props = {}, ...kids) => {
    const e = Object.assign(document.createElement(tag), props);
    e.append(...kids);
    return e;
  };
  const mix = a => {
    a = [...a];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  const CSS = `.again-card{background:var(--paper);color:var(--ink);border-radius:14px;padding:clamp(18px,3.5vw,32px);max-width:760px;margin:0 auto}
.again-top{display:flex;flex-wrap:wrap;justify-content:space-between;gap:2px 20px;font-weight:700;margin-bottom:12px}.again-top time{font-variant-numeric:tabular-nums}
.again-card h2{font:700 clamp(21px,3vw,26px)/1.3 var(--et-font,system-ui,sans-serif);margin:0 0 18px;text-wrap:pretty}.again-card h2:focus{outline:none}
.again-card .opts{display:grid;gap:10px}.again-card .opts button{justify-content:flex-start;text-align:start;font-weight:600;overflow-wrap:anywhere}
.again-card .opts button:disabled{cursor:default;opacity:1}.again-card .opts .tried{text-decoration:line-through;color:var(--soft);border-style:dashed}
.again-card .right{border-color:var(--good);box-shadow:inset 0 0 0 2px var(--good)}.again-card .wrong{border-color:var(--bad);box-shadow:inset 0 0 0 2px var(--bad)}
.again-card #say{min-height:28px;margin-block:16px 4px;font-weight:700}.again-card #why{margin-bottom:16px}
.again-acts{display:flex;flex-wrap:wrap;gap:10px}.again-acts #next{scroll-margin-bottom:14px}`;

  function secondTry({ container, questions, startedAt, onAnswer }) {
    const box = typeof container === "string" ? document.querySelector(container) : container;
    const list = questions.filter(q => !q.correct && q.retry && !q.secondAnswer),
      began = new Date(startedAt);
    const left = () => Math.max(0, Math.ceil(TICKET_LIMIT - window.EntryTicket.played(began) / 1000));
    if (!list.length || left() < LEAST) return Promise.resolve(questions);
    return new Promise(finish => {
      let n = 0,
        timer;
      const time = el("time");
      time.dataset.read = ""; // read aloud skips the clock
      const done = () => {
        clearInterval(timer);
        document.querySelectorAll("dialog.source-big[open]").forEach(d => d.close());
        box.replaceChildren();
        finish(questions);
      }; // an enlarged picture may be open when time runs out
      const tick = () => {
        const s = left();
        time.textContent = Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0") + " left";
        if (!s) done();
      };
      function ask() {
        const q = list[n],
          { options, tried, prompt } = q.retry,
          right = options[0],
          last = n + 1 === list.length;
        const h = el("h2", { tabIndex: -1, textContent: prompt || q.prompt }),
          say = el("p", { id: "say" }),
          why = el("p", { id: "why" });
        say.setAttribute("role", "status");
        const next = el("button", {
          className: "main",
          id: "next",
          hidden: true,
          textContent: last ? "See my results" : "Next question",
          onclick() {
            last ? done() : (n++, ask());
          },
        });
        const skip = el("button", { id: "skip", textContent: "Skip to my results", onclick: done });
        const source = window.EntryTicket.sourceCard?.(q); // the quote, map or picture that goes with the question, if any
        const opts = el(
          "div",
          { className: "opts" },
          ...mix(options).map(o => {
            const b = el("button", {
              textContent: o,
              onclick() {
                const ok = o === right;
                window.EntryTicket.sound?.(ok ? "right" : "wrong");
                q.secondAnswer = o;
                q.secondCorrect = ok;
                if (prompt) q.secondPrompt = prompt;
                onAnswer?.();
                for (const x of opts.children) {
                  x.disabled = true;
                  if (x.textContent === right) x.classList.add("right");
                }
                if (!ok) b.classList.add("wrong");
                say.textContent = ok
                  ? "Correct! You got it on your second try."
                  : "Not this time. The right answer is marked.";
                why.textContent = q.note && q.note !== right ? q.note : "";
                skip.hidden = true;
                next.hidden = false;
                next.focus({ preventScroll: true });
                next.scrollIntoView({ block: "nearest" });
              },
            });
            if (o === tried) {
              b.disabled = true;
              b.className = "tried";
              b.setAttribute("aria-label", o + ". Your first answer, not right");
            }
            return b;
          }),
        );
        box.replaceChildren(
          el("style", { textContent: CSS }),
          el(
            "section",
            { className: "again-card" },
            el(
              "div",
              { className: "again-top" },
              el("span", {
                textContent: `Second try: ${n + 1} of ${list.length}` + (q.review ? ". Review from " + q.review : ""),
              }),
              time,
            ),
            source || "",
            h,
            opts,
            say,
            why,
            el("div", { className: "again-acts" }, next, skip),
          ),
        );
        scrollTo(0, 0);
        h.focus({ preventScroll: true });
      }
      ask();
      tick();
      if (left()) timer = setInterval(tick, 250);
    });
  }
  window.EntryTicket = Object.assign(window.EntryTicket || {}, { secondTry });
}

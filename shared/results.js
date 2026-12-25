/* Entry ticket results screen.
   Load this one file on a game page, then call this when the game ends:

   EntryTicket.showResults({
     container: '#results',            // element or selector; its contents are replaced
     gameTitle: 'Timeline Express',
     questions: [{ prompt, studentAnswer, correctAnswer, correct: true, note, topic, review, source,
                   // optional, for a missed question that was tried again:
                   secondAnswer, secondCorrect: true, secondPrompt }],
     // Everything below is optional
     subject: 'US History', topic: 'Reconstruction',
     attempt: 1,                           // otherwise counted by EntryTicket.keep in unit.js
     score: { earned: 8, possible: 10 },   // otherwise counted from questions
     unreached: 0,                         // questions the student never got to because time ran out. They count in possible
     startedAt: Date, finishedAt: Date,    // finishedAt is now if left out
     written: { prompt, answer, auto },     // auto: true when the game wrote it and not the student
     askClassWord: true,                   // false hides the class word box
     onPlayAgain: function () {}
   });

   Look: set --et-accent and --et-font in the page's CSS.
   Nothing is sent. The picture is drawn in the student's browser. The tab keeps the results for a few minutes, without the name,
   so a reload brings them back (keep in unit.js).
   The picture file also holds the results as text, which class-results.html reads. See "inside" below. */
(function () {
  "use strict";

  var INK = "#1b1b1f",
    SOFT = "#55555e",
    RULE = "#d5d5da";

  var CSS = [
    ":host{display:block;color-scheme:light}",
    "*{box-sizing:border-box;min-width:0}",
    ".card{background:#fff;color:" +
      INK +
      ";border-radius:10px;overflow:hidden;font:16px/1.5 var(--et-font,system-ui,sans-serif);max-width:680px;margin:0 auto;text-align:left}",
    ".top{background:var(--et-accent,#1d4e89);color:var(--on);padding:20px 24px;display:flex;gap:20px;align-items:center;justify-content:space-between}",
    "h2{margin:0;font-size:26px;line-height:1.15;overflow-wrap:anywhere}.top p{margin:4px 0 0}",
    ".score{flex:none;font-size:clamp(34px,10vw,44px);line-height:1;font-weight:700;white-space:nowrap}",
    ".two{flex-wrap:wrap;gap:12px 20px}.two>:first-child{flex:1 1 240px}.scores{display:flex;gap:24px}.scores .score{font-size:36px}.scores p{font-size:15px;font-weight:600}",
    ".body{padding:20px 24px 24px}",
    "label{display:block;font-weight:600;margin:0 0 4px}.hint{font-weight:400;color:" + SOFT + "}",
    "input{width:100%;min-height:46px;font:inherit;font-size:17px;padding:8px 12px;border:2px solid #85858f;border-radius:6px;background:#fff;color:inherit;margin-bottom:14px}",
    "button{font:inherit;font-weight:700;min-height:48px;padding:10px 20px;border-radius:6px;border:2px solid var(--et-accent,#1d4e89);cursor:pointer;background:#fff;color:" +
      INK +
      "}",
    "button.main{background:var(--et-accent,#1d4e89);color:var(--on);width:100%;font-size:18px}",
    "button:disabled{opacity:.6;cursor:default}",
    "input:focus-visible,button:focus-visible{outline:3px solid " + INK + ";outline-offset:2px}",
    ".err{color:#a3140c;font-weight:600;margin:0 0 12px}.err:empty{display:none}",
    ".done{margin-top:18px;padding-top:18px;border-top:1px solid " +
      RULE +
      "}.done ol{padding-left:22px;margin:8px 0 14px}",
    ".done img{display:block;width:100%;border:1px solid " + RULE + ";border-radius:4px}",
    "h3{font-size:18px;margin:26px 0 8px}ul{list-style:none;margin:0;padding:0}",
    "li.miss{padding:12px 0;border-top:1px solid " +
      RULE +
      "}li.miss p{margin:2px 0;overflow-wrap:anywhere}.q{font-weight:600}",
    ".again{margin-top:20px}.warn{margin:20px 0 -8px}[hidden]{display:none!important}",
  ].join("");

  function el(tag, attrs, text) {
    var n = document.createElement(tag);
    for (var k in attrs || {}) n.setAttribute(k, attrs[k]);
    if (text != null) n.textContent = text;
    return n;
  }
  function str(v) {
    return v == null ? "" : String(v).trim();
  }

  /* Same code on every file from one finished game, so a renamed copy shows. */
  function ticketNumber() {
    var set = "ABCDEFGHJKMNPQRSTUVWXYZ23456789",
      b = new Uint8Array(6),
      s = "";
    crypto.getRandomValues(b);
    for (var i = 0; i < 6; i++) s += (i === 3 ? "-" : "") + set[b[i] % set.length];
    return s;
  }

  /* Black or white, whichever reads better on the accent color. */
  function textOn(color) {
    var x = document.createElement("canvas").getContext("2d");
    x.fillStyle = color;
    x.fillRect(0, 0, 1, 1);
    var p = x.getImageData(0, 0, 1, 1).data,
      l = [0, 1, 2].map(function (i) {
        var c = p[i] / 255;
        return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
      });
    return 0.2126 * l[0] + 0.7152 * l[1] + 0.0722 * l[2] > 0.18 ? INK : "#ffffff";
  }

  function when(d) {
    return (
      d.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" }) +
      " at " +
      d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })
    );
  }
  function two(n) {
    return (n < 10 ? "0" : "") + n;
  }
  function fileName(r) {
    var clean = function (s) {
      return s
        .normalize("NFD")
        .replace(/\p{M}/gu, "")
        .replace(/[^\p{L}\p{N}]+/gu, "-")
        .replace(/^-|-$/g, "")
        .slice(0, 40);
    };
    var d = r.finishedAt;
    return (
      [
        clean(r.gameTitle) || "Entry-ticket",
        clean(r.name) || "Student",
        d.getFullYear() + "-" + two(d.getMonth() + 1) + "-" + two(d.getDate()),
      ].join("_") + ".png"
    );
  }

  /* The school day of a daily ticket, from &day= in the address. */
  function dailyDay() {
    var q = new URLSearchParams(location.search),
      d = q.get("day") || "";
    if (!q.get("set") || !/^\d{4}-\d\d-\d\d$/.test(d) || isNaN(Date.parse(d))) return "";
    return new Date(d).toLocaleDateString("en-US", {
      timeZone: "UTC",
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  }

  function read(o) {
    var qs = (o.questions || []).map(function (q) {
      return {
        prompt: str(q.prompt) + (q.source ? " (Source: " + str(q.source.credit).replace(/\.$/, "") + ")" : ""),
        yours: str(q.studentAnswer),
        right: str(q.correctAnswer),
        ok: q.correct === true,
        note: str(q.note),
        topic: str(q.topic),
        review: str(q.review),
        again: q.correct === true ? "" : str(q.secondAnswer),
        fixed: q.correct !== true && q.secondCorrect === true,
        asked: str(q.secondPrompt),
      };
    });
    var s = o.score || {
      earned: qs.filter(function (q) {
        return q.ok;
      }).length,
      possible: qs.length,
    };
    var left = Math.max(0, Math.floor(+o.unreached) || 0);
    s = { earned: s.earned, possible: s.possible + left };
    var missed = qs.filter(function (q) {
      return !q.ok;
    });
    var retried = missed.filter(function (q) {
        return q.again;
      }),
      fixed = retried.filter(function (q) {
        return q.fixed;
      }).length;
    var params = new URLSearchParams(location.search),
      end = o.finishedAt ? new Date(o.finishedAt) : new Date();
    var secs = o.startedAt ? Math.round((end - new Date(o.startedAt)) / 1000) : 0;
    return {
      gameTitle: str(o.gameTitle) || "Entry ticket",
      about: [str(o.subject), str(o.topic)].filter(Boolean).join(": "),
      attempt: o.attempt,
      day: dailyDay(),
      earned: s.earned,
      possible: s.possible,
      review:
        qs.some(function (q) {
          return q.review;
        }) &&
        !qs.every(function (q) {
          return q.review;
        })
          ? qs.filter(function (q) {
              return q.review && q.ok;
            }).length +
            " of " +
            qs.filter(function (q) {
              return q.review;
            }).length +
            " correct"
          : "",
      count: qs.length,
      left: left,
      missed: missed,
      after: retried.length ? s.earned + fixed : null,
      second: !missed.length ? "" : retried.length ? fixed + " of " + retried.length + " right" : "Not taken",
      written:
        o.written && str(o.written.answer) ? { prompt: str(o.written.prompt), answer: str(o.written.answer) } : null,
      finishedAt: end,
      ticket: o.ticket || ticketNumber(),
      name: "",
      word: "",
      inside: {
        v: 1,
        game: str(o.gameTitle) || "Entry ticket",
        subject: str(o.subject),
        topic: str(o.topic),
        unit: params.get("unit") || params.get("class") || "",
        day: dailyDay() ? params.get("day") : "",
        at: end.toISOString(),
        secs: Math.max(0, secs),
        attempt: o.attempt || 0,
        earned: s.earned,
        possible: s.possible,
        unreached: left,
        after: retried.length ? s.earned + fixed : null,
        questions: qs.map(function (q) {
          return {
            prompt: q.prompt,
            answer: q.yours,
            right: q.right,
            ok: q.ok,
            topic: q.topic || undefined,
            review: q.review || undefined,
            second: q.again || undefined,
            fixed: q.fixed || undefined,
          };
        }),
        written: o.written
          ? { prompt: str(o.written.prompt), answer: str(o.written.answer), auto: o.written.auto || undefined }
          : undefined,
      },
      took: secs > 0 ? (secs >= 60 ? Math.floor(secs / 60) + " min " : "") + (secs % 60) + " sec" : "",
    };
  }

  /* What a missed question says, the same on the screen and in the picture. */
  function answers(q, who) {
    var out = [(q.again ? "First answer: " : who) + (q.yours || "no answer")];
    if (q.again)
      out.push(
        "Second try" + (q.asked ? " (" + q.asked + ")" : "") + ": " + q.again + (q.fixed ? " (right)" : " (not right)"),
      );
    if (q.right && !(q.fixed && q.again === q.right)) out.push("Correct answer: " + q.right);
    return out;
  }
  function missedTitle(r) {
    return !r.count
      ? "No questions answered"
      : !r.missed.length
        ? r.left
          ? "Answered " + r.count + ", missed none"
          : "No questions missed"
        : (r.after == null ? "Questions missed: " : "Missed on the first try: ") +
          r.missed.length +
          (r.left ? " of the " + r.count + " answered" : "");
  }

  /* Draws the results as one tall picture. Run once to measure, once to paint. */
  function draw(r, look) {
    var W = 1200,
      M = 64,
      cv = document.createElement("canvas"),
      x = cv.getContext("2d");
    /* Every student's file looks the same to the teacher, with the dyslexia friendly font on or off. */
    var family = document.documentElement.classList.contains("easy-font") ? "system-ui, sans-serif" : look.font;
    function font(size, bold) {
      x.font = (bold ? "700 " : "400 ") + size + "px " + family;
    }
    function lines(text, width) {
      var out = [];
      text.split(/\n/).forEach(function (para) {
        var line = "";
        para.split(/\s+/).forEach(function (w) {
          var next = line ? line + " " + w : w;
          if (x.measureText(next).width <= width) {
            line = next;
            return;
          }
          if (line) out.push(line);
          while (x.measureText(w).width > width) {
            var n = w.length;
            while (n > 1 && x.measureText(w.slice(0, n)).width > width) n--;
            out.push(w.slice(0, n));
            w = w.slice(n);
          }
          line = w;
        });
        out.push(line);
      });
      return out;
    }
    function run(paint) {
      var y = 0;
      function text(s, size, bold, color, left, width) {
        font(size, bold);
        lines(s, width || W - M - left).forEach(function (l) {
          y += Math.round(size * 1.35);
          if (paint) {
            x.fillStyle = color;
            x.fillText(l, left, y - Math.round(size * 0.35));
          }
        });
      }
      function rule() {
        if (paint) {
          x.fillStyle = RULE;
          x.fillRect(M, y, W - 2 * M, 2);
        }
      }

      /* Header band: measure its height first so the color goes underneath. */
      var both = r.after != null,
        size = both ? 76 : 104,
        scores = [[r.earned + " / " + r.possible, "First try"]],
        sw = 0;
      if (both) scores.push([r.after + " / " + r.possible, "After second try"]);
      scores.forEach(function (s) {
        font(size, true);
        s.w = x.measureText(s[0]).width;
        if (both) {
          font(27, true);
          s.w = Math.max(s.w, x.measureText(s[1]).width);
        }
        s.x = sw;
        sw += s.w + 44;
      });
      sw -= 44;
      var tw = W - 2 * M - sw - 40;
      font(54, true);
      var h = lines(r.gameTitle, tw).length * 73;
      font(30);
      if (r.about) h += lines(r.about, tw).length * 41;
      h = Math.max(h, 120) + 88;
      if (paint) {
        x.fillStyle = look.accent;
        x.fillRect(0, 0, W, h);
        x.fillStyle = look.on;
        scores.forEach(function (s) {
          font(size, true);
          x.fillText(s[0], W - M - sw + s.x, h / 2 + (both ? 12 : 37));
          if (both) {
            font(27, true);
            x.fillText(s[1], W - M - sw + s.x, h / 2 + 54);
          }
        });
      }
      y = 44;
      text(r.gameTitle, 54, true, look.on, M, tw);
      if (r.about) text(r.about, 30, false, look.on, M, tw);
      y = h + 40;

      text(r.name, 52, true, INK, M);
      y += 8;
      [
        ["Daily ticket", r.day],
        ["Finished", when(r.finishedAt)],
        ["Class word", r.word],
        ["Time taken", r.took],
        ["Not reached", r.left ? r.left + " of " + r.possible + " questions, because time ran out" : ""],
        ["Review", r.review],
        ["Attempt", r.attempt ? String(r.attempt) : ""],
        ["Second try", r.second],
        ["Ticket number", r.ticket],
      ].forEach(function (f) {
        if (!f[1]) return;
        var top = y;
        text(f[0], 30, false, SOFT, M, 230);
        var a = y;
        y = top;
        text(f[1], 30, true, INK, M + 240);
        y = Math.max(a, y) + 4;
      });

      y += 32;
      rule();
      y += 24;
      text(missedTitle(r), 38, true, INK, M);
      r.missed.forEach(function (q) {
        y += 24;
        if (q.review) text("Review from " + q.review, 27, false, SOFT, M);
        text(q.prompt, 32, true, INK, M);
        answers(q, "Answered: ").forEach(function (a) {
          text(a, 30, false, INK, M);
        });
        if (q.note) text(q.note, 27, false, SOFT, M);
      });
      if (r.written) {
        y += 36;
        rule();
        y += 24;
        text(r.written.prompt || "Written response", 32, true, INK, M);
        y += 6;
        text(r.written.answer, 30, false, INK, M);
      }
      return y + 56;
    }
    var H = run(false);
    var k = Math.min(1, 12000 / H); /* phones refuse very large pictures */
    cv.width = Math.round(W * k);
    cv.height = Math.round(H * k);
    x.scale(k, k);
    x.fillStyle = "#ffffff";
    x.fillRect(0, 0, W, H);
    run(true);
    return new Promise(function (ok, no) {
      cv.toBlob(function (b) {
        b ? ok(b) : no(new Error("no picture"));
      }, "image/png");
    });
  }

  /* Adds the results to the PNG as text, in a chunk that picture viewers skip. shared/class-results.js reads it back.
     Change v in "inside" if its shape changes in a way that file can't read. */
  function withData(blob, r) {
    var text = JSON.stringify(Object.assign({ name: r.name, word: r.word, ticket: r.ticket }, r.inside));
    var body = new TextEncoder().encode("iTXtentry-ticket\0\0\0\0\0" + text),
      crc = -1;
    for (var i = 0; i < body.length; i++) {
      crc ^= body[i];
      for (var k = 0; k < 8; k++) crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
    }
    var num = function (n) {
      var b = new DataView(new ArrayBuffer(4));
      b.setUint32(0, n);
      return b;
    };
    var end = blob.size - 12; /* the last chunk, IEND, is 12 bytes */
    return new Blob([blob.slice(0, end), num(body.length - 4), body, num(~crc >>> 0), blob.slice(end)], {
      type: "image/png",
    });
  }

  /* The only step that saves a file. A page can replace EntryTicket.saveFile. */
  function saveFile(blob, name) {
    var url = URL.createObjectURL(blob),
      a = el("a", { href: url, download: name });
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 60000);
    return Promise.resolve();
  }

  function showResults(o) {
    if (EntryTicket.sound) EntryTicket.sound("finish", 0.2);
    var host = typeof o.container === "string" ? document.querySelector(o.container) : o.container;
    if (!host) throw new Error("EntryTicket.showResults: container not found");
    var keep = window.EntryTicket.keep;
    o = Object.assign({}, o, {
      attempt: o.attempt || (keep && keep.attempt) || 0,
      finishedAt: o.finishedAt || new Date(),
    });
    var r = read(o),
      box = el("div"),
      root = box.attachShadow({ mode: "open" });
    document.querySelectorAll("dialog.source-big[open]").forEach(function (d) {
      d.close();
    }); /* an enlarged picture left open */
    var store = function () {
      if (keep)
        keep.save({
          t0: o.startedAt ? new Date(o.startedAt) : r.finishedAt,
          results: Object.assign({}, o, { ticket: r.ticket, container: undefined, onPlayAgain: undefined }),
        });
    }; /* a reload brings these results back */
    store();
    host.textContent = "";
    host.appendChild(box);
    var css = getComputedStyle(box),
      look = {
        accent: css.getPropertyValue("--et-accent").trim() || "#1d4e89",
        font: css.getPropertyValue("--et-font").trim() || "system-ui, sans-serif",
      };
    look.on = textOn(look.accent);
    box.style.setProperty("--on", look.on);
    root.appendChild(el("style", null, CSS));

    var card = root.appendChild(el("section", { class: "card", "aria-label": "Your results" }));
    var top = card.appendChild(el("div", { class: "top" })),
      t = top.appendChild(el("div"));
    t.appendChild(el("h2", null, r.gameTitle));
    if (r.about) t.appendChild(el("p", null, r.about));
    var facts = [r.day && "Daily ticket for " + r.day, r.attempt > 1 && "Attempt " + r.attempt]
      .filter(Boolean)
      .join(". ");
    if (facts) t.appendChild(el("p", null, facts));
    var mark = function (n) {
      return el(
        "div",
        { class: "score", role: "img", "aria-label": n + " out of " + r.possible },
        n + " / " + r.possible,
      );
    };
    if (r.after == null) top.appendChild(mark(r.earned));
    else {
      top.classList.add("two");
      var pair = top.appendChild(el("div", { class: "scores" }));
      [
        [r.earned, "First try"],
        [r.after, "After second try"],
      ].forEach(function (s) {
        var d = pair.appendChild(el("div"));
        d.appendChild(mark(s[0]));
        d.appendChild(el("p", null, s[1]));
      });
    }

    var body = card.appendChild(el("div", { class: "body" }));
    var form = body.appendChild(el("form", { novalidate: "" }));
    form.appendChild(el("label", { for: "et-name" }, "Your first and last name"));
    var name = form.appendChild(
      el("input", {
        id: "et-name",
        autocomplete: "off",
        maxlength: "60",
        autocapitalize: "words",
        spellcheck: "false",
        "aria-describedby": "et-err",
      }),
    );
    var word = null;
    if (o.askClassWord !== false) {
      var wl = form.appendChild(el("label", { for: "et-word" }, "Class word "));
      wl.appendChild(el("span", { class: "hint" }, "(leave this blank if I didn’t give you one)"));
      word = form.appendChild(
        el("input", {
          id: "et-word",
          autocomplete: "off",
          maxlength: "30",
          autocapitalize: "none",
          spellcheck: "false",
        }),
      );
    }
    var err = form.appendChild(el("p", { class: "err", id: "et-err", role: "alert" }));
    var go = form.appendChild(el("button", { class: "main", type: "submit" }, "Download my results"));

    var done = body.appendChild(el("div", { class: "done", role: "status", hidden: "" }));
    var shown = null,
      again = null,
      warn;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      r.name = name.value.trim().replace(/\s+/g, " ");
      r.word = word ? word.value.trim() : "";
      if (r.name.length < 2) {
        err.textContent = "Put your name in first so I know these are yours.";
        name.focus();
        return;
      }
      err.textContent = "";
      go.disabled = true;
      var file = fileName(r),
        pic;
      Promise.all(
        ["400", "700"].map(function (w) {
          return document.fonts.load(w + " 30px " + look.font).catch(function () {});
        }),
      )
        .then(function () {
          return draw(r, look);
        })
        .then(function (b) {
          try {
            b = withData(b, r);
          } catch (e) {
            console.error(e);
          }
          pic = b;
          return EntryTicket.saveFile(b, file);
        })
        .catch(function () {
          if (!pic) throw new Error("draw");
          return "blocked";
        })
        .then(function (res) {
          if (shown) URL.revokeObjectURL(shown);
          shown = URL.createObjectURL(pic);
          o.saved = Date.now();
          store();
          if (again) {
            again.textContent = "Play again";
            warn.textContent = "";
          }
          done.textContent = "";
          done.hidden = false;
          done.appendChild(
            el(
              "strong",
              null,
              res === "blocked"
                ? "The file didn’t save, but you can still use the picture below."
                : "Now turn it in on Canvas",
            ),
          );
          var ol = done.appendChild(el("ol"));
          [
            res === "blocked"
              ? "Press and hold the picture (or right-click it), then save it."
              : "Look for " + file + " in your Downloads or Files.",
            "Go to this assignment in Canvas and start your submission.",
            "Choose File Upload, pick that file, and submit it.",
            "Once Canvas shows it’s turned in, delete the file from your device.",
          ].forEach(function (s) {
            ol.appendChild(el("li", null, s));
          });
          if (res !== "blocked")
            done.appendChild(
              el(
                "p",
                { class: "hint" },
                "Can’t find the file? Press and hold this picture (or right-click it) to save it.",
              ),
            );
          if (done.getBoundingClientRect().top > innerHeight - 220)
            setTimeout(function () {
              form.querySelector(".main").scrollIntoView({ block: "start", behavior: "smooth" });
            }, 60); /* the next steps are in view */
          done.appendChild(el("img", { src: shown, alt: "Picture of your results, the same as the downloaded file" }));
        })
        .catch(function () {
          err.textContent = "The download didn’t work. Take a screenshot of this page and turn that in instead.";
        })
        .then(function () {
          go.disabled = false;
        });
    });

    if (r.left)
      form.before(
        el(
          "p",
          null,
          "Time ran out before you got to " +
            r.left +
            " of the " +
            r.possible +
            " questions, so " +
            (r.left === 1 ? "that one" : "those") +
            " didn’t earn points.",
        ),
      );
    body.appendChild(el("h3", null, missedTitle(r)));
    var ul = body.appendChild(el("ul"));
    r.missed.forEach(function (q) {
      var li = ul.appendChild(el("li", { class: "miss" }));
      if (q.review) li.appendChild(el("p", { class: "hint" }, "Review from " + q.review));
      li.appendChild(el("p", { class: "q" }, q.prompt));
      answers(q, "You answered: ").forEach(function (a) {
        li.appendChild(el("p", null, a));
      });
      if (q.note) li.appendChild(el("p", { class: "hint" }, q.note));
    });
    if (r.written) {
      body.appendChild(el("h3", null, r.written.prompt || "Written response"));
      body.appendChild(
        el("p", { "data-read": "", style: "white-space:pre-wrap;overflow-wrap:anywhere;margin:0" }, r.written.answer),
      );
    }
    if (typeof o.onPlayAgain === "function") {
      var warned = 0;
      warn = body.appendChild(el("p", { class: "err warn", role: "status" }));
      again = body.appendChild(el("button", { class: "again", type: "button" }, "Play again"));
      again.addEventListener("click", function () {
        /* Playing again replaces these results, so ask once if they have not been downloaded. The wait ignores a double tap. */
        if (r.count && !o.saved && (!warned || Date.now() - warned < 600)) {
          warned = warned || Date.now();
          again.textContent = "Play again anyway";
          warn.textContent = "You haven’t downloaded these results yet. If you play again, you’ll lose them.";
          again.scrollIntoView({ block: "nearest" });
          return;
        }
        o.onPlayAgain();
      });
    }
    return { ticket: r.ticket };
  }

  var EntryTicket = (window.EntryTicket = window.EntryTicket || {});
  EntryTicket.showResults = showResults;
  EntryTicket.saveFile = saveFile;
})();

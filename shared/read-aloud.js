/* The read aloud button. shared/unit.js loads this on every game page, so a game needs no code for it.
   It uses the voice built into the device, and reads only what a student can see on the page:
   the question, then its answers. Once a question is answered, it reads the feedback instead.

   To change what it says, put data-read on an element:
     data-read=""             skip this element and everything in it
     data-read="some words"   say these words instead (for a map or a chart, say)
   Answer buttons are read when they are inside .opts, .slots, .panel or ul.board. Other buttons are not. */
(function () {
  "use strict";
  var synth = window.speechSynthesis;
  if (!synth || !window.SpeechSynthesisUtterance) return;

  var CHOICES = ".opts,.slots,.panel,ul.board";
  var SKIP =
    "[aria-hidden=true],[role=img]:not([data-read]),svg:not([data-read]),canvas,script,style,noscript,textarea,input,header,time," +
    ".read-aloud,.keys,.gap,.bar,.acts,.hint,.map:not(.full) .tag,button small,.stop em";
  var PROGRESS = /^(\w+|Second try:) \d+ of \d+/; /* "Question 2 of 8" */

  /* ---- What to read ---- */
  function seen(e) {
    if (e.checkVisibility) return e.checkVisibility({ visibilityProperty: true });
    return e.getClientRects().length > 0 && getComputedStyle(e).visibility !== "hidden";
  }
  function tidy(s) {
    return s
      .replace(/\s+/g, " ")
      .replace(/[^\s_]*(?:[\p{L}]_|_[\p{L}])\S*(?: \S*_\S*)*/gu, "part of the term")
      .replace(/_+/g, " blank ")
      .replace(/(\d)\s?–\s?(\d)/g, "$1 to $2")
      .replace(/(\d+)\/(\d+)\/(\d+)/g, "$1, $2, $3")
      .replace(/ \/ /g, " out of ")
      .replace(/(\d):(\d\d) (on the clock|left)/g, "$1 minutes and $2 seconds $3")
      .trim();
  }
  function words(e) {
    /* text of a button, leaving out what is skipped */
    if (e.hasAttribute("data-read")) return e.getAttribute("data-read");
    if (e.matches(SKIP)) return "";
    return [].map
      .call(e.childNodes, function (n) {
        return n.nodeType === 3 ? n.data.trim() : n.nodeType === 1 ? words(n) : "";
      })
      .filter(Boolean)
      .join(". ");
  }
  function collect(root) {
    var out = [];
    function add(el, text) {
      text = tidy(text);
      if (/[\p{L}\p{N}]/u.test(text) && !PROGRESS.test(text) && !(out.length && out[out.length - 1].text === text))
        out.push({ el: el, text: text });
    }
    function walk(e) {
      if (e.hasAttribute("data-read")) {
        if (seen(e)) add(e, e.getAttribute("data-read"));
        return;
      }
      if (e.matches(SKIP) || !seen(e)) return;
      if (e.tagName === "IMG") return add(e, e.alt);
      if (e.tagName === "BUTTON") {
        if (e.closest(CHOICES) && !e.disabled && e.getAttribute("aria-disabled") !== "true") add(e, words(e));
        return;
      }
      var name = e.getAttribute("aria-label");
      if (name && e.getAttribute("role") === "group") {
        if (e.querySelector("button:not([aria-disabled=true])")) add(e, name);
      } else if (name && /^(DIV|SPAN)$/.test(e.tagName)) return add(e, name);
      /* Words that run on in one line are read as one piece, whatever tags they are in. */
      var line = "";
      function flush() {
        add(e, line);
        line = "";
      }
      (function inside(node) {
        (node.shadowRoot || node).childNodes.forEach(function (n) {
          if (n.nodeType === 3) line += n.data;
          else if (n.nodeType === 1) {
            if (!n.matches("button,img,[data-read]") && !n.shadowRoot && getComputedStyle(n).display === "inline") {
              if (!n.matches(SKIP) && seen(n)) inside(n);
            } else {
              flush();
              walk(n);
            }
          }
        });
      })(e);
      flush();
    }
    walk(root);
    return out;
  }
  function openBox() {
    return document.querySelector("dialog[open],[role=dialog][aria-modal=true]");
  }
  /* The answer buttons, once every one of them is disabled. A game may or may not show which was right. */
  function answered(root) {
    return [].find.call(root.querySelectorAll(".opts,.slots"), function (g) {
      return g.querySelector("button") && !g.querySelector("button:not(:disabled)") && seen(g);
    });
  }
  function script() {
    var box = openBox(),
      roots = box ? [box] : [].filter.call(document.querySelectorAll("main"), seen);
    var all = [].concat.apply([], roots.map(collect)),
      group = roots.map(answered).find(Boolean);
    if (!group)
      return all.some(function (c) {
        return c.el.closest(CHOICES);
      })
        ? all.filter(function (c) {
            return c.el.tagName !== "H1";
          })
        : all;
    var right = group.querySelector("button.right"),
      after = all.filter(function (c) {
        return group.compareDocumentPosition(c.el) & 4 && !group.contains(c.el);
      });
    var text = right && tidy(words(right)).replace(/^\d\. /, ""),
      told = after.some(function (c) {
        return c.text.includes(text);
      });
    if (right && group.querySelector(".wrong") && !told)
      after.splice(1, 0, { el: right, text: "The right answer is: " + text });
    return after;
  }

  /* ---- Speaking ---- */
  var queue = [],
    now = null,
    turn = 0,
    scrolled = false,
    mark = null,
    voice = null,
    heard = false,
    watch;
  function chooseVoice() {
    /* A voice on the device works offline and sends nothing out. Online ones are the fallback. */
    var v = synth.getVoices().filter(function (v) {
      return /^en\b/i.test(v.lang);
    });
    var rank = function (v) {
      return (v.localService ? 4 : 0) + (/^en[-_]US/i.test(v.lang) ? 2 : 0) + (v.default ? 1 : 0);
    };
    voice =
      v.sort(function (a, b) {
        return rank(b) - rank(a);
      })[0] || null;
  }

  /* Chrome cuts off long speech, so nothing longer than a sentence or two goes in at once. */
  function split(c) {
    var parts =
      c.text.length < 200 ? [c.text] : c.text.match(/.{1,180}(?:[.!?;,”"](?=\s)|$)|.{1,180}(?=\s|$)/g) || [c.text];
    return parts
      .map(function (t) {
        return { el: c.el, text: t.trim() };
      })
      .filter(function (p) {
        return p.text;
      });
  }
  function usable(c) {
    return (
      c.el.isConnected &&
      seen(c.el) &&
      c.el.getAttribute("aria-disabled") !== "true" &&
      (!c.el.disabled || c.el.classList.contains("right"))
    );
  }
  function unmark() {
    if (mark) mark.cancel();
    mark = null;
  }
  function step() {
    unmark();
    clearTimeout(watch);
    do {
      now = queue.shift();
    } while (now && !usable(now));
    if (!now) return stop();
    var mine = ++turn,
      u = (now.say = new SpeechSynthesisUtterance(now.text)); /* kept on now, or Chrome may drop it */
    u.lang = voice ? voice.lang : "en-US";
    if (voice) u.voice = voice;
    u.rate = 0.95;
    u.onstart = function () {
      if (mine === turn) {
        heard = true;
        clearTimeout(watch);
      }
    };
    u.onend = function () {
      if (mine === turn) {
        heard = true;
        step();
      }
    };
    u.onerror = function (e) {
      if (mine === turn) {
        stop();
        if (!/cancel|interrupt/.test(e.error)) fail();
      }
    };
    if (now.el.animate)
      mark = now.el.animate(
        [
          { outline: "3px dashed currentColor", outlineOffset: "3px" },
          { outline: "3px dashed currentColor", outlineOffset: "3px" },
        ],
        1e8,
      );
    if (!scrolled) now.el.scrollIntoView({ block: "nearest" });
    if (!heard)
      watch = setTimeout(function () {
        stop();
        fail();
      }, 6000);
    synth.speak(u);
  }
  /* While it speaks, the game's clock stands still: see played() in unit.js. */
  var readings = (window.EntryTicket || {}).readings || [],
    open = null;
  function stop() {
    if (open) {
      open[1] = Date.now();
      open = null;
    }
    turn++;
    queue = [];
    now = null;
    unmark();
    clearTimeout(watch);
    if (synth.speaking || synth.pending) synth.cancel();
    label();
  }
  function fail() {
    text.textContent = "No voice on this device";
    button.classList.add("note");
    setTimeout(label, 4000);
  }

  /* ---- The button ---- */
  var css = document.createElement("style");
  css.textContent =
    ".read-aloud.read-aloud{flex:none;display:inline-flex;align-items:center;justify-content:center;gap:8px;width:auto;min-height:44px;margin:0;padding:6px 14px;" +
    "font:700 16px/1.2 var(--et-font,system-ui,sans-serif);border:2px solid currentColor;border-radius:999px;background:transparent;color:inherit;box-shadow:none;cursor:pointer}" +
    ".read-aloud svg{width:20px;height:20px;flex:none;fill:currentColor}dialog>.read-aloud.read-aloud{margin:0 8px 14px 0;vertical-align:middle}.read-aloud[hidden]{display:none!important}" +
    /* The bar stays in view, so the button and the clock are there when a question is further down the page. */
    "html{scroll-padding-top:72px}header.top{position:sticky;top:0;z-index:5;background:var(--bg);box-shadow:0 0 0 16px var(--bg);clip-path:inset(0 -16px);padding-block:8px}header.top>a{white-space:nowrap;flex:none}" +
    "@media(max-width:480px){header.top{gap:5px}.read-aloud.read-aloud{padding-inline:10px;gap:6px;font-size:15px}" +
    /* No room for words beside the clock on a phone. They stay for screen readers, and a message is still shown. */
    ":not(dialog)>.read-aloud.read-aloud:not(.note){width:40px;padding:0}:not(dialog)>.read-aloud:not(.note) span{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}}";
  document.head.append(css);
  var button = document.createElement("button"),
    text = document.createElement("span");
  button.type = "button";
  button.className = "read-aloud";
  var ICON = {
    play: "M3 9v6h4l5 5V4L7 9zm11.5-1.2v8.4a4.5 4.5 0 0 0 0-8.4zm0-4.6v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z",
    stop: "M5 5h14v14H5z",
  };
  button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path/></svg>';
  button.append(text);
  function label() {
    button.classList.remove("note");
    text.textContent = now ? "Stop" : "Read aloud";
    button.querySelector("path").setAttribute("d", now ? ICON.stop : ICON.play);
  }
  label();
  button.addEventListener("click", function () {
    if (now) return stop();
    queue = [].concat.apply([], script().map(split));
    scrolled = false;
    if (queue.length) {
      if (synth.paused) synth.resume();
      readings.push((open = [Date.now(), 0]));
      step();
      label();
    }
  });
  function place() {
    var box = openBox();
    if (box) {
      if (button.parentNode !== box) box.prepend(button);
    } else {
      var bar = [].find.call(document.querySelectorAll("[data-read-aloud],header"), seen);
      if (bar && button.parentNode !== bar)
        bar.insertBefore(button, bar.hasAttribute("data-read-aloud") ? null : bar.children[1] || null);
    }
    var nothing = !now && (!voice || !script().length);
    if (button.hidden !== nothing) button.hidden = nothing;
  }

  /* ---- Keeping up with the game ---- */
  var wasAnswered = false,
    due = 0;
  function changed() {
    due = 0;
    place();
    var box = openBox(),
      is = !!answered(box || document);
    if (now && is && !wasAnswered) stop(); /* answered: what is left to hear is the feedback */
    else if (now && !usable(now)) {
      /* the words being read have gone */
      turn++;
      synth.cancel();
      unmark();
      var mine = turn;
      setTimeout(function () {
        if (mine === turn) step();
      }, 60);
    }
    wasAnswered = is;
  }
  new MutationObserver(function (list) {
    if (
      !due &&
      list.some(function (m) {
        return !button.contains(m.target) && m.target.id !== "clock" && m.target.id !== "time";
      })
    )
      due = setTimeout(changed, 30);
  }).observe(document.body, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: ["hidden", "disabled", "aria-disabled", "class", "open"],
  });
  ["wheel", "touchmove"].forEach(function (t) {
    addEventListener(
      t,
      function () {
        scrolled = true;
      },
      { passive: true },
    );
  });
  addEventListener("pagehide", stop);
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) stop();
  });
  /* Browsers list their voices late. With no English voice, the button stays hidden. */
  function voices() {
    chooseVoice();
    changed();
  }
  voices();
  if (synth.addEventListener) synth.addEventListener("voiceschanged", voices);
  [500, 2000, 5000].forEach(function (ms) {
    setTimeout(function () {
      if (!voice) voices();
    }, ms);
  });
})();

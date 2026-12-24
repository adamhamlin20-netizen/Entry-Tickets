/* Game sounds. shared/unit.js loads this on every game page and it adds the button that turns them on, so a game only says when to play one:

     EntryTicket.sound?.('right');          a right answer
     EntryTicket.sound?.('wrong', .3);      a miss, .3 seconds from now

   Keep the ?. so the game still runs if this file is missing. The names are the files in shared/sounds.
   Sounds start off. The student's choice is kept on their device. Nothing plays while read aloud is speaking or before the first tap.
   A sound may only repeat what the page already says in words, because most students will have it off.
   The sounds come from SFX Kit by Wyzowl, CC0. To add one: tools/make-sounds.py, then list it here. */
(function () {
  "use strict";
  var NAMES =
    "right wrong finish tap drop thud clank spring whoosh plug buzz crane dial unlock alarm splash hop coin bill register bell jump ding fall power".split(
      " ",
    );
  var Audio = window.AudioContext || window.webkitAudioContext,
    ET = (window.EntryTicket = window.EntryTicket || {}),
    KEY = "entry ticket sound";
  if (!Audio || !window.fetch) return;
  var folder = new URL("sounds/", document.currentScript.src).href,
    on = false,
    touched = false,
    ctx = null,
    out,
    ready = {},
    playing = new Set();
  try {
    on = localStorage.getItem(KEY) === "on";
  } catch (e) {}

  /* ---- Playing ---- */
  function load() {
    if (ctx) return;
    ctx = new Audio();
    out = ctx.createGain();
    out.gain.value = 0.7;
    out.connect(ctx.destination);
    NAMES.forEach(function (n) {
      fetch(folder + n + ".mp3")
        .then(function (r) {
          if (!r.ok) throw r.status;
          return r.arrayBuffer();
        })
        .then(function (b) {
          return ctx.decodeAudioData(b);
        })
        .then(function (b) {
          ready[n] = b;
        })
        .catch(function () {}); // a sound that doesn't arrive stays silent
    });
  }
  /* Browsers allow sound only after a tap or a key, and phones stop it again when the page has been away */
  function wake() {
    touched = true;
    if (!on) return;
    try {
      load();
      if (ctx.state !== "running") ctx.resume().catch(function () {});
    } catch (e) {
      on = false;
      label();
    }
  }
  ["pointerup", "click", "keydown"].forEach(function (t) {
    addEventListener(t, wake, true);
  });
  function hush() {
    playing.forEach(function (s) {
      try {
        s.stop();
      } catch (e) {}
    });
    playing.clear();
  }
  function speaking() {
    var r = ET.readings && ET.readings[ET.readings.length - 1];
    return !!r && !r[1];
  }
  function start(name) {
    if (!on || !ctx || ctx.state !== "running" || !ready[name] || document.hidden || speaking()) return;
    var s = ctx.createBufferSource();
    s.buffer = ready[name];
    s.connect(out);
    playing.add(s);
    s.onended = function () {
      playing.delete(s);
    };
    s.start();
  }
  /* A short wait lets read aloud stop first, when an answer has just cut it off, or lets the first tap wake the sound */
  ET.sound = function (name, later) {
    if (on && touched)
      setTimeout(start, (speaking() ? 90 : ctx && ctx.state === "running" ? 0 : 60) + (later || 0) * 1000, name);
  };

  /* ---- The button ---- */
  var css = document.createElement("style");
  css.textContent =
    ".sound-switch.sound-switch{flex:none;display:inline-flex;align-items:center;justify-content:center;gap:8px;width:auto;min-height:44px;margin:0;padding:6px 14px;" +
    "font:700 16px/1.2 var(--et-font,system-ui,sans-serif);border:2px solid currentColor;border-radius:999px;background:transparent;color:inherit;box-shadow:none;cursor:pointer}" +
    ".sound-switch svg{width:20px;height:20px;flex:none;fill:currentColor}.sound-switch .off{fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round}.sound-switch[aria-pressed=true] .off{display:none}" +
    "dialog>.sound-switch.sound-switch{margin:0 0 14px 8px;vertical-align:middle}" +
    "@media(max-width:1000px){.sound-switch.sound-switch{padding:0;width:44px}.sound-switch span{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}}" +
    "@media(max-width:480px){.sound-switch.sound-switch{width:40px}.sound-switch.tight{display:none}}";
  document.head.append(css);
  var button = document.createElement("button");
  button.type = "button";
  button.className = "sound-switch";
  button.innerHTML =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3.5 20 2v13.6a3.6 3 0 1 1-2.4-2.8V6.6L11.4 7.5V18A3.6 3 0 1 1 9 15.2z"/><path class="off" d="M3 3l18 18"/></svg><span></span>';
  function label() {
    button.setAttribute("aria-pressed", on);
    button.setAttribute("aria-label", "Sounds");
    button.title = on ? "Turn sounds off" : "Turn sounds on";
    button.lastChild.textContent = on ? "Sounds on" : "Sounds off";
  }
  label();
  button.addEventListener("click", function () {
    on = !on;
    try {
      localStorage.setItem(KEY, on ? "on" : "off");
    } catch (e) {}
    label();
    if (!on) return hush();
    wake();
    var tries = 0;
    (function sample() {
      if (ready.right) start("right");
      else if (on && tries++ < 20) setTimeout(sample, 100);
    })(); // so they hear that it works
  });
  /* In the bar at the top, after the read aloud and font buttons. A game that asks its questions in a dialog gets it there. */
  function seen(e) {
    return e.getClientRects().length > 0;
  }
  function place() {
    var home =
      document.querySelector("dialog[open]:not(.source-big)") ||
      [].find.call(document.querySelectorAll("[data-read-aloud],header"), seen);
    if (!home) return;
    button.classList.toggle("tight", home.classList.contains("bar")); // Jump Start's bar is full on phones. The button is in its question box there.
    var others = home.querySelectorAll(":scope>.read-aloud,:scope>.font-switch"),
      last = others[others.length - 1];
    if (last) {
      if (last.nextSibling !== button) last.after(button);
    } else if (button.parentNode !== home)
      home.insertBefore(
        button,
        home.matches("dialog") ? home.firstChild : home.matches("header") ? home.children[1] || null : null,
      );
  }
  var due = 0;
  new MutationObserver(function () {
    if (!due)
      due = setTimeout(function () {
        due = 0;
        place();
      }, 30);
  }).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["hidden", "open"] });
  document.addEventListener("click", function (e) {
    if (e.target.closest && e.target.closest(".read-aloud")) hush();
  });
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) hush();
  });
  place();
})();

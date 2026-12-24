/* The dyslexia friendly font. shared/unit.js loads this on every page, so a page needs no code for it.
   The Aa button goes in the page's header, or in an element marked data-font-switch. The choice stays on the student's device.

   While it is on, each web font on the page is swapped for OpenDyslexic under the same name, so pictures drawn with
   letters (canvas, SVG) change too, and the page's CSS stays as it is. */
(function () {
  "use strict";
  var KEY = "entry ticket font",
    NAME = "OpenDyslexic",
    base = document.currentScript.src.replace(/[^/]*$/, ""),
    html = document.documentElement;
  /* OpenDyslexic is wider than the site's fonts, so it is set a little smaller. Narrow heading fonts need it smaller still. */
  var SIZE = { "Passion One": 80, Barlow: 88 },
    USUAL = 92;
  var style = null,
    removed = [];

  function remember(on) {
    try {
      on ? localStorage.setItem(KEY, "easy") : localStorage.removeItem(KEY);
    } catch (e) {
      /* storage is blocked: it lasts until the page closes */
    }
  }
  function remembered() {
    try {
      return localStorage.getItem(KEY) === "easy";
    } catch (e) {
      return false;
    }
  }

  function face(name) {
    return [400, 700]
      .map(function (w) {
        return (
          '@font-face{font-family:"' +
          name +
          '";src:url(' +
          base +
          "opendyslexic-" +
          w +
          '.woff) format("woff");font-weight:' +
          w +
          ";font-display:swap;size-adjust:" +
          (SIZE[name] || USUAL) +
          "%;ascent-override:100%;descent-override:30%}"
        );
      })
      .join("");
  }
  function turn(on) {
    if (on === !!style) return;
    if (on) {
      var names = [NAME];
      [].forEach.call(document.styleSheets, function (sheet) {
        var rules;
        try {
          rules = sheet.cssRules;
        } catch (e) {
          return;
        }
        for (var i = rules.length - 1; i >= 0; i--)
          if (rules[i].type === 5) {
            var name = rules[i].style.getPropertyValue("font-family").replace(/["']/g, "");
            if (names.indexOf(name) < 0) names.push(name);
            removed.push([sheet, rules[i].cssText]);
            sheet.deleteRule(i);
          }
      });
      style = document.createElement("style");
      style.textContent = names.map(face).join("") + ":root.easy-font{--et-font:" + NAME + ",system-ui,sans-serif}";
      document.head.append(style);
      names.forEach(function (n) {
        [400, 700].forEach(function (w) {
          document.fonts.load(w + ' 20px "' + n + '"').then(settle, function () {});
        });
      });
    } else {
      style.remove();
      style = null;
      removed.forEach(function (r) {
        r[0].insertRule(r[1], 0);
      });
      removed = [];
      document.fonts.ready.then(settle);
    }
    html.classList.toggle("easy-font", on);
    button.setAttribute("aria-pressed", on);
  }
  /* The letters changed size: let the games that measure the page do it again */
  var due = 0;
  function settle() {
    clearTimeout(due);
    due = setTimeout(function () {
      dispatchEvent(new Event("resize"));
    }, 50);
  }

  var css = document.createElement("style");
  css.textContent =
    ".font-switch.font-switch{flex:none;display:inline-flex;align-items:center;justify-content:center;gap:8px;width:auto;min-width:44px;min-height:44px;margin:0;padding:6px 14px;" +
    "font:700 16px/1.2 var(--et-font,system-ui,sans-serif);border:2px solid currentColor;border-radius:999px;background:transparent;color:inherit;box-shadow:none;cursor:pointer;white-space:nowrap}" +
    ".font-switch b{font-size:18px}.font-switch i{font-style:normal}.font-switch[aria-pressed=true] b{text-decoration:underline;text-decoration-thickness:3px;text-underline-offset:4px}" +
    "dialog>.font-switch.font-switch{margin:0 0 14px;vertical-align:middle}@media(max-width:760px){.font-switch.font-switch{padding-inline:8px}.font-switch i{display:none}}" +
    "@media(max-width:480px){:not(dialog)>.font-switch.font-switch{min-width:40px;width:40px;padding:0}}";
  document.head.append(css);
  var button = document.createElement("button");
  button.type = "button";
  button.className = "font-switch";
  button.title = "Dyslexia friendly font";
  button.setAttribute("aria-label", "Dyslexia friendly font");
  button.setAttribute("aria-pressed", "false");
  button.innerHTML = "<b>Aa</b><i>Dyslexia friendly font</i>";
  button.addEventListener("click", function () {
    var on = !style;
    turn(on);
    remember(on);
  });

  function seen(e) {
    return e.getClientRects().length > 0;
  }
  function place() {
    waiting = 0;
    var bar =
      document.querySelector("[data-font-switch]") ||
      document.querySelector("dialog[open]:not(.source-big)") ||
      [].find.call(document.querySelectorAll("[data-read-aloud],header"), seen);
    var voice = bar && bar.querySelector(":scope>.read-aloud");
    if (!bar || (button.parentNode === bar && (!voice || button.previousElementSibling === voice))) return;
    bar.insertBefore(
      button,
      voice
        ? voice.nextSibling
        : bar.matches("dialog")
          ? bar.firstChild
          : bar.matches("header")
            ? bar.children[1] || null
            : null,
    );
  }
  var waiting = 0;
  new MutationObserver(function () {
    waiting = waiting || setTimeout(place, 30);
  }).observe(document.body, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: ["hidden", "class", "open"],
  });
  if (remembered()) turn(true);
  place();
})();

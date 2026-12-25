/* Extra time with a code from the teacher. shared/unit.js loads this on every game page.
   A game puts <more-time></more-time> on its opening screen, and this file turns it into the button and the box for the code.
   How much longer a game gets is SITE.extraTime in content/courses.js. How a game uses it: games/README.md, "Extra time"

   There is a different code each week. extra-time.txt holds only a scrambled copy of each one, made by tools/extra-time.js,
   so reading the site's files doesn't show the code. That keeps honest students honest, and no more: everything here runs on
   the student's own device, so someone who knows how can still change the clock.
   Nothing about extra time goes in the results. It is remembered only in this browser tab. */
const ExtraTime = {
  /* Capitals, spaces and symbols don't matter, and neither do letters and a number in front: "ab1 Example" is "example" */
  tidy: code =>
    code
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "")
      .replace(/^[a-z]+\d(?=.)/, ""),
  /* The Monday of a date's week, as "2026-12-21" */
  monday(date) {
    const d = new Date(date);
    return new Date(+d - ((d.getUTCDay() + 6) % 7) * 864e5).toISOString().slice(0, 10);
  },
  /* Slow on purpose, so that trying long lists of words takes a while */
  async scramble(code, week) {
    const text = s => new TextEncoder().encode(s),
      key = await crypto.subtle.importKey("raw", text(this.tidy(code)), "PBKDF2", false, ["deriveBits"]),
      bits = await crypto.subtle.deriveBits(
        { name: "PBKDF2", hash: "SHA-256", salt: text("entry ticket " + week), iterations: 200000 },
        key,
        128,
      );
    return [...new Uint8Array(bits)].map(b => b.toString(16).padStart(2, "0")).join("");
  },
};
if (typeof module !== "undefined") module.exports = ExtraTime;
else {
  const list = new URL("extra-time.txt", document.currentScript.src).href;
  async function check(code) {
    const r = await fetch(list, { cache: "no-cache" });
    if (!r.ok) throw new Error("extra-time.txt: " + r.status);
    const week = ExtraTime.monday(EntryTicket.site.today()),
      line = (await r.text()).split(/\r?\n/).find(l => l.startsWith(week));
    if (!line) throw new Error("extra-time.txt has no code for the week of " + week);
    return line.slice(week.length).trim() === (await ExtraTime.scramble(code, week));
  }

  const css = document.createElement("style");
  css.textContent = `more-time{display:block;margin-block:10px 14px;scroll-margin-bottom:100px}
more-time button.ask{display:inline-flex;width:auto;min-height:44px;padding:6px 0;margin:0;border:0;border-radius:4px;background:none;box-shadow:none;color:inherit;font:600 16px/1.3 var(--et-font,system-ui,sans-serif);text-align:start;text-decoration:underline;text-underline-offset:3px;cursor:pointer}
more-time label{display:block;font-weight:700;margin-bottom:4px}
more-time .row{display:flex;flex-wrap:wrap;gap:8px}
more-time input{flex:1 1 160px;max-width:300px;min-height:48px;font:inherit;font-size:17px;padding:8px 12px;border:2px solid currentColor;border-radius:8px;background:transparent;color:inherit}
more-time .row button{width:auto;min-height:48px;margin:0;padding:8px 18px;border:2px solid currentColor;border-radius:8px;background:transparent;color:inherit;font:700 17px/1.2 var(--et-font,system-ui,sans-serif);cursor:pointer}
more-time p{margin:8px 0 0}more-time p:empty{display:none}more-time p:focus{outline:none}`;
  document.head.append(css);

  const el = (tag, props = {}, ...kids) => {
    const e = Object.assign(document.createElement(tag), props);
    e.append(...kids);
    return e;
  };
  customElements.define(
    "more-time",
    class extends HTMLElement {
      connectedCallback() {
        this.say = el("p");
        this.say.setAttribute("role", "status");
        if (EntryTicket.moreTime()) return this.on();
        this.replaceChildren(
          el("button", {
            type: "button",
            className: "ask",
            textContent: "Have a code for more time?",
            onclick: () => this.ask(),
          }),
        );
      }
      on() {
        this.say.textContent = "You’re all set. Your clock is longer.";
        this.replaceChildren(this.say);
        // Times on the opening screen, such as <b data-seconds="270">4:30</b>
        for (const e of document.querySelectorAll("[data-seconds]"))
          e.textContent = EntryTicket.clock(EntryTicket.limit(+e.dataset.seconds));
      }
      /* The Start button stays at the bottom of a short screen, so this scrolls clear of it */
      show(focused) {
        focused.focus({ preventScroll: true });
        this.scrollIntoView({ block: "nearest" });
      }
      ask() {
        const input = el("input", {
            id: "more-time-code",
            autocomplete: "off",
            autocapitalize: "none",
            spellcheck: false,
            maxLength: 40,
          }),
          go = el("button", { textContent: "Use code" }),
          form = el(
            "form",
            { noValidate: true },
            el("label", { htmlFor: input.id, textContent: "This week’s code" }),
            el("div", { className: "row" }, input, go),
            this.say,
          );
        form.onsubmit = async e => {
          e.preventDefault();
          if (go.disabled) return;
          if (!ExtraTime.tidy(input.value)) return input.focus();
          go.disabled = true;
          this.say.textContent = "Checking…";
          let ok;
          try {
            ok = await check(input.value);
          } catch (e) {
            console.error(e);
          }
          go.disabled = false;
          if (ok) {
            EntryTicket.moreTime(true);
            if (!this.isConnected) return; // the game has already started. Its clock is longer from here on
            this.on();
            this.say.tabIndex = -1;
            this.show(this.say);
            return;
          }
          this.say.textContent =
            ok === false
              ? "That’s not this week’s code. Check the spelling, or ask me for it."
              : "I couldn’t check the code. Check your internet and try again.";
          input.select();
          this.show(input);
        };
        this.replaceChildren(form);
        this.show(input);
      }
    },
  );
}

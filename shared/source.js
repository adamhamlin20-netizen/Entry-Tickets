// Shows the quote or picture that a question is built on. How to use it: content/README.md, "Sources"
{
  const folder = new URL("../content/sources/", document.currentScript.src).href;
  const make = (tag, props = {}, ...kids) => {
    const e = Object.assign(document.createElement(tag), props);
    e.append(...kids);
    return e;
  };
  document.head.append(
    make("style", {
      textContent: `
.source{margin:8px 0 18px;display:grid;gap:8px;justify-items:start}
.source blockquote{margin:0;padding:2px 0 2px 16px;border-left:5px solid var(--et-accent,#c8283a);font-size:18px;line-height:1.5;max-width:60ch;white-space:pre-line;text-wrap:pretty}
.source figcaption{font-size:14px;line-height:1.4;color:var(--soft,inherit);max-width:70ch}
.source .zoom{display:block;min-height:0;padding:0;border:1px solid var(--line,#1d1408);border-radius:8px;background:#fff;overflow:hidden;cursor:zoom-in;max-width:100%;min-width:140px;min-height:90px}
.source img{display:block;max-width:100%;width:auto;height:auto;max-height:min(46vh,380px)}
.source .hint{display:block;margin-bottom:6px;font-size:14px;color:var(--soft,inherit)}
@media(min-width:700px){.source.pic{grid-template-columns:auto minmax(150px,1fr);gap:16px;align-items:end}}
.source-big{border:0;padding:0;margin:0;width:100vw;height:100vh;height:100dvh;max-width:none;max-height:none;background:#111;overflow:auto;padding:68px 0 0;overscroll-behavior:contain}
.source-big img{display:block;margin:auto;width:max(100%,900px);max-width:none;height:auto}
.source-big.fits img{width:max(640px,min(100%,(100vh - 80px)*1.2));width:max(640px,min(100%,(100dvh - 80px)*1.2))}
@media(min-width:700px){.source-big img,.source-big.fits img{width:auto;max-width:100%;height:calc(100vh - 80px);height:calc(100dvh - 80px);object-fit:contain}}
.source-big button{position:fixed;top:12px;right:12px;background:#fff;color:#111;border-color:#111}
`,
    }),
  );
  function enlarge(s) {
    const box = make(
      "dialog",
      { className: "source-big" },
      make("img", { src: folder + s.image, alt: s.alt }),
      make("button", { type: "button", textContent: "Close", onclick: () => box.close() }),
    );
    if (/\.svg$/.test(s.image)) box.classList.add("fits");
    box.setAttribute("aria-label", "Larger picture");
    // Keep keys and Escape from reaching the game underneath
    box.addEventListener("keydown", e => e.stopPropagation());
    box.addEventListener("cancel", e => e.stopPropagation());
    box.addEventListener("close", e => {
      e.stopPropagation();
      box.remove();
    });
    document.body.append(box);
    box.showModal();
  }
  // scrollTo is optional: the element to bring to the top of the screen, once the picture's size is known
  function sourceCard(q, scrollTo) {
    const s = q && q.source;
    if (!s) return null;
    const credit = make("figcaption", { textContent: s.credit });
    if (s.text) return make("figure", { className: "source" }, make("blockquote", { textContent: s.text }), credit); // a situation, not anyone's words, so no quotation marks
    if (s.quote)
      return make("figure", { className: "source" }, make("blockquote", { textContent: "“" + s.quote + "”" }), credit);
    const pic = make("img", { src: folder + s.image, alt: s.alt });
    // On a slow connection the student may have scrolled or answered before the picture arrives. Then the page stays where they are
    let from = null;
    if (scrollTo)
      setTimeout(() => {
        from = scrollY;
      }, 60);
    if (scrollTo)
      pic.addEventListener(
        "load",
        () => {
          if (
            scrollTo.contains(pic) &&
            (from === null || Math.abs(scrollY - from) < 5) &&
            !scrollTo.querySelector("#next:not([hidden])")
          )
            scrollTo.scrollIntoView();
        },
        { once: true },
      );
    const hint = make("span", { className: "hint", textContent: "Tap the picture to make it bigger." });
    hint.dataset.read = "";
    credit.prepend(hint);
    return make(
      "figure",
      { className: "source pic" },
      make("button", { type: "button", className: "zoom", onclick: () => enlarge(s) }, pic),
      credit,
    );
  }
  window.EntryTicket = Object.assign(window.EntryTicket || {}, { sourceCard });
}

/* The map drawn in Map Builder and Road Trip. Maps come from ../shared/maps, which tools/build-maps.js makes. */
const GeoMap = {
  /* The sets of places in the link (&places=a,b), or null when the teacher picked none */
  async load(pack) {
    const name = pack.course === "us-history" ? "us" : "world";
    await new Promise((ok, no) => {
      const s = document.createElement("script");
      s.src = "../shared/maps/" + name + ".js";
      s.onload = ok;
      s.onerror = no;
      document.head.append(s);
    }).catch(() => {
      EntryTicket.site.screen(
        "The game didn’t load",
        "Check your internet and try again. If it still won’t open, let me know.",
        [{ name: "Try again", href: location.href }],
      );
      return new Promise(() => {});
    });
    const m = MAPS[name],
      ids = (new URLSearchParams(location.search).get("places") || "").split(",");
    return { m, chosen: m.sets.filter(s => ids.includes(s.id)) };
  },
  /* An earlier map that fits the period a US History class is on, if there is one */
  period(m, pack) {
    const ids = m.units?.[pack.unit] || [];
    const id = ids[Math.floor(pack.random() * ids.length)];
    return m.sets.filter(s => s.id === id);
  },
  mix(a, random) {
    a = [...a];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  },
  /* "the" in front of names that need it */
  the: n =>
    /^(United (States|Kingdom|Arab)|Netherlands|Gambia|Comoros|Philippines|Democratic Rep|Republic of|Central African|Dominican|Solomon|Louisiana P|Gadsden|Mexican|Texas A|Oregon C|Vermont R|Northwest T|Southwest T|Unorganized|.* Ocean$)/.test(
      n,
    )
      ? "the " + n
      : n.replace(/^The /, "the "),
  list: a => (a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " and " + a.at(-1)),
  /* The part of the page that holds these places, with a margin */
  frame(view, ids, margin = 0.07) {
    const b = ids.map(i => view.places[i]?.b).filter(Boolean);
    let x0 = Math.min(...b.map(q => q[0])),
      y0 = Math.min(...b.map(q => q[1])),
      x1 = Math.max(...b.map(q => q[2])),
      y1 = Math.max(...b.map(q => q[3]));
    const p = Math.max(x1 - x0, y1 - y0) * margin;
    return [x0 - p, y0 - p, x1 - x0 + 2 * p, y1 - y0 + 2 * p];
  },
  /* Draws a view. kind(id) gives each place its class. Call lay() after a change: it places names, pins and markers. */
  draw(box, view, frame, label) {
    const NS = "http://www.w3.org/2000/svg",
      mk = (t, a = {}, p) => {
        const e = document.createElementNS(NS, t);
        for (const k in a) e.setAttribute(k, a[k]);
        p?.append(e);
        return e;
      };
    const svg = mk("svg", { viewBox: frame.join(" "), class: "geo", role: "group", "aria-label": label });
    if (view.sphere) mk("path", { d: view.sphere, class: "sea" }, svg);
    const land = mk("g", {}, svg),
      over = mk("g", {}, svg),
      at = {};
    let boxes;
    for (const [id, p] of Object.entries(view.places))
      if (p.d) at[id] = mk("path", { d: p.d, "fill-rule": "evenodd", "data-id": id }, land);
    box.replaceChildren(svg);
    // Screen pixels for each map unit
    const scale = () => {
      const r = svg.getBoundingClientRect();
      return Math.min(r.width / frame[2], r.height / frame[3]) || 1;
    };
    return {
      svg,
      over,
      at,
      mk,
      scale,
      view,
      frame,
      // The land on a continent map is cut off a little way out. On a wide sheet the map slides over, so the cut stays out of sight.
      // Where the sheet is wider than all the land, the extra room goes on the west side, which is open sea
      fit() {
        const all = Object.values(view.places)
            .filter(p => p.d)
            .map(p => p.b),
          lo = i => Math.min(...all.map(b => b[i])),
          hi = i => Math.max(...all.map(b => b[i]));
        if (view.sphere || lo(0) > -100) return;
        const r = svg.getBoundingClientRect(),
          k = scale(),
          w = r.width / k,
          h = r.height / k,
          slide = (a, size, x0, x1) => (size > x1 - x0 ? x1 - size : Math.max(x0, Math.min(x1 - size, a)));
        if (!w || !h) return;
        svg.setAttribute(
          "viewBox",
          [
            slide(frame[0] + (frame[2] - w) / 2, w, lo(0) + 2, hi(0) - 2),
            slide(frame[1] + (frame[3] - h) / 2, h, lo(1) + 2, hi(1) - 2),
            w,
            h,
          ].join(" "),
        );
      },
      // Gives a function that turns a point on the map into a point on the screen. Ask again after the page scrolls or changes size
      toScreen() {
        const m = svg.getScreenCTM();
        return p => [p[0] * m.a + m.e, p[1] * m.d + m.f];
      },
      // Only shapes whose box holds the point are looked at closely, because that is slow
      onLand: p => {
        boxes ||= Object.values(at).map(e => [e, e.getBBox()]);
        const q = svg.createSVGPoint();
        q.x = p[0];
        q.y = p[1];
        return boxes.some(
          ([e, b]) => q.x >= b.x && q.x <= b.x + b.width && q.y >= b.y && q.y <= b.y + b.height && e.isPointInFill(q),
        );
      },
      /* A name on the map. force: show it even where it is wider than the place */
      name(id, text, cls, force, where) {
        const k = scale(),
          p = view.places[id],
          c = where || p.c,
          size = (force ? 13 : 12) / k,
          w = (p.b[2] - p.b[0]) * k,
          h = (p.b[3] - p.b[1]) * k;
        const t = mk(
            "text",
            { x: c[0], y: c[1], "font-size": size, class: "name " + cls, "stroke-width": 3.5 / k },
            over,
          ),
          words = text.split(" ");
        const put = lines => {
          t.replaceChildren();
          lines.forEach((l, i) => {
            const s = mk("tspan", { x: c[0], dy: i ? size * 1.02 : size * (0.35 - (lines.length - 1) * 0.51) }, t);
            s.textContent = l;
          });
        };
        const wide = () => Math.max(...[...t.children].map(s => s.getComputedTextLength())) * k;
        put([text]);
        let fits = wide() < w * 0.95 && h > 14;
        if (!fits && words.length > 1) {
          let cut = 1;
          for (let i = 1; i < words.length; i++)
            if (
              Math.abs(words.slice(0, i).join(" ").length - words.slice(i).join(" ").length) <
              Math.abs(words.slice(0, cut).join(" ").length - words.slice(cut).join(" ").length)
            )
              cut = i;
          put([words.slice(0, cut).join(" "), words.slice(cut).join(" ")]);
          fits = wide() < w * 0.95 && h > 30;
        }
        if (!fits && !force) t.remove();
        if (force) {
          const r = svg.getBoundingClientRect(),
            q = t.getBoundingClientRect(),
            dx = q.left < r.left + 3 ? r.left + 3 - q.left : q.right > r.right - 3 ? r.right - 3 - q.right : 0,
            dy = q.top < r.top + 3 ? r.top + 3 - q.top : q.bottom > r.bottom - 3 ? r.bottom - 3 - q.bottom : 0;
          if (dx || dy) t.setAttribute("transform", `translate(${dx / k} ${dy / k})`);
        }
        return t;
      },
    };
  },
};

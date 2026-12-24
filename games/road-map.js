/* The map that paints itself in Road Trip. Colors, plants and landmarks come from ../shared/maps/scenery.js.
   Sizes are written for a map that shows 192 units; "u" scales them to the place on screen. */
const RoadMap = {
  pics: {},
  line: [],
  busy: false,
  // Pictures become bitmaps once, so drawing them many times a second stays fast. Until one is ready it is left out.
  // They are made one at a time with a short break between, because a slow computer freezes when it makes them all at once.
  pic(key, ready) {
    const p = this.pics[key];
    if (p) return p.c ? p : (p.wait.add(ready), null);
    const src = window.Scenery?.PICS[key];
    if (!src) return null;
    this.pics[key] = { wait: new Set([ready]) };
    this.line.push(key);
    this.make();
    return null;
  },
  make() {
    if (this.busy || !this.line.length) return;
    this.busy = true;
    const key = this.line.shift(),
      mine = this.pics[key],
      [w, h, svg] = window.Scenery.PICS[key],
      k = w > 300 ? 1.6 : 3,
      img = new Image(),
      after = () =>
        setTimeout(() => {
          this.busy = false;
          this.make();
        }, 16);
    img.onload = () => {
      after();
      const c = document.createElement("canvas");
      c.width = w * k;
      c.height = h * k;
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      Object.assign(mine, { c, w, h });
      mine.wait.forEach(f => f());
    };
    img.onerror = after;
    img.src =
      "data:image/svg+xml," +
      encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" width="${w * k}" height="${h * k}" viewBox="0 0 ${w} ${h}">${svg}</svg>`,
      );
  },
  /* What a place looks like: ground color, two plants or rocks, landmark */
  look(m, view, id, year) {
    const { STATES = {}, OLD = {}, COUNTRIES = {} } = window.Scenery || {},
      name = view.places[id].n;
    let row;
    if (year) {
      row = OLD[name];
      if (!row) {
        const now = m.views.states.places,
          k = Object.keys(STATES).find(k => now[k].n === name.replace(/ (Territory|Republic)$/, ""));
        row = STATES[k] && [STATES[k][0], STATES[k][1], STATES[k][3] || STATES[k][2]];
      }
    } else row = STATES[id] && m.views.states === view ? STATES[id] : COUNTRIES[id];
    row ||= ["#a5c070", "leafy tuft", "greenhills"];
    return { ground: row[0], props: row[1].split(" "), land: "land:" + row[2] };
  },
  /* m: map data. set: the set being played. whole: places a trip may use. from, to: the trip. around: places to show before the first question */
  start(sheet, { m, set, whole, from, to, around }) {
    const view = m.views[set.view],
      P = view.places,
      cv = document.createElement("canvas"),
      g = cv.getContext("2d"),
      test = document.createElement("canvas").getContext("2d");
    cv.className = "paint";
    cv.setAttribute("role", "img");
    sheet.replaceChildren(cv);
    const calm = () => matchMedia("(prefers-reduced-motion:reduce)").matches,
      clamp = (t, a = 0, b = 1) => Math.max(a, Math.min(b, t)),
      mix = (a, b, t) => a + (b - a) * t,
      ease = t => (t < 0.5 ? 2 * t * t : 1 - 2 * (1 - t) * (1 - t)),
      part = (t, a, b) => clamp((t - a) / (b - a));
    const shapes = {},
      shape = i => (shapes[i] ||= new Path2D(P[i].d)),
      inside = (i, x, y) => test.isPointInPath(shape(i), x, y, "evenodd");
    const info = {};
    // Size of a place around its label, so far away islands don't count, and where its road, name and landmark go
    function about(i) {
      if (info[i]) return info[i];
      const { c, b } = P[i],
        step = Math.max(b[2] - b[0], b[3] - b[1]) / 80 || 1;
      const reach = (dx, dy) => {
        let n = 0;
        while (n < 80 && inside(i, c[0] + dx * step * (n + 1), c[1] + dy * step * (n + 1))) n++;
        return n * step + step / 2;
      };
      const l = reach(-1, 0),
        r = reach(1, 0),
        t = reach(0, -1),
        d = reach(0, 1),
        w = l + r,
        h = t + d,
        V = clamp(1.7 * Math.sqrt(w * h), view.size[0] * 0.075, view.size[0] * 0.75),
        u = V / 192,
        look = RoadMap.look(m, view, i, set.year),
        size = window.Scenery?.PICS[look.land] || [120, 100];
      const stop = inside(i, c[0], c[1] + 13 * u) ? [c[0], c[1] + 13 * u] : c,
        tall = clamp(Math.min((0.8 * w * size[1]) / size[0], 0.44 * h), 0.13 * V, 0.19 * V);
      return (info[i] = {
        c,
        V,
        u,
        w,
        look,
        stop,
        tall,
        wide: (tall * size[0]) / size[1],
        far: Math.hypot(b[2] - b[0], b[3] - b[1]),
      });
    }
    const spots = {};
    function plants(i) {
      // clear of the landmark, the name and the road
      if (spots[i]) return spots[i];
      const a = about(i),
        { c, u, V } = a,
        b = P[i].b,
        out = [],
        seed = [...i].reduce((s, q) => (s * 31 + q.charCodeAt(0)) | 0, 7),
        r = window.Scenery ? Scenery.rnd(seed) : Math.random,
        x0 = Math.max(b[0], c[0] - 1.6 * V),
        x1 = Math.min(b[2], c[0] + 1.6 * V),
        y0 = Math.max(b[1], c[1] - 1.6 * V),
        y1 = Math.min(b[3], c[1] + 1.6 * V),
        half = Math.max(34 * u, a.wide / 2 + 6 * u);
      for (let y = y0 + 10 * u; y < y1; y += 11 * u)
        for (let x = x0 + 5 * u; x < x1; x += 13 * u) {
          const X = x + r() * 7 * u,
            Y = y + r() * 5 * u;
          if (
            [
              [-6, 0],
              [6, 0],
              [-5, -11],
              [5, -11],
              [0, 2],
            ].every(d => inside(i, X + d[0] * u, Y + d[1] * u)) &&
            !(Math.abs(X - c[0]) < half && Y > c[1] - a.tall && Y < c[1] + 42 * u)
          )
            out.push([X, Y, a.look.props[r() < 0.6 ? 0 : 1], (9.5 + r() * 3.5) * u]);
        }
      return (spots[i] = out);
    }
    // A road between two neighbors: a gentle bend if one stays inside them, otherwise the shortest way through the two
    const on = (q, t) => {
      const n = clamp(t) * 40,
        k = Math.min(39, Math.floor(n));
      return [0, 1].map(d => mix(q.line[k][d], q.line[k + 1][d], n - k));
    };
    function road(i, j) {
      const a = about(i).stop,
        b = about(j).stop,
        dx = b[0] - a[0],
        dy = b[1] - a[1],
        near = Object.keys(P).filter(
          k =>
            k !== i &&
            k !== j &&
            P[k].d &&
            P[k].b[0] < Math.max(P[i].b[2], P[j].b[2]) &&
            P[k].b[2] > Math.min(P[i].b[0], P[j].b[0]) &&
            P[k].b[1] < Math.max(P[i].b[3], P[j].b[3]) &&
            P[k].b[3] > Math.min(P[i].b[1], P[j].b[1]),
        );
      // 0 inside the two, 1 on water, 20 in some other place, which would give a wrong idea of the borders
      const bad = p => (inside(i, ...p) || inside(j, ...p) ? 0 : near.some(k => inside(k, ...p)) ? 20 : 1),
        sum = l => l.reduce((n, p) => n + bad(p), 0);
      let best;
      for (const k of [0.12, -0.12, 0.3, -0.3, 0.55, -0.55]) {
        const m = [(a[0] + b[0]) / 2 - dy * k, (a[1] + b[1]) / 2 + dx * k],
          line = Array.from({ length: 41 }, (_, n) => {
            const t = n / 40;
            return [0, 1].map(d => (1 - t) ** 2 * a[d] + 2 * t * (1 - t) * m[d] + t * t * b[d]);
          }),
          out = sum(line);
        if (!best || out < best.out - 1) best = { i, j, a, b, line, out };
        if (!best.out) break;
      }
      if (best.out > 3) {
        const line = through(a, b, bad, sum);
        if (line && sum(line) < best.out) best.line = line;
      }
      let t = 1;
      while (t > 0.05 && inside(j, ...on(best, t - 0.02))) t -= 0.02;
      best.t = clamp(t, 0.1, 0.85);
      return best;
    }
    // Shortest way over a grid that covers both places, then smoothed
    function through(a, b, bad, sum) {
      const N = 64,
        r = Math.max(Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1])) * 1.1 + 0.02 * view.size[0],
        x0 = (a[0] + b[0]) / 2 - r,
        y0 = (a[1] + b[1]) / 2 - r,
        c = (2 * r) / N,
        cell = p => Math.floor((p[1] - y0) / c) * N + Math.floor((p[0] - x0) / c),
        spot = k => [x0 + ((k % N) + 0.5) * c, y0 + (Math.floor(k / N) + 0.5) * c],
        go = cell(a),
        end = cell(b),
        cost = { [go]: 0 },
        prev = {},
        open = [go],
        ok = {},
        toll = k => (ok[k] ??= 1 + bad(spot(k)) * 6);
      while (open.length) {
        let n = 0;
        for (let q = 1; q < open.length; q++) if (cost[open[q]] < cost[open[n]]) n = q;
        const k = open.splice(n, 1)[0];
        if (k === end) break;
        for (let y = -1; y < 2; y++)
          for (let x = -1; x < 2; x++) {
            const X = (k % N) + x,
              Y = Math.floor(k / N) + y,
              e = Y * N + X;
            if ((!x && !y) || X < 0 || Y < 0 || X >= N || Y >= N) continue;
            const w = cost[k] + Math.hypot(x, y) * (e === end ? 1 : toll(e));
            if (!(cost[e] <= w)) {
              if (!(e in cost)) open.push(e);
              cost[e] = w;
              prev[e] = k;
            }
          }
      }
      if (!(end in prev)) return null;
      let line = [b];
      for (let k = prev[end]; k !== go && k !== undefined; k = prev[k]) line.unshift(spot(k));
      line.unshift(a);
      const even = line => {
        const len = [0];
        line.forEach((p, q) => q && len.push(len[q - 1] + Math.hypot(p[0] - line[q - 1][0], p[1] - line[q - 1][1])));
        return Array.from({ length: 41 }, (_, n) => {
          const w = (len.at(-1) * n) / 40;
          let q = 1;
          while (q < len.length - 1 && len[q] < w) q++;
          const t = (w - len[q - 1]) / (len[q] - len[q - 1] || 1);
          return [0, 1].map(d => mix(line[q - 1][d], line[q][d], t));
        });
      };
      let best = even(line),
        low = sum(best);
      for (let n = 0; n < 14; n++) {
        line = line.map((p, q) =>
          q && q < line.length - 1 ? [0, 1].map(d => (line[q - 1][d] + 2 * p[d] + line[q + 1][d]) / 4) : p,
        );
        const e = even(line),
          w = sum(e);
        if (w <= low + 2) {
          best = e;
          low = Math.min(low, w);
        }
      }
      return best;
    }
    const legs = [],
      been = [from];
    let at = from,
      p = 1,
      bump = 0,
      job = 0,
      list = [],
      over = 0; // over: how far the view is zoomed out to show the whole trip
    const wide = (() => {
      const b = around.map(i => P[i].b).filter((q, n) => q[2] - q[0] < view.size[0] * 0.6 || around[n] === from),
        x0 = Math.min(...b.map(q => q[0])),
        x1 = Math.max(...b.map(q => q[2])),
        y0 = Math.min(...b.map(q => q[1])),
        y1 = Math.max(...b.map(q => q[3]));
      return { x: (x0 + x1) / 2, y: (y0 + y1) / 2, w: (x1 - x0) * 1.12, h: (y1 - y0) * 1.12 };
    })();
    const put = (key, x, y, h) => {
      const q = RoadMap.pic(key, soon);
      if (q) {
        const w = (h * q.w) / q.h;
        g.drawImage(q.c, x - w / 2, y - h, w, h);
      }
    };
    let waiting = 0;
    const soon = () => {
      waiting ||= requestAnimationFrame(() => {
        waiting = 0;
        paint();
      });
    };

    // The land before it is painted, with its shadow in the water
    function ground(g, list, u, px) {
      g.save();
      g.translate(0, 3 * u);
      g.fillStyle = "#6fa9b5";
      for (const i of list) g.fill(shape(i), "evenodd");
      g.restore();
      g.lineWidth = 1.3 * px;
      g.strokeStyle = "#a1946f";
      for (const i of list) {
        g.fillStyle = whole.includes(i) ? "#f1e6ca" : "#d9d3c4";
        g.fill(shape(i), "evenodd");
        g.stroke(shape(i));
      }
    }
    // All those outlines are slow to draw on a school computer. So while the car moves, one picture of the land, larger than the screen,
    // is slid along and scaled. A new one is made when the view leaves it or has zoomed too far. A map at rest is always drawn in full.
    let still = null;
    function moving(W, H, d, K, cam, u) {
      const w = W / K,
        h = H / K,
        x = cam[0] - w / 2,
        y = cam[1] - h / 2,
        s = still,
        good = s && K < s.K * 1.5 && K > s.K * 0.6 && x >= s.x && y >= s.y && x + w <= s.x + s.w && y + h <= s.y + s.h;
      if (!good) {
        const c = s?.c || document.createElement("canvas"),
          q = c.getContext("2d"),
          m = 1.6,
          X = cam[0] - (w * m) / 2,
          Y = cam[1] - (h * m) / 2;
        c.width = Math.round(W * m * d);
        c.height = Math.round(H * m * d); // this also wipes it clean
        q.setTransform(K * d, 0, 0, K * d, -X * K * d, -Y * K * d);
        q.lineJoin = q.lineCap = "round";
        ground(
          q,
          Object.keys(P).filter(
            i => P[i].d && P[i].b[0] < X + w * m && P[i].b[2] > X && P[i].b[1] < Y + h * m && P[i].b[3] > Y - 4 * u,
          ),
          u,
          1 / K,
        );
        still = { c, K, x: X, y: Y, w: w * m, h: h * m };
      }
      g.drawImage(still.c, still.x, still.y, still.w, still.h);
    }
    function draw() {
      const W = cv.clientWidth,
        H = cv.clientHeight;
      if (!W || !H) return;
      const d = Math.min(2, devicePixelRatio || 1);
      if (cv.width !== Math.round(W * d) || cv.height !== Math.round(H * d)) {
        cv.width = Math.round(W * d);
        cv.height = Math.round(H * d);
      }
      const leg = p < 1 ? legs.at(-1) : null,
        q = ease(p),
        A = about(leg ? leg.i : at),
        B = about(at),
        car = leg ? on(leg, q) : B.stop;
      let V = Math.exp(mix(Math.log(A.V), Math.log(B.V), q)),
        K = Math.sqrt(W * H) / V,
        cam = [mix(A.stop[0], B.stop[0], q), mix(A.stop[1] - 16 * A.u, B.stop[1] - 16 * B.u, q)];
      if (over) {
        const o = ease(over),
          k = Math.min(W / wide.w, H / wide.h);
        K = Math.exp(mix(Math.log(K), Math.log(Math.min(K, k)), o));
        cam = [mix(cam[0], wide.x, o), mix(cam[1], wide.y, o)];
      }
      const u = Math.sqrt(W * H) / K / 192,
        px = 1 / K,
        X = x => (x - cam[0]) * K + W / 2,
        Y = y => (y - cam[1]) * K + H / 2;
      const x0 = cam[0] - W / 2 / K,
        x1 = cam[0] + W / 2 / K,
        y0 = cam[1] - H / 2 / K,
        y1 = cam[1] + H / 2 / K,
        seen = Object.keys(P).filter(
          i => P[i].d && P[i].b[0] < x1 && P[i].b[2] > x0 && P[i].b[1] < y1 && P[i].b[3] > y0 - 4 * u,
        );
      g.setTransform(d, 0, 0, d, 0, 0);
      g.fillStyle = "#a9d6de";
      g.fillRect(0, 0, W, H);
      g.translate(W / 2, H / 2);
      g.scale(K, K);
      g.translate(-cam[0], -cam[1]);
      g.lineJoin = g.lineCap = "round";
      if (leg || over) moving(W, H, d, K, cam, u);
      else ground(g, seen, u, px);
      // Paint spreads from where the car crosses the border
      const edge = leg ? on(leg, leg.t) : null,
        far = B.far * 1.05,
        spread = i => (leg && i === at ? ease(part(q, leg.t, 1)) * far : Infinity);
      for (const i of been) {
        const R = spread(i);
        if (R <= 0 || !seen.includes(i)) continue;
        g.fillStyle = about(i).look.ground;
        if (R < far) {
          g.save();
          g.clip(shape(i), "evenodd");
          g.beginPath();
          g.arc(edge[0], edge[1], R, 0, 7);
          g.fill();
          g.restore();
        } else {
          g.fill(shape(i), "evenodd");
          g.lineWidth = 2.4 * px;
          g.strokeStyle = "#4a4230";
          g.stroke(shape(i));
        }
      }
      g.strokeStyle = "#1f7fc4";
      g.lineWidth = Math.max(3 * px, 2 * u);
      g.stroke(shape(to));
      // The road so far
      const route = () => {
        g.beginPath();
        for (const l of legs) {
          g.moveTo(...l.a);
          if (l === leg) {
            for (let t = 0.025; t < q; t += 0.025) g.lineTo(...on(l, t));
            g.lineTo(...car);
          } else for (const e of l.line) g.lineTo(...e);
        }
        g.stroke();
      };
      g.strokeStyle = "#fff";
      g.lineWidth = 5.4 * u;
      route();
      g.strokeStyle = "#46464d";
      g.lineWidth = 4 * u;
      route();
      g.strokeStyle = "#ffd84d";
      g.lineWidth = 0.7 * u;
      g.setLineDash([3 * u, 3 * u]);
      route();
      g.setLineDash([]);
      // Plants and landmarks pop up as the paint reaches them
      const things = [],
        pop = (i, x, y) => {
          const R = spread(i);
          if (R === Infinity) return 1;
          const t = clamp((R - Math.hypot(x - edge[0], y - edge[1])) / (26 * about(i).u));
          return t < 1 ? t * (1 + 0.5 * Math.sin(t * Math.PI)) : 1;
        };
      const clear = (x, y, h) =>
        !legs.some(l => l.line.some(e => Math.abs(e[0] - x) < h * 0.45 && e[1] > y - h - 2 * u && e[1] < y + 3 * u));
      for (const i of been)
        if (seen.includes(i)) {
          const a = about(i);
          for (const [x, y, key, h] of plants(i))
            if (x > x0 - h && x < x1 + h && y > y0 - h && y < y1 + 2 * h && clear(x, y, h)) {
              const t = pop(i, x, y);
              if (t > 0) things.push([y, () => put(key, x, y, h * t)]);
            }
          const t = pop(i, ...a.c);
          if (t > 0) things.push([a.c[1] + 3 * a.u, () => put(a.look.land, a.c[0], a.c[1] + 3 * a.u, a.tall * t)]);
        }
      things.sort((a, b) => a[0] - b[0]).forEach(t => t[1]());
      const size = clamp(11 * u, 13 * px, 21 * px),
        name = (i, a = 1) => {
          const e = about(i);
          g.globalAlpha = a;
          g.font = `700 ${size}px "Passion One",Impact,sans-serif`;
          g.textAlign = "center";
          g.lineWidth = size * 0.26;
          g.strokeStyle = "#fff";
          g.fillStyle = "#1d1408";
          const w = g.measureText(P[i].n).width / 2 + 4 * px,
            x = x1 - x0 > 2 * w ? clamp(e.c[0], x0 + w, x1 - w) : e.c[0],
            y = e.stop[1] + 7 * e.u + size * 0.8;
          g.strokeText(P[i].n, x, y);
          g.fillText(P[i].n, x, y);
          g.globalAlpha = 1;
          return w * 2;
        };
      g.font = `700 ${size}px "Passion One",Impact,sans-serif`;
      const T = about(to),
        fx = X(T.c[0]),
        fy = Y(T.stop[1]),
        shown = fx > 26 && fx < W - 20 && fy > 44 && fy < H - 22;
      for (const i of been) {
        const prev = leg && i === leg.i;
        if (i === at) name(i, leg ? part(q, 0.7, 1) : 1);
        else if ((prev || g.measureText(P[i].n).width < about(i).w * 0.95) && X(P[i].c[0]) > 0 && X(P[i].c[0]) < W)
          name(i);
      }
      if (shown && !been.includes(to)) name(to);
      if (shown)
        put(
          "flag",
          T.c[0] + (been.includes(to) ? Math.min(T.w * 0.4, T.wide / 2 + 6 * T.u) : 3 * u),
          T.stop[1] + 2 * u,
          26 * u,
        );
      const push = bump > 0 ? Math.sin((1 - bump) * Math.PI) * 9 * u : 0,
        left = leg && leg.b[0] < leg.a[0];
      if (bump > 0) {
        g.globalAlpha = Math.min(1, (1 - bump) * 6, bump * 5);
        put("barrier", car[0] + 26 * u, car[1] + 3 * u, 14 * u);
        g.globalAlpha = 1;
      }
      g.save();
      g.translate(car[0] + push, car[1] + 2.5 * u);
      g.scale(0.15 * u * (left ? -1 : 1), 0.15 * u);
      const body = RoadMap.pic("side", soon),
        tire = RoadMap.pic("wheel", soon);
      if (body) g.drawImage(body.c, -90, -88 + (leg ? Math.sin(p * 70) * 1.6 : 0), 180, 92);
      if (tire)
        for (const x of [-48, 48]) {
          g.save();
          g.translate(x, -15);
          g.rotate(q * 40);
          g.drawImage(tire.c, -17, -17, 34, 34);
          g.restore();
        }
      g.restore();
      // While the flag is off the map, a sign at the edge points to it
      if (!shown) {
        g.setTransform(d, 0, 0, d, 0, 0);
        g.font = "700 15px Figtree,system-ui,sans-serif";
        const label = P[to].n,
          tw = Math.min(g.measureText(label).width, W * 0.5),
          w = tw + 62,
          h = 38,
          a = Math.atan2(fy - H / 2, fx - W / 2),
          x = Math.cos(a) < -0.2 ? w / 2 + 8 : W - w / 2 - 8,
          y = h / 2 + 8;
        g.fillStyle = "#fff";
        g.strokeStyle = "#1d1408";
        g.lineWidth = 2;
        g.beginPath();
        g.rect(x - w / 2, y - h / 2, w, h);
        g.fill();
        g.stroke();
        const f = RoadMap.pic("flag", soon);
        if (f) g.drawImage(f.c, x - w / 2 + 7, y - 14, 21, 28);
        g.fillStyle = "#1d1408";
        g.textAlign = "start";
        g.fillText(label, x - w / 2 + 32, y + 5, tw);
        g.save();
        g.translate(x + w / 2 - 15, y);
        g.rotate(a);
        g.fillStyle = "#c8283a";
        g.beginPath();
        for (const c of [
          [10, 0],
          [1, -8],
          [1, -3],
          [-10, -3],
          [-10, 3],
          [1, 3],
          [1, 8],
        ])
          g.lineTo(...c);
        g.fill();
        g.restore();
      }
    }
    // A map that can't be drawn must not stop the trip
    function paint() {
      if (!cv.isConnected) return;
      try {
        draw();
      } catch (e) {
        console.error(e);
      }
    }
    const run = (ms, f, done) => {
      const me = ++job,
        t0 = performance.now(),
        step = now => {
          if (me !== job || !cv.isConnected) return;
          const t = clamp((now - t0) / ms);
          f(t);
          paint();
          t < 1 ? requestAnimationFrame(step) : done?.();
        };
      requestAnimationFrame(step);
    };
    const the = GeoMap.the,
      label = i => cv.setAttribute("aria-label", `Map. You are in ${the(P[i].n)}. The flag is in ${the(P[to].n)}.`);
    const settle = () => {
        job++;
        p = 1;
        bump = 0;
        over = 0;
        for (const i of list) step(i);
        list = [];
      },
      step = i => {
        legs.push(road(at, i));
        been.push(i);
        at = i;
      };
    const next = () => {
      if (!list.length) return;
      step(list.shift());
      p = 0;
      run(2000, t => (p = t), next);
    };
    label(from);
    ["side", "wheel", "flag"].forEach(k => RoadMap.pic(k, soon));
    for (const i of [from, to, ...around])
      [about(i).look.land, ...about(i).look.props].forEach(k => RoadMap.pic(k, soon));
    if (!calm()) {
      over = 1;
      run(1900, t => (over = 1 - part(t, 0.45, 1)));
    }
    paint();
    document.fonts?.load('700 20px "Passion One"').then(soon, () => {});
    return {
      paint,
      road,
      inside,
      /* Drives through these places, one after the other. A drive still going on is finished at once. */
      drive(...places) {
        settle();
        list = places;
        label(places.at(-1));
        if (calm()) {
          settle();
          paint();
        } else next();
      },
      /* A wrong answer: a barrier comes down in front of the car */
      block() {
        settle();
        if (calm()) paint();
        else run(700, t => (bump = 1 - t));
      },
    };
  },
};

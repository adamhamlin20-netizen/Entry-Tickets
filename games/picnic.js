/* Picnic Patrol's field: the path, the helpers, the ants and how they are drawn.
   March(helpers, wave) plays one wave. It uses no random numbers, so the same helpers always give the same result.
   A helper is { spot, kind, level }. Everything is measured on a field 600 wide and 360 high. */
const Picnic = (() => {
  const W = 600,
    H = 360,
    TREATS = 30,
    MOST = 3; // MOST: the highest level of a helper
  /* How many ants march in each wave (they add up to TREATS), how much each can take, and which are beetles, which take twice as much */
  const WAVES = [
    { ants: 8, hp: 24 },
    { ants: 10, hp: 42 },
    { ants: 12, hp: 58, beetles: [4, 9] },
  ];
  const KINDS = {
    sprinkler: { name: "Sprinkler", about: "Soaks every ant close to it.", range: 82, soak: 13 },
    slingshot: {
      name: "Slingshot",
      about: "Flings berries a long way, at one ant at a time.",
      range: 160,
      hit: 11,
      every: 0.55,
    },
    fan: {
      name: "Fan",
      about: "Blows on every ant close to it, so they walk at half speed.",
      range: 88,
      soak: 6,
      slow: 0.5,
    },
  };
  const POWER = [0, 1, 1.9, 2.8],
    SPEED = 128,
    GAP = 0.5,
    STEP = 1 / 60;
  const SPOTS = [
    [180, 125],
    [300, 125],
    [505, 120],
    [375, 235],
    [235, 235],
    [60, 235],
    [410, 125],
  ];
  const PLACES = ["top left", "top middle", "far right", "bottom right", "bottom middle", "far left", "top right"];

  /* The path, as a point for every unit of distance */
  const path = [],
    CORNERS = [
      [-30, 68],
      [455, 68],
      [455, 180],
      [112, 180],
      [112, 292],
      [660, 292],
    ],
    R = 42;
  {
    const go = (x, y) => {
      const p = path[path.length - 1];
      if (!p) {
        path.push([x, y]);
        return;
      }
      const n = Math.max(1, Math.round(Math.hypot(x - p[0], y - p[1])));
      for (let i = 1; i <= n; i++) path.push([p[0] + ((x - p[0]) * i) / n, p[1] + ((y - p[1]) * i) / n]);
    };
    go(...CORNERS[0]);
    for (let i = 1; i < CORNERS.length - 1; i++) {
      const [a, b, c] = [CORNERS[i - 1], CORNERS[i], CORNERS[i + 1]],
        to = p => {
          const l = Math.hypot(p[0] - b[0], p[1] - b[1]);
          return [b[0] + ((p[0] - b[0]) * R) / l, b[1] + ((p[1] - b[1]) * R) / l];
        };
      const s = to(a),
        e = to(c);
      go(...s);
      for (let k = 1; k <= 12; k++) {
        const t = k / 12,
          u = 1 - t;
        go(u * u * s[0] + 2 * u * t * b[0] + t * t * e[0], u * u * s[1] + 2 * u * t * b[1] + t * t * e[1]);
      }
    }
    go(...CORNERS[CORNERS.length - 1]);
  }
  const FOOD_AT = path.findIndex((p, i) => i > path.length - 260 && p[0] >= 480),
    at = d => path[Math.max(0, Math.min(path.length - 1, Math.round(d)))];

  /* ---------- One wave ---------- */
  function March(helpers, wave) {
    const w = WAVES[Math.min(wave, WAVES.length - 1)];
    const m = {
      time: 0,
      taken: 0,
      stopped: 0,
      over: false,
      shots: [],
      drops: [],
      helpers: helpers.map(h => ({ ...h, wait: 0, aim: 0 })),
      ants: Array.from({ length: w.ants }, (_, i) => {
        const big = w.beetles?.includes(i),
          hp = w.hp * (big ? 2 : 0.75 + ((i * 3) % 7) / 12);
        return { d: -i * GAP * SPEED, hp, full: hp, big, state: "walk", t: 0 };
      }),
    };
    const hurt = (a, n) => {
      a.hp -= n;
      if (a.hp <= 0 && a.state === "walk") {
        a.state = "run";
        a.t = 0;
        m.stopped++;
      }
    };
    m.step = () => {
      m.time += STEP;
      const near = (h, range) => {
        const [x, y] = SPOTS[h.spot];
        return m.ants.filter(a => {
          if (a.state !== "walk" || a.d < 0) return false;
          const p = at(a.d);
          return Math.hypot(p[0] - x, p[1] - y) <= range;
        });
      };
      for (const a of m.ants) a.slow = 1;
      for (const h of m.helpers) {
        const k = KINDS[h.kind],
          list = near(h, k.range);
        h.busy = list.length > 0;
        h.wait -= STEP;
        if (k.hit) {
          if (list.length && h.wait <= 0) {
            const a = list.reduce((x, y) => (y.d > x.d ? y : x)),
              p = at(a.d);
            h.wait = k.every;
            h.aim = Math.atan2(p[1] - SPOTS[h.spot][1], p[0] - SPOTS[h.spot][0]);
            m.shots.push({ from: SPOTS[h.spot], a, t: 0, n: k.hit * POWER[h.level] });
          }
        } else
          for (const a of list) {
            if (k.slow) a.slow = k.slow;
            hurt(a, k.soak * POWER[h.level] * STEP);
          }
      }
      for (const s of m.shots) {
        s.t += STEP / 0.22;
        if (s.t >= 1 && s.a.state === "walk") {
          hurt(s.a, s.n);
          const p = at(s.a.d);
          m.drops.push({ x: p[0], y: p[1], t: 0 });
        }
      }
      m.shots = m.shots.filter(s => s.t < 1);
      m.drops.forEach(d => {
        d.t += STEP * 3;
      });
      m.drops = m.drops.filter(d => d.t < 1);
      for (const a of m.ants) {
        if (a.state === "run") {
          a.t += STEP;
          continue;
        }
        a.d += SPEED * a.slow * (a.big ? 0.85 : 1) * (a.state === "home" ? 1.5 : 1) * STEP;
        if (a.state === "walk" && a.d >= FOOD_AT) {
          a.state = "home";
          m.taken++;
        }
      }
      m.over = m.ants.every(a => (a.state === "run" ? a.t > 0.7 : a.state === "home" && a.d >= path.length));
    };
    return m;
  }
  /* The whole wave at once: { taken, left (how much fight the ants still had), time } */
  function result(helpers, wave) {
    const m = March(helpers, wave);
    while (!m.over && m.time < 60) m.step();
    return { taken: m.taken, left: m.ants.reduce((s, a) => s + Math.max(0, a.hp), 0), time: m.time };
  }
  /* The best spot for a new helper of this kind, counting every wave still to come */
  function best(helpers, kind, wave) {
    let top = null;
    SPOTS.forEach((_, spot) => {
      const next = add(helpers, spot, kind);
      if (!next) return;
      let score = 0;
      for (let w = wave; w < WAVES.length; w++) {
        const r = result(next, w);
        score += r.taken * 100 + r.left;
      }
      if (!top || score < top.score) top = { spot, score };
    });
    return top && top.spot;
  }
  /* The helpers with one more at a spot, or the one that is there made stronger. null when that one is as strong as it gets */
  function add(helpers, spot, kind) {
    const old = helpers.find(h => h.spot === spot);
    if (!old) return [...helpers, { spot, kind, level: 1 }];
    return old.level >= MOST ? null : helpers.map(h => (h === old ? { ...h, level: h.level + 1 } : h));
  }

  /* ---------- Drawing ---------- */
  const INK = "#2b1a0c",
    rnd = n => {
      const v = Math.sin(n * 127.1) * 43758.5;
      return v - Math.floor(v);
    };
  function round(g, x, y, w, h, r) {
    g.beginPath();
    if (g.roundRect) g.roundRect(x, y, w, h, r);
    else g.rect(x, y, w, h);
  }
  function dot(g, x, y, rx, ry = rx) {
    g.beginPath();
    g.ellipse(x, y, rx, ry, 0, 0, 7);
    g.fill();
  }
  function trace(g) {
    g.beginPath();
    g.moveTo(-900, 68);
    path.forEach((p, i) => {
      if (i % 4 === 0 || i === path.length - 1) g.lineTo(p[0], p[1]);
    });
    g.lineTo(1500, 292);
  }
  function lawn(g, x0, y0, x1, y1) {
    g.fillStyle = "#86bf5b";
    g.fillRect(x0, y0, x1 - x0, y1 - y0);
    g.fillStyle = "#92ca66";
    for (let x = Math.floor(x0 / 80) * 80; x < x1; x += 80) if ((x / 80) % 2 === 0) g.fillRect(x, y0, 40 * 2, y1 - y0);
    g.lineCap = "round";
    g.lineJoin = "round";
    g.strokeStyle = "#6ba145";
    g.lineWidth = 46;
    trace(g);
    g.stroke();
    g.strokeStyle = "#e2c08a";
    g.lineWidth = 38;
    trace(g);
    g.stroke();
    g.strokeStyle = "#edd2a4";
    g.lineWidth = 22;
    trace(g);
    g.stroke();
    g.fillStyle = "#c9a26a";
    for (let i = 0; i < 70; i++) {
      const p = path[Math.floor(rnd(i) * path.length)];
      dot(g, p[0] + (rnd(i + 90) - 0.5) * 26, p[1] + (rnd(i + 190) - 0.5) * 26, 1.8, 1.3);
    }
    /* grass and flowers, kept off the path */
    for (let i = 0; i < 260; i++) {
      const x = -200 + rnd(i + 300) * 1000,
        y = -200 + rnd(i + 700) * 760;
      if (x < x0 || x > x1 || y < y0 || y > y1) continue;
      if (
        path.some((p, k) => k % 12 === 0 && Math.hypot(p[0] - x, p[1] - y) < 32) ||
        (x > 455 && x < 600 && y > 225 && y < 350)
      )
        continue;
      if (i % 4) {
        g.strokeStyle = "#5f9a3c";
        g.lineWidth = 1.8;
        g.beginPath();
        g.moveTo(x - 4, y - 5);
        g.lineTo(x - 1, y);
        g.lineTo(x, y - 7);
        g.moveTo(x + 1, y);
        g.lineTo(x + 5, y - 5);
        g.stroke();
      } else {
        g.fillStyle = ["#fff", "#ffe27a", "#ffb3c7"][(i / 4) % 3];
        for (let k = 0; k < 5; k++) dot(g, x + Math.cos(k * 1.257) * 3.4, y + Math.sin(k * 1.257) * 3.4, 2.3);
        g.fillStyle = "#e39a1c";
        dot(g, x, y, 1.9);
      }
    }
    bush(g, 545, 38, 1.15);
    bush(g, 20, 130, 0.9);
    bush(g, 20, 335, 1);
    /* the blanket */
    g.save();
    g.translate(532, 291);
    g.rotate(-0.04);
    g.fillStyle = "rgba(43,26,12,.2)";
    g.fillRect(-56, -44, 116, 98);
    g.fillStyle = "#fff8ea";
    g.fillRect(-58, -48, 116, 98);
    g.fillStyle = "rgba(200,40,58,.55)";
    for (let i = 0; i < 4; i++) {
      g.fillRect(-58 + i * 29 + 7, -48, 14.5, 98);
      g.fillRect(-58, -48 + i * 24.5 + 5, 116, 12.25);
    }
    g.strokeStyle = "#c8283a";
    g.lineWidth = 2.5;
    g.strokeRect(-58, -48, 116, 98);
    g.restore();
  }
  function bush(g, x, y, s) {
    g.fillStyle = "rgba(43,26,12,.18)";
    dot(g, x + 3, y + 17 * s, 30 * s, 9 * s);
    g.fillStyle = "#3f7d35";
    [
      [-16, 4, 15],
      [14, 5, 16],
      [0, -6, 19],
    ].forEach(([a, b, r]) => dot(g, x + a * s, y + b * s, r * s));
    g.fillStyle = "#579a45";
    [
      [-15, 0, 9],
      [0, -11, 11],
      [15, 1, 9],
    ].forEach(([a, b, r]) => dot(g, x + a * s, y + b * s, r * s));
  }
  function treat(g, x, y, kind, s = 1) {
    g.save();
    g.translate(x, y);
    g.scale(s, s);
    g.strokeStyle = INK;
    g.lineWidth = 1.5;
    g.lineJoin = "round";
    if (kind === 0) {
      g.fillStyle = "#e8b765";
      g.beginPath();
      g.moveTo(-11, 7);
      g.lineTo(11, 7);
      g.lineTo(0, -9);
      g.closePath();
      g.fill();
      g.stroke();
      g.fillStyle = "#fff3d6";
      g.beginPath();
      g.moveTo(-6, 4);
      g.lineTo(6, 4);
      g.lineTo(0, -4);
      g.closePath();
      g.fill();
      g.strokeStyle = "#4d9a3a";
      g.lineWidth = 2.5;
      g.beginPath();
      g.moveTo(-10, 8);
      g.lineTo(10, 8);
      g.stroke();
    } else if (kind === 1) {
      g.fillStyle = "#d8323f";
      g.beginPath();
      g.arc(-3.4, 1, 6.4, 0, 7);
      g.arc(3.4, 1, 6.4, 0, 7);
      g.fill();
      g.strokeStyle = "#5a3a1a";
      g.lineWidth = 2;
      g.beginPath();
      g.moveTo(0, -4);
      g.lineTo(1, -10);
      g.stroke();
      g.fillStyle = "#4d9a3a";
      dot(g, 5, -8, 4, 2);
    } else {
      g.fillStyle = "#e39a1c";
      g.beginPath();
      g.moveTo(-7, 0);
      g.lineTo(-5, 9);
      g.lineTo(5, 9);
      g.lineTo(7, 0);
      g.closePath();
      g.fill();
      g.stroke();
      g.fillStyle = "#ffb3c7";
      dot(g, 0, -2, 9, 6.5);
      g.fillStyle = "#d8323f";
      dot(g, 0, -8, 2.6);
    }
    g.restore();
  }
  /* One treat in the picture for every two left */
  function food(g, n) {
    for (let i = 0; i < Math.ceil(n / 2); i++) {
      const c = i % 5,
        r = Math.floor(i / 5);
      treat(g, 489 + c * 21.5, 262 + r * 29 - c, (c + r) % 3, 0.95);
    }
  }
  function ant(g, a, time) {
    if ((a.d < -20 && a.state === "walk") || (a.state === "run" && a.t > 0.7)) return;
    const p = at(a.d),
      q = at(a.d + 6);
    let turn = Math.atan2(q[1] - p[1], q[0] - p[0]),
      x = p[0],
      y = p[1];
    if (a.d < 0) {
      x = p[0] + a.d;
      turn = 0;
    }
    g.save();
    if (a.state === "run") {
      turn += Math.PI;
      const away = a.t * 90;
      x += Math.cos(turn) * away * 0.5;
      y += (a.d % 2 < 1 ? -1 : 1) * away * 0.5;
      g.globalAlpha = Math.max(0, 1 - a.t / 0.7);
    }
    g.translate(x, y);
    g.rotate(turn);
    const s = a.big ? 1.45 : 1.05;
    g.scale(s, s);
    g.fillStyle = "rgba(43,26,12,.2)";
    dot(g, 0, 4, 13, 6);
    const c = a.big ? "#51407c" : "#3d2314",
      step = Math.sin(time * 22 + a.d * 0.02);
    g.strokeStyle = c;
    g.lineWidth = 1.7;
    g.lineCap = "round";
    g.beginPath();
    for (let i = -1; i < 2; i++)
      for (const side of [-1, 1]) {
        const k = step * 2.6 * (i % 2 ? 1 : -1) * side;
        g.moveTo(i * 3, side * 2);
        g.lineTo(i * 5 + k * 0.4, side * 7);
        g.lineTo(i * 7 + k, side * 10);
      }
    g.moveTo(11, -2);
    g.lineTo(16, -6);
    g.moveTo(11, 2);
    g.lineTo(16, 6);
    g.stroke();
    g.fillStyle = c;
    if (a.big) {
      dot(g, -3, 0, 10, 8);
      g.strokeStyle = "#8f7cc0";
      g.lineWidth = 1.4;
      g.beginPath();
      g.moveTo(-12, 0);
      g.lineTo(6, 0);
      g.stroke();
    } else {
      dot(g, -8, 0, 6.5, 5);
      dot(g, 0, 0, 3.8, 3.3);
    }
    dot(g, 8, 0, 4.8, 4.4);
    g.fillStyle = "#fff";
    dot(g, 10, -2, 1.5);
    dot(g, 10, 2, 1.5);
    g.restore();
    if (a.state === "home") treat(g, x - 2, y - 13, a.big ? 0 : 1 + (Math.abs(Math.round(a.full)) % 2), 0.9);
    if (a.state === "walk" && a.hp < a.full && a.d > 0) {
      g.fillStyle = INK;
      round(g, x - 12, y - 20, 24, 5, 2.5);
      g.fill();
      g.fillStyle = "#7fd0f2";
      round(g, x - 11, y - 19, 22 * Math.max(0, a.hp / a.full), 3, 1.5);
      g.fill();
    }
  }
  function helper(g, h, time) {
    const [x, y] = SPOTS[h.spot],
      s = 0.95 + h.level * 0.1;
    g.save();
    g.translate(x, y);
    g.fillStyle = "rgba(43,26,12,.22)";
    dot(g, 0, 17, 20 * s, 6 * s);
    g.scale(s, s);
    g.strokeStyle = INK;
    g.lineWidth = 2;
    g.lineJoin = "round";
    g.lineCap = "round";
    if (h.kind === "sprinkler") {
      if (h.busy) {
        g.save();
        g.lineWidth = 2.6;
        for (let i = 0; i < 22; i++) {
          const a = i * 0.85 + time * 5,
            d = 14 + ((i * 13 + time * 170) % 66);
          g.fillStyle = i % 2 ? "#dff5ff" : "#59b8e6";
          g.globalAlpha = 1 - d / 95;
          dot(g, Math.cos(a) * d, Math.sin(a) * d - 8, 3);
        }
        g.restore();
      }
      g.fillStyle = "#2f7fb0";
      g.beginPath();
      g.moveTo(-15, 17);
      g.lineTo(-9, 5);
      g.lineTo(9, 5);
      g.lineTo(15, 17);
      g.closePath();
      g.fill();
      g.stroke();
      g.fillStyle = "#d5dde2";
      g.fillRect(-4, -7, 8, 12);
      g.strokeRect(-4, -7, 8, 12);
      const c = Math.cos(h.busy ? time * 9 : 0.5);
      g.fillStyle = "#ffc72e";
      round(g, -16 * Math.max(0.3, Math.abs(c)), -14, 32 * Math.max(0.3, Math.abs(c)), 8, 4);
      g.fill();
      g.stroke();
    } else if (h.kind === "slingshot") {
      g.strokeStyle = INK;
      g.lineWidth = 9;
      const Y = () => {
        g.beginPath();
        g.moveTo(0, 17);
        g.lineTo(0, 2);
        g.moveTo(-11, -15);
        g.quadraticCurveTo(-10, 1, 0, 2);
        g.quadraticCurveTo(10, 1, 11, -15);
        g.stroke();
      };
      Y();
      g.strokeStyle = "#a9683a";
      g.lineWidth = 5;
      Y();
      const pull = h.busy ? Math.max(0, 1 - h.wait / 0.55) * 9 : 3,
        a = h.aim || 0,
        px = -Math.cos(a) * pull,
        py = -13 - Math.sin(a) * pull;
      g.strokeStyle = "#c8283a";
      g.lineWidth = 2.6;
      g.beginPath();
      g.moveTo(-11, -14);
      g.lineTo(px, py);
      g.lineTo(11, -14);
      g.stroke();
      g.fillStyle = "#7a3fa0";
      dot(g, px, py, 5);
      g.strokeStyle = INK;
      g.lineWidth = 1.4;
      g.beginPath();
      g.arc(px, py, 5, 0, 7);
      g.stroke();
    } else {
      if (h.busy) {
        g.save();
        g.strokeStyle = "#fff";
        g.lineWidth = 2.6;
        for (let i = 0; i < 5; i++) {
          const r = 24 + ((i * 14 + time * 70) % 60),
            a = i * 1.257 + 0.3;
          g.globalAlpha = Math.max(0, 1 - r / 92);
          g.beginPath();
          g.arc(0, -5, r, a, a + 0.8);
          g.stroke();
        }
        g.restore();
      }
      g.fillStyle = "#5d7480";
      round(g, -10, 11, 20, 7, 3);
      g.fill();
      g.stroke();
      g.fillRect(-2.5, 4, 5, 8);
      g.fillStyle = "#eaf6f4";
      g.beginPath();
      g.arc(0, -5, 16, 0, 7);
      g.fill();
      g.stroke();
      const t = h.busy ? time * 16 : 0.4;
      g.fillStyle = "#f0702e";
      for (let i = 0; i < 3; i++) {
        const a = t + i * 2.094;
        g.save();
        g.translate(0, -5);
        g.rotate(a);
        dot(g, 7, 0, 6.2, 3.8);
        g.restore();
      }
      g.fillStyle = INK;
      dot(g, 0, -5, 3);
    }
    g.restore();
    for (let i = 0; i < h.level && h.level > 1; i++) star(g, x + (i - (h.level - 1) / 2) * 13, y + 25);
  }
  function star(g, x, y) {
    g.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? 2.9 : 6.8,
        a = -Math.PI / 2 + (i * Math.PI) / 5;
      g[i ? "lineTo" : "moveTo"](x + Math.cos(a) * r, y + Math.sin(a) * r);
    }
    g.closePath();
    g.lineWidth = 2.4;
    g.strokeStyle = INK;
    g.stroke();
    g.fillStyle = "#ffc72e";
    g.fill();
  }

  /* Puts the field in a box. Returns { draw(view), place(element, spot) } */
  function mount(box) {
    const cv = box.querySelector("canvas"),
      g = cv.getContext("2d"),
      back = document.createElement("canvas");
    let s = 1,
      ox = 0,
      oy = 0,
      view = { helpers: [], treats: TREATS },
      wide = 0,
      high = 0,
      spots = [];
    function size() {
      const r = box.getBoundingClientRect();
      if (!r.width || !r.height) return;
      wide = r.width;
      high = r.height;
      const dpr = Math.min(devicePixelRatio || 1, 2);
      cv.width = back.width = Math.round(wide * dpr);
      cv.height = back.height = Math.round(high * dpr);
      s = Math.min(wide / W, high / H);
      ox = (wide - W * s) / 2;
      oy = (high - H * s) / 2;
      const b = back.getContext("2d");
      b.setTransform(dpr * s, 0, 0, dpr * s, ox * dpr, oy * dpr);
      lawn(b, -ox / s, -oy / s, W + ox / s, H + oy / s);
      g.setTransform(dpr * s, 0, 0, dpr * s, ox * dpr, oy * dpr);
      spots.forEach(([e, i]) => put(e, i));
      draw(view);
    }
    function put(e, i) {
      e.style.left = ox + SPOTS[i][0] * s + "px";
      e.style.top = oy + SPOTS[i][1] * s + "px";
    }
    function draw(v) {
      view = v;
      if (!wide) return;
      g.save();
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.drawImage(back, 0, 0);
      g.restore();
      const m = v.march,
        time = m ? m.time : 0;
      food(g, v.treats);
      if (v.show) {
        const [x, y] = SPOTS[v.show.spot];
        g.fillStyle = "rgba(255,255,255,.28)";
        g.strokeStyle = "#fff";
        g.lineWidth = 2.5;
        g.setLineDash([7, 6]);
        g.beginPath();
        g.arc(x, y, KINDS[v.show.kind].range, 0, 7);
        g.fill();
        g.stroke();
        g.setLineDash([]);
      }
      if (!v.placing)
        SPOTS.forEach(([x, y], i) => {
          if (!v.helpers.some(h => h.spot === i)) {
            g.fillStyle = "rgba(43,26,12,.14)";
            dot(g, x, y + 8, 17, 10);
          }
        });
      (m ? m.ants : v.ants || []).forEach(a => ant(g, a, time));
      [...(m ? m.helpers : v.helpers)]
        .sort((a, b) => SPOTS[a.spot][1] - SPOTS[b.spot][1])
        .forEach(h => helper(g, h, time));
      if (m) {
        for (const q of m.shots) {
          const p = at(q.a.d),
            t = q.t;
          g.fillStyle = "#7a3fa0";
          dot(
            g,
            q.from[0] + (p[0] - q.from[0]) * t,
            q.from[1] - 12 + (p[1] - q.from[1] + 12) * t - Math.sin(t * 3.14) * 16,
            5,
          );
        }
        for (const d of m.drops) {
          g.globalAlpha = 1 - d.t;
          g.fillStyle = "#7a3fa0";
          for (let i = 0; i < 6; i++)
            dot(g, d.x + Math.cos(i * 1.05) * 17 * d.t, d.y + Math.sin(i * 1.05) * 17 * d.t, 2.6);
          g.globalAlpha = 1;
        }
      }
    }
    const watch = new ResizeObserver(size);
    watch.observe(box);
    size();
    return {
      draw,
      place(e, i) {
        spots = spots.filter(x => x[0].isConnected);
        spots.push([e, i]);
        put(e, i);
      },
      stop: () => watch.disconnect(),
    };
  }
  /* A small picture of a helper, for its button */
  function icon(kind) {
    const c = document.createElement("canvas");
    c.width = c.height = 88;
    const g = c.getContext("2d"),
      [x, y] = SPOTS[0];
    g.scale(2, 2);
    g.translate(22 - x, 21 - y);
    helper(g, { spot: 0, kind, level: 1 }, 0);
    return c;
  }
  return { W, H, TREATS, MOST, WAVES, KINDS, SPOTS, PLACES, STEP, March, result, best, add, mount, icon };
})();
if (typeof module !== "undefined") module.exports = Picnic;

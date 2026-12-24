/* The pond picture for Stepping Stones: a frog crosses six stones while day turns to night.
   Pond.mount(canvas, stone) draws it and returns { move(right) }. Moves asked for while one is running wait their turn.
   The game never waits for the picture. With reduced motion, the frog changes place without flying or splashing. */
const Pond = (() => {
  const TAU = Math.PI * 2,
    clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)),
    lerp = (a, b, t) => a + (b - a) * t,
    ease = t => t * t * (3 - 2 * t),
    out = t => 1 - (1 - t) * (1 - t),
    sin = Math.sin,
    cos = Math.cos;
  const paths = {},
    P = d => (paths[d] ||= new Path2D(d));
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)),
    mixc = (a, b, t) => {
      a = rgb(a);
      b = rgb(b);
      return "rgb(" + a.map((v, i) => Math.round(lerp(v, b[i], t))) + ")";
    };
  const ramp = (l, t) => {
    t = clamp(t) * (l.length - 1);
    const i = Math.min(l.length - 2, Math.floor(t));
    return mixc(l[i], l[i + 1], t - i);
  };
  const rnd = n => {
    const x = sin(n * 127.1 + 3.7) * 43758.5453;
    return x - Math.floor(x);
  };
  const lin = (c, y0, y1, ...s) => {
    const g = c.createLinearGradient(0, y0, 0, y1);
    s.forEach((k, i) => g.addColorStop(i / (s.length - 1), k));
    return g;
  };
  const glow = (c, x, y, r, col, a = 1) => {
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(${col},${a})`);
    g.addColorStop(0.4, `rgba(${col},${a * 0.4})`);
    g.addColorStop(1, `rgba(${col},0)`);
    c.fillStyle = g;
    c.fillRect(x - r, y - r, 2 * r, 2 * r);
  };
  const oval = (c, x, y, rx, ry, f, r = 0) => {
    c.fillStyle = f;
    c.beginPath();
    c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), r, 0, TAU);
    c.fill();
  };
  const fill = (c, d, f) => {
    c.fillStyle = f;
    c.fill(P(d));
  };
  const line = (c, pts, w, col) => {
    c.strokeStyle = col;
    c.lineWidth = w;
    c.lineCap = c.lineJoin = "round";
    c.beginPath();
    pts.forEach((p, i) => (i ? c.lineTo(...p) : c.moveTo(...p)));
    c.stroke();
  };
  const at = (c, x, y, f, sx = 1, sy = sx, r = 0) => {
    c.save();
    c.translate(x, y);
    if (r) c.rotate(r);
    c.scale(sx, sy);
    f();
    c.restore();
  };
  const pill = (c, x, y, w, h, r) => {
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.fill();
  };
  /* rolling skyline: filled down to y1 */
  const hills = (c, x0, x1, y, amp, len, seed, y1, f) => {
    c.fillStyle = f;
    c.beginPath();
    c.moveTo(x0, y1);
    for (let x = x0; x <= x1 + 12; x += 12)
      c.lineTo(x, y - amp * (sin(x / len + seed) + 0.5 * sin((x / len) * 2.3 + seed * 2)));
    c.lineTo(x1 + 12, y1);
    c.fill();
  };
  const calm = matchMedia("(prefers-reduced-motion:reduce)");

  /* ---------- the frog, facing right, feet at 0,0 ---------- */
  function frogSide(c, h, t) {
    const a = h.air,
      L = (p, q) => p.map((v, i) => lerp(v, q[i], a)),
      leg = (pts, w, col) => line(c, pts, w, col),
      blink = t % 3.4 < 0.13,
      br = 1 + 0.02 * sin(t * 3) * (1 - a);
    const D = "#1f6b34",
      M = "#46ab48",
      B = "#8fd45a";
    leg(
      [L([-8, -10], [-16, -15]), L([2, -20], [-34, -8]), L([-20, -3], [-50, -16]), L([0, -2], [-66, -8])],
      8,
      "#185529",
    );
    leg([[18, -16], L([24, -8], [34, -14]), L([20, -2], [44, -24]), L([30, -1], [52, -22])], 6, "#185529");
    c.save();
    c.scale(1, br);
    fill(c, "M-28-7C-31-26-12-40 6-45C20-52 38-44 39-31C39-20 26-10 14-4C2 0-24 3-28-7z", M);
    fill(c, "M39-31C39-20 26-10 14-4C4 0-8 0-14-1C2-8 8-22 39-31z", "#e6f3a5");
    c.save();
    c.clip(P("M-28-7C-31-26-12-40 6-45C20-52 38-44 39-31C39-20 26-10 14-4C2 0-24 3-28-7z"));
    fill(c, "M-34-10C-28-34-6-44 8-48L10-43C-8-38-20-26-22-8z", B);
    for (const [x, y, r] of [
      [-14, -24, 4],
      [-2, -33, 3.5],
      [-19, -13, 3],
    ])
      oval(c, x, y, r, r * 0.8, D);
    c.restore();
    oval(c, 20, -46, 10.5, 10.5, M);
    oval(c, 22, -47, 7.5, blink ? 1 : 7.5, "#fff");
    if (!blink) {
      oval(c, 24.5, -47, 4, 4.6, "#14210f");
      oval(c, 25.8, -49, 1.4, 1.4, "#fff");
    }
    line(
      c,
      [
        [24, -29],
        [31, -28.5],
        [38, -33],
      ],
      2.2,
      D,
    );
    oval(c, 24, -34, 3.4, 2.2, "rgba(255,140,110,.55)");
    c.restore();
    leg([L([-14, -12], [-18, -12]), L([-2, -22], [-38, -2]), L([-24, -4], [-54, -8]), L([-2, -1], [-72, 0])], 9.5, D);
    if (a < 0.6) (oval(c, -13, -12, 14 * (1 - a * 0.4), 11, D), oval(c, -14, -14, 11 * (1 - a * 0.4), 8, "#33903f"));
    leg([[12, -14], L([16, -7], [28, -6]), L([12, -1.5], [40, -14]), L([22, -1], [49, -11])], 6.5, D);
  }

  /* ---------- moves, splashes and ripples ---------- */
  const SX = i => (i < 0 ? 84 : i >= 6 ? 1016 : 226 + i * 122),
    SW = 1100,
    JIT = [0, 9, -3, 8, -2, 5];
  const camX = s => {
    const m = SW - s.vw;
    return m < 0 ? m / 2 : clamp(s.cx - s.vw * 0.4, 0, m);
  };

  class Stage {
    constructor(cv, def) {
      Object.assign(this, { cv, def, c: cv.getContext("2d"), t: 0, tw: [], bits: [], rings: [], sharp: 2, top: 0 });
      this.reset();
    }
    reset() {
      this.tw = [];
      this.bits = [];
      this.rings = [];
      this.at = -1;
      this.h = { x: 0, y: 0, rot: 0, air: 0, sx: 1, sy: 1, swim: 0, face: 1 };
      this.def.init(this);
      this.paint(0);
    }
    // Runs f(0..1) for ms, then resolves. A reset drops every running move.
    go(ms, f = () => {}, e = ease) {
      return new Promise(r => {
        if (calm.matches) {
          f(1);
          setTimeout(r, Math.min(ms, 180));
          this.paint(0);
          return;
        }
        this.tw.push({ ms, f, e, r, n: 0 });
      });
    }
    // The pond is 300 units deep and 1100 long. A wide picture shows its whole length and less sky; a narrow one follows the frog.
    size() {
      const b = this.cv.getBoundingClientRect(),
        d = Math.min(this.sharp, devicePixelRatio || 1),
        w = Math.round(b.width * d),
        h = Math.round(b.height * d);
      if (this.cv.width !== w || this.cv.height !== h) {
        this.cv.width = w;
        this.cv.height = h;
      }
      this.k = Math.max(h / 300, w / SW) || 1;
      this.top = 300 - h / this.k;
      this.vw = w / this.k;
    }
    step(dt) {
      this.t += dt;
      for (const w of [...this.tw]) {
        w.n += dt * 1000;
        const q = clamp(w.n / w.ms);
        w.f(w.e(q));
        if (q >= 1) {
          this.tw.splice(this.tw.indexOf(w), 1);
          w.r();
        }
      }
      this.bits = this.bits.filter(b => {
        b.n += dt;
        b.vy += b.g * dt;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        return b.n < b.life;
      });
      this.rings = this.rings.filter(r => (r.n += dt) < r.life);
      this.paint(dt);
    }
    paint(dt) {
      this.size();
      if (!this.vw) return;
      const c = this.c;
      c.setTransform(this.k, 0, 0, this.k, 0, -this.top * this.k);
      c.globalAlpha = 1;
      this.def.draw(this, c, dt);
    }
    splash(x, y, n, cols, pow = 1) {
      if (calm.matches) return;
      for (let i = 0; i < n; i++) {
        const a = -Math.PI / 2 + (Math.random() - 0.5) * 1.5,
          v = (90 + Math.random() * 170) * pow;
        this.bits.push({
          x: x + (Math.random() - 0.5) * 26,
          y,
          vx: cos(a) * v * 0.8,
          vy: sin(a) * v,
          g: 520,
          n: 0,
          life: 0.5 + Math.random() * 0.5,
          r: 1.5 + Math.random() * 3.2,
          col: cols[i % cols.length],
        });
      }
    }
    spark(x, y, n, cols) {
      if (calm.matches) return;
      for (let i = 0; i < n; i++) {
        const a = Math.random() * TAU,
          v = 30 + Math.random() * 70;
        this.bits.push({
          x,
          y,
          vx: cos(a) * v,
          vy: sin(a) * v - 30,
          g: 60,
          n: 0,
          life: 0.5 + Math.random() * 0.6,
          r: 1.2 + Math.random() * 2.2,
          col: cols[i % cols.length],
        });
      }
    }
    ring(x, y, s = 1, life = 1.1) {
      if (!calm.matches) this.rings.push({ x, y, s, n: 0, life });
    }
    drawBits(c) {
      for (const b of this.bits) {
        c.globalAlpha = clamp((b.life - b.n) * 4);
        oval(c, b.x, b.y, b.r, b.r, b.col);
      }
      c.globalAlpha = 1;
    }
    drawRings(c, col) {
      for (const r of this.rings) {
        const q = r.n / r.life;
        c.globalAlpha = (1 - q) * 0.8;
        c.strokeStyle = col;
        c.lineWidth = 2.5 * (1 - q) + 0.5;
        c.beginPath();
        c.ellipse(r.x, r.y, (24 + q * 52) * r.s, (6 + q * 13) * r.s, 0, 0, TAU);
        c.stroke();
      }
      c.globalAlpha = 1;
    }
    // crouch, fly along an arc, squash on landing
    async leap(x, y, up, ms, land) {
      if (!calm.matches) window.EntryTicket?.sound?.("hop");
      const h = this.h,
        x0 = h.x,
        y0 = h.y;
      await this.go(
        130,
        q => {
          h.sy = 1 - 0.2 * q;
          h.sx = 1 + 0.12 * q;
        },
        out,
      );
      await this.go(
        ms,
        q => {
          h.x = lerp(x0, x, q);
          h.y = lerp(y0, y, q) - 4 * up * q * (1 - q);
          const a = sin(Math.PI * q);
          h.air = clamp(a * 1.6);
          h.sx = 1 + 0.1 * a;
          h.sy = 1 - 0.06 * a;
          h.face = x < x0 ? -1 : 1;
          h.rot = (q - 0.45) * 0.9 * a * h.face;
        },
        q => q,
      );
      h.x = x;
      h.y = y;
      h.air = 0;
      h.rot = 0;
      if (land) land();
      this.go(
        260,
        q => {
          const s = sin(q * Math.PI) * (1 - q);
          h.sy = 1 - 0.45 * s;
          h.sx = 1 + 0.3 * s;
        },
        q => q,
      );
      h.face = 1;
    }
  }

  /* ---------- the pond ---------- */
  const WY = 222,
    pond = {
      init(s) {
        s.st = Array.from({ length: 6 }, () => ({ y: 0, open: 0, bloom: 0, dip: 0 }));
        this.home(s);
        s.sky = 0;
        s.cx = s.h.x;
      },
      Y: i => (i < 0 || i >= 6 ? 196 : WY - 14 + JIT[i]),
      home(s) {
        s.h.x = SX(-1);
        s.h.y = this.Y(-1);
      },
      draw(s, c, dt) {
        const t = s.t,
          W = s.vw,
          want = clamp((s.at + 1) / 7);
        s.sky = calm.matches ? want : lerp(s.sky, want, 1 - Math.exp(-dt * 2));
        s.cx = calm.matches ? s.h.x : lerp(s.cx, s.h.x, 1 - Math.exp(-dt * 4));
        const q = s.sky,
          cam = camX(s),
          hor = 128;
        c.fillStyle = lin(
          c,
          s.top,
          hor,
          ramp(["#5cbbe0", "#6fb8e2", "#f39a6c", "#c8607a", "#6a4a8c", "#2c2f66", "#101c46"], q),
          ramp(["#d3f0e4", "#ffe6b4", "#ffc489", "#fba07c", "#f08a78", "#6a5a94", "#24427a"], q),
          ramp(["#ffeeb0", "#ffdc92", "#ffd28a", "#ffc48a", "#ffb98a", "#8a86b0", "#3f6e9c"], q),
        );
        c.fillRect(0, 0, W, hor + 2);
        if (q > 0.45) {
          for (let i = 0; i < 46; i++) {
            c.globalAlpha = clamp((q - 0.45) * 2.4) * (0.45 + 0.55 * sin(t * (1 + rnd(i)) + i));
            oval(c, rnd(i) * W, s.top + rnd(i + 80) * (112 - s.top), 0.8 + rnd(i + 9), 0.8 + rnd(i + 9), "#fff");
          }
          c.globalAlpha = 1;
        }
        const sunX = W * 0.68,
          sunY = lerp(s.top + 36, 168, clamp(q * 1.35)),
          moonY = lerp(170, s.top + 38, clamp((q - 0.5) * 2.1)),
          mx = W * 0.4;
        glow(c, sunX, sunY, 110, "255,240,180", 0.75 * (1 - q));
        oval(c, sunX, sunY, 23, 23, ramp(["#fffbe0", "#ffe9a0", "#ff9a62"], q * 1.4));
        glow(c, mx, moonY, 90, "200,225,255", 0.5 * q);
        oval(c, mx, moonY, 18, 18, "#f4f3df");
        oval(c, mx - 5, moonY - 4, 4, 4, "#dcdcc8");
        oval(c, mx + 6, moonY + 5, 3, 3, "#dcdcc8");
        for (let i = 0; i < 4; i++) {
          const x = ((((i * 260 + t * 5 - cam * 0.08) % (W + 240)) + W + 240) % (W + 240)) - 120,
            y = s.top + 24 + i * 11;
          c.globalAlpha = 0.7 - 0.45 * q;
          at(
            c,
            x,
            y,
            () =>
              fill(
                c,
                "M-50 8q0-10 14-10 4-14 20-12 14-10 26 2 16-2 18 10 18 0 18 10z",
                ramp(["#ffffff", "#ffd9b8", "#b08ab0", "#5a78a8"], q),
              ),
            0.8 + 0.25 * (i % 2),
          );
        }
        c.globalAlpha = 1;
        hills(
          c,
          0,
          W,
          96,
          13,
          96,
          1 + cam * 0.0016,
          hor + 2,
          ramp(["#9fcfc4", "#c4b48e", "#d98d7c", "#a8708a", "#7c5a8c", "#4c5082", "#2a4a78"], q),
        );
        hills(
          c,
          0,
          W,
          112,
          8,
          54,
          4 + cam * 0.0045,
          hor + 2,
          ramp(["#5fa58c", "#8a9a64", "#a8606c", "#7c4e70", "#54406e", "#343a66", "#1d365e"], q),
        );
        // tree line
        c.fillStyle = ramp(["#2f7f5c", "#4a7446", "#6e3f52", "#4c3250", "#33294f", "#202646", "#11233f"], q);
        for (let i = -1; i < W / 26 + 2; i++) {
          const k = i + Math.floor((cam * 0.35) / 26),
            x = k * 26 - cam * 0.35,
            r = 11 + rnd(k) * 12;
          c.beginPath();
          c.ellipse(x, hor - r * 0.55, r * 0.95, r, 0, 0, TAU);
          c.fill();
        }
        c.fillRect(0, hor - 5, W, 8);
        // water
        c.fillStyle = lin(
          c,
          hor,
          300,
          ramp(["#bfe9e0", "#ffe0ae", "#ffbe88", "#ea9484", "#c87a86", "#6e6c9c", "#3a6a98"], q),
          ramp(["#3fa9b8", "#62b0bc", "#d08278", "#94627e", "#4f5088", "#2e457c", "#1b3f70"], q),
          ramp(["#156a85", "#1c6688", "#4a4a7c", "#3a3a70", "#262a5c", "#15234e", "#0a1c40"], q),
        );
        c.fillRect(0, hor, W, 172);
        c.lineCap = "round";
        const col = (x, rg, a) => {
          for (let i = 0; i < 9; i++) {
            const y = hor + 6 + i * i * 1.35 + i * 5,
              w = (26 - i * 1.4) * (0.75 + 0.25 * sin(t * 2.2 + i * 1.7));
            c.globalAlpha = a * (1 - i * 0.09);
            line(
              c,
              [
                [x - w + 4 * sin(t + i), y],
                [x + w + 4 * sin(t + i), y],
              ],
              3 + i * 0.25,
              rg,
            );
          }
          c.globalAlpha = 1;
        };
        col(sunX, "#fff3c0", 0.75 * clamp(1 - q * 1.5));
        col(mx, "#e8f2ff", 0.65 * clamp((q - 0.5) * 2.2));
        for (let i = 0; i < 34; i++) {
          const y = 140 + rnd(i) * 152,
            sp = 0.4 + (y - 140) / 150,
            x = ((((rnd(i + 50) * 1300 + t * 7 * sp - cam * sp) % (W + 120)) + W + 120) % (W + 120)) - 60;
          c.globalAlpha = 0.16 + 0.22 * Math.abs(sin(t * 0.9 + i));
          line(
            c,
            [
              [x, y],
              [x + 16 + 30 * sp, y],
            ],
            1.4 + sp * 1.3,
            ramp(["#ffffff", "#ffe0b8", "#e0b0c8", "#9cc4ec"], q),
          );
        }
        c.globalAlpha = 1;
        c.save();
        c.translate(-cam, 0);
        // koi
        for (let i = 0; i < 4; i++) {
          const d = i % 2 ? 1 : -1,
            x = ((((t * (18 + i * 5) * d + i * 310) % 1300) + 1300) % 1300) - 60,
            y = 258 + i * 9 + 6 * sin(t * 0.7 + i * 2);
          c.globalAlpha = 0.75;
          at(
            c,
            x,
            y,
            () => {
              const w = sin(t * 7 + i) * 4;
              oval(c, 0, 0, 17, 6, i % 2 ? "#ff8a3c" : "#fff0e0");
              c.fillStyle = i % 2 ? "#ffb070" : "#ff9a58";
              c.beginPath();
              c.moveTo(-14, 0);
              c.quadraticCurveTo(-22, w, -31, -7 + w);
              c.quadraticCurveTo(-26, w, -31, 7 + w);
              c.quadraticCurveTo(-22, w, -14, 0);
              c.fill();
              oval(c, 4, -1, 6, 3.4, i % 2 ? "#fff0e0" : "#f0602c");
            },
            d,
            1,
          );
        }
        c.globalAlpha = 1;
        // lily pads
        for (let i = 0; i < 11; i++) {
          const x = 176 + i * 86 + rnd(i + 3) * 30,
            y = i % 2 ? 172 + rnd(i) * 8 : 276 + rnd(i) * 12,
            r = (i % 2 ? 14 : 23) + rnd(i + 7) * 5,
            b = sin(t * 1.2 + i) * 1.2;
          c.fillStyle = ramp(["#2f8f5a", "#4a7a50", "#2f5a5c", "#14405a"], q);
          c.beginPath();
          c.moveTo(x, y + b);
          c.ellipse(x, y + b, r, r * 0.34, 0, 0.5, TAU + 0.1);
          c.fill();
          c.strokeStyle = "rgba(255,255,255,.18)";
          c.lineWidth = 1.2;
          c.beginPath();
          c.ellipse(x, y + b, r * 0.7, r * 0.22, 0, 0.9, 5.6);
          c.stroke();
        }
        // banks
        const g1 = ramp(["#2f6b45", "#4a5a3c", "#2c3f4c", "#0f2a3c"], q),
          g2 = ramp(["#6cbb58", "#93a04c", "#56707a", "#2a5a68"], q);
        fill(c, "M-600 196H60q70-4 84 14 12 22-20 46t-60 60H-600z", g1);
        fill(c, "M-600 190H60q74-2 86 18-6 10-26 4-30-12-70-8H-600z", g2);
        at(c, SW, 0, () => {
          fill(c, "M600 196H-50q-70-4-84 14-12 22 20 46t60 60H600z", g1);
          fill(c, "M600 190H-50q-74-2-86 18 6 10 26 4 30-12 70-8H600z", g2);
        });
        const reed = (x, y, h, i) => {
          const w = sin(t * 1.1 + i) * 5;
          c.strokeStyle = g1;
          c.lineWidth = 4;
          c.beginPath();
          c.moveTo(x, y);
          c.quadraticCurveTo(x, y - h * 0.6, x + w, y - h);
          c.stroke();
          if (i % 2)
            at(
              c,
              x + w,
              y - h,
              () => {
                c.fillStyle = ramp(["#8a4a26", "#6a3626", "#3a2438"], q);
                pill(c, -5, -14, 10, 30, 5);
              },
              1,
              1,
              w * 0.02,
            );
        };
        [
          [6, 96],
          [22, 74],
          [36, 112],
          [-20, 120],
          [-44, 90],
        ].forEach(([x, h], i) => {
          reed(x, 198, h, i);
          reed(SW - x, 198, h, i + 3);
        });
        // home log with lantern on the far side
        at(c, 1068, 196, () => {
          fill(c, "M-3-58h6V0h-6zM-3-56h-22v4h22z", "#5a3a24");
          const a = clamp(q * 1.4 - 0.2);
          glow(c, -22, -38, 60, "255,210,110", 0.9 * a);
          c.fillStyle = mixc("#c9a24a", "#ffe48a", a);
          pill(c, -30, -50, 16, 22, 4);
          fill(c, "M-32-52h20l-4-6h-12z", "#3b2417");
        });
        s.drawRings(c, ramp(["#ffffff", "#ffe6c8", "#f0c8d8", "#b0d4f4"], q));
        // stones (one of them turns out to be a turtle)
        s.st.forEach((o, i) => {
          const x = SX(i),
            b = sin(t * 1.3 + i) * 1.2,
            y = WY + JIT[i] + o.y + o.dip * 5 + b,
            line0 = WY + JIT[i] + 13;
          oval(c, x, line0 + 2, 42 * clamp(1 - o.y / 70), 9, "rgba(6,26,54,.4)");
          c.save();
          c.beginPath();
          c.rect(x - 90, 0, 180, line0 + 3);
          c.clip();
          at(c, x, y, () => {
            const m = o.open;
            if (m > 0.01) {
              c.save();
              c.translate(m * 20, 0);
              line(
                c,
                [
                  [20, 6],
                  [38, -6 - m * 8],
                ],
                13,
                "#86b04a",
              );
              oval(c, 41, -10 - m * 8, 14, 12, "#9cc75a");
              oval(c, 45, -15 - m * 8, 5.4, 5.4, "#fff");
              oval(c, 47, -15 - m * 8, 2.8, 2.8, "#16240f");
              line(
                c,
                [
                  [38, -23 - m * 8],
                  [50, -19 - m * 8],
                ],
                3.4,
                "#3f5a24",
              );
              line(
                c,
                [
                  [43, -4 - m * 8],
                  [52, -5.5 - m * 8],
                ],
                2.2,
                "#3f5a24",
              );
              c.restore();
              oval(c, -40 - m * 6, 9, 13, 5.5, "#86b04a");
            }
            fill(
              c,
              "M-38 18C-42 0-30-15-8-17C14-20 34-12 37 2C39 10 38 14 38 18z",
              ramp(["#66808a", "#6a6a78", "#46506c", "#26405c"], q),
            );
            fill(
              c,
              "M-33-1C-26-14-10-17 0-17C18-18 32-10 34-1C22 5-18 6-33-1z",
              ramp(["#cfdcd8", "#f0c8a4", "#9a90b0", "#7ea6c8"], q),
            );
            fill(
              c,
              "M-33-1C-28-10-20-14-12-16C-10-8-18 2-26 1z",
              ramp(["#7cbf5a", "#8a9a50", "#4f7468", "#2f6a6c"], q),
            );
            if (m > 0.01) {
              c.globalAlpha = m;
              fill(c, "M-38 18C-42 0-30-15-8-17C14-20 34-12 37 2C39 10 38 14 38 18z", "#5d8f3e");
              line(
                c,
                [
                  [-20, -13],
                  [-11, 1],
                  [11, 1],
                  [20, -15],
                ],
                2.6,
                "#355a26",
              );
              line(
                c,
                [
                  [-11, 1],
                  [-17, 16],
                ],
                2.6,
                "#355a26",
              );
              line(
                c,
                [
                  [11, 1],
                  [17, 16],
                ],
                2.6,
                "#355a26",
              );
              line(
                c,
                [
                  [-36, 11],
                  [37, 11],
                ],
                4,
                "#c9d98a",
              );
              c.globalAlpha = 1;
            }
          });
          c.restore();
          c.globalAlpha = 0.6 * clamp(1 - o.y / 30);
          line(
            c,
            [
              [x - 36, line0 + 2],
              [x - 12, line0 + 5],
              [x + 14, line0 + 5],
              [x + 37, line0 + 2],
            ],
            1.8,
            "#fff",
          );
          c.globalAlpha = 1;
          if (o.bloom) {
            const fx = x + 33,
              fy = line0 + 1;
            if (q > 0.4) glow(c, fx, fy - 6, 34, "255,200,220", 0.6 * o.bloom * clamp(q * 2 - 0.8));
            at(
              c,
              fx,
              fy,
              () => {
                for (const a of [-1.25, 1.25, -0.75, 0.75, -0.3, 0.3, 0])
                  at(
                    c,
                    0,
                    0,
                    () => oval(c, 0, -8, 4, 9, Math.abs(a) > 1 ? "#e86a9a" : Math.abs(a) > 0.5 ? "#f794b6" : "#ffc6d8"),
                    1,
                    1,
                    a * o.bloom,
                  );
                oval(c, 0, -3, 4, 3, "#ffd84a");
              },
              o.bloom * 1.15,
            );
          }
        });
        // frog
        const h = s.h;
        c.save();
        if (h.swim) {
          c.beginPath();
          c.rect(h.x - 120, 0, 240, h.swim);
          c.clip();
        } else if (!h.air) oval(c, h.x, h.y + 2, 26, 4, "rgba(8,30,40,.25)");
        at(c, h.x, h.y, () => frogSide(c, h, t), 1.25 * h.sx * (h.face === -1 && h.swim ? -1 : 1), 1.25 * h.sy, h.rot);
        c.restore();
        s.drawBits(c);
        const n = Math.round(3 + 20 * q);
        for (let i = 0; i < n; i++) {
          const x = rnd(i + 20) * SW + 28 * sin(t * 0.5 + i * 2),
            y = 150 + rnd(i + 31) * 110 + 16 * sin(t * 0.8 + i),
            a = clamp(q * 2 - 0.6) * (0.35 + 0.65 * Math.max(0, sin(t * 1.8 + i * 2.4)));
          if (a > 0.02) {
            glow(c, x, y, 13, "230,255,130", a * 0.8);
            c.globalAlpha = a;
            oval(c, x, y, 1.9, 1.9, "#fbffc8");
            c.globalAlpha = 1;
          }
        }
        c.restore();
      },
      async play(s, ok) {
        const k = s.at + 1,
          o = s.st[k],
          h = s.h,
          wet = ["#ffffff", "#cdeef5", "#8fd0e0"];
        if (ok) {
          await s.leap(SX(k), this.Y(k), 62, 460, () => {
            s.ring(SX(k), WY + JIT[k] + 14, 1);
            s.ring(SX(k), WY + JIT[k] + 14, 1.35, 1.5);
            s.at = k;
            s.go(
              420,
              q => (o.dip = sin(q * Math.PI * 2) * (1 - q)),
              q => q,
            );
            s.go(500, q => (o.bloom = q), out);
          });
          s.spark(SX(k) + 33, WY + JIT[k] + 4, 9, ["#ffc6d8", "#ffe48a"]);
          if (k === 5) {
            await s.go(250);
            await s.leap(SX(6), this.Y(6), 58, 480, () => {
              s.at = 6;
            });
            for (let i = 0; i < 2; i++)
              await s.leap(SX(6), this.Y(6), 24, 280, () => s.spark(SX(6), 150, 8, ["#fbffc8", "#ffe48a"]));
          }
          return;
        }
        const ux = h.x,
          uy = h.y,
          lo = WY + JIT[k] + 14;
        await s.leap(SX(k), this.Y(k), 62, 460, () => {
          s.ring(SX(k), lo, 1);
          s.go(300, q => (o.dip = sin(q * Math.PI) * (1 - q)));
        });
        await s.go(300, q => (o.open = q), out);
        await s.go(180);
        if (!calm.matches) window.EntryTicket?.sound?.("splash");
        s.splash(SX(k), lo, 26, wet);
        s.ring(SX(k), lo, 1.5, 1.6);
        h.swim = lo + 2;
        await s.go(
          300,
          q => {
            o.y = 62 * q;
            h.y = lerp(this.Y(k), lo + 52, q);
          },
          q => q * q,
        );
        s.splash(SX(k) - 10, lo, 14, wet, 0.7);
        await s.go(280, q => (h.y = lerp(lo + 52, lo + 22, q)), out);
        h.face = -1;
        const to = s.at < 0 ? 148 : SX(s.at) + 46;
        await s.go(560, q => {
          h.x = lerp(SX(k), to, q);
          h.y = lo + 22 + 2 * sin(q * 22);
          if (Math.random() < 0.12) s.ring(h.x, lo, 0.7, 0.8);
        });
        h.swim = 0;
        s.splash(h.x, lo, 10, wet, 0.6);
        h.y = lo + 8;
        await s.leap(ux, uy, 44, 320);
        o.open = 0;
        await s.go(380, q => (o.y = 62 * (1 - q)), out);
        s.ring(SX(k), lo);
      },
    };

  function mount(cv, at = -1) {
    const s = new Stage(cv, pond);
    if (at >= 0) {
      s.at = Math.min(at, 6);
      s.h.x = s.cx = SX(s.at);
      s.h.y = pond.Y(s.at);
      s.st.forEach((o, i) => {
        o.bloom = +(i <= at);
      });
    } // at: the stone the frog is on
    let line = Promise.resolve(),
      last = 0,
      drawn = 0,
      rest = 30,
      slow = 0,
      seen = true;
    const eye =
      "IntersectionObserver" in window &&
      new IntersectionObserver(l => {
        seen = l[l.length - 1].isIntersecting;
      });
    if (eye) eye.observe(cv);
    const loop = now => {
      if (!cv.isConnected) {
        if (eye) eye.disconnect();
        return;
      }
      const gap = now - last;
      last = now;
      if (calm.matches) {
        for (const w of s.tw.splice(0)) {
          w.f(1);
          w.r();
        }
        s.bits = [];
        s.rings = [];
      } else if (seen || s.tw.length) {
        // A computer that can't keep up gets a less sharp picture, then fewer of them
        if (gap > 30 && gap < 200) slow++;
        else if (slow) slow -= 0.5;
        if (slow > 40) {
          if (s.sharp > 1) s.sharp = 1;
          else rest = 66;
          slow = 0;
        }
        // Water and sky alone need only half the pictures, which leaves a school computer free for the question
        if (s.tw.length || s.bits.length || s.rings.length || now - drawn > rest) {
          s.step(Math.min(0.07, (now - drawn) / 1000));
          drawn = now;
        }
      }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(now => {
      last = drawn = now;
      loop(now);
    });
    const redraw = () => {
      if (cv.isConnected) s.paint(0);
      else removeEventListener("resize", redraw);
    };
    addEventListener("resize", redraw);
    return { move: right => (line = line.then(() => s.at < 6 && pond.play(s, right)).then(() => s.paint(0))) };
  }
  return { mount };
})();

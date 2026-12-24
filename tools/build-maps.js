// Draws the maps for Map Builder and Road Trip: shared/maps/us.js and shared/maps/world.js.
// Only needed to change a map. In an empty folder: npm i us-atlas@3 world-atlas@2 topojson-client@3 topojson-server@3 topojson-simplify@3 d3-geo@3 polygon-clipping@0.15
// then: NODE_PATH=that-folder/node_modules node tools/build-maps.js
// Outlines: US Census Bureau (states) and Natural Earth (countries), both public domain.
const fs = require("fs"),
  path = require("path"),
  topo = require("topojson-client"),
  { topology } = require("topojson-server"),
  { presimplify, simplify, filter } = require("topojson-simplify"),
  d3 = require("d3-geo"),
  pc = require("polygon-clipping");
const out = path.join(__dirname, "..", "shared", "maps"),
  R = require("./map-regions.js");

/* ---- Shapes on a flat page ---- */
// Every ring is kept as its own shape and drawn with the even-odd rule, so holes work
function rings(d) {
  return (d || "")
    .split("M")
    .slice(1)
    .map(s =>
      s
        .replace("Z", "")
        .split("L")
        .map(p => p.split(",").map(Number)),
    );
}
const area = r => {
  let a = 0;
  for (let i = 0, j = r.length - 1; i < r.length; j = i++) a += (r[j][0] - r[i][0]) * (r[j][1] + r[i][1]);
  return Math.abs(a / 2);
};
function inside([x, y], rs) {
  let c = false;
  for (const r of rs)
    for (let i = 0, j = r.length - 1; i < r.length; j = i++)
      if (r[i][1] > y !== r[j][1] > y && x < ((r[j][0] - r[i][0]) * (y - r[i][1])) / (r[j][1] - r[i][1]) + r[i][0])
        c = !c;
  return c;
}
function gap([x, y], rs) {
  let m = 1e9;
  for (const r of rs)
    for (let i = 0, j = r.length - 1; i < r.length; j = i++) {
      const [a, b] = r[j],
        dx = r[i][0] - a,
        dy = r[i][1] - b,
        t = Math.max(0, Math.min(1, ((x - a) * dx + (y - b) * dy) / (dx * dx + dy * dy || 1)));
      m = Math.min(m, Math.hypot(x - a - t * dx, y - b - t * dy));
    }
  return m;
}
// The spot furthest from any edge, for the name
function middle(rs) {
  const big = rs.reduce((a, b) => (area(a) > area(b) ? a : b)),
    xs = big.map(p => p[0]),
    ys = big.map(p => p[1]);
  let best = [-1, 0, 0],
    x0 = Math.min(...xs),
    x1 = Math.max(...xs),
    y0 = Math.min(...ys),
    y1 = Math.max(...ys);
  for (let k = 0; k < 4; k++) {
    for (let i = 0; i <= 24; i++)
      for (let j = 0; j <= 24; j++) {
        const p = [x0 + ((x1 - x0) * i) / 24, y0 + ((y1 - y0) * j) / 24];
        if (inside(p, rs)) {
          const g = gap(p, rs);
          if (g > best[0]) best = [g, ...p];
        }
      }
    const w = (x1 - x0) / 8,
      h = (y1 - y0) / 8;
    if (best[0] < 0) return [(x0 + x1) / 2, (y0 + y1) / 2];
    x0 = best[1] - w;
    x1 = best[1] + w;
    y0 = best[2] - h;
    y1 = best[2] + h;
  }
  return best.slice(1);
}
const n1 = v => +v.toFixed(1);
// shapes: {id: rings}. detail: the smallest corner kept, in square units
function page(shapes, names, detail) {
  const ids = Object.keys(shapes),
    t0 = topology(
      {
        p: {
          type: "GeometryCollection",
          geometries: ids.map(id => ({ type: "MultiPolygon", id, coordinates: shapes[id].map(r => [[...r, r[0]]]) })),
        },
      },
      1e5,
    );
  const t = simplify(presimplify(t0), detail),
    geo = topo.feature(t, t.objects.p).features,
    places = {};
  geo.forEach((f, i) => (f.id = ids[i]));
  for (const f of geo) {
    let rs = (f.geometry.coordinates || []).map(p => p[0].slice(0, -1)).filter(r => r.length > 2);
    const most = Math.max(...rs.map(area));
    rs = rs.filter(r => area(r) >= Math.min(most, detail * 1.5));
    if (!rs.length) continue;
    // Size and middle come from the main pieces, so a far-off island doesn't stretch the frame
    const main = rs.filter(r => area(r) > most * 0.12).flat(),
      xs = main.map(p => p[0]),
      ys = main.map(p => p[1]);
    places[f.id] = {
      n: names[f.id] || f.id,
      d: rs
        .map(r => {
          let s = "M" + n1(r[0][0]) + " " + n1(r[0][1]) + "l",
            x = n1(r[0][0]),
            y = n1(r[0][1]),
            o = [];
          for (const p of r.slice(1)) {
            const X = n1(p[0]),
              Y = n1(p[1]);
            if (X === x && Y === y) continue;
            o.push(n1(X - x) + " " + n1(Y - y));
            x = X;
            y = Y;
          }
          return o.length > 1 ? s + o.join(" ") + "z" : "";
        })
        .join("")
        .replace(/ -/g, "-"),
      c: middle(rs).map(n1),
      b: [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)].map(n1),
    };
  }
  return places;
}
const near = (t, geoms, id) => {
  const n = topo.neighbors(geoms),
    o = {};
  geoms.forEach((g, i) => {
    const s = (o[id(g)] ||= new Set());
    n[i].forEach(j => {
      if (id(geoms[j]) !== id(g)) s.add(id(geoms[j]));
    });
  });
  return Object.fromEntries(
    Object.entries(o)
      .filter(e => e[1].size)
      .map(([k, s]) => [k, [...s].sort()]),
  );
};
const save = (name, data) => {
  fs.writeFileSync(
    path.join(out, name + ".js"),
    `// Made by tools/build-maps.js. Don't edit by hand.\n(window.MAPS||={}).${name}=${JSON.stringify(data)};\n`,
  );
  console.log(name, Math.round(fs.statSync(path.join(out, name + ".js")).size / 1024) + " KB");
};

/* ---- United States ---- */
{
  const us = require("us-atlas/states-albers-10m.json"),
    g = us.objects.states.geometries.filter(x => R.states[x.properties.name]),
    id = x => R.states[x.properties.name];
  const shapes = {};
  for (const f of topo.feature(us, { type: "GeometryCollection", geometries: g }).features)
    shapes[id(f)] = (f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates)
      .flat()
      .map(r => r.slice(0, -1));
  // Washington, D.C. is drawn as part of Maryland
  const dc = topo.feature(
    us,
    us.objects.states.geometries.find(x => x.properties.name === "District of Columbia"),
  ).geometry;
  shapes.MD.push(...(dc.type === "Polygon" ? [dc.coordinates] : dc.coordinates).flat().map(r => r.slice(0, -1)));
  // Earlier years. Shapes that lie side by side for long enough are neighbors. Ones that barely touch are never asked about
  const views = {},
    nearIn = {},
    notNear = [...R.notNearStates],
    sets = [...R.usSets];
  for (const o of require("./history-maps.js")) {
    const flat = Object.fromEntries(
        Object.entries(o.shapes)
          .map(([k, mp]) => [
            k,
            mp
              .flat()
              .map(r => r.slice(0, -1))
              .filter(r => area(r) > 2.5),
          ])
          .filter(e => e[1].length),
      ),
      v = "y" + o.id,
      ids = Object.keys(flat).filter(k => k[0] !== "(");
    views[v] = { size: [975, 610], places: page(flat, {}, 0.9) };
    if (!o.growth) {
      const pts = Object.fromEntries(
        ids.map(k => [
          k,
          flat[k].flatMap(r =>
            r.flatMap((p, i) => {
              const q = r[(i + 1) % r.length],
                n = Math.max(1, Math.round(Math.hypot(q[0] - p[0], q[1] - p[1]) / 2));
              return Array.from({ length: n }, (_, j) => [
                p[0] + ((q[0] - p[0]) * j) / n,
                p[1] + ((q[1] - p[1]) * j) / n,
              ]);
            }),
          ),
        ]),
      );
      const n = (nearIn[v] = {});
      for (const a of ids)
        for (const b of ids)
          if (a < b) {
            const A = views[v].places[a].b,
              B = views[v].places[b].b;
            const xs = pts[a].filter(p => gap(p, flat[b]) < 0.6),
              len = xs.length
                ? Math.hypot(
                    Math.max(...xs.map(p => p[0])) - Math.min(...xs.map(p => p[0])),
                    Math.max(...xs.map(p => p[1])) - Math.min(...xs.map(p => p[1])),
                  )
                : 0;
            if (len >= 6) {
              (n[a] ||= []).push(b);
              (n[b] ||= []).push(a);
            } else if (xs.length) notNear.push([a, b]);
          }
    }
    sets.push({
      id: o.id,
      name: o.name,
      label: o.label || o.year + " map",
      group: "Earlier maps (each shows the end of its year)",
      view: v,
      ask: o.ask,
      ...(o.year
        ? {
            year: o.year,
            when: o.when,
            road: ids.filter(k => !/Spain|Spanish|Mexico$|Republic|Unorganized/.test(k) || /New Mexico/.test(k)),
          }
        : { growth: true }),
      show: ids.filter(k => !o.ask.includes(k)),
    });
  }
  save("us", {
    nearIn,
    views: {
      ...views,
      states: {
        size: [975, 610],
        places: page(shapes, Object.fromEntries(Object.entries(R.states).map(([a, b]) => [b, a])), 0.8),
      },
    },
    near: near(us, g, id),
    notNear: [...new Map(notNear.map(x => [x.join(), x])).values()],
    hints: R.usHints,
    units: R.usUnits,
    sets,
  });
}
/* ---- World ---- */
{
  const w = require("world-atlas/countries-50m.json"),
    gs = w.objects.countries.geometries,
    id = x => R.same[x.properties.name] || x.properties.name;
  const feats = {};
  for (const f of topo.feature(w, w.objects.countries).features) {
    const k = id(f),
      ps = f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates;
    for (const p of ps) {
      const at = p[0][0];
      let key = k;
      if (k === "France" && at[0] < -20)
        key = (at[0] < -54 && at[0] > -56 && at[1] < 8) || (at[0] > -54.9 && at[1] < 7) ? "French Guiana" : "(islands)";
      if (k === "France" && at[1] < 0) key = "(islands)";
      if (k === "Russia" && at[0] > 32 && at[0] < 36.7 && at[1] > 44 && at[1] < 46.3) key = "Ukraine"; // Crimea, as the United Nations recognizes it
      (feats[key] ||= []).push(p);
    }
  }
  const flat = (proj, ps) => rings(d3.geoPath(proj)({ type: "MultiPolygon", coordinates: ps }));
  // Western Sahara starts at the 27°40' line, not at the wall Morocco holds
  const box = [
    [
      [
        [-20, 20],
        [0, 20],
        [0, 27.667],
        [-20, 27.667],
        [-20, 20],
      ],
    ],
  ];
  // Joins outlines that touch into one. Works on the flat page, one set of polygons per place
  const join = (proj, ps) => {
    const all = ps
      .map(p => flat(proj, [p]).filter(r => r.length > 2))
      .filter(rs => rs.length)
      .map(rs => pc.xor(...rs.map(r => [[...r, r[0]]])));
    return all.length
      ? pc
          .union(...all)
          .flat()
          .map(r => r.slice(0, -1))
      : [];
  };
  // d3 wants outer rings clockwise and holes the other way
  const wind = ps =>
    ps.map(p =>
      p.map((r, i) =>
        d3.geoArea({ type: "Polygon", coordinates: [r] }) > 2 * Math.PI === (i === 0) ? [...r].reverse() : r,
      ),
    );
  const mor = feats.Morocco;
  feats.Morocco = wind(pc.difference(mor, box));
  feats["Western Sahara"].push(...wind(pc.intersection(mor, box)));
  const views = {};
  for (const [v, o] of Object.entries(R.views)) {
    const [W, H] = o.size,
      proj = o
        .projection(d3)
        .fitExtent(
          [
            [0, 0],
            [W, H],
          ],
          { type: "MultiPoint", coordinates: o.fit },
        )
        .clipExtent([
          [-(o.more || 220), -(o.more || 220)],
          [W + (o.more || 220), H + (o.more || 220)],
        ]);
    const shapes = {};
    for (const [k, ps] of Object.entries(feats)) {
      if (k === "Antarctica") continue;
      const rs = (
        ["Ukraine", "Somalia", "Cyprus", "Western Sahara"].includes(k) ? join(proj, ps) : flat(proj, ps)
      ).filter(r => r.length > 2);
      if (rs.length && rs.reduce((s, r) => s + area(r), 0) > (R.asked.has(k) ? 0 : 3)) shapes[k] = rs;
    }
    views[v] = { size: o.size, places: page(shapes, R.names, 1) };
  }
  // Continents. Russia is cut at the Ural Mountains
  const urals = [
    [60, 84],
    [62, 75],
    [68, 69],
    [66, 67],
    [61, 64],
    [59, 60],
    [59, 56],
    [58.5, 54],
    [59, 51.5],
    [61.5, 50.5],
    [62, 40],
  ];
  const cont = {};
  for (const [k, ps] of Object.entries(feats)) {
    const c = R.continentOf[k];
    if (k === "Russia") continue;
    if (c) (cont[c] ||= []).push(...ps);
  }
  const p = R.world.projection(d3).fitExtent(
    [
      [4, 4],
      [R.world.size[0] - 4, R.world.size[1] - 4],
    ],
    { type: "Sphere" },
  );
  const shapes = {};
  for (const [k, ps] of Object.entries(cont)) shapes[k] = join(p, ps);
  const [w0] = R.world.size,
    line = urals.map(p),
    east = [[[...line, [w0, line.at(-1)[1]], [w0, -9], [line[0][0], -9], line[0]]]],
    rus = join(p, feats.Russia).map(r => [[...r, r[0]]]);
  for (const [k, cut] of [
    ["Asia", pc.intersection],
    ["Europe", pc.difference],
  ])
    shapes[k] = pc
      .union(
        shapes[k].reduce((a, r) => pc.xor(a, [[...r, r[0]]]), []),
        cut(
          rus.reduce((a, r) => pc.xor(a, r), []),
          east,
        ),
      )
      .flat()
      .map(r => r.slice(0, -1));
  views.world = {
    size: R.world.size,
    sphere: d3
      .geoPath(p)({ type: "Sphere" })
      .replace(/\d+\.\d+/g, x => (+x).toFixed(1)),
    places: page(shapes, {}, 0.9),
  };
  for (const [n, at] of Object.entries(R.world.oceans)) {
    const c = p(at.slice(0, 2)).map(n1);
    c[1] = n1(c[1] + (at[2] || 0));
    views.world.places[n] = { n, c, b: [c[0] - 26, c[1] - 26, c[0] + 26, c[1] + 26], water: 1 };
  }
  const all = near(w, gs, id);
  for (const [a, b] of R.notReally)
    for (const [x, y] of [
      [a, b],
      [b, a],
    ])
      all[x] = (all[x] || []).filter(k => k !== y);
  save("world", {
    views,
    near: Object.fromEntries(Object.entries(all).filter(e => e[1].length)),
    notNear: [...R.notNearCountries, ...R.notReally],
    quiet: R.quiet,
    noRoad: R.noRoad,
    hints: R.hints,
    sets: R.worldSets,
  });
}

/* ---- What the link maker offers ---- */
{
  global.window = {};
  for (const n of ["us", "world"]) require(path.join(out, n + ".js"));
  const RT = require(path.join(__dirname, "..", "shared", "maps", "roads.js")),
    M = global.window.MAPS,
    o = { builder: {}, road: {} };
  for (const [course, m] of [
    ["us-history", M.us],
    ["human-geography", M.world],
  ])
    for (const kind of ["builder", "road"]) {
      const groups = [];
      for (const s of m.sets) {
        if (kind === "road" && RT.pairs(m, s).filter(p => p[2] > 2).length < 3) continue;
        const g = s.group || "Today’s states";
        let x = groups.find(x => x.group === g);
        if (!x) groups.push((x = { group: g, items: [] }));
        x.items.push([s.id, s.name]);
      }
      o[kind][course] = groups;
    }
  fs.writeFileSync(
    path.join(out, "choices.js"),
    `// Made by tools/build-maps.js. Don't edit by hand.\nwindow.MAP_CHOICES=${JSON.stringify(o)};\n`,
  );
}

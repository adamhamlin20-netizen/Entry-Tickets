// Works out routes between neighbors for Road Trip. Also used by tools/build-maps.js.
{
  const pair = (m, a, b) => (m.notNear || []).some(p => (p[0] === a && p[1] === b) || (p[0] === b && p[1] === a));
  // The neighbors a question may use. Pairs in notNear are never right and never wrong, because either could be argued.
  const near = (m, s, a) => (((s.year ? m.nearIn?.[s.view] : m.near) || {})[a] || []).filter(b => !pair(m, a, b));
  // Steps from every place in the set to b, moving only through the set
  function steps(m, s, b) {
    const ok = new Set((s.road || s.ask).filter(x => !(m.noRoad || []).includes(x))),
      d = { [b]: 0 },
      line = [b];
    while (line.length) {
      const a = line.shift();
      for (const n of near(m, s, a))
        if (ok.has(n) && !(n in d)) {
          d[n] = d[a] + 1;
          line.push(n);
        }
    }
    return d;
  }
  // Every start and finish 2 or more steps apart: [start, finish, steps]
  const pairs = (m, s) =>
    s.growth
      ? []
      : s.ask
          .filter(x => (s.road || s.ask).includes(x) && !(m.noRoad || []).includes(x))
          .flatMap(b =>
            Object.entries(steps(m, s, b))
              .filter(e => e[1] > 1 && s.ask.includes(e[0]))
              .map(([a, n]) => [a, b, n]),
          );
  const Roads = { pair, near, steps, pairs };
  if (typeof module !== "undefined") module.exports = Roads;
  else window.Roads = Roads;
}

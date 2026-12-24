// Spring AP review: how much of the exam each unit is worth, and whose turn it is. Used by games/ap-review.html and daily.html.
{
  // Middle of each unit's exam weighting range, in percent, from the AP course descriptions
  const WEIGHT = {
    "us-history": { 1: 5, 2: 7, 3: 13.5, 4: 13.5, 5: 13.5, 6: 13.5, 7: 13.5, 8: 13.5, 9: 5 },
    "human-geography": { 1: 9, 2: 14.5, 3: 14.5, 4: 14.5, 5: 14.5, 6: 14.5, 7: 14.5 },
  };
  // The first n turns among these unit numbers, spread out so that each unit comes up as often as it is worth.
  // Always the same for the same units. nth counts a unit's earlier turns, so each turn can take the unit's next question.
  function turns(course, units, n) {
    const w = units.map(u => WEIGHT[course][u]),
      total = w.reduce((a, b) => a + b, 0),
      due = w.map(() => 0),
      count = w.map(() => 0),
      out = [];
    while (units.length && out.length < n) {
      w.forEach((x, i) => (due[i] += x));
      const i = due.indexOf(Math.max(...due));
      due[i] -= total;
      out.push({ unit: units[i], nth: count[i]++ });
    }
    return out;
  }
  // The review link's ticket for a school day: three days of mixed questions, then a day with a source and a short answer
  async function ticket(course, unit, n, day) {
    if (!WEIGHT[course.id]) return null;
    const ready = (course.sets || []).filter(u => u <= unit.id);
    if (n % 4 === 3 && ready.length) {
      const t = turns(course.id, ready, Math.floor(n / 4) + 1).pop();
      return { address: `games/ap-practice.html?unit=${course.id}-${t.unit}&set=${t.nth}&day=${day}` };
    }
    return { address: `games/ap-review.html?class=${course.id}&set=${n - Math.floor((n + 1) / 4)}&day=${day}` };
  }
  window.EntryTicket = Object.assign(window.EntryTicket || {}, {
    exam: { courses: Object.keys(WEIGHT), turns, ticket },
  });
}

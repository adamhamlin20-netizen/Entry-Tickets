// Spring AP review: which unit's turn it is. How much of the exam each unit is worth is in content/courses.js. Used by games/ap-review.html and daily.html.
{
  // The first n turns among these unit numbers, spread out so that each unit comes up as often as it is worth.
  // Always the same for the same units. nth counts a unit's earlier turns, so each turn can take the unit's next question.
  function turns(course, units, n) {
    const w = units.map(u => COURSES.find(c => c.id === course).exam[u]),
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
    if (!course.exam) return null;
    if (n % 4 === 3) {
      const units = course.units.map(u => u.id).filter(u => u <= unit.id),
        t = turns(course.id, units, Math.floor(n / 4) + 1).pop(),
        c = await EntryTicket.site.content(course.id + "-" + t.unit);
      if (c.sets.length)
        return { address: `games/ap-practice.html?unit=${course.id}-${t.unit}&set=${t.nth}&day=${day}` };
    }
    return { address: `games/ap-review.html?class=${course.id}&set=${n - Math.floor((n + 1) / 4)}&day=${day}` };
  }
  window.EntryTicket = Object.assign(window.EntryTicket || {}, {
    exam: { courses: COURSES.filter(c => c.exam).map(c => c.id), turns, ticket },
  });
}

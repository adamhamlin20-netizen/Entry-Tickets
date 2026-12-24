/* Plays the games from start to finish, on phones and a Chromebook, and checks each picture of results.
     node tests/play.js                       every game, in one unit of each class
     node tests/play.js quick-check           one game
     node tests/play.js all us-history-6      every game in one unit
     node tests/play.js all all               every game in every unit. It takes about half an hour
     node tests/play.js all all 1/4           the first quarter of those */
const { start } = require("./browser.js"),
  { units, answers, GAMES, COURSES } = require("./bank.js"),
  { play, results } = require("./robot.js");
const [game = "all", where = "some", part = "1/1"] = process.argv.slice(2),
  AT_ONCE = +process.env.AT_ONCE || 4;

const jobs = [];
for (const g of GAMES) {
  const name = g.page.replace(/^.*\/|\.html$/g, "");
  if (game !== "all" && game !== name) continue;
  if (g.courses) {
    if (["all", "some"].includes(where))
      for (const c of g.courses) jobs.push({ name, address: `${g.page}?class=${c}` });
    continue;
  }
  const fits = units.filter(
      ({ key, bank }) =>
        Object.entries(g.needs).every(([k, n]) => bank[k].filter(x => !x.source || k === "sets").length >= n) &&
        (["all", "some"].includes(where) || key === where),
    ),
    // A different unit for each game
    some = COURSES.flatMap(c => {
      const own = fits.filter(u => u.course === c);
      return own.length ? [own[GAMES.indexOf(g) % own.length]] : [];
    });
  for (const u of where === "some" ? some : fits) jobs.push({ name, unit: u, address: `${g.page}?unit=${u.key}` });
}
const [nth, of] = part.split("/").map(Number),
  mine = jobs.filter((_, i) => i % of === nth - 1);

(async () => {
  const site = await start(),
    know = answers();
  let next = 0,
    failed = 0;
  async function worker() {
    while (next < mine.length) {
      const n = next++,
        { address, unit } = mine[n],
        size = ["phone", "chromebook", "iphone", "small"][n % 4],
        began = Date.now();
      let page;
      try {
        page = await site.open(address + (n % 5 ? "" : "&set=" + n), { size });
        let wide = 0;
        await play(page, know, {
          accuracy: [0.6, 0.95, 0.2, 1][n % 4],
          async step() {
            wide = Math.max(wide, await page.evaluate(() => document.documentElement.scrollWidth - innerWidth));
          },
        });
        const got = await results(page),
          topics = Object.assign({}, ...(unit?.course.units.map(u => u.topics) || []));
        if (wide) throw new Error(`The page is ${wide}px too wide`);
        if (page.problems.length) throw new Error([...new Set(page.problems)].join("; "));
        if (got.earned > got.possible) throw new Error(`Scored ${got.earned} of ${got.possible}`);
        const lost = got.questions.find(q => (q.topic ? !topics[q.topic] : unit && !/four-corners/.test(address)));
        if (unit && lost) throw new Error(`No topic for: ${lost.prompt}`);
        console.log(
          `ok    ${address}  ${size}  ${got.earned}/${got.possible}  ${Math.round((Date.now() - began) / 1000)}s`,
        );
      } catch (e) {
        failed++;
        console.log(`FAIL  ${address}  ${size}  ${e.message.split("\n")[0]}`);
      }
      await page?.context().close();
    }
  }
  await Promise.all(Array.from({ length: AT_ONCE }, worker));
  await site.stop();
  console.log(`${mine.length} games played, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})();

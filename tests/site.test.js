// Opens the site's pages, and links like the ones already shared, and checks that they work. Run: node --test tests/site.test.js
const { test, before, after } = require("node:test"),
  assert = require("node:assert"),
  { start } = require("./browser.js"),
  { units, answers, SITE, COURSES, GAMES } = require("./bank.js"),
  { play, results } = require("./robot.js"),
  ExtraTime = require("../shared/extra-time.js");
let site;
before(async () => (site = await start()));
after(() => site.stop());

const visit = async (address, ready, options) => {
  const page = await site.open(address, options);
  await page.locator(ready).first().waitFor();
  return page;
};
const done = async page => {
  assert.deepEqual(page.problems, []);
  assert.ok((await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)) <= 0, "too wide");
  await page.context().close();
};

test("home page", async () => {
  for (const size of ["phone", "chromebook"]) {
    const page = await visit("index.html", ".stub small:not(:empty)", { size });
    assert.equal(await page.locator(".stub").count(), COURSES.length);
    await page.locator(".stub").first().click();
    await page.locator("#today:not([hidden]), #menu:not([hidden])").first().waitFor();
    await done(page);
  }
});
test("teacher page", async () => {
  const page = await visit("teacher.html", "#days table");
  assert.equal(await page.locator("#days tbody td").count(), 9 * COURSES.length);
  assert.equal(await page.locator("#days td", { hasText: "No game" }).count(), 0);
  await done(page);
});
test("check page", async () => {
  const page = await visit("check.html", "#counts table");
  assert.match(await page.locator("#summary").innerText(), /Everything works/);
  await page.locator("#text").fill("topic: 6.1\nquestion: What?");
  await page.locator("#result li").first().waitFor();
  await done(page);
});
test("class results page", async () => done(await visit("class-results.html", "h1")));

test("daily links open the same game for everyone, and a new one the next day", async () => {
  for (const c of COURSES) {
    const at = async (date, more = "") => {
      const page = await site.open(`daily.html?class=${c.id}&date=${date}${more}`);
      await page.waitForURL(/games\//);
      const url = page.url();
      await page.context().close();
      return url;
    };
    const monday = await at("2027-01-11");
    assert.equal(await at("2027-01-11"), monday);
    assert.notEqual(await at("2027-01-12"), monday);
    assert.equal((await at("2027-01-16")).replace(/&day.*/, ""), (await at("2027-01-15")).replace(/&day.*/, "")); // Saturday keeps Friday's
    assert.match(await at(SITE.skillsFrom), /class=/); // a skills game
    if (c.exam) assert.match(await at("2027-01-11", "&ticket=ap"), /ap-(review|practice)/);
  }
});
test("links to a unit, to topics and without review", async () => {
  for (const address of [
    "games/quick-check.html?unit=us-history-6",
    "games/quick-check.html?unit=us-history-6&topics=6.2,6.3",
    "games/quick-check.html?unit=us-history-6&topics=6.2&review=off",
    "games/quick-check.html?unit=human-geography-4&set=12&day=2027-01-11",
    "games/corner-store.html?class=personal-finance&level=1&play=pay",
    "games/map-builder.html?class=us-history",
  ])
    await done(await visit(address, "#begin"));
});
test("a game opened without a class asks which one", async () => {
  const page = await visit("games/quick-check.html", "[role=dialog] a");
  assert.equal(await page.locator("[role=dialog] a").count(), COURSES.length);
  await done(page);
});

test("a code gives extra time", async () => {
  const seconds = 270 * SITE.extraTime,
    page = await visit("games/quick-check.html?unit=us-history-6", "more-time button", { now: "2027-01-13T18:00:00Z" }),
    code = await ExtraTime.scramble("sample", "2027-01-11"),
    use = async text => {
      await page.getByLabel("This week’s code").fill(text);
      await page.getByRole("button", { name: "Use code" }).click();
    },
    left = async () => {
      const [m, s] = (await page.locator("#clock").innerText()).split(/[: ]/);
      return m * 60 + +s;
    };
  await page.route("**/extra-time.txt", r => r.fulfill({ body: `Codes\n2027-01-04 abc\n2027-01-11 ${code}\n` }));
  await page.getByRole("button", { name: "Have a code for more time?" }).click();
  await use("simple");
  await page.getByText("not this week’s code").waitFor();
  await use("AB1 Sample");
  await page.getByText("Your clock is longer").waitFor();
  await page.locator("#begin").click();
  assert.ok(Math.abs((await left()) - seconds) < 5);
  await page.reload(); // the tab remembers it
  await page.locator("#clock:not(:empty)").waitFor();
  assert.ok(Math.abs((await left()) - seconds) < 15);
  await done(page);
});
test("without a code the clock is the usual length", async () => {
  const page = await visit("games/quick-check.html?unit=us-history-6", "more-time button");
  await page.locator("#begin").click();
  assert.match(await page.locator("#clock").innerText(), /4:(30|2\d) left/);
  await done(page);
});

// Plays the first few moves of a game, then lets minutes go by at once
const NOON = "2027-01-11T12:00:00",
  wait = (page, minutes) => page.clock.fastForward(minutes * 60000);
async function someMoves(page, moves) {
  let n = 0;
  await play(page, answers(), {
    accuracy: 1,
    step() {
      if (n++ === moves) throw new Error("enough");
    },
  }).catch(e => assert.equal(e.message, "enough"));
}
const RESULTS = "#et-name";
async function runOut(page) {
  for (let i = 0; i < 4 && !(await page.locator(RESULTS).count()); i++) {
    await wait(page, 5.6);
    const on = page.locator("#skip, #done, #ride, .go, #finish").filter({ visible: true }).first();
    await page.waitForTimeout(400);
    if (await on.count()) await on.click();
    await page.waitForTimeout(450); // a second click right after the first is taken for a double tap
  }
  await page.locator(RESULTS).waitFor({ timeout: 5000 });
}
test("questions a student never got to count when time runs out", async () => {
  for (const g of GAMES) {
    const unit = units.find(({ bank }) =>
        Object.entries(g.needs || {}).every(([k, n]) => bank[k].filter(x => !x.source || k === "sets").length >= n),
      ),
      address = g.page + (g.courses ? `?class=${g.courses[0]}` : `?unit=${unit.key}`),
      page = await site.open(address, { now: NOON });
    await someMoves(page, 5);
    await runOut(page);
    const got = await results(page);
    assert.equal(got.possible, got.questions.length + got.unreached, address);
    if (!/four-corners/.test(address)) assert.ok(got.unreached > 0, address + " says nothing was left");
    await done(page);
  }
});

// What the browser still keeps from games. The attempt count and settings are separate
const kept = page =>
  page.evaluate(() => Object.keys(sessionStorage).filter(k => k.startsWith("entry ticket /")).length);
const QUICK = "games/quick-check.html?unit=us-history-6";
test("a game and its results come back after a reload, and are erased when nobody needs them", async () => {
  const page = await site.open(QUICK, { now: NOON });
  // The test's clock hides whether a page was reloaded, so this says that it was
  await page.addInitScript(() => Object.defineProperty(document, "wasDiscarded", { value: true }));
  await someMoves(page, 5);
  await page.evaluate(() => sessionStorage.setItem("entry ticket other", "1")); // other settings stay
  const place = await page.locator(".count").innerText();
  await page.reload();
  await page.locator(".count").waitFor();
  assert.equal(await page.locator(".count").innerText(), place);

  await runOut(page);
  await wait(page, 20); // not downloaded yet
  await page.reload();
  await page.locator(RESULTS).waitFor();
  await page.waitForTimeout(450);
  const got = await results(page);
  assert.equal(got.attempt, 1);
  await wait(page, 8);
  await page.reload();
  await page.locator(RESULTS).waitFor();
  assert.equal(await page.locator(RESULTS).inputValue(), "");
  await page.locator(RESULTS).fill("Ana Test");
  await wait(page, 3); // more than 10 minutes since the download
  await page.locator("#begin").waitFor();
  assert.equal(await page.locator(RESULTS).count(), 0);
  assert.equal(await kept(page), 0);
  assert.equal(await page.evaluate(() => sessionStorage.getItem("entry ticket other")), "1");

  // A second game the same day is attempt 2. Results nobody downloads go after 30 minutes, on any page
  await someMoves(page, 5);
  await runOut(page);
  await page.goto(site.url + "index.html");
  assert.equal(await kept(page), 1);
  await wait(page, 31);
  assert.equal(await kept(page), 0);
  await page.goBack();
  await page.locator("#begin").waitFor();
  await someMoves(page, 5);
  await runOut(page);
  await page.waitForTimeout(450);
  assert.equal((await results(page)).attempt, 3);

  // The next day the count is gone as soon as any page opens
  await wait(page, 24 * 60);
  await page.goto(site.url + "index.html");
  assert.equal(await page.evaluate(() => localStorage.getItem("entry ticket plays")), null);
  await done(page);
});

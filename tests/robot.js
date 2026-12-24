// Plays any game to its results screen. The moves are in moves.js.
const PAUSE = { wait: 120, "picked four": 550 };

// Returns the number of moves it took, or stops with an error if the game never ends.
// step, if given, is called before each move, such as to check the page's width.
async function play(page, know, { accuracy = 0.6, step } = {}) {
  let waits = 0;
  for (let n = 1; n < 1500; n++) {
    await step?.();
    const did = await page.evaluate(([know, accuracy]) => ROBOT.move(know, accuracy), [know, accuracy]);
    if (did === "done") return n;
    if (did.from) {
      if (page.viewportSize().width > 800) {
        await page.mouse.move(...did.from);
        await page.mouse.down();
        await page.mouse.move((did.from[0] + did.to[0]) / 2, (did.from[1] + did.to[1]) / 2, { steps: 3 });
        await page.mouse.move(...did.to, { steps: 3 });
        await page.mouse.up();
      } else {
        await page.touchscreen.tap(...did.from);
        await page.touchscreen.tap(...did.to);
      }
    }
    waits = did === "wait" ? waits + 1 : 0;
    if (waits > 1000) break;
    await page.waitForTimeout(PAUSE[did] ?? 5);
  }
  throw new Error("The game never reached its results");
}

// Fills in the results screen and downloads the picture. Returns the results that are inside it.
async function results(page, name = "José Test-Student") {
  await page.getByLabel("Your first and last name").fill(name);
  const [download] = await Promise.all([
    page.waitForEvent("download"),
    page.getByRole("button", { name: "Download my results" }).click(),
  ]);
  const data = require("fs").readFileSync(await download.path()),
    at = data.indexOf("iTXtentry-ticket");
  if (at < 0) throw new Error("The picture has no results in it");
  return JSON.parse(data.subarray(at + 21, at + 4 + data.readUInt32BE(at - 4)).toString("utf8"));
}
module.exports = { play, results };

// Serves the site on this computer and opens its pages in a browser, for the tests
const { chromium } = require("playwright"),
  http = require("http"),
  fs = require("fs"),
  path = require("path");
const ROOT = process.env.SITE || path.join(__dirname, ".."); // SITE=folder tests another copy
const TYPES = {
  html: "text/html; charset=utf-8",
  js: "text/javascript; charset=utf-8",
  css: "text/css",
  svg: "image/svg+xml",
  jpg: "image/jpeg",
  webp: "image/webp",
  woff2: "font/woff2",
  txt: "text/plain; charset=utf-8",
};
const SIZES = {
  phone: { width: 360, height: 640 },
  iphone: { width: 390, height: 844 },
  small: { width: 320, height: 568 },
  sideways: { width: 740, height: 360 },
  chromebook: { width: 1366, height: 640 },
};

const serve = () =>
  new Promise(done => {
    const server = http.createServer((ask, answer) => {
      const file = path.join(ROOT, decodeURIComponent(ask.url.split("?")[0]).replace(/\/$/, "/index.html"));
      fs.readFile(file, (err, data) => {
        answer.writeHead(err ? 404 : 200, { "content-type": TYPES[file.split(".").pop()] || "text/plain" });
        answer.end(err ? "" : data);
      });
    });
    server.listen(0, () => done(server));
  });

// Starts everything. site.open(address, { size, now }) gives a page. page.problems lists errors, missing files and warnings.
async function start() {
  const server = await serve(),
    browser = await chromium.launch(),
    url = `http://localhost:${server.address().port}/`;
  async function open(address, { size = "chromebook", now } = {}) {
    const touch = size !== "chromebook",
      context = await browser.newContext({
        viewport: SIZES[size],
        hasTouch: touch,
        isMobile: touch,
        acceptDownloads: true,
      }),
      page = await context.newPage();
    page.problems = [];
    page.on("pageerror", e => page.problems.push(e.message));
    page.on("response", r => r.status() >= 400 && page.problems.push(`${r.status()} ${r.url()}`));
    page.on("console", m => {
      if (["error", "warning"].includes(m.type()) && !/GPU stall/.test(m.text())) page.problems.push(m.text());
    });
    if (now) await page.clock.install({ time: new Date(now) });
    await page.addInitScript({ path: path.join(__dirname, "moves.js") });
    // Jump Start keeps its state to itself, so the robot that plays it needs a way in
    await page.route("**/games/jump-start.html*", async route => {
      const response = await route.fetch(),
        door =
          "window.JUMP={get bot(){return bot},get state(){return state},get roofs(){return roofs},get stations(){return stations},get next(){return next},get goal(){return goal},press,keys};";
      route.fulfill({
        response,
        body: (await response.text()).replace("EntryTicket.loadUnit(", door + "EntryTicket.loadUnit("),
      });
    });
    await page.goto(url + address);
    return page;
  }
  return {
    url,
    open,
    async stop() {
      await browser.close();
      server.close();
    },
  };
}
module.exports = { start, ROOT, SIZES };

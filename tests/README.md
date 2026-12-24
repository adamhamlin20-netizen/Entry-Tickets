# Tests

GitHub runs these after every change (`.github/workflows/check.yml`), and shows a green check or a red X beside it.

To run them on a computer with [Node](https://nodejs.org), from the site's folder:

```
npm install
npx playwright install chromium
npm test                     the question bank, then every page and the daily links
npm run play                 a robot plays every game to its results
npm run play -- skyline      one game
npm run play -- all all 1/4  the first quarter of every game in every unit
npm run format               lays the code out the same way everywhere. Run it before a commit
```

- `bank.test.js` checks how question files are read. `site.test.js` opens pages and shared links.
- `play.js` plays games on phones and a Chromebook. A game fails if it never ends, shows an error, is too wide for the screen, or leaves out a question's topic.
- `moves.js` is how the robot plays. A new game made of ordinary questions needs nothing there. A new kind of game needs one function.

What these can't tell: how a game looks, or whether it works on a real iPhone, on the school's network or inside Canvas. Look at a changed game yourself.
